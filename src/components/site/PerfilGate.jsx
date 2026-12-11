import { useEffect, useState } from "react";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

const ADIADO = "gyngo-perfil-adiado";

/**
 * Depois de entrar, convida uma vez para a personalização do perfil.
 * Nada é obrigatório: quem clica em "Continuar sem preencher" não é mais convidado.
 */
export default function PerfilGate({ children }) {
  const { user, isAuthenticated, isLoadingAuth } = useAuth();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [checado, setChecado] = useState(false);

  useEffect(() => {
    if (isLoadingAuth || checado) return;
    // Espera a sessão resolver: visitante anônimo não é convidado.
    if (!isAuthenticated || !user?.id) return;
    if (pathname === "/perfil" || window.localStorage.getItem(ADIADO) === "1") {
      setChecado(true);
      return;
    }

    let ativo = true;
    base44.entities.PerfilUsuario.filter({ created_by_id: user.id }, { limit: 1 })
      .then((pagina) => {
        const itens = pagina?.items ?? pagina ?? [];
        if (ativo && itens.length === 0) navigate({ to: "/perfil" });
      })
      .catch(() => {})
      .finally(() => {
        if (ativo) setChecado(true);
      });

    return () => {
      ativo = false;
    };
  }, [isAuthenticated, isLoadingAuth, user?.id, pathname, checado, navigate]);

  return children;
}