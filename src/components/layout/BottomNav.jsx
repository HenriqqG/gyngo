import { Link, useRouterState } from "@tanstack/react-router";
import { MapPin, CalendarDays, Users, MessageCircle, User } from "lucide-react";

const TABS = [
  { to: "/locais", label: "Locais", Icon: MapPin },
  { to: "/agenda", label: "Agenda", Icon: CalendarDays },
  { to: "/mural", label: "Mural", Icon: Users },
  { to: "/conversas", label: "Conversas", Icon: MessageCircle },
  { to: "/minha-area", label: "Minha área", Icon: User },
];

export default function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav
      aria-label="Navegação do aplicativo"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border/70 bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {TABS.map(({ to, label, Icon }) => {
          const ativo = pathname === to || pathname.startsWith(`${to}/`);
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                aria-current={ativo ? "page" : undefined}
                className={`flex flex-col items-center gap-1 rounded-2xl px-1 py-2.5 text-[0.6875rem] font-medium transition ${
                  ativo ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
                    ativo ? "bg-secondary" : "bg-transparent"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}