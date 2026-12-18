import { Link } from "react-router-dom";
import { ArrowUpRight, LayoutDashboard, Plug, Receipt, Smartphone } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import { seguirCursor } from "./contacto";

const SERVICIOS = [
  { icono: LayoutDashboard, titulo: "Sistemas de gestión", linea: "Ventas, stock y clientes en un solo lugar." },
  { icono: Receipt, titulo: "Facturación electrónica", linea: "Conectada con ARCA." },
  { icono: Smartphone, titulo: "Apps y webs", linea: "Para tus clientes o tu equipo." },
  { icono: Plug, titulo: "Integraciones", linea: "Mercado Libre, Mercado Pago y lo que ya usás." },
];

const WhatWeDo = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="servicios" ref={sectionRef} className="relative py-20 md:py-28">
      <div className="cx-content">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="cx-label reveal">Qué hacemos</p>
            <h2 className="cx-display cx-title-lg reveal reveal-delay-1 mt-5">
              Si lo necesitás, <span className="cx-gradient-text">lo hacemos.</span>
            </h2>
          </div>
          <Link
            to="/servicios"
            onClick={() => trackEvent("services_click", { location: "home" })}
            className="reveal reveal-delay-2 group inline-flex shrink-0 items-center gap-2 font-semibold text-[#13729f] hover:underline"
          >
            Ver servicios
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICIOS.map(({ icono: Icono, titulo, linea }, i) => (
            <article
              key={titulo}
              onPointerMove={seguirCursor}
              className={`cx-card reveal reveal-delay-${i + 1} flex min-h-[220px] flex-col justify-between p-8`}
            >
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eaf5fb] text-[#13729f]">
                  <Icono className="h-7 w-7" strokeWidth={1.6} />
                </span>
                
              </div>
              <div>
                <h3 className="cx-display text-[clamp(22px,1.8vw,26px)] font-bold leading-[1.05]">{titulo}</h3>
                <p className="mt-3 text-lg text-capasso-muted">{linea}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
