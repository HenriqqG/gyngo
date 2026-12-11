import { base44 } from "@/api/base44Client";

export function idDoOutro(conversa, meuId) {
  return (conversa?.participantes || []).find((id) => id !== meuId) || null;
}

export function nomeDoOutro(conversa, meuId) {
  const indice = (conversa?.participantes || []).findIndex((id) => id !== meuId);
  return conversa?.participantes_nomes?.[indice] || "Pessoa da comunidade";
}

export function iniciais(nome = "") {
  return nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();
}

export function horaCurta(iso) {
  if (!iso) return "";
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return "";
  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
  });
}

/** Reaproveita a conversa existente entre as duas pessoas ou abre uma nova. */
export async function abrirConversa({ meuId, meuNome, outroId, outroNome }) {
  const res = await base44.entities.Conversa.filter({ participantes: meuId }, { limit: 50 });
  const conversas = Array.isArray(res) ? res : res?.items || [];
  const existente = conversas.find((c) => (c.participantes || []).includes(outroId));
  if (existente) return existente;

  return base44.entities.Conversa.create({
    participantes: [meuId, outroId],
    participantes_nomes: [meuNome, outroNome],
    ultima_mensagem: "",
    ultimo_autor: "",
  });
}