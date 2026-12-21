import { useReveal } from "@/hooks/useReveal";

// Avatares con iniciales en los colores del logo: negro para el equipo técnico, celeste para el administrativo.
const COLORES = {
  tech: { fondo: "#16191f", letra: "#49b5e7", marca: "rgba(73,181,231,0.35)" },
  admin: { fondo: "#49b5e7", letra: "#ffffff", marca: "rgba(22,25,31,0.25)" },
};

const iniciales = (nombre) =>
  nombre
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const Avatar = ({ nombre, grupo }) => {
  const c = COLORES[grupo];
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={nombre}>
      <rect width="100" height="100" fill={c.fondo} />
      {/* Marcas de cinta métrica en el borde de abajo, como en el titular del inicio */}
      {Array.from({ length: 11 }, (_, i) => (
        <rect key={i} x={5 + i * 9} y={i % 5 === 0 ? 84 : 89} width="1.6" height={i % 5 === 0 ? 16 : 11} fill={c.marca} />
      ))}
      <text
        x="50"
        y="50"
        dy="0.35em"
        textAnchor="middle"
        fill={c.letra}
        fontFamily="Montserrat, 'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="-1"
      >
        {iniciales(nombre)}
      </text>
    </svg>
  );
};

const TEAM = [
  { name: "Elías Capasso", group: "tech"  },
  { name: "Federico Herrera", group: "tech"  },
  { name: "Florencia Foos", group: "tech"  },
  { name: "Franco Brizuela", group: "tech"  },
  { name: "Gonzalo Ríos", group: "tech"  },
  { name: "Manuel Herrera", group: "tech"  },
  { name: "Agustín Núñez", group: "tech"  },
  { name: "Abril Pizzini", group: "admin" },
  { name: "Agostina Torres", group: "admin" },
  { name: "Karen Celes", group: "admin" },
  { name: "Mariel Boher", group: "admin" },
];

const TeamSection = () => {
  const sectionRef = useReveal();

  return (
    <section className="section-default bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div ref={sectionRef} className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">

          {/* LEFT — copy */}
          <div>
            <div className="reveal">
              <span className="section-label">El equipo</span>
              <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-tight text-capasso-dark md:text-[2.75rem]">
                Personas reales,<br />
                <span className="text-gradient">resultados concretos</span>
              </h2>
              <p className="mt-5 text-lg text-capasso-dark-grey leading-relaxed">
                Somos ingenieros, diseñadores, project managers y comerciales
                distribuidos por toda Argentina, con base en Paraná, Entre Ríos.
                Lo que nos une no es estar en la misma ciudad sino la forma en que
                trabajamos: con compromiso, comunicación constante y resultados que
                se miden.
              </p>
              <p className="mt-4 text-capasso-dark-grey">
                Cada proyecto que sale tiene la huella de este equipo.
                Desde el primer commit hasta que el cliente dice
                "esto es exactamente lo que necesitaba".
              </p>
            </div>
          </div>

          {/* RIGHT — avatares */}
          <div className="reveal reveal-delay-1">
            <div className="grid grid-cols-4 gap-4">
              {TEAM.map((member, i) => (
                <div
                  key={member.name}
                  className="flex flex-col items-center gap-2 group"
                  style={{
                    marginTop: i % 2 === 1 ? "20px" : "0px",
                  }}
                >
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-soft border-2 border-white transition-all duration-300 group-hover:scale-105 group-hover:shadow-card">
                    <Avatar nombre={member.name} grupo={member.group} />
                  </div>
                  <span className="text-[11px] font-medium text-capasso-dark text-center leading-tight">
                    {member.name.split(" ")[0]}
                  </span>
                </div>
              ))}
            </div>

            {/* Leyenda */}
            <div className="mt-6 flex items-center gap-5 justify-center text-xs text-capasso-dark-grey">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16191f]" /> Equipo técnico
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#49b5e7]" /> Equipo administrativo
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TeamSection;
