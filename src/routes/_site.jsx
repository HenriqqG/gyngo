import { createFileRoute, Outlet } from "@tanstack/react-router";
import AppShell from "@/components/layout/AppShell";
import PerfilGate from "@/components/site/PerfilGate";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <AppShell>
      <PerfilGate>
        <Outlet />
      </PerfilGate>
    </AppShell>
  );
}