import { motion } from "framer-motion";

export type Mood = "happy" | "perplexe" | "incomprehension" | "aigri" | "enerve" | "sarcastique";

const VW = 120, VH = 130;
const EL = { x: 44, y: 62, r: 11 };
const ER = { x: 76, y: 62, r: 11 };
const HEART = "M 60 118 C 20 94,4 66,4 47 C 4 26,19 13,38 13 C 49 13,57 19,60 27 C 63 19,71 13,82 13 C 101 13,116 26,116 47 C 116 66,100 94,60 118 Z";

interface Expr {
  browL: string; browR: string; lidL: number; lidR: number;
  pupilLDY: number; pupilRDY: number; pupilLDX: number; pupilRDX: number;
  mouth: string; mouthTeeth: boolean; blush: boolean;
}

const EXPR: Record<Mood, Expr> = {
  happy: { browL: "M 34 50 Q 44 44 52 49", browR: "M 68 49 Q 76 44 86 50", lidL: 0, lidR: 0, pupilLDX: 0, pupilLDY: 1, pupilRDX: 0, pupilRDY: 1, mouth: "M 40 83 Q 60 101 80 83", mouthTeeth: true, blush: true },
  perplexe: { browL: "M 34 53 Q 44 50 52 53", browR: "M 68 45 Q 76 38 86 44", lidL: 0.35, lidR: 0, pupilLDX: 0, pupilLDY: 1, pupilRDX: 2, pupilRDY: -1, mouth: "M 44 88 Q 54 84 62 87 Q 72 90 80 85", mouthTeeth: false, blush: false },
  incomprehension: { browL: "M 32 47 Q 44 40 52 46", browR: "M 68 46 Q 76 40 88 47", lidL: 0, lidR: 0, pupilLDX: 0, pupilLDY: -2, pupilRDX: 0, pupilRDY: -2, mouth: "M 51 85 Q 60 97 69 85 Q 60 90 51 85 Z", mouthTeeth: false, blush: false },
  aigri: { browL: "M 34 56 Q 44 62 52 57", browR: "M 68 57 Q 76 62 86 56", lidL: 0.62, lidR: 0.62, pupilLDX: 0, pupilLDY: 3, pupilRDX: 0, pupilRDY: 3, mouth: "M 42 91 Q 60 81 78 91", mouthTeeth: false, blush: false },
  enerve: { browL: "M 33 53 Q 42 59 52 54", browR: "M 68 54 Q 78 59 87 53", lidL: 0.5, lidR: 0.5, pupilLDX: 0, pupilLDY: 2, pupilRDX: 0, pupilRDY: 2, mouth: "M 38 88 L 46 85 L 54 89 L 62 85 L 70 89 L 78 85 L 86 88", mouthTeeth: false, blush: false },
  sarcastique: { browL: "M 34 53 Q 44 50 52 53", browR: "M 68 45 Q 76 39 86 45", lidL: 0.55, lidR: 0, pupilLDX: 2, pupilLDY: 2, pupilRDX: 0, pupilRDY: 0, mouth: "M 44 87 Q 56 82 64 86 Q 74 90 82 84", mouthTeeth: false, blush: false },
};

const ANIM: Record<Mood, { a: any; t: any }> = {
  happy: { a: { y: [0, -8, 0], scale: [1, 1.03, 1] }, t: { duration: 1.8, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 } },
  perplexe: { a: { rotate: [0, 10, 8, 10, 0], y: [0, -3, 0] }, t: { duration: 1.0, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.8 } },
  incomprehension: { a: { x: [-6, 6, -5, 5, 0], y: [0, -5, 0] }, t: { duration: 0.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.8 } },
  aigri: { a: { y: [0, 5, 0], scale: [1, 0.97, 1] }, t: { duration: 2.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 } },
  // L'animation "enerve" est maintenant beaucoup plus intense (tremblements rapides, rotations et grossissement)
  enerve: { 
    a: { 
      x: [-12, 12, -10, 10, -12, 12, 0], 
      y: [-4, 4, -3, 3, 0], 
      rotate: [-5, 5, -5, 5, 0], 
      scale: [1, 1.15, 1.15, 1] 
    }, 
    t: { duration: 0.25, ease: "linear", repeat: Infinity } 
  },
  sarcastique: { a: { rotate: [0, -6, -5, -6, 0], y: [0, -3, 0] }, t: { duration: 1.3, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.4 } },
};

function Eye({ id, cx, cy, r, lid, pupilDX, pupilDY }: any) {
  const clipId = `clip-${id}`;
  return (
    <g>
      <clipPath id={clipId}>
        <rect x={cx - r} y={cy - r + lid * (r * 2)} width={r * 2} height={r * 2} />
      </clipPath>
      <circle cx={cx} cy={cy} r={r} fill="white" clipPath={`url(#${clipId})`} />
      <circle cx={cx + pupilDX} cy={cy + pupilDY} r={r * 0.4} fill="black" clipPath={`url(#${clipId})`} />
    </g>
  );
}

export default function Heart({ mood }: { mood: Mood }) {
  const expr = EXPR[mood];
  const anim = ANIM[mood];

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <motion.svg
        width={VW * 2} height={VH * 2} viewBox={`0 0 ${VW} ${VH}`}
        animate={anim.a} transition={anim.t}
      >
        <path d={HEART} fill="#ff1e56" stroke="#8a0021" strokeWidth="2" />
        {expr.blush && <circle cx="30" cy="70" r="8" fill="#ff8da1" opacity="0.6" />}
        {expr.blush && <circle cx="90" cy="70" r="8" fill="#ff8da1" opacity="0.6" />}
        <Eye id="leftEye" cx={EL.x} cy={EL.y} r={EL.r} lid={expr.lidL} pupilDX={expr.pupilLDX} pupilDY={expr.pupilLDY} />
        <Eye id="rightEye" cx={ER.x} cy={ER.y} r={ER.r} lid={expr.lidR} pupilDX={expr.pupilRDX} pupilDY={expr.pupilRDY} />
        <path d={expr.browL} stroke="black" strokeWidth="2.5" fill="transparent" strokeLinecap="round" />
        <path d={expr.browR} stroke="black" strokeWidth="2.5" fill="transparent" strokeLinecap="round" />
        <path d={expr.mouth} fill={expr.mouthTeeth ? "white" : "transparent"} stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </div>
  );
}