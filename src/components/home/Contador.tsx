import { useEffect, useRef, useState } from "react";

// Número que sube desde 0 cuando entra en pantalla.
const Contador = ({ hasta, sufijo = "" }: { hasta: number; sufijo?: string }) => {
  const [valor, setValor] = useState(hasta);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setValor(0);
    let raf = 0;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        const inicio = performance.now();
        const paso = (t: number) => {
          const p = Math.min(1, (t - inicio) / 1600);
          setValor(Math.round(hasta * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(paso);
        };
        raf = requestAnimationFrame(paso);
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [hasta]);

  return (
    <span ref={ref}>
      {valor}
      {sufijo}
    </span>
  );
};

export default Contador;
