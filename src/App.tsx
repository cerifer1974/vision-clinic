import { useEffect, useState } from 'react'
import {
  Eye, CalendarCheck, Phone, MessageCircle, MapPin, Clock, Star,
  Stethoscope, ChevronRight, Menu, X,
  Camera, Globe, Mail, Navigation, Award, ShieldCheck, Building2,
  Sun, Moon, ArrowUpRight, BadgeCheck, HeartPulse,
} from 'lucide-react'
import { getTheme, setTheme } from './lib/theme.ts'
import {
  CONTATO, WA_GERAL, waSobre, INDICADORES, FOTOS, CONVENIOS,
  AVALIACAO_GOOGLE, PROFISSIONAL,
} from './lib/conteudo.ts'

const MAPS_LINK = CONTATO.mapsPerfil
const INSTA_LINK = CONTATO.instagram
const SITE_LINK = CONTATO.siteAtual
const ENDERECO = CONTATO.endereco
const MAP_EMBED = CONTATO.mapsEmbed
const WA_LINK = WA_GERAL

const EXAMES = [
  'Refração Computadorizada',
  'Mapeamento de Retina',
  'Retinografia',
  'OCT (Tomografia de Coerência Óptica)',
  'Topografia Computadorizada da Córnea',
  'Tomografia de Córnea – Pentacam',
  'Paquimetria Ultrassônica',
  'Biometria Óptica (Argos)',
  'Biometria Ultrassônica',
  'Microscopia Especular da Córnea',
  'Campimetria Visual Computadorizada',
  'Angiofluoresceinografia',
  'Gonioscopia',
  'P.A.M. – Potencial de acuidade visual a laser',
  'Teste de Schirmer e Rosa Bengala',
  'Teste de Ishihara (senso cromático)',
  'Fotocoagulação da Retina com Laser de Argônio',
  'Yag Laser',
  'Adaptação de Lentes de Contato',
]

const CIRURGIAS = [
  { titulo: 'Catarata com facoemulsificador', desc: 'Técnica moderna, com recuperação rápida.' },
  { titulo: 'Cirurgia refrativa', desc: 'Para reduzir a dependência de óculos e lentes.' },
  { titulo: 'Transplante de córnea', desc: 'Alta complexidade com equipe especializada.' },
  { titulo: 'Cross linking para ceratocone', desc: 'Estabilização da progressão do ceratocone.' },
  { titulo: 'Anel de Ferrara', desc: 'Correção do ceratocone com implante intraestromal.' },
  { titulo: 'Pterígio (transplante de conjuntiva)', desc: 'Remoção com técnica de transplante.' },
  { titulo: 'Trabeculectomia e iridectomia', desc: 'Cirurgias para o glaucoma.' },
  { titulo: 'Aplicações intravítreas', desc: 'Antiangiogênicos para doenças da retina.' },
]

const DEPOIMENTOS = AVALIACAO_GOOGLE.depoimentos

const NAV = [
  { rotulo: 'A clínica', href: '#clinica' },
  { rotulo: 'Exames', href: '#exames' },
  { rotulo: 'Cirurgias', href: '#cirurgias' },
  { rotulo: 'Convênios', href: '#convenios' },
  { rotulo: 'Avaliações', href: '#avaliacoes' },
  { rotulo: 'Como chegar', href: '#localizacao' },
]

function ThemeToggle() {
  const [tema, setTema] = useState<'light' | 'dark'>(() => (getTheme() === 'dark' ? 'dark' : 'light'))
  useEffect(() => {
    setTheme(tema)
  }, [tema])
  return (
    <button
      type="button"
      onClick={() => setTema(tema === 'dark' ? 'light' : 'dark')}
      aria-label={tema === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'}
      className="flex h-11 w-11 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
    >
      {tema === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="min-h-dvh bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* Topo */}
      <header className="sticky top-0 z-40 border-b hairline bg-white/90 backdrop-blur-md dark:bg-slate-950/90">
        <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center gap-2 px-4">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <img src="anexos/image.png" alt="Logotipo da Vision Clinic — oftalmologia em Pouso Alegre" width={190} height={181} className="h-11 w-11 shrink-0 rounded-full bg-white object-cover ring-1 ring-slate-900/10" />
            <span className="min-w-0 leading-tight">
              <span className="font-display block truncate text-[19px] font-bold text-[#0B3B5B] dark:text-white">Vision Clinic</span>
              <span className="block truncate text-[13px] text-slate-500 dark:text-slate-400">{PROFISSIONAL.nomeExibicao} · Pouso Alegre</span>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Menu principal">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-3.5 py-2 text-[15px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-[#0B3B5B] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white">
                {item.rotulo}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1 lg:ml-3">
            <ThemeToggle />
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="hidden h-11 items-center gap-2 rounded-full bg-[#1A9BD6] px-5 text-[15px] font-semibold text-white shadow-[0_8px_20px_-8px_rgb(26_155_214/0.7)] transition hover:bg-[#1283b8] sm:inline-flex"
            >
              <CalendarCheck size={18} /> Agendar consulta
            </a>
            <button
              type="button"
              onClick={() => setMenuAberto(!menuAberto)}
              aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuAberto}
              className="flex h-11 w-11 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            >
              {menuAberto ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuAberto && (
          <nav className="border-t hairline bg-white px-4 pb-4 pt-2 dark:bg-slate-950 lg:hidden" aria-label="Menu móvel">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuAberto(false)}
                className="flex h-12 items-center justify-between rounded-xl px-3 text-[16px] font-medium text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {item.rotulo} <ChevronRight size={18} className="text-slate-400" />
              </a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-[#1A9BD6] text-[16px] font-semibold text-white"
            >
              <CalendarCheck size={20} /> Agendar consulta
            </a>
          </nav>
        )}
      </header>

      <main>
        {/* HERO — editorial com arco e prova social */}
        <section id="inicio" className="relative overflow-hidden bg-[#F6FAFD] dark:bg-slate-950">
          <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#1A9BD6]/10 blur-3xl dark:bg-sky-500/10" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 pb-14 pt-10 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pt-16">
            <div className="reveal">
              <p className="flex items-center gap-2 text-[15px] font-medium text-slate-500 dark:text-slate-400">
                <MapPin size={16} className="shrink-0 text-[#1A9BD6]" />
                Pouso Alegre · MG — cuidando de olhares desde 2000
              </p>
              <h1 className="font-display mt-4 max-w-[16ch] text-[40px] font-bold leading-[1.05] text-[#0B3B5B] dark:text-white md:text-[56px]">
                Sua visão cuidada em Pouso Alegre por quem entende de olhar
              </h1>
              <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-slate-600 dark:text-slate-300">
                Consultas, exames e cirurgias oftalmológicas com o {PROFISSIONAL.nomeExibicao} e equipe —
                tecnologia de ponta e atendimento humano no centro de Pouso Alegre.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-[#1A9BD6] px-7 text-[16px] font-semibold text-white shadow-[0_12px_28px_-10px_rgb(26_155_214/0.8)] transition hover:bg-[#1283b8]"
                >
                  <MessageCircle size={20} /> Agendar pelo WhatsApp
                </a>
                <a
                  href={CONTATO.telefoneHref}
                  className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[16px] font-semibold text-[#0B3B5B] ring-1 ring-slate-900/10 transition hover:ring-[#1A9BD6]/50 dark:bg-slate-900 dark:text-white dark:ring-slate-700"
                >
                  <Phone size={19} /> {CONTATO.telefoneExibicao}
                </a>
              </div>
              <dl className="mt-9 grid grid-cols-3 divide-x divide-slate-900/10 dark:divide-white/10">
                {[
                  { valor: AVALIACAO_GOOGLE.notaValor, rotulo: 'nota no Google' },
                  { valor: INDICADORES.itens[0].valor, rotulo: INDICADORES.itens[0].rotulo },
                  { valor: INDICADORES.itens[2].valor, rotulo: INDICADORES.itens[2].rotulo },
                ].map((n) => (
                  <div key={n.rotulo} className="px-4 first:pl-0">
                    <dt className="sr-only">{n.rotulo}</dt>
                    <dd className="font-display text-[26px] font-bold leading-none text-[#0B3B5B] dark:text-white md:text-3xl">{n.valor}</dd>
                    <dd className="mt-1.5 text-[13px] leading-snug text-slate-500 dark:text-slate-400">{n.rotulo}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="reveal relative mx-auto w-full max-w-[440px]">
              <div className="overflow-hidden rounded-b-[28px] rounded-t-[999px] ring-1 ring-slate-900/10 dark:ring-white/15">
                <img
                  src={FOTOS.hero.src}
                  alt={FOTOS.hero.alt}
                  width={FOTOS.hero.width}
                  height={FOTOS.hero.height}
                  fetchPriority="high"
                  decoding="async"
                  data-foto-slot={FOTOS.hero.slot}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 flex w-[92%] max-w-[360px] -translate-x-1/2 items-center gap-3 rounded-2xl border border-slate-900/5 bg-white/95 p-4 shadow-[0_20px_45px_-18px_rgb(11_59_91/0.45)] backdrop-blur dark:border-white/10 dark:bg-slate-900/95">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F5FC] text-[#0B3B5B] dark:bg-sky-500/15 dark:text-sky-300">
                  <Award size={22} />
                </span>
                <p className="text-[14px] leading-snug text-slate-600 dark:text-slate-300">
                  <strong className="font-display block text-[17px] text-[#0B3B5B] dark:text-white">{PROFISSIONAL.nomeExibicao}</strong>
                  {PROFISSIONAL.crm} · {PROFISSIONAL.rqe}
                </p>
              </div>
            </div>
          </div>
          <div className="relative border-t hairline bg-white/70 dark:bg-slate-900/60">
            <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3.5 text-[14px] text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </span>
                <strong>{AVALIACAO_GOOGLE.notaValor} no Google</strong>
              </span>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck size={15} className="text-[#1A9BD6]" /> {CONVENIOS.convenios.join(' · ')}</span>
              <span className="inline-flex items-center gap-1.5"><Clock size={15} className="text-[#1A9BD6]" /> {CONTATO.horario}</span>
            </div>
          </div>
        </section>

        {/* SOBRE */}
        <section id="clinica" className="scroll-mt-20">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-[0.9fr_1.1fr] md:items-center md:py-20">
            <div className="reveal relative">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[28px] border-2 border-[#1A9BD6]/25" aria-hidden="true" />
              <img
                src={FOTOS.medico.src}
                alt={FOTOS.medico.alt}
                width={FOTOS.medico.width}
                height={FOTOS.medico.height}
                loading="lazy"
                decoding="async"
                data-foto-slot={FOTOS.medico.slot}
                className="relative aspect-[4/5] w-full rounded-[28px] object-cover shadow-xl"
              />
              <p className="absolute bottom-5 left-5 rounded-full bg-[#0B3B5B]/95 px-4 py-2 text-[13px] font-semibold text-white backdrop-blur">
                {PROFISSIONAL.desde}
              </p>
            </div>
            <div className="reveal">
              <p className="kicker-line">A clínica</p>
              <h2 className="font-display mt-3 max-w-[20ch] text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">
                {PROFISSIONAL.nomeCompleto}
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-[15px] font-medium text-slate-500 dark:text-slate-400">
                <BadgeCheck size={17} className="text-[#1A9BD6]" /> {PROFISSIONAL.crm} · {PROFISSIONAL.rqe} · {PROFISSIONAL.especialidade}
              </p>
              <div className="mt-5 space-y-4 text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  A Vision Clinic iniciou suas atividades em Pouso Alegre em 2000, com a chegada do {PROFISSIONAL.nomeExibicao}.
                  De lá para cá, foram aproximadamente <strong>140 mil consultas</strong>, <strong>36 mil pacientes</strong> e{' '}
                  <strong>8.500 cirurgias realizadas</strong>.
                </p>
                <p>
                  Hoje a clínica vive uma fase de expansão, com novos aparelhos, tecnologia de ponta e novos médicos
                  oftalmologistas — e mantém parceria para diagnósticos e cirurgias com o Hospital Day Nascimento
                  e a Eye Clinic de São Paulo.
                </p>
              </div>
              <dl className="mt-7 grid grid-cols-3 gap-3 rounded-[20px] bg-[#F6FAFD] p-5 ring-1 ring-slate-900/5 dark:bg-slate-900 dark:ring-white/10">
                {INDICADORES.itens.map((n) => (
                  <div key={n.chave} className="min-w-0 text-center">
                    <dt className="sr-only">{n.rotulo}</dt>
                    <dd className="font-display text-[22px] font-bold leading-none text-[#0B3B5B] dark:text-white md:text-2xl">{n.valor}</dd>
                    <dd className="mt-1.5 text-[12px] leading-snug text-slate-500 dark:text-slate-400">{n.rotulo}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-[12px] text-slate-400 dark:text-slate-500">* {INDICADORES.nota}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#0B3B5B] px-6 text-[15px] font-semibold text-white transition hover:bg-[#082c44]">
                  <MessageCircle size={18} /> Conversar com a equipe
                </a>
                <a href="#exames" className="inline-flex min-h-[50px] items-center gap-1.5 rounded-full px-6 text-[15px] font-semibold text-[#0B3B5B] ring-1 ring-slate-900/15 transition hover:ring-[#1A9BD6]/60 dark:text-white dark:ring-white/20">
                  Ver exames <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* EXAMES — índice editorial, sem grade de cartões iguais */}
        <section id="exames" className="scroll-mt-20 border-y hairline bg-[#F6FAFD] dark:bg-slate-900/50">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
            <div className="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="kicker-line">Cuidado completo</p>
                <h2 className="font-display mt-3 max-w-[22ch] text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">
                  Exames e diagnósticos feitos na própria clínica
                </h2>
                <p className="mt-3 max-w-[62ch] text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Lista conforme o site atual da clínica — do check-up de rotina aos exames de alta tecnologia.
                </p>
              </div>
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#1A9BD6] px-6 text-[15px] font-semibold text-white transition hover:bg-[#1283b8]">
                <MessageCircle size={18} /> Tirar dúvida no WhatsApp
              </a>
            </div>
            <div className="reveal mt-9 overflow-hidden rounded-[24px] bg-white ring-1 ring-slate-900/5 dark:bg-slate-950 dark:ring-white/10">
              <ul className="grid md:grid-cols-2">
                {EXAMES.map((exame, i) => (
                  <li
                    key={exame}
                    className={`flex items-baseline gap-3 px-5 py-3.5 text-[15px] md:px-7 ${i % 2 === 0 ? 'md:border-r hairline' : ''} border-b hairline last:border-b-0 md:[&:nth-last-child(2)]:border-b-0`}
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A9BD6]" aria-hidden="true" />
                    <span className="min-w-0 font-medium text-slate-700 dark:text-slate-200">{exame}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 bg-[#0B3B5B] p-6 text-white sm:flex-row sm:items-center md:px-7">
                <Stethoscope size={30} className="shrink-0 text-sky-300" strokeWidth={1.75} />
                <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-sky-50">
                  Não sabe qual exame você precisa? Chame no WhatsApp e a equipe orienta o melhor caminho para o seu caso.
                </p>
                <a href={WA_LINK} target="_blank" rel="noreferrer" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#0B3B5B] transition hover:bg-sky-50">
                  <MessageCircle size={18} /> Falar com a clínica
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CIRURGIAS — lista editorial com ação direta */}
        <section id="cirurgias" className="scroll-mt-20">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
            <div className="reveal max-w-[64ch]">
              <p className="kicker-line">Centro cirúrgico parceiro</p>
              <h2 className="font-display mt-3 text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">
                Especialistas em cirurgias oculares
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                Toque em uma cirurgia para perguntar sobre ela no WhatsApp — a mensagem já vai pronta.
              </p>
            </div>
            <ul className="reveal mt-8 divide-y hairline border-y hairline">
              {CIRURGIAS.map((c) => (
                <li key={c.titulo}>
                  <a
                    href={waSobre(c.titulo)}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 py-5 md:gap-6"
                    aria-label={`Perguntar sobre ${c.titulo} no WhatsApp`}
                  >
                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E8F5FC] text-[#0B3B5B] transition group-hover:bg-[#1A9BD6] group-hover:text-white dark:bg-sky-500/15 dark:text-sky-300 sm:flex">
                      <Eye size={22} strokeWidth={1.75} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-display block text-[19px] font-bold leading-snug text-[#0B3B5B] dark:text-white md:text-xl">{c.titulo}</span>
                      <span className="mt-0.5 block text-[15px] text-slate-500 dark:text-slate-400">{c.desc}</span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-slate-900/15 text-slate-400 transition group-hover:border-[#1A9BD6] group-hover:bg-[#1A9BD6] group-hover:text-white group-hover:ring-[#1A9BD6] dark:ring-white/20">
                      <ArrowUpRight size={19} />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* CONVÊNIOS E PARCERIAS — texto, sem logotipos */}
        <section id="convenios" className="scroll-mt-20 border-y hairline bg-[#F6FAFD] dark:bg-slate-900/50">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-16">
            <div className="reveal grid gap-8 md:grid-cols-[1fr_1fr] md:items-start">
              <div>
                <p className="kicker-line">Convênios e parcerias</p>
                <h2 className="font-display mt-3 text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">
                  Atendimento pelo seu convênio
                </h2>
                <p className="mt-3 max-w-[52ch] text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                  Confirmamos a cobertura do seu plano antes de agendar — chame no WhatsApp com a carteirinha em mãos.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5" aria-label="Convênios atendidos">
                  {CONVENIOS.convenios.map((c) => (
                    <span key={c} className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold text-[#0B3B5B] ring-1 ring-slate-900/10 dark:bg-slate-950 dark:text-white dark:ring-white/15">
                      <ShieldCheck size={17} className="text-[#1A9BD6]" /> {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-[24px] bg-white p-6 ring-1 ring-slate-900/5 dark:bg-slate-950 dark:ring-white/10 md:p-7">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-[#0B3B5B] dark:text-white">
                  <Building2 size={18} className="text-[#1A9BD6]" /> Parcerias para diagnósticos e cirurgias
                </p>
                <ul className="mt-4 space-y-2.5">
                  {CONVENIOS.parcerias.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[15px] text-slate-600 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1A9BD6]" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a href={waSobre('cobertura do meu convênio')} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#1A9BD6] px-6 text-[15px] font-semibold text-white transition hover:bg-[#1283b8]">
                  <MessageCircle size={18} /> Confirmar meu convênio
                </a>
                <p className="mt-3 text-[12px] leading-relaxed text-slate-400 dark:text-slate-500">* {CONVENIOS.nota}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ESTRUTURA — colagem editorial assimétrica */}
        <section aria-label="Estrutura da clínica Vision Clinic em Pouso Alegre" className="bg-[#0B3B5B] text-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
            <div className="reveal flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kicker-line !text-sky-300">A clínica por dentro</p>
                <h2 className="font-display mt-3 max-w-[20ch] text-[32px] font-bold leading-[1.12] md:text-4xl">Um espaço pensado para o seu conforto</h2>
              </div>
              <p className="max-w-[38ch] text-[15px] leading-relaxed text-sky-100/80">
                Recepção acolhedora, consultórios modernos e aparelhos novos em fase de expansão.
              </p>
            </div>
            <div className="reveal mt-9 grid gap-4 md:grid-cols-12">
              <figure className="overflow-hidden rounded-[24px] bg-white/5 ring-1 ring-white/15 md:col-span-7">
                <img src={FOTOS.recepcao.src} alt={FOTOS.recepcao.alt} width={FOTOS.recepcao.width} height={FOTOS.recepcao.height} loading="lazy" decoding="async" data-foto-slot={FOTOS.recepcao.slot} className="aspect-[16/10] w-full object-cover" />
                <figcaption className="flex items-baseline justify-between gap-3 p-5">
                  <span className="font-display text-lg font-bold">Recepção acolhedora</span>
                  <span className="text-sm text-sky-100/70">para você e sua família</span>
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-[24px] bg-white/5 ring-1 ring-white/15 md:col-span-5">
                <img src={FOTOS.fachada.src} alt={FOTOS.fachada.alt} width={FOTOS.fachada.width} height={FOTOS.fachada.height} loading="lazy" decoding="async" data-foto-slot={FOTOS.fachada.slot} className="aspect-[16/10] w-full object-cover md:aspect-[16/11]" />
                <figcaption className="flex items-baseline justify-between gap-3 p-5">
                  <span className="font-display text-lg font-bold">Fácil de chegar</span>
                  <span className="text-sm text-sky-100/70">no centro da cidade</span>
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-[24px] bg-white/5 ring-1 ring-white/15 md:col-span-5">
                <img src={FOTOS.equipamentos.src} alt={FOTOS.equipamentos.alt} width={FOTOS.equipamentos.width} height={FOTOS.equipamentos.height} loading="lazy" decoding="async" data-foto-slot={FOTOS.equipamentos.slot} className="aspect-[16/10] w-full object-cover md:aspect-[16/11]" />
                <figcaption className="flex items-baseline justify-between gap-3 p-5">
                  <span className="font-display text-lg font-bold">Tecnologia de ponta</span>
                  <span className="text-sm text-sky-100/70">aparelhos novos</span>
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-[24px] bg-white/5 ring-1 ring-white/15 md:col-span-7">
                <img src={FOTOS.consultorio.src} alt={FOTOS.consultorio.alt} width={FOTOS.consultorio.width} height={FOTOS.consultorio.height} loading="lazy" decoding="async" data-foto-slot={FOTOS.consultorio.slot} className="aspect-[16/10] w-full object-cover" />
                <figcaption className="flex items-baseline justify-between gap-3 p-5">
                  <span className="font-display text-lg font-bold">Consultórios modernos</span>
                  <span className="text-sm text-sky-100/70">calma e atenção aos detalhes</span>
                </figcaption>
              </figure>
            </div>
            <p className="mt-6 text-[13px] text-sky-100/60">Foto da fachada real da clínica — recepção, consultórios, equipamentos e retrato do profissional aguardam fotografias oficiais.</p>
          </div>
        </section>

        {/* AVALIAÇÕES — citação em destaque */}
        <section id="avaliacoes" className="scroll-mt-20">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:py-20">
            <div className="reveal grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
              <div>
                <p className="kicker-line">Quem confia, recomenda</p>
                <h2 className="font-display mt-3 text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">
                  O que dizem os pacientes em Pouso Alegre
                </h2>
                <blockquote className="mt-7 border-l-[3px] border-[#1A9BD6] pl-6">
                  <p className="font-display text-[21px] leading-[1.45] text-slate-700 dark:text-slate-200 md:text-[24px]">
                    “{DEPOIMENTOS[0].texto}”
                  </p>
                  <footer className="mt-4 text-[15px] font-semibold text-[#0B3B5B] dark:text-sky-300">{DEPOIMENTOS[0].autor}</footer>
                </blockquote>
                <blockquote className="mt-7 rounded-[20px] bg-[#F6FAFD] p-6 ring-1 ring-slate-900/5 dark:bg-slate-900 dark:ring-white/10">
                  <div className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">“{DEPOIMENTOS[1].texto}”</p>
                  <footer className="mt-3 text-sm font-semibold text-[#0B3B5B] dark:text-sky-300">{DEPOIMENTOS[1].autor}</footer>
                </blockquote>
              </div>
              <aside className="rounded-[24px] bg-[#0B3B5B] p-7 text-white md:sticky md:top-24" aria-label="Avaliação no Google">
                <p className="text-[15px] font-medium text-sky-200">Avaliação no Google</p>
                <p className="font-display mt-2 text-6xl font-bold leading-none">{AVALIACAO_GOOGLE.notaValor}</p>
                <div className="mt-3 flex gap-1" aria-label={`Nota ${AVALIACAO_GOOGLE.notaValor} de 5 no Google`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={20} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-sky-100/85">
                  {PROFISSIONAL.nomeCompleto} — {AVALIACAO_GOOGLE.quantidadeTexto}.
                </p>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-[#0B3B5B] transition hover:bg-sky-50"
                >
                  Ver perfil no Google <ChevronRight size={17} />
                </a>
                <p className="mt-4 text-[12px] leading-relaxed text-sky-100/60">* {AVALIACAO_GOOGLE.nota}</p>
              </aside>
            </div>
          </div>
        </section>

        {/* INSTAGRAM */}
        <section aria-label="Instagram da Vision Clinic" className="border-y hairline bg-[#F6FAFD] dark:bg-slate-900/50">
          <div className="reveal mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-12 sm:flex-row sm:items-center md:py-14">
            <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-[#0B3B5B] text-white">
              <Camera size={26} strokeWidth={1.75} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[24px] font-bold leading-tight text-[#0B3B5B] dark:text-white md:text-[28px]">Acompanhe a Vision no Instagram</h2>
              <p className="mt-1 text-[15px] text-slate-600 dark:text-slate-300">Dicas de saúde ocular, bastidores e novidades — <strong>{CONTATO.instagramArroba}</strong></p>
            </div>
            <a
              href={INSTA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-[#0B3B5B] px-6 text-[15px] font-semibold text-white transition hover:bg-[#082c44]"
            >
              <Camera size={18} /> Seguir perfil
            </a>
          </div>
        </section>

        {/* LOCALIZAÇÃO + CONTATO */}
        <section id="localizacao" className="scroll-mt-20">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
            <div className="reveal">
              <p className="kicker-line">Onde estamos</p>
              <h2 className="font-display mt-3 text-[32px] font-bold leading-[1.12] text-[#0B3B5B] dark:text-white md:text-4xl">No centro de Pouso Alegre</h2>
              <p className="mt-4 flex items-start gap-2.5 text-[16px] leading-relaxed text-slate-600 dark:text-slate-300">
                <MapPin size={20} className="mt-0.5 shrink-0 text-[#1A9BD6]" />
                <span>{ENDERECO}</span>
              </p>
              <div className="mt-5 overflow-hidden rounded-[24px] ring-1 ring-slate-900/10 dark:ring-white/15">
                <iframe
                  title="Mapa da Vision Clinic no centro de Pouso Alegre"
                  src={MAP_EMBED}
                  width="100%"
                  height="300"
                  loading="lazy"
                  className="block h-[300px] w-full border-0"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#0B3B5B] text-[15px] font-semibold text-white transition hover:bg-[#082c44]"
                >
                  <Navigation size={18} /> Como chegar
                </a>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#1A9BD6] text-[15px] font-semibold text-white transition hover:bg-[#1283b8]"
                >
                  <MessageCircle size={18} /> WhatsApp
                </a>
              </div>
            </div>
            <div className="reveal rounded-[28px] bg-[#0B3B5B] p-7 text-white md:p-9">
              <h3 className="font-display text-[26px] font-bold leading-tight">Agende sua consulta em Pouso Alegre</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-sky-100/85">
                Escolha o canal que preferir — a equipe responde em horário comercial, de segunda a sexta.
              </p>
              <ul className="mt-6 space-y-3">
                <li>
                  <a href={WA_LINK} target="_blank" rel="noreferrer" className="flex min-h-[60px] items-center gap-3.5 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 transition hover:bg-white/[0.12]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300"><MessageCircle size={20} /></span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{CONTATO.whatsappExibicao}</span>
                      <span className="block text-sm text-sky-100/70">WhatsApp — mensagem pronta ao abrir</span>
                    </span>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-sky-200/70" />
                  </a>
                </li>
                <li>
                  <a href={CONTATO.telefoneHref} className="flex min-h-[60px] items-center gap-3.5 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 transition hover:bg-white/[0.12]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-400/20 text-sky-200"><Phone size={20} /></span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{CONTATO.telefoneExibicao}</span>
                      <span className="block text-sm text-sky-100/70">Ligação em horário comercial</span>
                    </span>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-sky-200/70" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTATO.email}`} className="flex min-h-[60px] items-center gap-3.5 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/15 transition hover:bg-white/[0.12]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-400/20 text-violet-200"><Mail size={20} /></span>
                    <span className="min-w-0">
                      <span className="block break-words font-semibold">{CONTATO.email}</span>
                      <span className="block text-sm text-sky-100/70">E-mail da clínica</span>
                    </span>
                    <ArrowUpRight size={18} className="ml-auto shrink-0 text-sky-200/70" />
                  </a>
                </li>
              </ul>
              <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-white/[0.06] p-4 text-[14px] leading-relaxed text-sky-100/85 ring-1 ring-white/10">
                <HeartPulse size={19} className="mt-0.5 shrink-0 text-sky-300" />
                Traga óculos atuais, exames anteriores e carteirinha do convênio ({CONVENIOS.convenios.slice(0, 2).join(' · ')}).
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="bg-[#082c44] text-sky-100">
        <div className="mx-auto grid w-full max-w-6xl gap-9 px-4 py-12 md:grid-cols-[1.2fr_1fr_0.8fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <img src="anexos/image.png" alt="Logotipo da Vision Clinic — oftalmologia em Pouso Alegre" width={190} height={181} className="h-12 w-12 rounded-full bg-white object-cover" />
              <div className="leading-tight">
                <p className="font-display text-xl font-bold text-white">Vision Clinic</p>
                <p className="text-[13px] text-sky-100/70">Oftalmologia em Pouso Alegre desde 2000</p>
              </div>
            </div>
            <p className="mt-4 max-w-[40ch] text-[14px] leading-relaxed text-sky-100/75">
              {PROFISSIONAL.nomeCompleto} · {PROFISSIONAL.crm} · {PROFISSIONAL.rqe}.<br />
              Consultas, exames e cirurgias oftalmológicas no centro da cidade.
            </p>
          </div>
          <div className="min-w-0 text-[14px]">
            <p className="font-semibold text-white">Atendimento</p>
            <p className="mt-3 leading-relaxed text-sky-100/75">
              {CONTATO.horario}<br />
              {ENDERECO}<br />
              {CONTATO.telefoneExibicao} · {CONTATO.whatsappExibicao}
            </p>
          </div>
          <div className="min-w-0 text-[14px]">
            <p className="font-semibold text-white">A clínica</p>
            <div className="mt-3 flex flex-col gap-2.5">
              <a href={INSTA_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sky-100/75 transition hover:text-white"><Camera size={16} /> Instagram</a>
              <a href={SITE_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sky-100/75 transition hover:text-white"><Globe size={16} /> Site atual</a>
              <a href={MAPS_LINK} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sky-100/75 transition hover:text-white"><MapPin size={16} /> Perfil no Google</a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto w-full max-w-6xl px-4 py-4 text-[13px] text-sky-100/55">
            Conteúdo baseado no site atual, Instagram e perfil no Google da clínica. {PROFISSIONAL.responsavelTecnico}.
          </p>
        </div>
      </footer>

      {/* WhatsApp flutuante */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar pelo WhatsApp"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-[0_14px_30px_-10px_rgb(16_185_129/0.8)] transition hover:bg-emerald-600"
        style={{ animation: 'vc-float 4s ease-in-out infinite' }}
      >
        <MessageCircle size={26} />
      </a>
    </div>
  )
}
