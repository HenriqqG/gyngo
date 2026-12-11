/**
 * Separador em onda entre seções de fundos diferentes.
 * Fica no fim da seção anterior e é preenchido com a cor da próxima.
 * Uso: <Wave className="text-secondary" /> antes de uma seção bg-secondary.
 */
const CAMINHOS = [
  "M0,64 C240,16 480,8 720,40 C960,72 1200,88 1440,44 L1440,120 L0,120 Z",
  "M0,40 C260,88 520,96 760,56 C1000,16 1240,24 1440,72 L1440,120 L0,120 Z",
];

export default function Wave({ variant = 0, className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none -mb-px w-full ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="block h-[clamp(40px,6vw,110px)] w-full fill-current"
      >
        <path d={CAMINHOS[variant % CAMINHOS.length]} />
      </svg>
    </div>
  );
}