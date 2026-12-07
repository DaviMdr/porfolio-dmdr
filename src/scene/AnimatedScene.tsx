import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { NewsItem, Thought } from "../data/types";
import { useLang } from "../i18n";
import { BubbleIcon } from "./BubbleIcon";
import { BUBBLES, BUBBLE_COVER, CAT, COLORS, EXTRA_BUBBLE_SLOTS, EYES, GAZE_ORIGIN, GLOWS, SCENE, SPARKS, type Hotspot, type Point } from "./sceneMap";

type Props = {
  thoughts: Thought[];
  news: { item: NewsItem; fresh: boolean }[];
  activeId: string | null;
  /** Incrementa a cada animação de descoberta; 0 = nenhuma. */
  discover: number;
  reducedMotion: boolean;
  onThought: (thought: Thought) => void;
  onNews: (item: NewsItem) => void;
};

const IMG = `${import.meta.env.BASE_URL}${SCENE.src}`;
const IMG_SMALL = `${import.meta.env.BASE_URL}${SCENE.srcSmall}`;
const W = SCENE.width;
const H = SCENE.height;

/** Deslocamento máximo das pupilas (px da imagem). */
const LOOK = { x: 48, up: 8, down: 14 };

function centerOf(spot: Hotspot): Point {
  return [spot.x + spot.w / 2, spot.y + spot.h / 2];
}

/** Bolha que cobre a desenhada: o retângulo da bolha mais a margem do brilho. */
function coverStyle(spot: Hotspot): CSSProperties {
  const m = BUBBLE_COVER;
  return {
    left: `${((spot.x - m) / W) * 100}%`,
    top: `${((spot.y - m) / H) * 100}%`,
    width: `${((spot.w + m * 2) / W) * 100}%`,
    height: `${((spot.h + m * 2) / H) * 100}%`,
    // propriedade "rotate" separada, para não brigar com animações de transform
    rotate: `${spot.rotate}deg`,
  };
}

/** Bolha extra (novidade): ancorada pela direita, com a largura do texto. */
function slotStyle(spot: Hotspot): CSSProperties {
  return {
    right: `${(1 - (spot.x + spot.w) / W) * 100}%`,
    top: `${(spot.y / H) * 100}%`,
    rotate: `${spot.rotate}deg`,
  };
}

type PillProps = {
  id: string;
  icon: string;
  label: string;
  cta: string;
  tone: string;
  description: string;
  active: boolean;
  fresh?: boolean;
  freshLabel?: string;
  className: string;
  style: CSSProperties;
  onClick: () => void;
};

/** Bolha no estilo da ilustração: borda neon, ícone de traço, título e chamada com seta. */
function ScenePill({ id, icon, label, cta, tone, description, active, fresh = false, freshLabel = "novo", className, style, onClick }: PillProps) {
  return (
    <button
      type="button"
      data-look-id={id}
      className={["scene-pill", className, fresh ? "is-fresh" : "", active ? "is-active" : ""].filter(Boolean).join(" ")}
      style={{ ...style, "--tone": tone } as CSSProperties}
      aria-pressed={active}
      aria-label={`${label}${fresh ? ` (${freshLabel})` : ""}: ${description}`}
      title={description}
      onClick={onClick}
    >
      <span className="scene-pill-icon" aria-hidden="true">
        <BubbleIcon name={icon} />
      </span>
      <span className="scene-pill-copy">
        <strong>
          {label}
          {fresh ? <em>{freshLabel}</em> : null}
        </strong>
        <span className="scene-pill-cta">
          {cta} <b aria-hidden="true">→</b>
        </span>
      </span>
    </button>
  );
}

function newsSlot(index: number) {
  return EXTRA_BUBBLE_SLOTS[index % EXTRA_BUBBLE_SLOTS.length];
}

const points = (list: Point[]) => list.map(([x, y]) => `${x},${y}`).join(" ");

export function AnimatedScene({ thoughts, news, activeId, discover, reducedMotion, onThought, onNews }: Props) {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  // Arquivo que o navegador escolheu no srcset; as peças animadas reaproveitam o mesmo.
  const [art, setArt] = useState<string | null>(null);
  useEffect(() => {
    const img = inner.current?.querySelector("img");
    if (img?.complete && img.naturalWidth) setArt(img.currentSrc || IMG);
  }, []);
  const pupils = useRef<(SVGEllipseElement | null)[]>([]);
  const lids = useRef<(SVGRectElement | null)[]>([]);
  const lidEdges = useRef<(SVGRectElement | null)[]>([]);

  const target = useRef<Point | null>(null);
  const pointer = useRef<Point | null>(null);
  const excitedUntil = useRef(0);
  const frameRef = useRef<(() => void) | null>(null);

  const newsSpots = news.map((entry, index) => ({ ...entry, spot: newsSlot(index) }));

  // Alvo do olhar: centro da bolha selecionada.
  useEffect(() => {
    const newsIndex = news.findIndex((entry) => entry.item.id === activeId);
    const spot = activeId ? BUBBLES[activeId] ?? (newsIndex >= 0 ? newsSlot(newsIndex) : undefined) : undefined;
    target.current = spot ? centerOf(spot) : null;
    frameRef.current?.();
  }, [activeId, news]);

  useEffect(() => {
    if (discover > 0) excitedUntil.current = performance.now() + 1500;
    frameRef.current?.();
  }, [discover]);

  // Loop de animação: pupilas, piscar e leve profundidade. Só roda com a cena visível.
  useEffect(() => {
    const state = {
      pupil: EYES.map((eye) => [eye.pupil.cx, eye.pupil.cy] as Point),
      blinkAt: performance.now() + 1800,
      tilt: [0, 0] as Point,
      last: performance.now(),
    };
    let raf = 0;
    let visible = true;

    const draw = (now: number) => {
      const dt = Math.min((now - state.last) / 1000, 0.1);
      state.last = now;
      const still = reducedMotion;

      // Para onde olhar: bolha selecionada > mouse > repouso (como no desenho).
      let goal = target.current;
      if (!goal && pointer.current && !still) goal = pointer.current;
      if (now < excitedUntil.current && !target.current) goal = [GAZE_ORIGIN[0] + 40, -200];

      let sx = 0;
      let sy = 0;
      if (goal) {
        const dx = goal[0] - GAZE_ORIGIN[0];
        const dy = goal[1] - GAZE_ORIGIN[1];
        const length = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, length / 260);
        sx = (dx / length) * reach * LOOK.x;
        sy = (dy / length) * reach * (dy < 0 ? LOOK.up : LOOK.down);
      }

      const ease = still ? 1 : 1 - Math.exp(-9 * dt);
      EYES.forEach((eye, index) => {
        const want: Point = [
          Math.min(eye.range.maxX, Math.max(eye.range.minX, eye.pupil.cx + sx)),
          Math.min(eye.range.maxY, Math.max(eye.range.minY, eye.pupil.cy + sy)),
        ];
        const current = state.pupil[index];
        current[0] += (want[0] - current[0]) * ease;
        current[1] += (want[1] - current[1]) * ease;
        pupils.current[index]?.setAttribute("transform", `translate(${current[0] - eye.pupil.cx} ${current[1] - eye.pupil.cy})`);
      });

      // Piscar: fecha e abre em ~160 ms. Na descoberta, pisca duas vezes.
      let closed = 0;
      if (!still) {
        const local = now - state.blinkAt;
        if (local > 0 && local < 160) closed = local < 80 ? local / 80 : 1 - (local - 80) / 80;
        else if (local >= 160) state.blinkAt = now + (now < excitedUntil.current ? 220 : 2600 + Math.random() * 2800);
      }
      EYES.forEach((eye, index) => {
        const span = eye.bottom - eye.top + 6;
        const height = 24 + closed * span;
        lids.current[index]?.setAttribute("height", String(height));
        lidEdges.current[index]?.setAttribute("y", String(eye.top - 24 + height - 5));
      });

      // Profundidade: a cena acompanha o mouse alguns pixels.
      const wantTilt: Point = still || !pointer.current ? [0, 0] : [(pointer.current[0] / W - 0.5) * -10, (pointer.current[1] / H - 0.5) * -6];
      state.tilt[0] += (wantTilt[0] - state.tilt[0]) * (still ? 1 : 1 - Math.exp(-3 * dt));
      state.tilt[1] += (wantTilt[1] - state.tilt[1]) * (still ? 1 : 1 - Math.exp(-3 * dt));
      if (inner.current) inner.current.style.transform = `translate3d(${state.tilt[0].toFixed(2)}px, ${state.tilt[1].toFixed(2)}px, 0) scale(1.02)`;
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible && !reducedMotion ? requestAnimationFrame(loop) : 0;
    };

    // Com movimento reduzido, desenha só quando algo muda.
    frameRef.current = () => {
      if (reducedMotion || !raf) draw(performance.now());
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf && !reducedMotion) {
        state.last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    if (root.current) observer.observe(root.current);
    draw(performance.now());
    if (!reducedMotion) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      frameRef.current = null;
    };
  }, [reducedMotion]);

  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    const box = inner.current?.getBoundingClientRect();
    if (!box || event.pointerType === "touch") return;
    pointer.current = [((event.clientX - box.left) / box.width) * W, ((event.clientY - box.top) / box.height) * H];
  }

  return (
    <div
      ref={root}
      className={reducedMotion ? "scene is-still" : "scene"}
      onPointerMove={trackPointer}
      onPointerLeave={() => {
        pointer.current = null;
      }}
    >
      <div ref={inner} className="scene-inner">
        <img
          className="scene-art"
          src={IMG}
          srcSet={`${IMG_SMALL} 960w, ${IMG} ${W}w`}
          sizes="(max-width: 980px) 100vw, 70vw"
          alt={t.sceneAlt}
          width={W}
          height={H}
          decoding="async"
          onLoad={(event) => setArt(event.currentTarget.currentSrc || IMG)}
        />

        <svg className="scene-fx" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          <defs>
            {EYES.map((eye, index) => (
              <clipPath key={index} id={`scene-eye-${index}`}>
                <polygon points={points(eye.outline)} />
              </clipPath>
            ))}
            <clipPath id="scene-cat">
              <polygon points={points(CAT.outline)} />
            </clipPath>
            {SPARKS.map((spot, index) => (
              <clipPath key={index} id={`scene-piece-${index}`}>
                <rect x={spot.x} y={spot.y} width={spot.w} height={spot.h} />
              </clipPath>
            ))}
            {/* Recorte redondo em volta de cada logo </>. */}
            {GLOWS.map((spot, index) => (
              <clipPath key={index} id={`scene-glow-clip-${index}`}>
                <ellipse cx={spot.x + spot.w / 2} cy={spot.y + spot.h / 2} rx={spot.w / 2} ry={spot.h / 2} />
              </clipPath>
            ))}
            {/* Só as partes claras (o neon) viram brilho: o escuro vai a zero e some no "screen". */}
            <filter id="scene-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feComponentTransfer>
                <feFuncR type="linear" slope="1.8" intercept="-0.45" />
                <feFuncG type="linear" slope="1.8" intercept="-0.45" />
                <feFuncB type="linear" slope="1.8" intercept="-0.45" />
              </feComponentTransfer>
              <feGaussianBlur stdDeviation="11" />
            </filter>
          </defs>

          {/* Gato respirando: a própria silhueta, levemente ampliada a partir da base. */}
          <g className="scene-cat" style={{ transformOrigin: `${CAT.anchor[0]}px ${CAT.anchor[1]}px` }}>
            <image href={art ?? undefined} width={W} height={H} clipPath="url(#scene-cat)" />
          </g>

          {/* Traços de "!" pulsando. */}
          {SPARKS.map((spot, index) => {
            const [cx, cy] = centerOf(spot);
            return (
              <g
                key={index}
                className="scene-spark"
                style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${index * -0.7}s` }}
              >
                <image href={art ?? undefined} width={W} height={H} clipPath={`url(#scene-piece-${index})`} />
              </g>
            );
          })}

          {/* Brilho dos logos </>. */}
          {GLOWS.map((_, index) => (
            <g key={index} className="scene-glow" style={{ animationDelay: `${index * -1.3}s` }}>
              <g filter="url(#scene-glow)">
                <image href={art ?? undefined} width={W} height={H} clipPath={`url(#scene-glow-clip-${index})`} />
              </g>
            </g>
          ))}

          {/* Olhos: troca a pupila desenhada por uma que se move, mais a pálpebra do piscar. */}
          {EYES.map((eye, index) => {
            const xs = eye.outline.map(([x]) => x);
            const left = Math.min(...xs) - 6;
            const width = Math.max(...xs) - left + 12;
            return (
              <g key={index} clipPath={`url(#scene-eye-${index})`}>
                {/* Apaga só a pupila desenhada; o resto do olho continua sendo a ilustração. */}
                <ellipse cx={eye.pupil.cx} cy={eye.pupil.cy} rx={eye.pupil.rx + 3.5} ry={eye.pupil.ry + 3.5} fill={COLORS.eyeWhite} />
                <ellipse
                  ref={(node) => {
                    pupils.current[index] = node;
                  }}
                  cx={eye.pupil.cx}
                  cy={eye.pupil.cy}
                  rx={eye.pupil.rx}
                  ry={eye.pupil.ry}
                  fill={COLORS.pupil}
                />
                <rect
                  ref={(node) => {
                    lids.current[index] = node;
                  }}
                  x={left}
                  y={eye.top - 24}
                  width={width}
                  height={24}
                  fill={COLORS.skin}
                />
                <rect
                  ref={(node) => {
                    lidEdges.current[index] = node;
                  }}
                  x={left}
                  y={eye.top - 5}
                  width={width}
                  height={9}
                  fill={COLORS.line}
                />
              </g>
            );
          })}
        </svg>

        {/* Base preta fixa no formato de cada bolha: esconde a desenhada mesmo quando a bolha sobe no hover. */}
        {thoughts.map((thought) => {
          const spot = BUBBLES[thought.id];
          return spot ? <span key={`base-${thought.id}`} className="scene-pill-base" style={coverStyle(spot)} aria-hidden="true" /> : null;
        })}

        {/* Bolhas por cima das desenhadas, no mesmo lugar e inclinação. */}
        {thoughts.map((thought) => {
          const spot = BUBBLES[thought.id];
          if (!spot) return null;
          return (
            <ScenePill
              key={thought.id}
              id={thought.id}
              icon={thought.id}
              label={thought.label}
              cta={thought.cta}
              tone={thought.color}
              description={thought.phrase}
              active={activeId === thought.id}
              className="is-cover"
              style={coverStyle(spot)}
              onClick={() => onThought(thought)}
            />
          );
        })}

        {/* Novidades não estão no desenho: entram como bolha extra, no mesmo estilo. */}
        {newsSpots.map(({ item, fresh, spot }) => (
          <ScenePill
            key={item.id}
            id={item.id}
            icon="news"
            label={item.label}
            cta={t.newsCta}
            freshLabel={t.fresh}
            tone={fresh ? item.color : "#c4b5fd"}
            description={item.phrase}
            active={activeId === item.id}
            fresh={fresh}
            className="is-extra"
            style={slotStyle(spot)}
            onClick={() => onNews(item)}
          />
        ))}
      </div>
    </div>
  );
}
