import type { ServicePage } from "@/data/servicePages";

const C = {
  ember: "var(--color-ember)",
  ember3: "var(--color-ember-3)",
  norse: "var(--color-norse)",
  norse3: "var(--color-norse-3)",
  paper: "var(--color-fg)",
  line: "var(--color-line-strong)",
  panel: "var(--color-surface)",
  panel2: "var(--color-surface-2)",
};

/** A page that is half wireframe, half finished: the same layout on both sides. */
function Web() {
  return (
    <>
      <rect x="20" y="20" width="600" height="360" rx="10" fill={C.panel} stroke={C.line} />
      <g fill="none" stroke={C.norse} strokeWidth="1.5" strokeDasharray="5 5">
        <rect x="48" y="46" width="80" height="16" />
        <rect x="48" y="104" width="232" height="34" />
        <rect x="48" y="150" width="180" height="34" />
        <rect x="48" y="206" width="110" height="30" rx="15" />
        <rect x="48" y="272" width="122" height="80" />
        <rect x="186" y="272" width="122" height="80" />
      </g>
      <path d="M320 20h290a10 10 0 0 1 10 10v340a10 10 0 0 1-10 10H320z" fill={C.paper} />
      <g fill="var(--color-bg)">
        <rect x="492" y="50" width="28" height="7" rx="3" />
        <rect x="532" y="50" width="28" height="7" rx="3" />
        <rect x="572" y="50" width="28" height="7" rx="3" />
      </g>
      <rect x="348" y="92" width="244" height="150" rx="6" fill={C.norse} />
      <circle cx="530" cy="140" r="22" fill={C.ember3} />
      <path d="M348 242v-34l70-56 62 50 40-30 72 56v14z" fill="var(--color-surface-2)" />
      <rect x="348" y="272" width="114" height="80" rx="6" fill={C.ember} />
      <rect x="478" y="272" width="114" height="80" rx="6" fill={C.norse3} />
      <path d="M320 8v384" stroke={C.ember} strokeWidth="3" />
    </>
  );
}

/** One wide frame with the vertical cut marked inside it. */
function Shoot() {
  return (
    <>
      <rect x="20" y="31" width="600" height="338" rx="6" fill={C.panel2} />
      <path d="M20 290 170 190l110 80 120-110 220 140v63a6 6 0 0 1-6 6H26a6 6 0 0 1-6-6z" fill={C.norse} opacity=".45" />
      <circle cx="486" cy="108" r="26" fill={C.ember3} />
      <path d="M220 31v338M420 31v338M20 144h600M20 256h600" stroke={C.line} />
      <g fill={C.paper}>
        <circle cx="323" cy="164" r="26" />
        <path d="M272 369v-92c0-44 22-72 51-72s51 28 51 72v92z" />
      </g>
      <rect x="228" y="31" width="190" height="338" fill="none" stroke={C.ember} strokeWidth="4" />
      <g fontFamily="var(--font-display)" fontWeight="600" fontSize="20">
        <text x="38" y="62" fill={C.paper}>16:9</text>
        <text x="242" y="62" fill={C.ember3}>9:16</text>
      </g>
    </>
  );
}

// Music level per bar. Every eighth bar is a beat, and every cut sits on one.
const bars = Array.from({ length: 49 }, (_, i) => (i % 8 === 0 ? 92 : 22 + ((i * 37) % 41)));
const cuts = [0, 16, 24, 32, 48];
const clipFill = [C.norse, C.ember3, C.norse3, C.ember];
const barX = (i: number) => 32 + i * 12;

/** Cuts land on the beats of the music underneath. */
function Edit() {
  return (
    <>
      <rect x="20" y="20" width="600" height="360" rx="10" fill={C.panel} stroke={C.line} />
      {cuts.slice(0, -1).map((c, i) => (
        <rect key={c} x={barX(c) + 2} y="60" width={(cuts[i + 1] - c) * 12 - 4} height="130" rx="4" fill={clipFill[i]} />
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={barX(i) - 2.5} y={290 - h / 2} width="5" height={h} rx="2.5" fill={i % 8 === 0 ? C.ember : C.norse} />
      ))}
      {cuts.map((c) => (
        <path key={c} d={`M${barX(c)} 44V352`} stroke={C.paper} strokeWidth="1.5" strokeDasharray="3 5" />
      ))}
    </>
  );
}

const figures = {
  web: { label: "Yarısı taslak, yarısı bitmiş bir web sayfası", Draw: Web },
  shoot: { label: "Yatay bir karenin içinde işaretlenmiş dikey kadraj", Draw: Shoot },
  edit: { label: "Kesimleri müziğin vuruşlarına oturan bir kurgu", Draw: Edit },
};

/** Draws what each service does, so these pages need no project images. */
export default function ServiceFigure({ kind }: { kind: ServicePage["figure"] }) {
  const { label, Draw } = figures[kind];
  return (
    <svg viewBox="19 6 602 388" role="img" aria-label={label} className="block h-auto w-full">
      <Draw />
    </svg>
  );
}
