import { ArrowDown, ArrowRight, Check, MessageCircle, ShoppingBag, Store } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { abrirWhatsApp } from "./contacto";

const ENTRADAS = [
  { icono: MessageCircle, texto: "WhatsApp" },
  { icono: Store, texto: "Mostrador" },
  { icono: ShoppingBag, texto: "Mercado Libre" },
];

const RESULTADOS = ["Se factura en ARCA", "Se descuenta el stock", "Ves qué falta cobrar"];

const Flecha = () => (
  <div className="flex items-center justify-center text-capasso-primary" aria-hidden="true">
    <ArrowDown className="h-8 w-8 lg:hidden" />
    <ArrowRight className="hidden h-8 w-8 lg:block" />
  </div>
);

const SolutionSection = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="solucion" ref={sectionRef} className="relative overflow-hidden bg-capasso-ink-2 py-28 md:py-40">
      <div className="cx-content">
        <p className="cx-label reveal">La solución</p>
        <h2 className="cx-display cx-title-lg reveal reveal-delay-1 mt-5 max-w-[16ch]">
          Lo cargás una vez. <span className="cx-gradient-text">El resto pasa solo.</span>
        </h2>

        {/* Esquema: entra el pedido, pasa por un solo sistema, sale todo hecho */}
        <div className="reveal reveal-delay-2 mt-16 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-8">
          <div className="rounded-[28px] border border-white/10 p-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Entra el pedido</p>
            <ul className="mt-5 space-y-3">
              {ENTRADAS.map(({ icono: Icono, texto }) => (
                <li key={texto} className="flex items-center gap-3 text-lg text-white/80">
                  <Icono className="h-5 w-5 text-white/50" strokeWidth={1.8} />
                  {texto}
                </li>
              ))}
            </ul>
          </div>

          <Flecha />

          <div className="rounded-[28px] border border-capasso-primary/60 bg-capasso-primary/10 p-7 text-center shadow-[0_0_60px_-12px_rgba(73,181,231,0.5)]">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-capasso-primary">Un solo sistema</p>
            <p className="cx-display mt-4 text-[clamp(26px,2.4vw,36px)] font-bold leading-tight">Lo cargás una vez</p>
            <p className="mt-2 text-capasso-muted">Hecho a la medida de tu comercio</p>
          </div>

          <Flecha />

          <ul className="space-y-3">
            {RESULTADOS.map((r) => (
              <li key={r} className="flex items-center gap-4 rounded-2xl border border-white/10 px-5 py-4 text-lg font-medium">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-capasso-primary/15 text-capasso-primary">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal mt-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-lg text-capasso-muted md:text-xl">
            Tus pedidos, tus facturas y tu stock en un mismo lugar. Tu equipo sigue vendiendo como siempre.
          </p>
          <button
            type="button"
            onClick={() => abrirWhatsApp("solucion", "Hola CapassoTech, quiero ver cómo quedaría el sistema para mi comercio")}
            className="cx-btn cx-btn-primary self-start md:self-auto"
          >
            Quiero ver cómo quedaría
            <ArrowRight className="cx-arrow h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
