import Header from "./Header";
import Footer from "./Footer";
import BottomNav from "./BottomNav";
import AccessibilityPanel from "@/components/a11y/AccessibilityPanel";

export default function AppShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-[4.5rem] lg:pb-0">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" className="flex-1">
        {children}
      </main>
      <Footer />
      <BottomNav />
      <AccessibilityPanel />
    </div>
  );
}