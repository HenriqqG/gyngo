export const CATEGORY_LABELS = {
  museu: "Museu",
  teatro: "Teatro",
  centro_cultural: "Centro cultural",
  biblioteca: "Biblioteca",
  parque: "Parque",
  patrimonio: "Patrimônio",
  espaco_independente: "Espaço independente",
  galeria: "Galeria",
};

export const CATEGORIAS = Object.entries(CATEGORY_LABELS).map(([value, label]) => ({
  value,
  label,
}));

export const REGIOES = [
  "Setor Central",
  "Setor Oeste",
  "Setor Sul",
  "Setor Bueno",
  "Jardim Goiás",
  "Campinas",
  "Setor Universitário",
  "Setor Marista",
  "Setor Norte",
  "Setor Urias Magalhães",
  "Setor Sudoeste",
];

export const ACESSIBILIDADE_ITENS = [
  { key: "ac_rampa", label: "Rampa de acesso" },
  { key: "ac_elevador", label: "Elevador" },
  { key: "ac_piso_tatil", label: "Piso tátil" },
  { key: "ac_banheiro", label: "Banheiro adaptado" },
  { key: "ac_vaga", label: "Vaga reservada" },
  { key: "ac_braille", label: "Sinalização em Braille" },
  { key: "ac_libras", label: "Intérprete ou videoguia em Libras" },
  { key: "ac_audiodescricao", label: "Audiodescrição" },
  { key: "ac_acompanhamento", label: "Acompanhamento para pessoa com deficiência visual" },
  { key: "ac_cao_guia", label: "Espaço para cão-guia" },
  { key: "ac_baixo_estimulo", label: "Ambiente de baixo estímulo sensorial" },
  { key: "ac_sinalizacao", label: "Sinalização visual clara" },
];

export const STATUS_LABELS = {
  sim: "Sim",
  nao: "Não",
  parcial: "Parcialmente",
  sem_informacao: "Sem informação",
};

export const NIVEL_LABELS = {
  alta: "Alta acessibilidade",
  media: "Acessibilidade parcial",
  baixa: "Acessibilidade limitada",
  sem_informacao: "Sem informação",
};

export const NECESSIDADE_CATEGORIES = [
  { value: "acompanhamento", label: "Acompanhamento presencial" },
  { value: "libras_audiodescricao", label: "Libras e audiodescrição" },
  { value: "roteiro_sob_medida", label: "Roteiro sob medida" },
  { value: "visita_grupo", label: "Visita para grupos" },
  { value: "companhia", label: "Companhia para ir a um evento" },
];

export const NECESSIDADE_LABELS = Object.fromEntries(
  NECESSIDADE_CATEGORIES.map((c) => [c.value, c.label])
);

export const STATUS_NECESSIDADE_LABELS = {
  aberta: "Aberta",
  em_conversa: "Em conversa",
  atendida: "Atendida",
};

export const CONDICAO_LABELS = {
  gratuito: "Gratuito",
  voluntario: "Voluntário",
  pago: "Pago",
};

export function formatDate(iso, options = { day: "2-digit", month: "long" }) {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    ...options,
  });
}

export function formatDateShort(iso) {
  if (!iso) return "";
  return new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
  });
}

export function acessibilidadeResumo(local) {
  const itens = ACESSIBILIDADE_ITENS.filter((item) => local?.[item.key] === "sim");
  return itens.length;
}