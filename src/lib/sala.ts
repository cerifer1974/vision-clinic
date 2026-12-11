/**
 * Live room (real-time multiplayer) for this app — platform file: restored before every build, do not edit.
 *
 * One WebSocket to `/_api/d/_sala/<room>` on this app's own host. Everyone in the same room name gets the
 * messages and the shared state; another app (or another room) never does. Reconnects by itself.
 *
 *   const sala = entrarNaSala('mesa-1', {
 *     nome: 'Ana', dados: { cor: 'azul' },
 *     aoMsg: (d, de) => moverPeca(de, d),
 *     aoEstado: (estado) => setPlacar(estado.placar),
 *     aoEntrar: (j) => console.log(j.nome, 'entrou'),
 *     aoSair: (id) => console.log(id, 'saiu'),
 *   })
 *   sala.enviar({ x: 10, y: 4 })          // to everyone else in the room
 *   sala.enviar('oi', outroId)             // only to one player
 *   sala.estado({ vez: sala.id })          // shallow-merged into the room state (null deletes a key)
 *   sala.sair()                            // on unmount
 *
 * Limits (server side): message ≤ 16 KB, ≤ 30 messages/s per player (send positions ~10–20×/s, not every
 * frame), room default 16 players (`max`, up to 50; the first one in an empty room decides), shared state
 * ≤ 64 KB and gone 1 h after the room empties. A full room calls `aoErro('sala cheia')` and does not retry.
 */

export type Jogador = { id: string; nome: string; dados: unknown }
export type EstadoSala = Record<string, unknown>

export type OpcoesSala = {
  nome?: string
  dados?: unknown
  /** players allowed in the room (2–50); only counts when the room is empty */
  max?: number
  aoMsg?: (d: unknown, de: string) => void
  /** full state after the change, the change itself, and who made it */
  aoEstado?: (estado: EstadoSala, mudou: EstadoSala, de: string) => void
  aoEntrar?: (jogador: Jogador) => void
  aoSair?: (id: string) => void
  /** whole player list (you included) — on every join, leave, rename and reconnect */
  aoJogadores?: (jogadores: Jogador[]) => void
  /** true when connected (after `bem_vindo`), false while reconnecting */
  aoConexao?: (conectado: boolean) => void
  /** 'sala cheia' | 'devagar' | 'grande' | 'para' | 'estado_grande' | 'sem_websocket' | … */
  aoErro?: (motivo: string) => void
}

export type Sala = {
  /** your player id in this connection ('' until connected; changes after a reconnect) */
  readonly id: string
  readonly jogadores: Jogador[]
  readonly estadoAtual: EstadoSala
  readonly conectado: boolean
  /** returns false when not connected (the message is dropped) */
  enviar: (d: unknown, para?: string) => boolean
  /** merged into the shared state; sent as soon as the connection is up */
  estado: (d: EstadoSala) => void
  /** changes your name/data for everyone */
  apresentar: (nome?: string, dados?: unknown) => void
  sair: () => void
}

const PING = '{"t":"ping"}'

export function entrarNaSala(nomeSala: string, op: OpcoesSala = {}): Sala {
  let ws: WebSocket | null = null
  let id = ''
  let jogadores: Jogador[] = []
  let estadoAtual: EstadoSala = {}
  let pendente: EstadoSala | null = null
  let conectado = false
  let fim = false
  let tentativa = 0
  let relogio: ReturnType<typeof setTimeout> | undefined
  let batida: ReturnType<typeof setInterval> | undefined
  let nome = op.nome ?? ''
  let dados = op.dados

  const avisarLista = () => op.aoJogadores?.([...jogadores])

  function url(): string {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const q = new URLSearchParams()
    if (nome) q.set('nome', nome.slice(0, 40))
    if (op.max) q.set('max', String(op.max))
    const s = q.toString()
    return `${proto}//${location.host}/_api/d/_sala/${encodeURIComponent(nomeSala)}${s ? '?' + s : ''}`
  }

  function mandar(o: unknown): boolean {
    if (!ws || ws.readyState !== WebSocket.OPEN || !conectado) return false
    ws.send(JSON.stringify(o))
    return true
  }

  function aplicar(mudou: EstadoSala) {
    const novo = { ...estadoAtual }
    for (const [k, v] of Object.entries(mudou)) {
      if (v === null) delete novo[k]
      else novo[k] = v
    }
    estadoAtual = novo
  }

  function conectar() {
    if (fim) return
    if (typeof WebSocket === 'undefined') {
      op.aoErro?.('sem_websocket')
      return
    }
    const s = new WebSocket(url())
    ws = s
    s.onmessage = (e) => {
      let m: Record<string, unknown>
      try {
        m = JSON.parse(String(e.data))
      } catch {
        return
      }
      switch (m.t) {
        case 'bem_vindo': {
          id = String(m.id)
          jogadores = (m.jogadores as Jogador[]) ?? []
          estadoAtual = (m.estado as EstadoSala) ?? {}
          conectado = true
          tentativa = 0
          if (dados !== undefined) mandar({ t: 'ola', nome, dados })
          if (pendente) {
            mandar({ t: 'estado', d: pendente })
            pendente = null
          }
          op.aoConexao?.(true)
          avisarLista()
          op.aoEstado?.(estadoAtual, {}, '')
          break
        }
        case 'entrou': {
          const j = m.jogador as Jogador
          jogadores = [...jogadores.filter((x) => x.id !== j.id), j]
          op.aoEntrar?.(j)
          avisarLista()
          break
        }
        case 'jogador': {
          const j = m.jogador as Jogador
          jogadores = jogadores.map((x) => (x.id === j.id ? j : x))
          avisarLista()
          break
        }
        case 'saiu': {
          const sid = String(m.id)
          jogadores = jogadores.filter((x) => x.id !== sid)
          op.aoSair?.(sid)
          avisarLista()
          break
        }
        case 'msg':
          op.aoMsg?.(m.d, String(m.de))
          break
        case 'estado': {
          const mudou = (m.d as EstadoSala) ?? {}
          aplicar(mudou)
          op.aoEstado?.(estadoAtual, mudou, String(m.de ?? ''))
          break
        }
        case 'erro':
          op.aoErro?.(String(m.motivo))
          break
      }
    }
    s.onopen = () => {
      clearInterval(batida)
      // keeps the connection alive through proxies; answered by the platform without waking the room
      batida = setInterval(() => s.readyState === WebSocket.OPEN && s.send(PING), 30000)
    }
    s.onclose = (e) => {
      clearInterval(batida)
      if (ws !== s) return
      const estava = conectado
      conectado = false
      id = ''
      if (estava) op.aoConexao?.(false)
      if (e.code === 4001) {
        fim = true
        op.aoErro?.('sala cheia')
        return
      }
      if (fim) return
      // 0.5 s, 1 s, 2 s … up to 15 s, with jitter so a whole room doesn't reconnect in the same instant
      const espera = Math.min(15000, 500 * 2 ** tentativa++) * (0.75 + Math.random() * 0.5)
      relogio = setTimeout(conectar, espera)
    }
  }

  conectar()

  return {
    get id() {
      return id
    },
    get jogadores() {
      return [...jogadores]
    },
    get estadoAtual() {
      return estadoAtual
    },
    get conectado() {
      return conectado
    },
    enviar(d, para) {
      return mandar(para ? { t: 'msg', para, d } : { t: 'msg', d })
    },
    estado(d) {
      if (!mandar({ t: 'estado', d })) pendente = { ...(pendente ?? {}), ...d }
    },
    apresentar(n, novosDados) {
      if (n !== undefined) nome = n
      if (novosDados !== undefined) dados = novosDados
      mandar({ t: 'ola', nome, dados: dados ?? null })
    },
    sair() {
      fim = true
      clearTimeout(relogio)
      clearInterval(batida)
      conectado = false
      ws?.close(1000)
      ws = null
    },
  }
}
