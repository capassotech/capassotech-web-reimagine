import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";

const CLIENTES = [
  { nombre: "Andretich", logo: "/logos/andretich.jpg", url: "https://carlosandretich.com/" },
  { nombre: "INEE", logo: "/logos/inee.png", url: "https://ineeoficial.com/" },
  { nombre: "EPEFI", logo: "/logos/epefi.png", url: "https://epefi.com.ar/" },
  // Su logo es solo "EC": lleva el nombre debajo.
  { nombre: "efecapital", logo: "/logos/efecapital.png", url: "https://efecapital.com.ar/", texto: "EFECAPITAL" },
  { nombre: "Home Pisos Vinílicos", logo: "/logos/home-pisos-vinilicos.png", url: "https://homepisos.com.ar/" },
  { nombre: "ZYcris", logo: "/logos/zycris.png" },
  { nombre: "ABS Depot", logo: "/logos/abs-depot.png", url: "https://www.instagram.com/absdepot/" },
];

const ClientsSection = () => {
  const sectionRef = useReveal<HTMLElement>();
  return (
    <section id="casos-exito" ref={sectionRef} className="relative overflow-hidden py-24 md:py-32">
      <div className="cx-content">
        <div>
          <div>
            <h2 className="cx-display cx-title-lg reveal">
              <span className="cx-gradient-text">Clientes</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Logos en movimiento */}
      <div
        className="reveal group mt-16 overflow-hidden py-3"
        style={{
          maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee gap-5 group-hover:[animation-play-state:paused]">
          {[...CLIENTES, ...CLIENTES].map((c, i) => {
            const clase =
              "flex h-28 w-56 shrink-0 items-center justify-center rounded-2xl border border-[#e2e7ed] bg-[#fff] p-6 shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-[#b9c4d0] hover:shadow-[0_10px_30px_-14px_rgba(16,24,40,0.25)] md:h-32 md:w-72";
            const img = c.texto ? (
              <span className="flex h-full w-full flex-col items-center justify-center gap-1">
                <img src={c.logo} alt="" className="min-h-0 w-full flex-1 object-contain" loading="lazy" />
                <span className="font-display text-sm font-bold tracking-[0.2em] text-[#16191f]">{c.texto}</span>
              </span>
            ) : (
              <img src={c.logo} alt={c.nombre} className="max-h-full w-full object-contain" loading="lazy" />
            );
            return c.url ? (
              <a
                key={`${c.nombre}-${i}`}
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={clase}
                aria-hidden={i >= CLIENTES.length || undefined}
                tabIndex={i >= CLIENTES.length ? -1 : undefined}
                onClick={() => trackEvent("client_logo_click", { client: c.nombre })}
              >
                {img}
              </a>
            ) : (
              <div key={`${c.nombre}-${i}`} className={clase} aria-hidden={i >= CLIENTES.length || undefined}>
                {img}
              </div>
            );
          })}
        </div>
      </div>

      <div className="cx-content mt-12 flex flex-wrap gap-x-10 gap-y-4">
        <Link
          to="/portafolio"
          onClick={() => trackEvent("portfolio_click", { location: "home_clients" })}
          className="group inline-flex items-center gap-2 text-lg font-semibold text-[#13729f] transition-colors hover:text-[#16191f]"
        >
          Ver proyectos
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
        <Link
          to="/casos"
          onClick={() => trackEvent("case_click", { location: "home_clients" })}
          className="group inline-flex items-center gap-2 text-lg font-semibold text-[#13729f] transition-colors hover:text-[#16191f]"
        >
          Ver casos
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
};

export default ClientsSection;
