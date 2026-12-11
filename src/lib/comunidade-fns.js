import { api } from "@/api/client";

/**
 * Pessoas da comunidade que podem receber uma conversa.
 * Só devolve o apelido escolhido no perfil e dois interesses, nada de e-mail.
 */
export async function listarComunidade(meuId) {
  const perfis = await api.entities.PerfilUsuario.filter({}, { limit: 100 });

  return perfis
    .filter((p) => p.apelido?.trim() && p.created_by_id !== meuId)
    .map((p) => ({
      id: p.created_by_id,
      nome: p.apelido.trim(),
      interesses: (p.interesses || []).slice(0, 2),
    }));
}
