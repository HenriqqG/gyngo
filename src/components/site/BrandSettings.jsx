import { useRef, useState } from "react";
import { toast } from "sonner";
import { Upload, Trash2, ImageIcon } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import { useCollection } from "@/lib/data";
import { IDENTIDADE_EVENTO } from "@/components/layout/BrandLogo";

export default function BrandSettings() {
  const { items, loading, reload } = useCollection("Identidade", {}, { limit: 1 });
  const identidade = items[0];
  const [enviando, setEnviando] = useState(false);
  const inputRef = useRef(null);

  const salvarLogo = async (file) => {
    if (!file) return;
    setEnviando(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      const dados = { logo_url: file_url, logo_alt: `Logo do ${identidade?.nome_marca || "Gyngô"}` };
      if (identidade) await base44.entities.Identidade.update(identidade.id, dados);
      else await base44.entities.Identidade.create({ nome_marca: "gyngô", ...dados });
      toast.success("Logo atualizada.");
      reload();
      window.dispatchEvent(new Event(IDENTIDADE_EVENTO));
    } catch {
      toast.error("Não foi possível enviar a logo agora.");
    } finally {
      setEnviando(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removerLogo = async () => {
    try {
      await base44.entities.Identidade.update(identidade.id, { logo_url: "" });
      toast.success("Logo removida. Voltamos ao logotipo padrão.");
      reload();
      window.dispatchEvent(new Event(IDENTIDADE_EVENTO));
    } catch {
      toast.error("Não foi possível remover a logo agora.");
    }
  };

  return (
    <section className="mt-12" aria-labelledby="identidade">
      <h2 id="identidade" className="text-3xl">
        Identidade do projeto
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Envie a logo de vocês para que ela apareça no cabeçalho e no rodapé do Gyngô. Enquanto
        nenhuma logo for enviada, o app usa o logotipo oficial do Gyngô.
      </p>

      <div className="card-soft mt-5 flex flex-col gap-5 p-6 sm:flex-row sm:items-center">
        <div className="flex h-24 w-56 items-center justify-center rounded-2xl bg-secondary p-4">
          {identidade?.logo_url ? (
            <Image
              src={identidade.logo_url}
              alt={identidade.logo_alt || "Logo do projeto"}
              className="h-full w-full object-contain"
              fittingType="fit"
            />
          ) : (
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <ImageIcon className="h-4 w-4" aria-hidden="true" /> Sem logo enviada
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="fluid-pill cursor-pointer bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
            <Upload className="h-4 w-4" aria-hidden="true" />
            {enviando ? "Enviando…" : identidade?.logo_url ? "Trocar logo" : "Enviar logo"}
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/svg+xml,image/jpeg,image/webp"
              className="sr-only"
              disabled={enviando || loading}
              onChange={(e) => salvarLogo(e.target.files?.[0])}
            />
          </label>
          {identidade?.logo_url && (
            <button
              type="button"
              onClick={removerLogo}
              className="fluid-pill px-4 py-3 text-sm text-muted-foreground transition hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" /> Remover
            </button>
          )}
        </div>
      </div>
    </section>
  );
}