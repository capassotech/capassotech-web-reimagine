import { useReveal } from "@/hooks/useReveal";

const TeamSection = () => {
  const sectionRef = useReveal();

  return (
    <section className="section-default bg-white">
      <div ref={sectionRef} className="mx-auto max-w-3xl px-6 text-center">
        <div className="reveal">
          <span className="section-label">El equipo</span>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-tight text-capasso-dark md:text-[2.75rem]">
            Personas reales,<br />
            <span className="text-gradient">resultados concretos</span>
          </h2>
          <p className="mt-5 text-lg text-capasso-dark-grey leading-relaxed">
            Ingenieros, diseñadores y project managers en toda Argentina, con base en Paraná.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
