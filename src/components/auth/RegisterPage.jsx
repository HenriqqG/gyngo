import { Lock, Mail, User, UserPlus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { api } from "@/api/client";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthError, AuthLink, SubmitButton } from "@/components/auth/parts";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/AuthContext";
import { safeReturnTo } from "@/lib/authReturnTo";

/**
 * The /register page. A conta é criada neste navegador e a pessoa já entra com ela.
 * Para a demonstração há sempre um caminho que vai direto à personalização.
 */
export function RegisterPage() {
  const returnTo = safeReturnTo();
  const navigate = useNavigate();
  const { refresh } = useAuth();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Demonstração: entra com a conta de visitante deste navegador e segue para a personalização.
  async function irParaPersonalizacao() {
    setError("");
    setBusy(true);
    try {
      await api.auth.entrarComoVisitante();
      await refresh();
      navigate({ to: "/perfil" });
    } catch (err) {
      setError(err.message || "Não foi possível entrar agora.");
      setBusy(false);
    }
  }

  async function register(e) {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("As senhas não são iguais.");
      return;
    }
    setBusy(true);
    try {
      await api.auth.register({ email, password, full_name: nome });
      await refresh();
      navigate({ to: returnTo === "/" ? "/perfil" : returnTo });
    } catch (err) {
      setError(err.message || "Não foi possível criar a conta.");
      setBusy(false);
    }
  }

  return (
    <AuthLayout icon={UserPlus} title="Crie sua conta" subtitle="Um perfil para o Gyngô se adaptar a você">
      <AuthError>{error}</AuthError>
      <form onSubmit={register} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="register-nome">Nome</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-nome" type="text" autoComplete="name" autoFocus placeholder="Como quer ser chamado" value={nome} onChange={(e) => setNome(e.target.value)} className="h-12 pl-10" disabled={busy} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-email">E-mail</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-email" type="email" autoComplete="email" placeholder="voce@email.com" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 pl-10" disabled={busy} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-password">Senha</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-password" type="password" autoComplete="new-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="h-12 pl-10" disabled={busy} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-confirm">Confirmar senha</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input id="register-confirm" type="password" autoComplete="new-password" placeholder="••••••••" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="h-12 pl-10" disabled={busy} required />
          </div>
        </div>
        <SubmitButton busy={busy} busyLabel="Criando conta…">
          Criar conta
        </SubmitButton>
      </form>
      <button
        type="button"
        onClick={irParaPersonalizacao}
        disabled={busy}
        className="mt-3 w-full rounded-full border border-primary/25 px-4 py-3 text-sm font-medium transition hover:bg-secondary"
      >
        Continuar para personalização (demonstração)
      </button>
      <p className="mt-5 rounded-2xl bg-secondary/70 px-4 py-3 text-xs text-muted-foreground">
        Esta é uma demonstração: a conta fica guardada só neste navegador, e você pode seguir para a
        personalização sem preencher e-mail e senha. Todos os dados são opcionais e podem ser
        mudados a qualquer momento.
      </p>
      <p className="mt-5 text-center text-sm text-muted-foreground">
        Já tem uma conta?{" "}
        <AuthLink to="/login" returnTo={returnTo}>
          Entrar
        </AuthLink>
      </p>
    </AuthLayout>
  );
}
