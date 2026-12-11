/**
 * Banco de dados e conta do app — arquivo da PLATAFORMA: recolocado antes de todo build, não edite nem copie.
 * Importe daqui; nunca escreva o seu próprio `fetch('/_api/d/…')`.          (@arquivo-da-plataforma dados v1)
 *
 *   import { listar, criar, mudar, apagar, eu, entrar, mensagemDoErro } from './lib/dados'
 *
 *   const { itens } = await listar<Produto>('cardapio')         // LANÇA se a leitura falhou
 *   const pedido = await criar('pedidos', dados, emailDaLoja)    // `pedido.id` é o recibo de quem enviou
 *   const meu = await ler<Pedido>('pedidos', pedido.id)          // null = não existe
 *   const usuario = await eu()                                   // null = ninguém entrou; usuario.admin = dono/equipe
 *
 * 🔴 `listar` LANÇA quando a leitura falha (sem internet, servidor fora, sem permissão). Lista vazia quer dizer que o
 * servidor RESPONDEU vazio. Nunca trate falha como vazio e nunca reenvie, recrie ou sobrescreva dados porque uma
 * leitura falhou: foi assim que o cardápio de uma pizzaria ficou com cada item em dobro (05/11/2026) e editar um
 * sabor "não salvava" — a outra cópia continuava na tela. Em falha, mostre `mensagemDoErro(e)` e um "Tentar de novo".
 *
 * Quem pode o quê é o MODO de cada lista, declarado em `dados.json` na raiz do projeto (a plataforma aplica sozinha):
 *   catalogo — todos leem; só o dono escreve, pelo painel
 *   vitrine  — todos leem; o dono e a equipe escrevem pelo app, entrados (área do dono)
 *   caixa    — todos enviam; quem enviou relê só o seu pelo `id`; o dono/equipe entrados leem e mexem em tudo;
 *              com `_para` (e-mail), o destinatário entrado lista e mexe só nos itens para ele
 *   publico  — todos leem e criam; só quem criou (entrado), o destinatário `_para` e o dono/equipe alteram e apagam
 *   privado  — cada pessoa entrada vê e mexe só no que é dela; o dono/equipe veem tudo
 *   equipe   — só o dono e a equipe leem e escrevem
 *   aberta   — todos leem e escrevem (nunca para dado de pessoa)
 *
 * Limites do servidor: item ≤ 100 KB (413), 200 itens por página (`proximo` traz o resto — `listarTudo` segue
 * sozinho), 50 listas por app. Foto vai reduzida (`fotoPequena`), de preferência numa lista só de fotos.
 *
 * 🔴 O `id` de `gravar`/`mudar`/`ler`/`apagar` só aceita letras, números, "_" e "-" (até 64). E-mail, nome ou URL como
 * id o servidor RECUSA (422) — o app Victor A.I (11/11/2026) gravava o perfil com o e-mail e ninguém conseguia entrar.
 * Para guardar algo "da pessoa" sem buscar, use `chaveDoTexto(usuario.email)`. Id inválido aqui lança `id_invalido`
 * ANTES de ir à rede, com a correção na mensagem.
 */

export type Item<T> = T & { id: string; _criado: number; _atualizado: number }

/** Falha de uma chamada ao banco. `status` 0 = sem rede; `erro` é o código do servidor (login, equipe, modo, pausado…). */
export class ErroDados extends Error {
  status: number
  erro: string

  constructor(status: number, erro: string, detalhe = '') {
    super(`dados: ${status} ${erro}${detalhe ? ' — ' + detalhe : ''}`)
    this.name = 'ErroDados'
    this.status = status
    this.erro = erro
  }
}

export type Usuario = { email: string; nome: string; foto: string; admin: boolean }

const RAIZ = '/_api/d/'

/** A regra de id do servidor (a MESMA do banco: letras, números, "_" e "-", até 64). */
export const ID_VALIDO = /^[A-Za-z0-9_-]{1,64}$/

/**
 * Um id VÁLIDO a partir de qualquer texto (e-mail, nome, URL…): sempre o mesmo para o mesmo texto (sem diferença de
 * maiúscula ou espaço nas pontas) e nunca o mesmo para textos diferentes. Ex.: um perfil por pessoa →
 * `gravar('perfis', chaveDoTexto(usuario.email), perfil)`.
 */
export function chaveDoTexto(texto: string): string {
  const limpo = String(texto ?? '').trim().toLowerCase()
  let chave = ''
  for (const letra of limpo) {
    chave += /[a-z0-9-]/.test(letra) ? letra : '_' + (letra.codePointAt(0) ?? 0).toString(16)
  }
  if (chave.length <= 64) return chave || 'vazio'
  let a = 0x811c9dc5
  let b = 0x01000193
  for (let i = 0; i < limpo.length; i++) {
    a = Math.imul(a ^ limpo.charCodeAt(i), 0x01000193) >>> 0
    b = Math.imul(b + limpo.charCodeAt(i), 0x85ebca6b) >>> 0
  }
  return chave.slice(0, 46) + '-' + a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0')
}

function caminho(colecao: string, id?: string): string {
  if (id !== undefined && !ID_VALIDO.test(id)) {
    throw new ErroDados(422, 'id_invalido',
      `"${String(id).slice(0, 80)}" não é um id válido (só letras, números, "_" e "-", até 64). Use chaveDoTexto(...) para e-mail ou nome.`)
  }
  return RAIZ + encodeURIComponent(colecao) + (id === undefined ? '' : '/' + encodeURIComponent(id))
}

/** Uma chamada ao banco. Devolve o JSON da resposta ou lança `ErroDados`. */
async function pedir<R>(metodo: string, url: string, corpo?: unknown): Promise<R> {
  let resposta: Response
  try {
    resposta = await fetch(url, {
      method: metodo,
      headers: corpo === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: corpo === undefined ? undefined : JSON.stringify(corpo),
    })
  } catch {
    throw new ErroDados(0, 'rede')
  }
  let dados: unknown = null
  try {
    dados = JSON.parse(await resposta.text())
  } catch {
    dados = null
  }
  if (!resposta.ok) {
    const codigo = dados && typeof dados === 'object' && typeof (dados as { erro?: unknown }).erro === 'string'
      ? (dados as { erro: string }).erro
      : 'http'
    throw new ErroDados(resposta.status, codigo)
  }
  if (dados === null || typeof dados !== 'object') {
    // respondeu 200 sem JSON: este endereço não tem o banco (ex.: arquivo aberto fora da prévia/publicação)
    throw new ErroDados(resposta.status, 'sem_banco')
  }
  return dados as R
}

/**
 * Uma página da lista. LANÇA `ErroDados` quando a leitura falha — `itens: []` só quando o servidor respondeu vazio.
 * `proximo` ≠ null quer dizer que há mais: peça de novo com `depois: proximo` (ou use `listarTudo`).
 */
export async function listar<T>(
  colecao: string,
  op: { limite?: number; desc?: boolean; depois?: string } = {},
): Promise<{ itens: Item<T>[]; proximo: string | null }> {
  const q = new URLSearchParams()
  q.set('limite', String(Math.min(200, Math.max(1, Math.floor(op.limite ?? 200)))))
  if (op.desc) q.set('desc', '1')
  if (op.depois) q.set('depois', op.depois)
  const r = await pedir<{ itens?: unknown; proximo?: unknown }>('GET', `${caminho(colecao)}?${q}`)
  if (!Array.isArray(r.itens)) throw new ErroDados(200, 'resposta')
  return { itens: r.itens as Item<T>[], proximo: typeof r.proximo === 'string' ? r.proximo : null }
}

/** A lista inteira, seguindo `proximo` página a página (até `max` itens, 2000 por padrão). Lança como `listar`. */
export async function listarTudo<T>(colecao: string, max = 2000): Promise<Item<T>[]> {
  const todos: Item<T>[] = []
  let depois: string | undefined
  while (todos.length < max) {
    const pagina = await listar<T>(colecao, { limite: 200, depois })
    todos.push(...pagina.itens)
    if (!pagina.proximo || pagina.itens.length === 0) break
    depois = pagina.proximo
  }
  return todos.slice(0, max)
}

/** Um item pelo `id`. `null` = não existe (404); qualquer outra falha lança. Na `caixa`, o `id` é o recibo de quem enviou. */
export async function ler<T>(colecao: string, id: string): Promise<Item<T> | null> {
  try {
    const r = await pedir<{ item?: Item<T> }>('GET', caminho(colecao, id))
    return r.item ?? null
  } catch (e) {
    if (e instanceof ErroDados && e.status === 404) return null
    throw e
  }
}

function itemDe<T>(r: { item?: Item<T> }): Item<T> {
  if (!r.item || typeof r.item.id !== 'string') throw new ErroDados(200, 'resposta')
  return r.item
}

/**
 * Cria um item (o servidor escolhe o `id`). Só diga "salvo/enviado" depois que isto devolver o item.
 * `para` = e-mail de quem deve receber (`_para`): numa `caixa`, só esse destinatário (entrado) e o dono veem o item.
 */
export async function criar<T>(colecao: string, dados: T, para?: string): Promise<Item<T>> {
  const corpo = para ? { ...(dados as object), _para: para.trim().toLowerCase() } : dados
  return itemDe(await pedir<{ item?: Item<T> }>('POST', caminho(colecao), corpo))
}

/** Grava o item INTEIRO com um `id` que você escolhe (cria se não existir, substitui se existir). */
export async function gravar<T>(colecao: string, id: string, dados: T): Promise<Item<T>> {
  return itemDe(await pedir<{ item?: Item<T> }>('PUT', caminho(colecao, id), dados))
}

/** Muda só os campos enviados de um item que já existe (404 se não existir). */
export async function mudar<T>(colecao: string, id: string, parte: Partial<T>): Promise<Item<T>> {
  return itemDe(await pedir<{ item?: Item<T> }>('PATCH', caminho(colecao, id), parte))
}

export async function apagar(colecao: string, id: string): Promise<void> {
  await pedir<unknown>('DELETE', caminho(colecao, id))
}

/**
 * Quem entrou no app, segundo o servidor. `null` = ninguém (ou não deu para perguntar: trate como "não entrou").
 * `admin` = é o dono do app (o e-mail da conta dele) ou alguém da equipe. Mostre a área do dono só com `admin`;
 * nunca use senha, PIN ou "código do dono" no código, nem guarde no aparelho quem é dono.
 */
export async function eu(): Promise<Usuario | null> {
  try {
    const r = await pedir<{ usuario?: Partial<Usuario> | null }>('GET', RAIZ + '_me')
    const u = r.usuario
    if (!u || typeof u.email !== 'string' || !u.email) return null
    return { email: u.email, nome: u.nome ?? '', foto: u.foto ?? '', admin: u.admin === true }
  } catch {
    return null
  }
}

/** Qual login este app tem ligado (`null` = nenhum). Com `codemago`, use `entrar()`/`sair()` daqui. */
export async function loginDoApp(): Promise<{ provedor: string; id: string } | null> {
  try {
    const r = await pedir<{ login?: { provedor?: string; id?: string } | null }>('GET', RAIZ + '_login')
    return r.login && typeof r.login.provedor === 'string' ? { provedor: r.login.provedor, id: r.login.id ?? '' } : null
  } catch {
    return null
  }
}

/**
 * Leva a pessoa para a página de entrar da plataforma e VOLTA para a tela em que ela estava (rota com `#` inclusa).
 * `senha: true` oferece nome + e-mail + senha além do Google. É navegação de página inteira: nada depois roda.
 */
export function entrar(op: { senha?: boolean } = {}): void {
  const volta = location.pathname + location.search + location.hash
  location.href = `${RAIZ}_auth/entrar?${op.senha ? 'senha=1&' : ''}volta=${encodeURIComponent(volta)}`
}

export async function sair(): Promise<void> {
  try {
    await fetch(RAIZ + '_auth/sair', { method: 'POST' })
  } catch {
    // sem internet: a página recarrega e mostra o que o servidor disser
  }
  location.reload()
}

const MENSAGENS: Record<'pt' | 'en' | 'es', Record<string, string>> = {
  pt: {
    0: 'Sem internet. Confira a conexão e tente de novo.',
    401: 'Entre na sua conta para continuar.',
    402: 'O banco de dados deste app está pausado. Avise o responsável pelo app.',
    403: 'Esta conta não tem permissão para isso.',
    404: 'Não encontrei esse item. Ele pode ter sido apagado.',
    413: 'Ficou grande demais para salvar. Use uma foto ou um texto menor.',
    507: 'O espaço de dados deste app está cheio. Avise o responsável pelo app.',
    outro: 'Não deu para concluir agora. Tente de novo em instantes.',
  },
  en: {
    0: 'No internet. Check your connection and try again.',
    401: 'Sign in to continue.',
    402: "This app's database is paused. Tell the person in charge of the app.",
    403: 'This account is not allowed to do that.',
    404: 'I could not find that item. It may have been deleted.',
    413: 'Too large to save. Use a smaller photo or text.',
    507: "This app's data space is full. Tell the person in charge of the app.",
    outro: 'Could not finish right now. Try again in a moment.',
  },
  es: {
    0: 'Sin internet. Revisa la conexión e inténtalo de nuevo.',
    401: 'Entra en tu cuenta para continuar.',
    402: 'La base de datos de esta app está en pausa. Avisa al responsable de la app.',
    403: 'Esta cuenta no tiene permiso para eso.',
    404: 'No encontré ese elemento. Puede haber sido borrado.',
    413: 'Quedó demasiado grande para guardar. Usa una foto o un texto más pequeño.',
    507: 'El espacio de datos de esta app está lleno. Avisa al responsable de la app.',
    outro: 'No se pudo completar ahora. Inténtalo de nuevo en un momento.',
  },
}

/** A frase para mostrar à pessoa quando uma chamada falhou (nunca mostre o código cru). */
export function mensagemDoErro(e: unknown, idioma: 'pt' | 'en' | 'es' = 'pt'): string {
  const textos = MENSAGENS[idioma] ?? MENSAGENS.pt
  const status = e instanceof ErroDados ? e.status : -1
  return textos[String(status)] ?? textos.outro
}

function carregarImagem(arquivo: File): Promise<HTMLImageElement> {
  return new Promise((ok, falha) => {
    const url = URL.createObjectURL(arquivo)
    const img = new Image()
    const prazo = setTimeout(() => { URL.revokeObjectURL(url); falha(new Error('tempo')) }, 15000)
    img.onload = () => { clearTimeout(prazo); URL.revokeObjectURL(url); ok(img) }
    img.onerror = () => { clearTimeout(prazo); URL.revokeObjectURL(url); falha(new Error('imagem')) }
    img.src = url
  })
}

/**
 * Reduz a foto escolhida pela pessoa até caber em `maxKB` (60 por padrão) e devolve um endereço `data:image/jpeg…`
 * pronto para guardar num item. Sem isto a foto do celular (vários MB) é recusada pelo banco (413: item ≤ 100 KB).
 * Lança `ErroDados(413, 'foto')` quando não dá para ler ou reduzir a imagem.
 */
export async function fotoPequena(arquivo: File, maxKB = 60): Promise<string> {
  const teto = Math.max(8, maxKB) * 1024
  let img: HTMLImageElement
  try {
    img = await carregarImagem(arquivo)
  } catch {
    throw new ErroDados(413, 'foto')
  }
  const tela = document.createElement('canvas')
  const pincel = tela.getContext('2d')
  if (!pincel) throw new ErroDados(413, 'foto')
  let lado = 1280
  for (let volta = 0; volta < 8; volta++) {
    const escala = Math.min(1, lado / Math.max(1, img.naturalWidth || img.width, img.naturalHeight || img.height))
    tela.width = Math.max(1, Math.round((img.naturalWidth || img.width) * escala))
    tela.height = Math.max(1, Math.round((img.naturalHeight || img.height) * escala))
    pincel.fillStyle = '#ffffff'                 // fundo branco: PNG transparente não vira preto no JPEG
    pincel.fillRect(0, 0, tela.width, tela.height)
    pincel.drawImage(img, 0, 0, tela.width, tela.height)
    for (const qualidade of [0.82, 0.7, 0.58, 0.46]) {
      const url = tela.toDataURL('image/jpeg', qualidade)
      if (url.length <= teto) return url
    }
    lado = Math.max(160, Math.round(lado * 0.72))
  }
  throw new ErroDados(413, 'foto')
}
