import { createServerFn } from "@tanstack/react-start";
import { requireUser } from "@/lib/auth-middleware";

/**
 * Pessoas da comunidade que podem receber uma conversa.
 * Só devolve o apelido escolhido no perfil e dois interesses, nada de e-mail.
 */
export const listarComunidade = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const base = context.getBase44().asServiceRole;
    const res = await base.entities.PerfilUsuario.filter({}, { limit: 100 });
    const perfis = Array.isArray(res) ? res : res?.items || [];

    return perfis
      .filter((p) => p.apelido?.trim() && p.created_by_id !== context.user.id)
      .map((p) => ({
        id: p.created_by_id,
        nome: p.apelido.trim(),
        interesses: (p.interesses || []).slice(0, 2),
      }));
  });