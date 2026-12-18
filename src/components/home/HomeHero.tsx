import { ArrowRight, Building2, CheckCircle2, FolderCheck, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { getYearsOfExperience, PROJECTS_DELIVERED } from "@/lib/experience";
import { abrirWhatsApp } from "./contacto";

// Tema claro y sobrio: texto a la izquierda, datos que dan confianza a la derecha.
const demora = (s: number) => ({ animationDelay: `${s}s` });

const HomeHero = () => {
  const datos = [
    { icono: Building2, valor: `${getYearsOfExperience()}+ años`, texto: "desarrollando software para empresas" },
    { icono: FolderCheck, valor: `${PROJECTS_DELIVERED}+ proyectos`, texto: "entregados y en uso" },
    { icono: MapPin, valor: "Paraná, Entre Ríos", texto: "equipo propio, para toda Argentina" },
  ];

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-[#e2e7ed] bg-[linear-gradient(180deg,#f4f7fa_0%,#ffffff_100%)]">
      <div className="cx-content relative grid items-center gap-14 pb-20 pt-36 md:pb-28 md:pt-44 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div>
          <span className="cx-pill cx-rise" style={demora(0.05)}>
            <span className="cx-live" aria-hidden="true" />
            Desarrollo de software
          </span>

          <h1 className="cx-display cx-title-xl cx-rise mt-7" style={demora(0.12)}>
            Software a medida
            <span className="cx-gradient-text block">para tu empresa.</span>
          </h1>

          <p className="cx-rise mt-6 max-w-xl text-lg leading-relaxed text-capasso-muted md:text-xl" style={demora(0.2)}>
            Sistemas de gestión, facturación, apps y webs. Lo que necesites.
          </p>

          <div className="cx-rise mt-9 flex flex-wrap gap-3" style={demora(0.28)}>
            <button
              type="button"
              onClick={() => abrirWhatsApp("hero", "Hola CapassoTech, quiero contarles qué necesito")}
              className="cx-btn cx-btn-primary"
            >
              Contanos qué necesitás
              <ArrowRight className="cx-arrow h-5 w-5" />
            </button>
            <button type="button" onClick={() => abrirWhatsApp("hero_whatsapp")} className="cx-btn cx-btn-ghost">
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp
            </button>
          </div>
        </div>

        <ul className="cx-rise cx-card divide-y divide-[#e2e7ed] p-2" style={demora(0.35)}>
          {datos.map(({ icono: Icono, valor, texto }) => (
            <li key={valor} className="flex items-center gap-5 px-6 py-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eaf5fb] text-[#13729f]">
                <Icono className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-xl font-bold text-[#16191f]">{valor}</p>
                <p className="text-capasso-muted">{texto}</p>
              </div>
            </li>
          ))}
          <li className="flex items-center gap-3 px-6 py-5 text-sm font-medium text-[#3d4652]">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#13729f]" strokeWidth={1.8} />
            Te respondemos en menos de un día hábil.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default HomeHero;
