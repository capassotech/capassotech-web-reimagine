import { Blocks, Eye, Layers, Ruler } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { seguirCursor } from "./contacto";

const PROPUESTA = [
  {
    icono: Ruler,
    titulo: "Hecho a cómo ya trabajás",
    linea: "Primero entendemos cómo trabaja tu empresa hoy. El sistema se adapta a eso, no al revés.",
  },
  {
    icono: Layers,
    titulo: "Cualquier sistema, un solo equipo",
    linea: "Gestión, facturación, logística, ventas online, cursos, apps. Si tu empresa lo necesita, lo hacemos.",
  },
  {
    icono: Blocks,
    titulo: "Arrancamos con piezas que ya funcionan",
    linea: "Usamos sistemas propios ya probados, como Faktia para facturar en ARCA y Vialto para logística. Por eso llegás antes.",
  },
  {
    icono: Eye,
    titulo: "Ves avances desde el principio",
    linea: "Usás el sistema por partes, sin esperar meses, y sabés siempre en qué estamos.",
  },
];

const ValueSection = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="propuesta" ref={sectionRef} className="relative py-28 md:py-40">
      <div className="cx-content">
        <p className="cx-label reveal">Por qué CapassoTech</p>
        <h2 className="cx-display cx-title-lg reveal reveal-delay-1 mt-5 max-w-[16ch]">
          A tu medida. <span className="cx-gradient-text">Sin arrancar de cero.</span>
        </h2>

        <div className="mt-16 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PROPUESTA.map(({ icono: Icono, titulo, linea }, i) => (
            <article
              key={titulo}
              onPointerMove={seguirCursor}
              className={`cx-card reveal reveal-delay-${i + 1} flex min-h-[300px] flex-col justify-between gap-10 p-8`}
            >
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-capasso-primary/40 bg-capasso-primary/10 text-capasso-primary">
                  <Icono className="h-7 w-7" strokeWidth={1.6} />
                </span>
                <span className="font-mono text-sm font-bold text-white/30">0{i + 1}</span>
              </div>
              <div>
                <h3 className="cx-display text-[clamp(24px,2vw,32px)] font-bold leading-[1.1]">{titulo}</h3>
                <p className="mt-3 text-lg text-capasso-muted">{linea}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 flex flex-wrap items-center gap-6 text-white/50">
          <span className="text-sm font-semibold uppercase tracking-[0.14em]">Productos propios</span>
          <img src="/products/faktia.svg" alt="Faktia" className="h-8 w-auto" loading="lazy" />
          <img src="/logo-vialto.svg" alt="Vialto" className="h-8 w-auto" loading="lazy" />
        </div>
      </div>
    </section>
  );
};

export default ValueSection;
