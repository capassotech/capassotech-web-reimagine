import { ArrowRight, CalendarDays } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import Contador from "@/components/home/Contador";
import NetworkTexture from "@/components/home/NetworkTexture";
import { abrirAgenda, abrirWhatsApp } from "@/components/home/contacto";
import { usePageSEO } from "@/hooks/usePageSEO";
import { useReveal } from "@/hooks/useReveal";
import { getYearsOfExperience, PROJECTS_DELIVERED } from "@/lib/experience";

const demora = (s) => ({ animationDelay: `${s}s` });

// Cinta con las tecnologías que usamos: mucho visual, nada de texto de más.
const TECNOLOGIAS_1 = ["React", "Angular", "Node.js", ".NET", "Java", "Firebase", "PostgreSQL", "SQL Server"];
const TECNOLOGIAS_2 = ["Docker", "MongoDB", "WhatsApp API", "Mercado Libre", "Mercado Pago", "Claude", "OpenAI", "n8n"];

const Separador = () => (
  <svg viewBox="0 0 24 24" className="mx-[0.35em] inline-block h-[0.4em] w-[0.4em] shrink-0 self-center text-capasso-primary" aria-hidden="true">
    <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);

const Fila = ({ palabras, invertida = false, rellena = false }) => (
  <div className="cx-marquee overflow-hidden" aria-hidden="true">
    <div className={`cx-marquee-track ${invertida ? "cx-reverse" : ""}`}>
      {[0, 1].map((copia) => (
        <div key={copia} className="flex shrink-0 items-center">
          {palabras.map((p) => (
            <span key={`${copia}-${p}`} className="flex items-center">
              <span
                className={`cx-display whitespace-nowrap text-[clamp(40px,6.5vw,104px)] ${
                  rellena ? "text-[#16191f]/[0.07] transition-colors duration-300 hover:text-[#13729f]" : "cx-outline"
                }`}
              >
                {p}
              </span>
              <Separador />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const About = () => {
  const datosRef = useReveal();
  const cierreRef = useReveal();

  usePageSEO({
    title: "Nosotros - el equipo detrás de tu software",
    description: `CapassoTech: ingenieros, programadores, diseñadores y project managers en toda Argentina, con base en Paraná. Más de ${getYearsOfExperience()} años haciendo software a medida.`,
    canonical: "https://capassotech.com/nosotros",
    image: "https://capassotech.com/og-image.jpg",
    ogType: "website",
  });

  const datos = [
    { valor: <Contador hasta={getYearsOfExperience()} sufijo="+" />, texto: "años" },
    { valor: <Contador hasta={PROJECTS_DELIVERED} sufijo="+" />, texto: "proyectos entregados" },
  ];

  return (
    <div className="cx min-h-screen">
      <Header />
      <main>
        {/* ── Encabezado con la foto de Elías ── */}
        <section className="relative overflow-hidden border-b border-[#e2e7ed] bg-[linear-gradient(180deg,#f4f7fa_0%,#ffffff_100%)]">
          <NetworkTexture
            variant="network"
            seed={5}
            className="left-0 top-0 h-full w-[min(60%,900px)] opacity-60"
            style={{
              maskImage: "radial-gradient(70% 70% at 30% 45%, #000 15%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(70% 70% at 30% 45%, #000 15%, transparent 75%)",
            }}
          />
          <div className="cx-content relative grid items-center gap-14 pb-20 pt-36 md:pb-28 md:pt-44 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <span className="cx-pill cx-rise" style={demora(0.05)}>
                <span className="cx-live" aria-hidden="true" />
                Nosotros
              </span>
              <h1 className="cx-display cx-title-lg mt-7">
                <span className="cx-rise block" style={demora(0.15)}>Personas reales,</span>
                <span className="cx-rise cx-gradient-text block pb-[0.08em]" style={demora(0.3)}>resultados concretos.</span>
              </h1>
              <p className="cx-rise mt-6 max-w-xl text-lg text-capasso-muted md:text-xl" style={demora(0.45)}>
                Ingenieros, programadores, diseñadores y project managers en toda Argentina, con base en Paraná.
              </p>
            </div>

            <figure className="cx-rise relative" style={demora(0.35)}>
              <div className="absolute -right-3 -top-3 h-full w-full rounded-[28px] border-2 border-[#49b5e7]" aria-hidden="true" />
              <img
                src="/images/about/eliascapasso.png"
                alt="Elías Capasso, fundador de CapassoTech"
                className="relative aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_24px_60px_-28px_rgba(16,24,40,0.45)]"
                width="1131"
                height="850"
              />
              <figcaption className="absolute -bottom-6 left-6 rounded-2xl border border-[#e2e7ed] bg-[#fff] px-5 py-3 shadow-[0_10px_30px_-14px_rgba(16,24,40,0.3)]">
                <span className="block font-bold text-[#16191f]">Elías Capasso</span>
                <span className="block text-sm text-capasso-muted">Fundador · Ing. en Sistemas</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── Números ── */}
        <section ref={datosRef} className="py-20 md:py-28">
          <dl className="cx-content grid grid-cols-2 gap-8">
            {datos.map((d, i) => (
              <div key={d.texto} className={`reveal reveal-delay-${i + 1} flex flex-col-reverse border-l-2 border-[#49b5e7] pl-6`}>
                <dt className="mt-3 text-base text-capasso-muted md:text-lg">{d.texto}</dt>
                <dd className="cx-display text-[clamp(64px,9vw,150px)] leading-none">{d.valor}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Con qué trabajamos ── */}
        <section className="relative border-y border-[#e2e7ed] py-14 md:py-20" aria-label="Tecnologías que usamos">
          <p className="cx-label mb-8 text-center">Con qué trabajamos</p>
          <div
            className="flex flex-col gap-2"
            style={{
              maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
              WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
            }}
          >
            <Fila palabras={TECNOLOGIAS_1} />
            <Fila palabras={TECNOLOGIAS_2} invertida rellena />
          </div>
          <p className="sr-only">Tecnologías: {[...TECNOLOGIAS_1, ...TECNOLOGIAS_2].join(", ")}.</p>
        </section>

        {/* ── Cierre ── */}
        <section ref={cierreRef} className="relative overflow-hidden bg-[#f4f7fa] py-24 md:py-36">
          <div className="cx-content relative text-center">
            <h2 className="cx-display cx-title-lg reveal mx-auto max-w-[14ch]">
              ¿Trabajamos <span className="cx-gradient-text">juntos?</span>
            </h2>
            <div className="reveal reveal-delay-1 mt-10 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => abrirWhatsApp("about_cta", "Hola CapassoTech, quiero hablar sobre mi proyecto")}
                className="cx-btn cx-btn-primary"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Hablemos por WhatsApp
              </button>
              <button type="button" onClick={() => abrirAgenda("about_cta")} className="cx-btn cx-btn-ghost">
                <CalendarDays className="h-5 w-5" />
                Agendar 15 min
                <ArrowRight className="cx-arrow h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default About;
