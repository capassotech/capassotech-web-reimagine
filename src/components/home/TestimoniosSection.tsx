import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { trackEvent } from "@/lib/analytics";
import { RESENAS_GOOGLE_URL, TESTIMONIOS } from "@/data/testimonios";

// Sale solo cuando hay testimonios reales cargados en src/data/testimonios.ts.
const TestimoniosSection = () => {
  const sectionRef = useReveal<HTMLElement>();
  if (TESTIMONIOS.length === 0) return null;

  return (
    <section id="testimonios" ref={sectionRef} className="relative overflow-hidden border-t border-[#e2e7ed] py-24 md:py-32">
      <div className="cx-content">
        <h2 className="cx-display cx-title-lg reveal">
          <span className="cx-gradient-text">Testimonios</span>
        </h2>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <figure key={t.nombre} className={`cx-card reveal reveal-delay-${Math.min(i + 1, 3)} flex flex-col p-8 md:p-10`}>
              <blockquote className="cx-display flex-1 text-[clamp(20px,1.7vw,26px)] font-semibold leading-snug">
                “{t.cita}”
              </blockquote>
              <figcaption className="mt-8">
                <span className="block font-bold text-[#16191f]">{t.nombre}</span>
                <span className="block text-sm text-capasso-muted">
                  {t.cargo} · {t.empresa}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {RESENAS_GOOGLE_URL && (
          <a
            href={RESENAS_GOOGLE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("google_reviews_click", { location: "home_testimonios" })}
            className="group mt-12 inline-flex items-center gap-2 text-lg font-semibold text-[#13729f] transition-colors hover:text-[#16191f]"
          >
            Reseñas en Google
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        )}
      </div>
    </section>
  );
};

export default TestimoniosSection;
