import { ArrowDown, ArrowRight, Check, GraduationCap, MessageCircle, Smartphone, Store, Truck } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { abrirWhatsApp } from "./contacto";

const ENTRADAS = [
  { icono: MessageCircle, texto: "WhatsApp" },
  { icono: Smartphone, texto: "Una app o un formulario" },
  { icono: Store, texto: "El mostrador o la oficina" },
];

const RESULTADOS = ["Queda registrado una sola vez", "Se factura y se cobra a tiempo", "Ves todo en un mismo lugar"];

// Ejemplos del mismo esquema en rubros distintos, tomados de sistemas que ya hicimos.
const EJEMPLOS = [
  { icono: Store, rubro: "Comercio", linea: "Cargás el pedido: se factura en ARCA y se descuenta el stock." },
  { icono: Truck, rubro: "Transporte", linea: "Cargás el viaje: queda listo para facturar, con su chofer y su costo." },
  { icono: GraduationCap, rubro: "Cursos", linea: "El alumno se inscribe: entra a la plataforma y su pago queda registrado." },
];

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
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Entra el dato</p>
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
            <p className="mt-2 text-capasso-muted">Hecho a la medida de tu empresa</p>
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

        {/* El mismo esquema, en distintos rubros */}
        <div className="reveal mt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/50">Por ejemplo</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {EJEMPLOS.map(({ icono: Icono, rubro, linea }) => (
              <div key={rubro} className="rounded-2xl border border-white/10 p-6">
                <p className="flex items-center gap-3 font-semibold text-capasso-primary">
                  <Icono className="h-5 w-5" strokeWidth={1.8} />
                  {rubro}
                </p>
                <p className="mt-3 text-lg text-white/80">{linea}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-16 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-lg text-capasso-muted md:text-xl">
            Sea cual sea tu rubro, el sistema se hace a la medida de cómo ya trabaja tu equipo.
          </p>
          <button
            type="button"
            onClick={() => abrirWhatsApp("solucion", "Hola CapassoTech, quiero ver cómo quedaría un sistema para mi empresa")}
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
