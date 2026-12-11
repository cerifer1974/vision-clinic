/**
 * Conteúdo institucional da Vision Clinic — fonte única de verdade da home.
 *
 * REGRA: nada aqui é inventado. Todo valor veio do site atual, do Instagram
 * ou do perfil no Google. Campos marcados como `confirmar: true` são
 * PROVISÓRIOS e precisam de confirmação do proprietário antes da versão final.
 */

export const CONTATO = {
  whatsappNumero: '5535998241103',
  whatsappExibicao: '(35) 99824-1103',
  telefoneHref: 'tel:+553534230107',
  telefoneExibicao: '(35) 3423-0107',
  email: 'eyeclinic2000@hotmail.com',
  endereco:
    'Av. Cel. Alfredo Custódio de Paula, 206 – Pouso Alegre/MG – CEP 37553-068',
  enderecoCurto: 'Av. Cel. Alfredo Custódio de Paula, 206 – Centro, Pouso Alegre/MG',
  mapsPerfil: 'https://maps.app.goo.gl/KLJDqoLxw7A7rm5w6',
  mapsEmbed: `https://www.google.com/maps?q=${encodeURIComponent(
    'Av. Cel. Alfredo Custódio de Paula, 206, Pouso Alegre - MG',
  )}&output=embed`,
  instagram: 'https://www.instagram.com/visionclinicpousoalegre/',
  instagramArroba: '@visionclinicpousoalegre',
  siteAtual: 'https://visionclinic-pa.com/',
  horario: 'Seg. a sex. · 8h às 19h30',
} as const

const MSG_AGENDAR = 'Olá! Quero agendar uma consulta na Vision Clinic.'
export const WA_GERAL = `https://wa.me/${CONTATO.whatsappNumero}?text=${encodeURIComponent(MSG_AGENDAR)}`
export function waSobre(assunto: string): string {
  return `https://wa.me/${CONTATO.whatsappNumero}?text=${encodeURIComponent(
    `Olá! Quero saber mais sobre ${assunto} na Vision Clinic.`,
  )}`
}

/** 1 — Indicadores institucionais (PROVISÓRIOS: confirmar com o proprietário). */
export const INDICADORES = {
  confirmar: true,
  nota: 'Números provisórios, sujeitos à confirmação do proprietário.',
  itens: [
    { valor: '140 mil', rotulo: 'consultas feitas', chave: 'consultas' },
    { valor: '36 mil', rotulo: 'pacientes atendidos', chave: 'pacientes' },
    { valor: '8,5 mil', rotulo: 'cirurgias realizadas', chave: 'cirurgias' },
  ],
} as const

/** 2 — Espaços de fotografia: troque só o `src` quando chegarem as oficiais. */
export type FotoSlot = {
  slot: string
  src: string
  alt: string
  width: number
  height: number
  situacao: 'real' | 'ilustrativa'
}

export const FOTOS: Record<string, FotoSlot> = {
  hero: {
    slot: 'consultorio-hero',
    src: 'img/hero-consultorio.webp',
    alt: 'Consultório oftalmológico moderno da Vision Clinic em Pouso Alegre',
    width: 1600,
    height: 900,
    situacao: 'ilustrativa',
  },
  medico: {
    slot: 'retrato-profissional',
    src: 'img/dr-antonio.webp',
    alt: 'Dr. Antônio Silas, oftalmologista da Vision Clinic em Pouso Alegre',
    width: 640,
    height: 800,
    situacao: 'ilustrativa',
  },
  recepcao: {
    slot: 'recepcao',
    src: 'img/recepção.jpg',
    alt: 'Recepção da Vision Clinic em Pouso Alegre',
    width: 800,
    height: 600,
    situacao: 'real',
  },
  fachada: {
    slot: 'fachada',
    src: 'anexos/fachada-clinica.jpg',
    alt: 'Fachada da Vision Clinic na Av. Cel. Alfredo Custódio de Paula, 206, Pouso Alegre',
    width: 408,
    height: 306,
    situacao: 'real',
  },
  equipamentos: {
    slot: 'equipamentos',
    src: 'img/equipamentos-1.webp',
    alt: 'Equipamentos oftalmológicos da Vision Clinic em Pouso Alegre',
    width: 800,
    height: 600,
    situacao: 'real',
  },
  consultorio: {
    slot: 'consultorio',
    src: 'img/consultório.jpg',
    alt: 'Consultório moderno da Vision Clinic em Pouso Alegre',
    width: 800,
    height: 600,
    situacao: 'real',
  },
}

/** 3 — Convênios e parcerias (sem logotipos; nomes sujeitos à confirmação). */
export const CONVENIOS = {
  confirmar: true,
  nota: 'Convênios e parcerias sujeitos à confirmação do proprietário. Logotipos não exibidos.',
  convenios: ['Unimed', 'Serpram', 'Particular'],
  parcerias: ['Hospital Day Nascimento', 'Eye Clinic de São Paulo'],
} as const

/** 4 — Avaliações do Google (nota e depoimentos aguardam dados verificados). */
export const AVALIACAO_GOOGLE = {
  confirmar: true,
  nota: 'Nota, quantidade de avaliações e depoimentos sujeitos a atualização com informações verificadas do perfil no Google.',
  notaValor: '4,9',
  quantidadeTexto: 'nota média das avaliações de pacientes no perfil da clínica',
  depoimentos: [
    {
      texto:
        'Me atendeu com extrema educação, me explicou detalhadamente meu problema e me apresentou sua opinião bem realista sobre meu caso, com prós e contras sobre a cirurgia. Recomendaria, um ótimo profissional.',
      autor: 'Paciente verificada – Doctoralia',
    },
    {
      texto:
        'Melhor médico que já conheci! Não troco de médico, pois confio no seu trabalho. Excelente médico de oftalmologia.',
      autor: 'Danilo Ventura – Doctoralia',
    },
  ],
} as const

/** 5 — Apresentação profissional (só o que está publicado; sem inventar). */
export const PROFISSIONAL = {
  confirmar: true,
  nomeExibicao: 'Dr. Antônio Silas',
  nomeCompleto: 'Dr. Antônio Silas Rios Junior',
  crm: 'CRM 33624-MG',
  rqe: 'RQE 21700',
  especialidade: 'Oftalmologista',
  responsavelTecnico: 'Diretor técnico: Dr. Antônio Silas Rios Junior',
  desde: 'Desde 2000 em Pouso Alegre',
} as const
