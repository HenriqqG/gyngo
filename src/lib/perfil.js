import { CATEGORIAS, REGIOES } from "@/lib/labels";

/** Avisa o app que o perfil de visita foi criado ou alterado. */
export const PERFIL_EVENTO = "gyngo:perfil";

/** Necessidades de acesso e os itens da ficha de acessibilidade que cada uma exige. */
export const NECESSIDADES = [
  { id: "cadeira_rodas", label: "Uso cadeira de rodas", campos: ["ac_rampa", "ac_banheiro"] },
  { id: "mobilidade_reduzida", label: "Mobilidade reduzida", campos: ["ac_rampa"] },
  { id: "baixa_visao", label: "Baixa visão", campos: ["ac_piso_tatil", "ac_braille"] },
  { id: "pessoa_cega", label: "Pessoa cega", campos: ["ac_braille", "ac_audiodescricao"] },
  { id: "libras", label: "Preciso de Libras", campos: ["ac_libras"] },
  { id: "audiodescricao", label: "Preciso de audiodescrição", campos: ["ac_audiodescricao"] },
  { id: "baixo_estimulo", label: "Ambiente de baixo estímulo", campos: ["ac_baixo_estimulo"] },
  { id: "cao_guia", label: "Ando com cão-guia", campos: ["ac_cao_guia"] },
  { id: "acompanhamento", label: "Preciso de acompanhamento", campos: ["ac_acompanhamento"] },
];

export const INTERESSES = CATEGORIAS.map((c) => c.label);
export const REGIOES_PERFIL = REGIOES;

/** Línguas que a pessoa pode declarar, incluindo Libras. */
export const LINGUAS = [
  "Português",
  "Inglês",
  "Espanhol",
  "Libras",
  "Francês",
  "Alemão",
  "Italiano",
  "Outra",
];

export function rotuloNecessidade(id) {
  return NECESSIDADES.find((n) => n.id === id)?.label || id;
}

/** Um local atende ao perfil quando todos os itens exigidos estão marcados como "sim". */
export function localAtende(local, acessibilidades = []) {
  const exigidos = [
    ...new Set(
      NECESSIDADES.filter((n) => acessibilidades.includes(n.id)).flatMap((n) => n.campos)
    ),
  ];
  if (exigidos.length === 0) return true;
  return exigidos.every((campo) => local[campo] === "sim");
}