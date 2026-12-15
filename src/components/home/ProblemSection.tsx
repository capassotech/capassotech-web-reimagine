import { Clock, EyeOff, HandCoins, Sheet } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { seguirCursor } from "./contacto";

// El problema: empresas que cargan el mismo dato a mano en varios lados (planillas, WhatsApp, otros sistemas).
const PERDIDAS = [
  {
    icono: Clock,
    titulo: "Horas de administración",
    linea: "Tu equipo pasa los mismos datos de un lado a otro, todos los días.",
  },
  {
    icono: HandCoins,
    titulo: "Ventas que no se cobran",
    linea: "Algo que no se facturó o un cobro que nadie reclamó es plata que no entra.",
  },
  {
    icono: EyeOff,
    titulo: "Números en los que no confiás",
    linea: "Cada planilla dice algo distinto, y terminás decidiendo a ojo.",
  },
];

const ProblemSection = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="problema" ref={sectionRef} className="relative overflow-hidden py-28 md:py-40">
      <div className="cx-axis" aria-hidden="true" />

      <div className="cx-content relative">
        <p className="cx-label reveal">El problema</p>
        <h2 className="cx-display cx-title-lg reveal reveal-delay-1 mt-5 max-w-[15ch]">
          Lo que se pierde <span className="cx-gradient-text">todas las semanas.</span>
        </h2>
        <p className="reveal reveal-delay-2 mt-8 max-w-3xl text-lg leading-relaxed text-capasso-muted md:text-2xl md:leading-snug">
          Un pedido, un viaje o una inscripción entra por WhatsApp. Alguien lo pasa al Excel, después a otro sistema,
          y a fin de mes alguien revisa que todo coincida. Cada paso a mano es una oportunidad de error, y se repite
          todos los días.
        </p>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {PERDIDAS.map(({ icono: Icono, titulo, linea }, i) => (
            <article
              key={titulo}
              onPointerMove={seguirCursor}
              className={`cx-card reveal reveal-delay-${i + 1} flex flex-col gap-10 p-8`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/40 bg-red-400/10 text-red-300">
                <Icono className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="cx-display text-[clamp(24px,2vw,32px)] font-bold leading-[1.1]">{titulo}</h3>
                <p className="mt-3 text-lg text-capasso-muted">{linea}</p>
              </div>
            </article>
          ))}
        </div>

        {/* El parche con el que lo resuelven hoy */}
        <div className="reveal mt-5 flex flex-col gap-6 rounded-[28px] border border-dashed border-white/20 p-8 md:flex-row md:items-center md:gap-10 md:p-10">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-white/60">
            <Sheet className="h-7 w-7" strokeWidth={1.6} />
          </span>
          <div>
            <p className="cx-label text-white/50">El parche de hoy</p>
            <p className="mt-3 text-xl font-medium leading-snug text-white md:text-2xl">
              Una planilla, un grupo de WhatsApp o un sistema enlatado que se usa a medias, y alguien que controla todo a
              fin de mes. Funciona hasta que esa persona falta, se equivoca o la empresa crece.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
