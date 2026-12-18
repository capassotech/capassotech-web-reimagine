import { ArrowRight, CalendarDays } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useReveal } from "@/hooks/useReveal";
import NetworkTexture from "./NetworkTexture";
import { abrirAgenda, abrirWhatsApp } from "./contacto";

const ClosingSection = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="contacto" ref={sectionRef} className="relative overflow-hidden border-t border-[#e2e7ed] bg-[#f4f7fa] py-28 md:py-40">
      <NetworkTexture
        variant="circuit"
        seed={21}
        className="bottom-0 left-0 h-[70%] w-full opacity-30"
        style={{
          maskImage: "linear-gradient(to top, #000 10%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to top, #000 10%, transparent 80%)",
        }}
      />
      <div className="cx-axis" aria-hidden="true" />

      <div className="cx-content relative">
        <h2 className="cx-display cx-title-xl reveal max-w-[13ch]">
          Contanos <span className="cx-gradient-text">qué necesitás.</span>
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="reveal reveal-delay-1">
            <p className="text-lg text-capasso-muted md:text-xl">Te respondemos en menos de un día hábil.</p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => abrirWhatsApp("home_cierre", "Hola CapassoTech, quiero hablar sobre mi proyecto")}
                className="cx-btn cx-btn-primary"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Hablemos por WhatsApp
              </button>
              <button type="button" onClick={() => abrirAgenda("home_cierre")} className="cx-btn cx-btn-ghost">
                <CalendarDays className="h-5 w-5" />
                Agendar 15 min
                <ArrowRight className="cx-arrow h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="cx-form reveal reveal-delay-2 rounded-[28px] border border-[#e2e7ed] bg-[#fff] p-6 md:p-10">
            <ContactForm context="home" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
