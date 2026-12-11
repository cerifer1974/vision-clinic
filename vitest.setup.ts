// Test environment of the app (platform file: restored before every build — do not edit).
// jsdom is not a browser: this fills the gaps the apps here run into, and answers the platform's
// Database (/_api/d/…) from memory, so a test can create, list, change and delete items offline.
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

type Item = Record<string, unknown> & { id: string; _criado: number; _atualizado: number }

type Quem = { email: string; nome: string; foto: string; admin: boolean }

const colecoes = new Map<string, Item[]>()
const falhas = new Map<string, number>()
let quem: Quem | null = null
let loginLigado = false
let relogio = 1_700_000_000_000
let seq = 0

/**
 * The Database the app sees in the tests. `banco.colecao('pedidos')` reads what the app saved.
 *
 * It is PERMISSIVE on purpose: collection modes (catalogo, caixa, vitrine, publico, privado, equipe) and `_para`
 * are enforced only by the real server, so a test here never proves "a visitor cannot read this". What it does
 * give you: who is signed in (`banco.entrar`) and a read/write that FAILS (`banco.falhar`), to test that the app
 * shows the error instead of treating a failed read as an empty list.
 */
export const banco = {
  colecao: (nome: string): Item[] => [...(colecoes.get(nome) ?? [])],
  preencher: (nome: string, itens: Record<string, unknown>[]): void => {
    colecoes.set(nome, itens.map((i) => ({ ...i, id: String(i.id ?? novoId()), _criado: ++relogio, _atualizado: relogio })))
  },
  /** Turns the app's sign-in on with nobody signed in: `_login` answers `codemago`, `_me` answers `usuario: null`. */
  ligarLogin: (): void => {
    loginLigado = true
  },
  /** Signs someone in (and turns sign-in on): `/_api/d/_me` answers this user. `admin: true` = the owner or the team. */
  entrar: (u: { email: string; nome?: string; admin?: boolean }): void => {
    loginLigado = true
    quem = { email: u.email, nome: u.nome ?? '', foto: '', admin: u.admin === true }
  },
  sair: (): void => {
    quem = null
  },
  /** Every request to this collection answers `status` (401, 403, 500…) until `banco.limpar()`. */
  falhar: (colecao: string, status: number): void => {
    falhas.set(colecao, status)
  },
  /** Empties the database, signs out and removes the failures (runs before every test). */
  limpar: (): void => {
    colecoes.clear()
    falhas.clear()
    quem = null
    loginLigado = false
  },
}

function novoId(): string {
  return 'i' + (++seq).toString(36).padStart(6, '0')
}

function resposta(corpo: unknown, status = 200): Response {
  return new Response(JSON.stringify(corpo), { status, headers: { 'Content-Type': 'application/json' } })
}

async function lerCorpo(init?: RequestInit): Promise<Record<string, unknown> | null> {
  if (init?.body == null) return null
  try {
    const v = JSON.parse(String(init.body))
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null
  } catch {
    return null
  }
}

async function bancoFalso(url: URL, init?: RequestInit): Promise<Response> {
  const metodo = (init?.method ?? 'GET').toUpperCase()
  const [nome, id] = url.pathname.replace(/^.*\/_api\/d\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)
  if (nome === '_login') return resposta({ ok: true, login: loginLigado ? { provedor: 'codemago', id: 'codemago' } : null })
  if (nome === '_me') return resposta({ ok: true, usuario: quem })
  if (nome === '_auth') {
    if (id === 'sair') quem = null
    return resposta({ ok: true })
  }
  if (!nome) return resposta({ ok: false, erro: 'campo' }, 422)
  const falha = falhas.get(nome)
  if (falha !== undefined) return resposta({ ok: false, erro: falha === 401 ? 'login' : falha === 403 ? 'modo' : 'falha' }, falha)
  const lista = colecoes.get(nome) ?? []
  colecoes.set(nome, lista)
  if (metodo === 'GET' && !id) {
    const limite = Math.min(200, Math.max(1, Number(url.searchParams.get('limite') || 50)))
    let ordem = [...lista].sort((a, b) => a._criado - b._criado)
    if (url.searchParams.get('desc') === '1') ordem.reverse()
    const depois = url.searchParams.get('depois')
    if (depois) ordem = ordem.slice(ordem.findIndex((i) => i.id === depois) + 1)
    const pag = ordem.slice(0, limite)
    return resposta({ ok: true, itens: pag, proximo: ordem.length > limite ? pag[pag.length - 1].id : null })
  }
  const k = id ? lista.findIndex((i) => i.id === id) : -1
  if (metodo === 'GET') return k < 0 ? resposta({ ok: false, erro: 'nao_encontrado' }, 404) : resposta({ ok: true, item: lista[k] })
  if (metodo === 'DELETE') {
    if (k >= 0) lista.splice(k, 1)
    return resposta({ ok: true })
  }
  const corpo = await lerCorpo(init)
  if (!corpo) return resposta({ ok: false, erro: 'corpo' }, 400)
  delete corpo.id
  delete corpo._criado
  delete corpo._atualizado
  const t = ++relogio
  if (metodo === 'POST') {
    const item: Item = { ...corpo, id: novoId(), _criado: t, _atualizado: t }
    lista.push(item)
    return resposta({ ok: true, item }, 201)
  }
  if (!id) return resposta({ ok: false, erro: 'campo' }, 422)
  if (metodo === 'PATCH' && k < 0) return resposta({ ok: false, erro: 'nao_encontrado' }, 404)
  const base = metodo === 'PATCH' ? lista[k] : { id, _criado: k >= 0 ? lista[k]._criado : t }
  const item: Item = { ...base, ...corpo, id, _criado: k >= 0 ? lista[k]._criado : t, _atualizado: t } as Item
  if (k >= 0) lista[k] = item
  else lista.push(item)
  return resposta({ ok: true, item })
}

const fetchOriginal = globalThis.fetch?.bind(globalThis)
globalThis.fetch = (async (entrada: RequestInfo | URL, init?: RequestInit) => {
  const bruto = typeof entrada === 'string' ? entrada : entrada instanceof URL ? entrada.href : entrada.url
  const url = new URL(bruto, 'http://localhost/')
  if (url.pathname.includes('/_api/d/')) return bancoFalso(url, init)
  if (url.pathname.includes('/_api/c/')) return resposta({ ok: false, erro: 'conexao', detalhe: 'no connections in tests' }, 503)
  if (url.hostname === 'localhost' || !fetchOriginal) return resposta({ ok: false, erro: 'nao_encontrado' }, 404)
  return Promise.reject(new TypeError('network is off in tests: ' + url.href))
}) as typeof fetch

// ── what jsdom does not implement
if (typeof window !== 'undefined') {
  if (typeof window.matchMedia !== 'function') {
    window.matchMedia = (query: string) => ({
      matches: false, media: query, onchange: null,
      addListener: () => {}, removeListener: () => {},
      addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => false,
    }) as MediaQueryList
  }
  class Observador {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
    takeRecords(): [] { return [] }
  }
  const w = window as unknown as Record<string, unknown>
  w.ResizeObserver ??= Observador
  w.IntersectionObserver ??= Observador
  window.scrollTo = () => {}
  Element.prototype.scrollIntoView ??= function () {}
  Element.prototype.scrollTo ??= function () {}
  HTMLCanvasElement.prototype.getContext = (() => null) as unknown as HTMLCanvasElement['getContext']
  URL.createObjectURL ??= () => 'blob:teste'
  URL.revokeObjectURL ??= () => {}
}

beforeEach(() => {
  banco.limpar()
  try {
    localStorage.clear()
  } catch {
    // storage blocked: nothing to clear
  }
  document.documentElement.className = ''
})

afterEach(() => cleanup())
