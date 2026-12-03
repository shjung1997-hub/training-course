import React from 'react';
import type { DiagramKey } from '../types/fitness';

interface PostureDiagramProps {
  diagramKey: DiagramKey;
  accentColor?: string;
  className?: string;
}

/**
 * Volumetric anatomical 2.5D silhouette helper for library preview cards.
 * Replaces thin stick figures with proportional athletic limbs, jersey torso, shorts, and shoes.
 */
interface LimbProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  color: string;
}

const Segment: React.FC<LimbProps> = ({ x1, y1, x2, y2, width, color }) => (
  <line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
  />
);

const Head: React.FC<{ cx: number; cy: number; dir?: 'front' | 'right' | 'left' | 'down' }> = ({
  cx,
  cy,
  dir = 'right',
}) => (
  <g>
    <circle cx={cx} cy={cy} r={10} fill="#F1C29B" stroke="#1E293B" strokeWidth="1.3" />
    {/* Hair cap */}
    {dir === 'front' ? (
      <path
        d={`M${cx - 9.5} ${cy - 2} A10 10 0 0 1 ${cx + 9.5} ${cy - 2} Q${cx} ${cy - 6} ${cx - 9.5} ${cy - 2}`}
        fill="#2B211A"
      />
    ) : dir === 'left' ? (
      <path
        d={`M${cx - 7} ${cy - 7} A10 10 0 0 1 ${cx + 9} ${cy + 3} L${cx + 4} ${cy - 2} Z`}
        fill="#2B211A"
      />
    ) : (
      <path
        d={`M${cx - 9} ${cy + 3} A10 10 0 0 1 ${cx + 7} ${cy - 7} L${cx - 3} ${cy - 2} Z`}
        fill="#2B211A"
      />
    )}
    {dir === 'front' && (
      <>
        <circle cx={cx - 3.2} cy={cy + 0.5} r="1.2" fill="#0F172A" />
        <circle cx={cx + 3.2} cy={cy + 0.5} r="1.2" fill="#0F172A" />
      </>
    )}
    {dir === 'right' && <circle cx={cx + 5} cy={cy - 0.5} r="1.3" fill="#0F172A" />}
    {dir === 'left' && <circle cx={cx - 5} cy={cy - 0.5} r="1.3" fill="#0F172A" />}
  </g>
);

export const PostureDiagram: React.FC<PostureDiagramProps> = ({
  diagramKey,
  accentColor = '#0284C7',
  className = '',
}) => {
  const skin = '#F1C29B';
  const skinBack = '#D9A37B';
  const shorts = '#1E293B';
  const shoe = '#334155';

  const renderVolumetric = () => {
    switch (diagramKey) {
      case 'squat':
        return (
          <>
            {/* Front view (left) */}
            <g transform="translate(20, 10)">
              <text x="58" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 보기</text>
              <Segment x1={42} y1={92} x2={36} y2={124} width={11} color={skin} />
              <Segment x1={74} y1={92} x2={80} y2={124} width={11} color={skin} />
              <ellipse cx="35" cy="126" rx="7" ry="4" fill={shoe} />
              <ellipse cx="81" cy="126" rx="7" ry="4" fill={shoe} />
              <Segment x1={48} y1={78} x2={42} y2={94} width={14} color={shorts} />
              <Segment x1={68} y1={78} x2={74} y2={94} width={14} color={shorts} />
              <rect x="44" y="45" width="28" height="36" rx="9" fill={accentColor} />
              <Segment x1={44} y1={52} x2={46} y2={66} width={9} color={skin} />
              <Segment x1={72} y1={52} x2={70} y2={66} width={9} color={skin} />
              <Head cx={58} cy={32} dir="front" />
            </g>
            <line x1="160" y1="16" x2="160" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Side view (right) */}
            <g transform="translate(178, 10)">
              <text x="64" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 보기</text>
              <line x1="88" y1="24" x2="88" y2="128" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
              <Segment x1={82} y1={92} x2={74} y2={124} width={11} color={skin} />
              <ellipse cx="80" cy="126" rx="10" ry="4" fill={shoe} />
              <Segment x1={46} y1={86} x2={82} y2={92} width={15} color={shorts} />
              <Segment x1={62} y1={48} x2={46} y2={86} width={22} color={accentColor} />
              <Segment x1={64} y1={52} x2={104} y2={50} width={9} color={skin} />
              <Head cx={66} cy={34} dir="right" />
            </g>
          </>
        );

      case 'plank':
        return (
          <>
            {/* Front view (left) */}
            <g transform="translate(16, 12)">
              <text x="58" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 보기</text>
              <Segment x1={42} y1={84} x2={42} y2={114} width={10} color={skin} />
              <Segment x1={74} y1={84} x2={74} y2={114} width={10} color={skin} />
              <Segment x1={42} y1={114} x2={52} y2={114} width={8} color={skin} />
              <Segment x1={74} y1={114} x2={64} y2={114} width={8} color={skin} />
              <rect x="40" y="68" width="36" height="22" rx="8" fill={accentColor} />
              <Head cx={58} cy={56} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            {/* Side view (right) */}
            <g transform="translate(158, 12)">
              <text x="72" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 보기</text>
              <Segment x1={32} y1={82} x2={30} y2={114} width={10} color={skin} />
              <Segment x1={30} y1={114} x2={48} y2={114} width={8} color={skin} />
              <Segment x1={82} y1={86} x2={132} y2={110} width={12} color={skin} />
              <ellipse cx="133" cy="112" rx="4" ry="8" fill={shoe} />
              <Segment x1={74} y1={84} x2={96} y2={92} width={15} color={shorts} />
              <Segment x1={34} y1={74} x2={74} y2={84} width={20} color={accentColor} />
              <Head cx={20} cy={68} dir="right" />
            </g>
          </>
        );

      case 'knee_pushup':
        return (
          <>
            <g transform="translate(14, 12)">
              <text x="60" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 (팔꿈치 45°)</text>
              <Segment x1={34} y1={74} x2={28} y2={114} width={10} color={skin} />
              <Segment x1={86} y1={74} x2={92} y2={114} width={10} color={skin} />
              <rect x="38" y="58" width="44" height="24" rx="9" fill={accentColor} />
              <Head cx={60} cy={46} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            <g transform="translate(158, 12)">
              <text x="72" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 (일직선)</text>
              <Segment x1={32} y1={74} x2={30} y2={114} width={10} color={skin} />
              <Segment x1={86} y1={98} x2={118} y2={112} width={13} color={shorts} />
              <Segment x1={118} y1={112} x2={132} y2={92} width={10} color={skin} />
              <Segment x1={34} y1={68} x2={90} y2={98} width={20} color={accentColor} />
              <Head cx={22} cy={58} dir="right" />
            </g>
          </>
        );

      case 'dead_bug':
        return (
          <g transform="translate(40, 12)">
            <text x="120" y="12" textAnchor="middle" fontSize="10" fontWeight="700" fill={accentColor}>측면 · 허리 바닥 밀착</text>
            {/* Supine torso */}
            <Segment x1={68} y1={110} x2={140} y2={110} width={22} color={accentColor} />
            <Segment x1={134} y1={110} x2={166} y2={110} width={16} color={shorts} />
            <Head cx={50} cy={104} dir="right" />
            {/* Vertical arm & tabletop leg */}
            <Segment x1={76} y1={104} x2={76} y2={58} width={9} color={skinBack} />
            <Segment x1={162} y1={106} x2={162} y2={70} width={12} color={skinBack} />
            <Segment x1={162} y1={70} x2={198} y2={70} width={10} color={skinBack} />
            {/* Extended opposite arm & leg */}
            <Segment x1={76} y1={104} x2={34} y2={88} width={9} color={skin} />
            <Segment x1={162} y1={108} x2={228} y2={98} width={11} color={skin} />
            <ellipse cx="232" cy="96" rx="5" ry="9" fill={shoe} />
          </g>
        );

      case 'lunge_twist':
        return (
          <>
            <g transform="translate(18, 10)">
              <text x="58" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 (가슴 열기)</text>
              <Segment x1={58} y1={86} x2={58} y2={124} width={12} color={skin} />
              <ellipse cx="58" cy="126" rx="8" ry="4" fill={shoe} />
              <Segment x1={58} y1={52} x2={58} y2={86} width={22} color={accentColor} />
              <Segment x1={58} y1={54} x2={78} y2={20} width={9} color={skin} />
              <Segment x1={54} y1={58} x2={40} y2={122} width={9} color={skinBack} />
              <Head cx={58} cy={38} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            <g transform="translate(160, 10)">
              <text x="72" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 (앞무릎 90°)</text>
              <Segment x1={72} y1={86} x2={128} y2={122} width={12} color={skinBack} />
              <ellipse cx="132" cy="124" rx="5" ry="8" fill={shoe} />
              <Segment x1={72} y1={86} x2={38} y2={86} width={14} color={shorts} />
              <Segment x1={38} y1={86} x2={38} y2={124} width={11} color={skin} />
              <ellipse cx="34" cy="126" rx="10" ry="4" fill={shoe} />
              <Segment x1={56} y1={52} x2={72} y2={86} width={20} color={accentColor} />
              <Segment x1={56} y1={54} x2={78} y2={18} width={9} color={skin} />
              <Segment x1={56} y1={58} x2={48} y2={122} width={9} color={skinBack} />
              <Head cx={56} cy={38} dir="left" />
            </g>
          </>
        );

      case 'good_morning':
        return (
          <>
            <g transform="translate(18, 10)">
              <text x="58" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 (발 너비)</text>
              <Segment x1={46} y1={82} x2={46} y2={124} width={11} color={skin} />
              <Segment x1={70} y1={82} x2={70} y2={124} width={11} color={skin} />
              <ellipse cx="46" cy="126" rx="7" ry="4" fill={shoe} />
              <ellipse cx="70" cy="126" rx="7" ry="4" fill={shoe} />
              <rect x="40" y="70" width="36" height="18" rx="6" fill={shorts} />
              <rect x="42" y="42" width="32" height="32" rx="8" fill={accentColor} />
              <Head cx={58} cy={28} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            <g transform="translate(166, 10)">
              <text x="64" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 (등 곧게)</text>
              <Segment x1={38} y1={72} x2={44} y2={124} width={12} color={skin} />
              <ellipse cx="48" cy="126" rx="10" ry="4" fill={shoe} />
              <Segment x1={38} y1={72} x2={82} y2={54} width={22} color={accentColor} />
              <Segment x1={72} y1={56} x2={84} y2={42} width={8} color={skin} />
              <Head cx={94} cy={48} dir="right" />
            </g>
          </>
        );

      case 'jumping_jack':
        return (
          <>
            <g transform="translate(34, 10)">
              <Segment x1={34} y1={78} x2={34} y2={124} width={10} color={skin} />
              <Segment x1={48} y1={78} x2={48} y2={124} width={10} color={skin} />
              <ellipse cx="34" cy="126" rx="6" ry="4" fill={shoe} />
              <ellipse cx="48" cy="126" rx="6" ry="4" fill={shoe} />
              <rect x="28" y="68" width="26" height="16" rx="5" fill={shorts} />
              <rect x="27" y="38" width="28" height="34" rx="8" fill="#64748B" />
              <Segment x1={25} y1={42} x2={22} y2={74} width={8} color={skin} />
              <Segment x1={57} y1={42} x2={60} y2={74} width={8} color={skin} />
              <Head cx={41} cy={24} dir="front" />
            </g>
            <path d="M126 78 L156 78" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />
            <g transform="translate(184, 10)">
              <Segment x1={42} y1={78} x2={22} y2={122} width={11} color={skin} />
              <Segment x1={56} y1={78} x2={76} y2={122} width={11} color={skin} />
              <ellipse cx="21" cy="124" rx="7" ry="4" fill={shoe} />
              <ellipse cx="77" cy="124" rx="7" ry="4" fill={shoe} />
              <Segment x1={44} y1={70} x2={34} y2={88} width={14} color={shorts} />
              <Segment x1={54} y1={70} x2={64} y2={88} width={14} color={shorts} />
              <rect x="35" y="38" width="28" height="34" rx="8" fill={accentColor} />
              <Segment x1={36} y1={42} x2={12} y2={16} width={8} color={skin} />
              <Segment x1={62} y1={42} x2={86} y2={16} width={8} color={skin} />
              <Head cx={49} cy={24} dir="front" />
            </g>
          </>
        );

      case 'high_knees':
        return (
          <g transform="translate(92, 10)">
            <Segment x1={58} y1={76} x2={58} y2={124} width={12} color={skinBack} />
            <ellipse cx="62" cy="126" rx="9" ry="4" fill={shoe} />
            <Segment x1={60} y1={76} x2={90} y2={74} width={14} color={shorts} />
            <Segment x1={90} y1={74} x2={90} y2={106} width={11} color={skin} />
            <ellipse cx="94" cy="108" rx="9" ry="4" fill={shoe} />
            <rect x="46" y="38" width="24" height="40" rx="8" fill={accentColor} />
            <Segment x1={58} y1={44} x2={82} y2={58} width={9} color={skin} />
            <Segment x1={82} y1={58} x2={90} y2={40} width={8} color={skin} />
            <Head cx={58} cy={24} dir="right" />
          </g>
        );

      case 'step_burpee':
        return (
          <>
            <g transform="translate(12, 12)">
              <text x="48" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">1. 앉아 짚기</text>
              <Segment x1={32} y1={86} x2={46} y2={118} width={11} color={skin} />
              <Segment x1={46} y1={56} x2={32} y2={86} width={20} color={accentColor} />
              <Segment x1={48} y1={60} x2={64} y2={118} width={9} color={skin} />
              <Head cx={52} cy={42} dir="right" />
            </g>
            <g transform="translate(106, 12)">
              <text x="58" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fill={accentColor}>2. 플랭크 뻗기</text>
              <Segment x1={28} y1={66} x2={26} y2={116} width={9} color={skin} />
              <Segment x1={76} y1={88} x2={118} y2={116} width={11} color={skin} />
              <Segment x1={28} y1={66} x2={78} y2={88} width={20} color={accentColor} />
              <Head cx={18} cy={56} dir="right" />
            </g>
            <g transform="translate(232, 12)">
              <text x="38" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fill="#475569">3. 만세</text>
              <Segment x1={38} y1={78} x2={38} y2={118} width={11} color={skin} />
              <rect x="28" y="44" width="20" height="36" rx="7" fill={accentColor} />
              <Segment x1={38} y1={46} x2={38} y2={20} width={8} color={skin} />
              <Head cx={38} cy={32} dir="front" />
            </g>
          </>
        );

      case 'mountain_climber':
        return (
          <g transform="translate(46, 14)">
            <text x="114" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 · 엉덩이 낮춰 직선 유지</text>
            <Segment x1={40} y1={62} x2={38} y2={114} width={10} color={skin} />
            <Segment x1={134} y1={90} x2={196} y2={114} width={12} color={skinBack} />
            <Segment x1={134} y1={90} x2={92} y2={92} width={14} color={shorts} />
            <Segment x1={92} y1={92} x2={108} y2={114} width={11} color={skin} />
            <Segment x1={40} y1={60} x2={134} y2={90} width={21} color={accentColor} />
            <Head cx={26} cy={50} dir="right" />
          </g>
        );

      case 'cat_cow':
        return (
          <>
            <g transform="translate(18, 14)">
              <text x="64" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>고양이 (등 둥글게)</text>
              <Segment x1={34} y1={72} x2={34} y2={114} width={9} color={skin} />
              <Segment x1={96} y1={74} x2={96} y2={114} width={11} color={shorts} />
              <path d="M34 72 Q65 44 96 74" fill="none" stroke={accentColor} strokeWidth="20" strokeLinecap="round" />
              <Head cx={22} cy={78} dir="right" />
            </g>
            <g transform="translate(166, 14)">
              <text x="64" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">소 (가슴 열기)</text>
              <Segment x1={34} y1={72} x2={34} y2={114} width={9} color={skin} />
              <Segment x1={96} y1={74} x2={96} y2={114} width={11} color={shorts} />
              <path d="M34 72 Q65 92 96 74" fill="none" stroke="#64748B" strokeWidth="20" strokeLinecap="round" />
              <Head cx={22} cy={62} dir="right" />
            </g>
          </>
        );

      case 'shoulder_opener':
        return (
          <g transform="translate(88, 12)">
            <Segment x1={62} y1={78} x2={62} y2={124} width={11} color={skin} />
            <Segment x1={78} y1={78} x2={78} y2={124} width={11} color={skin} />
            <ellipse cx="62" cy="126" rx="7" ry="4" fill={shoe} />
            <ellipse cx="78" cy="126" rx="7" ry="4" fill={shoe} />
            <rect x="54" y="68" width="32" height="16" rx="6" fill={shorts} />
            <rect x="54" y="38" width="32" height="34" rx="8" fill={accentColor} />
            <Segment x1={54} y1={44} x2={16} y2={42} width={9} color={skin} />
            <Segment x1={86} y1={44} x2={124} y2={42} width={9} color={skin} />
            <Head cx={70} cy={24} dir="front" />
          </g>
        );

      case 'lateral_hop':
        return (
          <g transform="translate(46, 10)">
            <line x1="114" y1="88" x2="114" y2="132" stroke="#D97706" strokeWidth="2.5" strokeDasharray="4 3" />
            <g transform="translate(26, 0)">
              <Segment x1={36} y1={76} x2={32} y2={116} width={11} color={skin} />
              <ellipse cx="32" cy="118" rx="8" ry="4" fill={shoe} />
              <rect x="24" y="38" width="24" height="38" rx="8" fill="#64748B" />
              <Head cx={36} cy={24} dir="front" />
            </g>
            <path d="M84 44 Q114 18 144 44" fill="none" stroke={accentColor} strokeWidth="2.5" strokeDasharray="4 3" />
            <g transform="translate(128, 0)">
              <Segment x1={36} y1={76} x2={40} y2={116} width={11} color={skin} />
              <ellipse cx="40" cy="118" rx="8" ry="4" fill={shoe} />
              <rect x="24" y="38" width="24" height="38" rx="8" fill={accentColor} />
              <Head cx={36} cy={24} dir="front" />
            </g>
          </g>
        );

      case 'mini_jump_squat':
        return (
          <>
            <g transform="translate(26, 10)">
              <text x="48" y="12" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 착지</text>
              <Segment x1={36} y1={86} x2={34} y2={124} width={11} color={skin} />
              <Segment x1={60} y1={86} x2={62} y2={124} width={11} color={skin} />
              <rect x="34" y="48" width="28" height="36" rx="8" fill="#64748B" />
              <Head cx={48} cy={34} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            <g transform="translate(182, 6)">
              <text x="48" y="14" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 도약</text>
              <Segment x1={48} y1={76} x2={48} y2={112} width={11} color={skin} />
              <ellipse cx="52" cy="114" rx="8" ry="4" fill={shoe} />
              <rect x="38" y="38" width="20" height="38" rx="7" fill={accentColor} />
              <Segment x1={48} y1={42} x2={68} y2={20} width={8} color={skin} />
              <Head cx={48} cy={24} dir="right" />
            </g>
          </>
        );

      case 'quick_step':
        return (
          <g transform="translate(96, 10)">
            <Segment x1={50} y1={76} x2={36} y2={118} width={11} color={skinBack} />
            <Segment x1={68} y1={76} x2={82} y2={114} width={11} color={skin} />
            <ellipse cx="36" cy="120" rx="8" ry="4" fill={shoe} />
            <ellipse cx="82" cy="116" rx="8" ry="4" fill={shoe} />
            <rect x="44" y="66" width="30" height="16" rx="6" fill={shorts} />
            <rect x="45" y="36" width="28" height="34" rx="8" fill={accentColor} />
            <Segment x1={44} y1={42} x2={26} y2={58} width={8} color={skin} />
            <Segment x1={74} y1={42} x2={92} y2={58} width={8} color={skin} />
            <Head cx={59} cy={22} dir="front" />
          </g>
        );

      case 'skater_step':
        return (
          <>
            <g transform="translate(18, 10)">
              <text x="58" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">정면 (좌우 균형)</text>
              <Segment x1={58} y1={78} x2={66} y2={122} width={11} color={skin} />
              <ellipse cx="66" cy="124" rx="7" ry="4" fill={shoe} />
              <Segment x1={58} y1={78} x2={32} y2={114} width={10} color={skinBack} />
              <Segment x1={56} y1={42} x2={58} y2={78} width={22} color={accentColor} />
              <Head cx={56} cy={28} dir="front" />
            </g>
            <line x1="150" y1="16" x2="150" y2="146" stroke="#E2E8F0" strokeWidth="1.5" />
            <g transform="translate(174, 10)">
              <text x="64" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={accentColor}>측면 (상체 숙임)</text>
              <Segment x1={56} y1={78} x2={54} y2={122} width={12} color={skin} />
              <ellipse cx="50" cy="124" rx="9" ry="4" fill={shoe} />
              <Segment x1={56} y1={78} x2={92} y2={106} width={10} color={skinBack} />
              <Segment x1={44} y1={48} x2={56} y2={78} width={21} color={accentColor} />
              <Head cx={40} cy={34} dir="left" />
            </g>
          </>
        );
    }
  };

  return (
    <div className={`w-full overflow-hidden rounded-xl bg-slate-50 border border-slate-200 ${className}`}>
      <svg
        viewBox="0 0 320 158"
        className="w-full h-auto block"
        role="img"
        aria-label="운동 자세 입체 안내 그림"
      >
        <line x1="16" y1="138" x2="304" y2="138" stroke="#CBD5E1" strokeWidth="1.5" />
        {renderVolumetric()}
      </svg>
    </div>
  );
};
