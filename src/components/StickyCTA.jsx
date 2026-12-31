import { Button } from "@/components/ui/button";
import { abrirAgenda } from "@/components/home/contacto";

// Botón fijo en celular: abre la agenda, como dice su texto.
const StickyCTA = () => (
  <div className="fixed bottom-4 left-0 right-0 z-50 px-4 sm:hidden">
    <Button onClick={() => abrirAgenda("sticky_cta")} className="btn-primary w-full text-lg shadow-xl shadow-capasso-primary/30">
      Agendar reunión
    </Button>
  </div>
);

export default StickyCTA;
