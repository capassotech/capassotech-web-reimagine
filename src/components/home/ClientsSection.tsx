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
    <section id="casos-exito" ref={sectionRef} className="relative border-b border-[#e2e7ed] py-20 md:py-24">
      <div className="cx-content">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="cx-label reveal">Clientes</p>
            <h2 className="cx-display cx-title-md reveal reveal-delay-1 mt-4">Empresas que confían en nosotros.</h2>
          </div>
          <Link
            to="/portafolio"
            onClick={() => trackEvent("portfolio_click", { location: "home_clients" })}
            className="reveal group inline-flex items-center gap-2 font-semibold text-[#13729f] hover:underline"
          >
            Ver proyectos
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <ul className="reveal reveal-delay-2 mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
          {CLIENTES.map((c) => {
            const img = c.texto ? (
              <span className="flex h-full w-full flex-col items-center justify-center gap-1">
                <img src={c.logo} alt="" className="min-h-0 w-full flex-1 object-contain" loading="lazy" />
                <span className="font-display text-xs font-bold tracking-[0.2em] text-[#16191f]">{c.texto}</span>
              </span>
            ) : (
              <img src={c.logo} alt={c.nombre} className="max-h-full w-full object-contain" loading="lazy" />
            );
            const clase =
              "flex h-24 items-center justify-center rounded-xl border border-[#e2e7ed] bg-[#fff] p-4 transition-shadow duration-300 hover:shadow-[0_6px_20px_rgba(22,25,31,0.08)]";
            return (
              <li key={c.nombre}>
                {c.url ? (
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={clase}
                    title={c.nombre}
                    onClick={() => trackEvent("client_logo_click", { client: c.nombre })}
                  >
                    {img}
                  </a>
                ) : (
                  <div className={clase} title={c.nombre}>
                    {img}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default ClientsSection;
