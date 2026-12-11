import { useEffect } from "react";
import { Image } from "@/components/ui/image";
import { useCollection } from "@/lib/data";
import LogotipoGyngo from "@/components/brand/LogotipoGyngo";

export const IDENTIDADE_EVENTO = "gyngo:identidade";

/**
 * Marca do projeto: usa a logo enviada em Minha área quando existe,
 * e o logotipo oficial do Gyngô (versão positiva) quando não existe.
 */
export default function BrandLogo({ size = "md", onDark = false }) {
  const { items, reload } = useCollection("Identidade", {}, { limit: 1 });
  const identidade = items[0];

  // Reflete na hora quando a logo é trocada em Minha área
  useEffect(() => {
    const aoMudar = () => reload();
    window.addEventListener(IDENTIDADE_EVENTO, aoMudar);
    return () => window.removeEventListener(IDENTIDADE_EVENTO, aoMudar);
  }, [reload]);

  const altura =
    size === "xl"
      ? "h-12 sm:h-16"
      : size === "lg"
        ? "h-16"
        : size === "sm"
          ? "h-7"
          : "h-9";

  if (identidade?.logo_url) {
    const logo = (
      <Image
        src={identidade.logo_url}
        alt={identidade.logo_alt || `${identidade.nome_marca || "Gyngô"}, página inicial`}
        className={`${altura} w-auto object-contain`}
        fittingType="fit"
      />
    );
    return onDark ? (
      <span className="inline-flex items-center rounded-2xl bg-background px-3 py-2">{logo}</span>
    ) : (
      logo
    );
  }

  return (
    <LogotipoGyngo
      className={`${altura} ${onDark ? "text-primary-foreground" : "text-primary"}`}
    />
  );
}