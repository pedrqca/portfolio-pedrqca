import { useEffect, useRef } from 'react';

const C = 300;
const R = 190;
const MERIDIANS = 6;
const LATITUDES = [-60, -30, 0, 30, 60];

// profundidade: quanto maior, mais a estrela se move com o mouse
const STARS = [
  { x: 70, y: 110, s: 14, d: 0, z: 1.4 },
  { x: 520, y: 80, s: 20, d: 0.8, z: 2 },
  { x: 560, y: 330, s: 14, d: 1.6, z: 0.8 },
  { x: 575, y: 190, s: 18, d: 2.2, z: 1.8 },
  { x: 470, y: 530, s: 12, d: 0.4, z: 1.2 },
  { x: 250, y: 40, s: 9, d: 1.2, z: 0.6 },
  { x: 330, y: 575, s: 15, d: 2.8, z: 1.6 },
  { x: 30, y: 280, s: 8, d: 1.9, z: 0.5 },
];

const SPARKLE =
  'M0 -1 C0.08 -0.2 0.2 -0.08 1 0 C0.2 0.08 0.08 0.2 0 1 C-0.08 0.2 -0.2 0.08 -1 0 C-0.2 -0.08 -0.08 -0.2 0 -1Z';

// intensidade do parallax em unidades do viewBox (600x600)
const MAX = { globe: 14, ring: 26, marks: 8, star: 18 };
const EASE = 0.06; // 0.03 = mais lento, 0.12 = mais responsivo

export function StreetGlobe({ className = '' }: { className?: string }) {
  const meridians = useRef<(SVGEllipseElement | null)[]>([]);
  const globeRef = useRef<SVGGElement>(null);
  const ringRef = useRef<SVGGElement>(null);
  const marksRef = useRef<SVGGElement>(null);
  const starRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;
    const start = performance.now();

    const onMove = (e: MouseEvent) => {
      // -1 a 1, relativo ao centro da janela
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    if (canHover && !reduce) {
      window.addEventListener('mousemove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
    }

    const move = (el: SVGGElement | null, k: number, extra = '') => {
      if (!el) return;
      el.setAttribute(
        'transform',
        `translate(${(current.x * k).toFixed(2)} ${(current.y * k).toFixed(2)}) ${extra}`
      );
    };

    const render = (now: number) => {
      // suaviza o movimento do mouse
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;

      // rotação dos meridianos (+ leve giro extra conforme o mouse em X)
      const rot = reduce ? 0.4 : ((now - start) / 1000) * 0.35 + current.x * 0.25;
      meridians.current.forEach((el, i) => {
        if (!el) return;
        const lon = rot + (i * Math.PI) / MERIDIANS;
        el.setAttribute('rx', (Math.abs(Math.sin(lon)) * R).toFixed(2));
      });

      // camadas em profundidades diferentes (o globo vai contra o mouse, o anel a favor)
      move(globeRef.current, -MAX.globe);
      move(ringRef.current, MAX.ring);
      move(marksRef.current, MAX.marks);
      starRefs.current.forEach((el, i) => {
        const st = STARS[i];
        move(el, MAX.star * st.z, `translate(${st.x} ${st.y}) scale(${st.s})`);
      });

      if (!reduce) raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      className={`text-acid ${className}`}
      fill="none"
      stroke="currentColor"
    >
      {/* anel tracejado (camada de fundo) */}
      <g ref={ringRef}>
        <circle
          className="ring-spin"
          cx={C}
          cy={C}
          r={R + 55}
          strokeWidth="1"
          strokeDasharray="2 10"
          opacity="0.6"
        />
      </g>

      {/* globo */}
      <g ref={globeRef}>
        <circle cx={C} cy={C} r={R} strokeWidth="6" />
        <circle cx={C} cy={C} r={R + 14} strokeWidth="1" opacity="0.5" />

        {LATITUDES.map((lat) => {
          const rad = (lat * Math.PI) / 180;
          const y = C - R * Math.sin(rad);
          const rx = R * Math.cos(rad);
          return (
            <path
              key={lat}
              d={`M ${C - rx} ${y} A ${rx} ${rx * 0.14} 0 0 0 ${C + rx} ${y}`}
              strokeWidth="2"
            />
          );
        })}

        {Array.from({ length: MERIDIANS }).map((_, i) => (
          <ellipse
            key={i}
            ref={(el) => {
              meridians.current[i] = el;
            }}
            cx={C}
            cy={C}
            rx={0}
            ry={R}
            strokeWidth="2"
          />
        ))}

        <line x1={C} y1={C - R - 22} x2={C} y2={C + R + 22} strokeWidth="1" opacity="0.6" />
      </g>

      {/* marcas de mira */}
      <g ref={marksRef} strokeWidth="2">
        <line x1={C - R - 34} y1={C} x2={C - R - 18} y2={C} />
        <line x1={C + R + 18} y1={C} x2={C + R + 34} y2={C} />
        <line x1={C} y1={C - R - 34} x2={C} y2={C - R - 18} />
        <line x1={C} y1={C + R + 18} x2={C} y2={C + R + 34} />
      </g>

      {/* estrelas (cada uma com sua profundidade) */}
      {STARS.map((st, i) => (
        <g
          key={i}
          ref={(el) => {
            starRefs.current[i] = el;
          }}
          transform={`translate(${st.x} ${st.y}) scale(${st.s})`}
        >
          <path
            d={SPARKLE}
            className="star-twinkle"
            fill="currentColor"
            stroke="none"
            style={{ animationDelay: `${st.d}s` }}
          />
        </g>
      ))}
    </svg>
  );
}