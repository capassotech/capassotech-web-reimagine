import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { getYearsOfExperience, PROJECTS_DELIVERED } from "@/lib/experience";
import Contador from "./Contador";
import NetworkTexture from "./NetworkTexture";
import ParticleField from "./ParticleField";
import { trackEvent } from "@/lib/analytics";
import { abrirWhatsApp } from "./contacto";

// La cortina se abre en ~0,6 s: el texto entra apenas empieza a abrirse, para que título y botones
// se vean antes de 1 segundo.
const demora = (s: number) => ({ animationDelay: `${Math.max(0, s - 0.85)}s` });

const irAlFormulario = () => {
  trackEvent("cta_click", { location: "hero" });
  document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
};

const HomeHero = () => {
  const datos = [
    { valor: <Contador hasta={getYearsOfExperience()} sufijo="+" />, texto: "años desarrollando software" },
    { valor: <Contador hasta={PROJECTS_DELIVERED} sufijo="+" />, texto: "proyectos entregados" },
  ];

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-b border-[#e2e7ed] bg-[linear-gradient(180deg,#f4f7fa_0%,#ffffff_100%)]"
    >
      {/* Cortina de entrada: se abre desde el centro */}
      <div className="cx-veil cx-veil-l" aria-hidden="true" />
      <div className="cx-veil cx-veil-r" aria-hidden="true" />
      <div className="cx-trazo" aria-hidden="true" />

      <ParticleField />
      <NetworkTexture
        variant="network"
        seed={11}
        className="right-0 top-0 h-full w-[min(70%,1000px)] opacity-70"
        style={{
          maskImage: "radial-gradient(70% 70% at 70% 45%, #000 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(70% 70% at 70% 45%, #000 20%, transparent 75%)",
        }}
      />

      <div className="cx-content relative z-10 w-full pb-20 pt-36">
        <span className="cx-pill cx-rise" style={demora(0.9)}>
          <span className="cx-live" aria-hidden="true" />
          Desde Paraná para toda Argentina
        </span>

        <h1 className="cx-display cx-titular mt-8">
          <span className="cx-rise block whitespace-nowrap pb-[0.34em]" style={demora(1.05)}>
            Software{" "}
            <span className="cx-medida">
              a medida
              {/* Cinta métrica que sale del estuche y mide "a medida" */}
              <span className="cx-metro" aria-hidden="true">
                <span className="cx-metro-estuche" />
                <span className="cx-metro-cinta" />
                <span className="cx-metro-gancho" />
              </span>
            </span>
          </span>
          <span className="cx-rise block pb-[0.08em]" style={demora(1.2)}>para tu empresa</span>
        </h1>

        <p className="cx-rise mt-8 max-w-2xl text-lg leading-snug text-capasso-muted md:text-2xl" style={demora(1.4)}>
          Sistemas de gestión, facturación, apps y webs. Lo que necesites.
        </p>

        <div className="cx-rise mt-10 flex flex-wrap gap-4" style={demora(1.55)}>
          <button type="button" onClick={irAlFormulario} className="cx-btn cx-btn-primary">
            Contanos qué necesitás
            <ArrowRight className="cx-arrow h-5 w-5" />
          </button>
          <button type="button" onClick={() => abrirWhatsApp("hero_whatsapp")} className="cx-btn cx-btn-ghost">
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </button>
        </div>

        <p className="cx-rise mt-5 text-sm text-capasso-muted md:text-base" style={demora(1.6)}>
          Llamada de 15 min sin costo · Respondemos en menos de 1 día hábil
        </p>

        <dl className="cx-rise mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-[#e2e7ed] pt-10" style={demora(1.75)}>
          {datos.map((d) => (
            <div key={d.texto} className="flex flex-col-reverse">
              <dt className="mt-2 text-base text-capasso-muted">{d.texto}</dt>
              <dd className="cx-display text-[clamp(44px,5vw,72px)] leading-none">{d.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default HomeHero;
