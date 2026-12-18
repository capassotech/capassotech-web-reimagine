import { ArrowRight, CalendarDays } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { useReveal } from "@/hooks/useReveal";
import { abrirAgenda, abrirWhatsApp } from "./contacto";

const ClosingSection = () => {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section id="contacto" ref={sectionRef} className="relative overflow-hidden border-t border-[#e2e7ed] bg-[#f4f7fa] py-20 md:py-28">
      <div className="cx-content relative">
        <h2 className="cx-display cx-title-lg reveal max-w-[14ch]">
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

          <div className="cx-form reveal reveal-delay-2 rounded-2xl border border-[#e2e7ed] bg-[#fff] p-6 shadow-[0_10px_30px_rgba(22,25,31,0.06)] md:p-10">
            <ContactForm context="home" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
