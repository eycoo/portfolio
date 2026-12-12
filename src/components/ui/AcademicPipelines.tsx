import { createContext, useContext, useId, type ReactNode } from 'react'

export type Lang = 'en' | 'id'

const MarkerContext = createContext('')

type Tone = 'neutral' | 'blue' | 'green' | 'gold' | 'violet'

const ZONE_PALETTE: Record<Tone, { fill: string; stroke: string; title: string }> = {
  neutral: { fill: '#F7F7F7', stroke: '#A8A8A8', title: '#111111' },
  blue: { fill: '#F1F1FF', stroke: '#7B80FF', title: '#111111' },
  green: { fill: '#F1FFF2', stroke: '#68D96C', title: '#111111' },
  gold: { fill: '#FFFDF0', stroke: '#D4A942', title: '#111111' },
  violet: { fill: '#FBF2FB', stroke: '#C78AC7', title: '#111111' },
}

const NODE_PALETTE: Record<Tone, { fill: string; stroke: string; title: string; sub: string }> = {
  neutral: { fill: '#FFFFFF', stroke: '#444444', title: '#111111', sub: '#333333' },
  blue: { fill: '#CBEBFF', stroke: '#444444', title: '#111111', sub: '#333333' },
  green: { fill: '#C7F9CC', stroke: '#444444', title: '#111111', sub: '#333333' },
  gold: { fill: '#FFF4B8', stroke: '#444444', title: '#111111', sub: '#333333' },
  violet: { fill: '#E9D8FA', stroke: '#444444', title: '#111111', sub: '#333333' },
}

const SERIF = "'Times New Roman', 'STIX Two Text', Times, Georgia, serif"
const SANS = "'Times New Roman', 'STIX Two Text', Times, Georgia, serif"

function SvgCanvas({
  ariaLabel,
  height = 300,
  children,
}: {
  id?: string
  ariaLabel: string
  height?: number
  children: ReactNode
}) {
  const uid = useId().replace(/:/g, '')
  return (
    <MarkerContext.Provider value={uid}>
      <svg
        className="acad-svg"
        viewBox={`0 0 880 ${height}`}
        role="img"
        aria-label={ariaLabel}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id={`arr-${uid}`}
            viewBox="0 0 12 12"
            refX="10"
            refY="6"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#333333" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
          <marker
            id={`arr-dash-${uid}`}
            viewBox="0 0 12 12"
            refX="10"
            refY="6"
            markerWidth="6.5"
            markerHeight="6.5"
            orient="auto"
          >
            <path d="M 1.5 2 L 10 6 L 1.5 10" fill="none" stroke="#666666" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        </defs>
        <rect x="0" y="0" width="880" height={height} rx="6" fill="#FFFFFF" />
        {children}
      </svg>
    </MarkerContext.Provider>
  )
}

function Zone({
  x,
  y,
  w,
  h,
  title,
  tone,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  tone: Tone
}) {
  const p = ZONE_PALETTE[tone]
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={p.fill}
        stroke={p.stroke}
        strokeWidth="1.25"
        strokeDasharray="6 4"
      />
      <text
        x={x + w / 2}
        y={y + 20}
        textAnchor="middle"
        fill={p.title}
        fontFamily={SERIF}
        fontSize="13"
        fontWeight="700"
      >
        {title}
      </text>
    </g>
  )
}

function NodeBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = 'neutral',
  stacked = false,
  italic = false,
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  tone?: Tone
  stacked?: boolean
  italic?: boolean
}) {
  const p = NODE_PALETTE[tone]
  const cy = sub ? y + h * 0.44 : y + h * 0.56
  return (
    <g>
      {stacked && (
        <>
          <rect x={x + 6} y={y + 6} width={w} height={h} rx="7" fill={p.fill} stroke="#666666" strokeWidth="0.95" opacity="0.88" />
          <rect x={x + 3} y={y + 3} width={w} height={h} rx="7" fill={p.fill} stroke="#666666" strokeWidth="1" opacity="0.94" />
        </>
      )}
      <rect x={x} y={y} width={w} height={h} rx="7" fill={p.fill} stroke={p.stroke} strokeWidth="1.2" />
      <text
        x={x + w / 2}
        y={cy}
        textAnchor="middle"
        fill={p.title}
        fontFamily={SERIF}
        fontSize="11.5"
        fontWeight="700"
        fontStyle={italic ? 'italic' : 'normal'}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h * 0.77}
          textAnchor="middle"
          fill={p.sub}
          fontFamily={SANS}
          fontSize="9.3"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function VerticalBox({
  x,
  y,
  w,
  h,
  title,
  sub,
  tone = 'neutral',
}: {
  x: number
  y: number
  w: number
  h: number
  title: string
  sub?: string
  tone?: Tone
}) {
  const p = NODE_PALETTE[tone]
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={p.fill} stroke={p.stroke} strokeWidth="1.2" />
      <g transform={`rotate(-90 ${cx} ${cy})`}>
        <text
          x={cx}
          y={sub ? cy - 4 : cy + 4}
          textAnchor="middle"
          fill={p.title}
          fontFamily={SERIF}
          fontSize="11.5"
          fontWeight="700"
        >
          {title}
        </text>
        {sub && (
          <text x={cx} y={cy + 10} textAnchor="middle" fill={p.sub} fontFamily={SANS} fontSize="9.2">
            {sub}
          </text>
        )}
      </g>
    </g>
  )
}

function Arrow({
  d,
  dashed = false,
}: {
  d: string
  markerId?: string
  dashed?: boolean
}) {
  const uid = useContext(MarkerContext)
  return (
    <path
      d={d}
      fill="none"
      stroke={dashed ? '#666666' : '#333333'}
      strokeWidth={dashed ? '1.15' : '1.3'}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dashed ? '5 3.5' : undefined}
      markerEnd={`url(#${dashed ? `arr-dash-${uid}` : `arr-${uid}`})`}
    />
  )
}

function EdgeLabel({ x, y, text, anchor = 'middle' }: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fill="#444444"
      fontFamily={SERIF}
      fontStyle="italic"
      fontSize="9.8"
      paintOrder="stroke"
      stroke="#FFFFFF"
      strokeWidth="4.5"
      strokeLinejoin="round"
    >
      {text}
    </text>
  )
}

function SumCircle({ cx, cy, symbol = '+' }: { cx: number; cy: number; symbol?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="13" fill="#FFFFFF" stroke="#333333" strokeWidth="1.35" />
      <text x={cx} y={cy + 4.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="16" fontWeight="700">
        {symbol}
      </text>
    </g>
  )
}

function MiniMatrix({ x, y, label, sub }: { x: number; y: number; label: string; sub?: string }) {
  const colors = [
    '#F4C2C2', '#B5D8FA', '#FFF3B0', '#B8F2C6',
    '#B8F2C6', '#FFF3B0', '#D9C2F0', '#B5D8FA',
    '#B5D8FA', '#D9C2F0', '#B8F2C6', '#FFF3B0',
    '#FFF3B0', '#B8F2C6', '#B5D8FA', '#D9C2F0',
  ]
  const size = 12
  return (
    <g>
      {colors.map((c, idx) => {
        const col = idx % 4
        const row = Math.floor(idx / 4)
        return (
          <rect
            key={idx}
            x={x + col * size}
            y={y + row * size}
            width={size}
            height={size}
            fill={c}
            stroke="#999999"
            strokeWidth="0.65"
          />
        )
      })}
      <text x={x + 24} y={y + 62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">
        {label}
      </text>
      {sub && (
        <text x={x + 24} y={y + 74} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="9">
          {sub}
        </text>
      )}
    </g>
  )
}

/* ============================================================================
   1. CD-TER: Original Publication Vector Figure (fig1_pipeline.svg / _en.svg)
   ============================================================================ */
function CdterPipelineSvg({ lang }: { lang: Lang }) {
  const src = lang === 'id' ? '/portfolio/diagrams/cdter_id.svg' : '/portfolio/diagrams/cdter_en.svg'
  const alt =
    lang === 'id'
      ? 'Diagram arsitektur ilmiah 4 tahap CD-TER pada BioEmu v1.1'
      : 'Four-stage scientific architecture diagram of CD-TER on BioEmu v1.1'
  return <img src={src} alt={alt} width={2160} height={680} loading="lazy" className="acad-svg" />
}

/* ============================================================================
   2. Chest X-Ray: Thoracic Radiograph → Frozen U-Net Hourglass → DFA → 6 Classes
   ============================================================================ */
function ChestXRayPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'cxr'
  const heatmap = [
    '#CBEBFF', '#90CAF9', '#FFF4B8', '#F4C2C2',
    '#90CAF9', '#F4C2C2', '#EF9A9A', '#FFF4B8',
    '#CBEBFF', '#FFF4B8', '#90CAF9', '#CBEBFF',
  ]
  return (
    <SvgCanvas
      id={id}
      height={292}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur ilmiah klasifikasi rontgen dada' : 'Scientific architecture diagram for chest X-ray classification'}
    >
      <Zone x={12} y={12} w={184} h={250} title="1. Latent Encoding" tone="neutral" />
      <Zone x={208} y={12} w={218} h={250} title="2. Frozen SD U-Net" tone="blue" />
      <Zone x={438} y={12} w={224} h={250} title="3. Dual Feature Aggr." tone="green" />
      <Zone x={674} y={12} w={194} h={250} title="4. FSA & Classifier" tone="violet" />

      {/* Stage 1: Radiograph visual card + VAE latent noise grid */}
      <g>
        <rect x={26} y={44} width={156} height={82} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        {/* Mini thoracic radiograph plate */}
        <rect x={34} y={52} width={50} height={66} rx="4" fill="#1F2937" stroke="#444444" strokeWidth="0.9" />
        <line x1={59} y1={58} x2={59} y2={112} stroke="#94A3B8" strokeWidth="2.2" />
        <path d="M 55 64 C 42 64, 39 80, 41 102 C 46 105, 52 103, 55 96 Z" fill="#64748B" opacity="0.72" />
        <path d="M 63 64 C 76 64, 79 80, 77 102 C 72 105, 66 103, 63 96 Z" fill="#64748B" opacity="0.72" />
        <path d="M 43 72 Q 59 69, 75 72 M 42 82 Q 59 79, 76 82 M 43 92 Q 59 89, 75 92" fill="none" stroke="#CBD5E1" strokeWidth="0.85" opacity="0.75" />
        <text x={132} y={70} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="11" fontWeight="700">Chest X-Ray</text>
        <text x={132} y={85} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="9.3">512 × 512 px</text>
        <text x={132} y={100} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.8">&ldquo;A chest X-ray&rdquo;</text>
      </g>
      <NodeBox x={26} y={142} w={156} h={42} title="Frozen VAE Encoder" sub="z ∈ ℝ^(4×64×64)" tone="blue" />
      {/* Latent tensor + timestep noise visual */}
      <g>
        <rect x={26} y={200} width={156} height={46} rx="7" fill="#FFF4B8" stroke="#444444" strokeWidth="1.2" />
        {[0, 1, 2, 3].map((ci) =>
          [0, 1, 2].map((ri) => (
            <rect
              key={`${ci}-${ri}`}
              x={34 + ci * 8}
              y={211 + ri * 8}
              width={7}
              height={7}
              fill={(ci + ri) % 2 === 0 ? '#90CAF9' : '#E2E8F0'}
              stroke="#64748B"
              strokeWidth="0.5"
            />
          )),
        )}
        <text x={122} y={220} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.8" fontWeight="700">Noise Injection</text>
        <text x={122} y={235} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9.2">timestep t = 10</text>
      </g>
      <Arrow d="M 104 126 L 104 141" markerId={id} />
      <Arrow d="M 104 184 L 104 199" markerId={id} />

      {/* Stage 2: Mini U-Net Hourglass Schematic + Extracted Feature/Attention Maps */}
      <g>
        <rect x={220} y={44} width={194} height={92} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={317} y={59} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">
          Frozen SD v1.4 U-Net + LoRA
        </text>
        {/* Encoder bars descending -> bottleneck -> Decoder bars ascending */}
        <rect x={236} y={69} width={16} height={54} rx="2" fill="#CBEBFF" stroke="#333333" strokeWidth="1" />
        <rect x={260} y={81} width={15} height={42} rx="2" fill="#CBEBFF" stroke="#333333" strokeWidth="1" />
        <rect x={283} y={93} width={14} height={30} rx="2" fill="#FFF4B8" stroke="#333333" strokeWidth="1" />
        <rect x={305} y={102} width={22} height={21} rx="2" fill="#E9D8FA" stroke="#333333" strokeWidth="1" />
        <rect x={335} y={93} width={14} height={30} rx="2" fill="#C7F9CC" stroke="#333333" strokeWidth="1" />
        <rect x={357} y={81} width={15} height={42} rx="2" fill="#C7F9CC" stroke="#333333" strokeWidth="1" />
        <rect x={380} y={69} width={16} height={54} rx="2" fill="#C7F9CC" stroke="#333333" strokeWidth="1" />
        {/* Skip connections across U-Net */}
        <path d="M 252 75 L 380 75" stroke="#555555" strokeWidth="0.9" strokeDasharray="3 2" />
        <path d="M 275 87 L 357 87" stroke="#555555" strokeWidth="0.9" strokeDasharray="3 2" />
        <text x={316} y={116} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8">mid</text>
        <text x={256} y={132} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.5">down_blocks</text>
        <text x={370} y={132} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.5">up_blocks</text>
      </g>
      <NodeBox x={222} y={154} w={92} h={46} title="BlockFeature" sub="[B, C, H, W]" tone="blue" stacked />
      <NodeBox x={324} y={154} w={88} h={46} title="AttentionHook" sub="cross-attn" tone="violet" stacked />
      <text x={317} y={244} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.8">
        Single forward pass · frozen backbone
      </text>
      <Arrow d="M 182 223 L 198 223 L 198 90 L 219 90" markerId={id} />
      <Arrow d="M 364 124 L 364 142 L 268 142 L 268 153" markerId={id} />
      <Arrow d="M 368 124 L 368 153" markerId={id} />

      {/* Stage 3: Dual Feature Aggregation + Attention Heatmap + Fusion */}
      <NodeBox x={450} y={50} w={114} h={42} title="DFATB" sub="Spatial + Channel Attn" tone="green" />
      <NodeBox x={450} y={110} w={114} h={42} title="FAFN Gating" sub="Feed-forward gate" tone="green" />
      {/* Attention-guided spatial heatmap glyph */}
      <g>
        <rect x={450} y={170} width={114} height={74} rx="7" fill="#FFF4B8" stroke="#444444" strokeWidth="1.2" />
        <text x={507} y={185} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Attn Heatmap</text>
        {heatmap.map((col, idx) => (
          <rect
            key={idx}
            x={479 + (idx % 4) * 14}
            y={192 + Math.floor(idx / 4) * 13}
            width={13}
            height={12}
            fill={col}
            stroke="#777777"
            strokeWidth="0.6"
          />
        ))}
        <text x={507} y={239} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.5">Diff. Denoising filter</text>
      </g>
      <SumCircle cx={588} cy={131} symbol="⊕" />
      <VerticalBox x={614} y={66} w={36} h={134} title="GAP + Proj" sub="z ∈ ℝ¹²⁸" tone="green" />

      <Arrow d="M 268 206 L 268 220 L 430 220 L 430 71 L 449 71" markerId={id} />
      <Arrow d="M 368 206 L 368 228 L 436 228 L 436 207 L 449 207" markerId={id} />
      <Arrow d="M 507 92 L 507 109" markerId={id} />
      <Arrow d="M 564 71 L 588 71 L 588 117" markerId={id} />
      <Arrow d="M 564 131 L 574 131" markerId={id} />
      <Arrow d="M 564 207 L 588 207 L 588 145" markerId={id} />
      <Arrow d="M 601 131 L 613 131" markerId={id} />

      {/* Stage 4: FSA + MLP + 6-Class Probability Histogram */}
      <NodeBox x={688} y={48} w={166} h={42} title="Feature Space Aug. (FSA)" sub="SMOTE → N(0,0.01²) → Mixup" tone="gold" />
      <NodeBox x={688} y={108} w={166} h={44} title="Trainable MLP Head" sub="LN(128) → 512 → GELU → Drop 0.3" tone="violet" />
      <g>
        <rect x={688} y={170} width={166} height={74} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={771} y={185} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">6 Thoracic Classes</text>
        {/* 6-class probability bars */}
        {[24, 14, 34, 11, 19, 9].map((bh, bi) => (
          <rect
            key={bi}
            x={710 + bi * 21}
            y={224 - bh}
            width={13}
            height={bh}
            rx="1.5"
            fill={bi === 2 ? '#68D96C' : '#CBEBFF'}
            stroke="#444444"
            strokeWidth="0.8"
          />
        ))}
        <line x1={704} y1={224} x2={838} y2={224} stroke="#333333" strokeWidth="1" />
        <text x={771} y={238} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.8">Macro F1 45.17% · AUC 77.47%</text>
      </g>
      <Arrow d="M 650 130 L 687 130" markerId={id} />
      <Arrow d="M 650 130 L 664 130 L 664 69 L 687 69" markerId={id} dashed />
      <Arrow d="M 771 90 L 771 107" markerId={id} dashed />
      <Arrow d="M 771 152 L 771 169" markerId={id} />

      <EdgeLabel x={440} y={280} text="4-scenario evaluation (Balanced/Imbalanced × None/FSA) outperforming DINOv2, MaxViT, and ConvNeXtV2" />
    </SvgCanvas>
  )
}

/* ============================================================================
   3. TB Cough Detection: Audio Waveform → Mel-Spectrogram → Unrolled LSTM → Eval
   ============================================================================ */
function TbCoughPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'tb'
  const specCols = [
    ['#CBEBFF', '#CBEBFF', '#FFF4B8', '#F4C2C2', '#FFF4B8', '#CBEBFF', '#CBEBFF', '#FFF4B8', '#CBEBFF'],
    ['#CBEBFF', '#FFF4B8', '#F4C2C2', '#EF9A9A', '#F4C2C2', '#FFF4B8', '#CBEBFF', '#F4C2C2', '#FFF4B8'],
    ['#90CAF9', '#CBEBFF', '#FFF4B8', '#F4C2C2', '#FFF4B8', '#90CAF9', '#CBEBFF', '#FFF4B8', '#90CAF9'],
    ['#90CAF9', '#90CAF9', '#CBEBFF', '#FFF4B8', '#CBEBFF', '#90CAF9', '#90CAF9', '#CBEBFF', '#90CAF9'],
  ]
  return (
    <SvgCanvas
      id={id}
      height={272}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur ilmiah deteksi batuk TB berbasis LSTM' : 'Scientific architecture diagram for LSTM TB cough detection'}
    >
      <Zone x={12} y={12} w={200} h={230} title="1. Audio & Segmentation" tone="neutral" />
      <Zone x={224} y={12} w={212} h={230} title="2. Mel-Spectrogram & MFCC" tone="blue" />
      <Zone x={448} y={12} w={204} h={230} title="3. Unrolled Stacked LSTM" tone="green" />
      <Zone x={664} y={12} w={204} h={230} title="4. Decision & Eval" tone="gold" />

      {/* Stage 1: Acoustic burst waveform with segmentation threshold lines */}
      <g>
        <rect x={26} y={46} width={172} height={78} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={112} y={62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.8" fontWeight="700">Raw Audio (16 kHz WAV)</text>
        <rect x={68} y={69} width={68} height={42} fill="#FFF4B8" opacity="0.55" stroke="#D97706" strokeWidth="0.9" strokeDasharray="3 2" />
        <line x1={34} y1={90} x2={190} y2={90} stroke="#CBD5E1" strokeWidth="0.8" />
        <path d="M 36 90 L 52 90 L 57 86 L 62 93 L 68 90 L 74 75 L 80 107 L 87 72 L 94 108 L 101 77 L 108 103 L 115 80 L 122 98 L 128 87 L 136 90 L 154 90 L 160 87 L 166 93 L 188 90" fill="none" stroke="#1E3A8A" strokeWidth="1.45" />
        <text x={102} y={119} textAnchor="middle" fill="#92400E" fontFamily={SERIF} fontStyle="italic" fontSize="8.5">1.0 s active cough window</text>
      </g>
      <NodeBox x={26} y={142} w={172} h={46} title="Spectral Power Gate" sub="Energy threshold · zero-pad" tone="neutral" />
      <text x={112} y={222} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="9.2">
        CIDRZ + Forced Coughs (n = 2,244)
      </text>
      <Arrow d="M 112 124 L 112 141" markerId={id} />

      {/* Stage 2: Visual Time-Frequency Spectrogram + 39-dim MFCC Tensor */}
      <g>
        <rect x={238} y={46} width={184} height={82} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={330} y={61} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">STFT & Mel Filterbank</text>
        {specCols.map((row, ri) =>
          row.map((col, ci) => (
            <rect key={`${ri}-${ci}`} x={266 + ci * 14} y={68 + ri * 10} width={13} height={9} fill={col} stroke="#FFFFFF" strokeWidth="0.4" />
          )),
        )}
        <text x={253} y={91} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8">f</text>
        <text x={330} y={120} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.5">time frames (63) · 60–6k Hz</text>
      </g>
      <NodeBox x={238} y={144} w={184} h={44} title="39-dim MFCC Stack" sub="13 base + Δ + ΔΔ · [39 × 63]" tone="blue" stacked />
      <text x={330} y={222} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.8">
        FFT 512 · hop 256 · z-score norm
      </text>
      <Arrow d="M 198 165 L 214 165 L 214 87 L 237 87" markerId={id} />
      <Arrow d="M 330 128 L 330 143" markerId={id} />

      {/* Stage 3: Unrolled 2-Layer Recurrent LSTM Cell Diagram */}
      <g>
        <rect x={460} y={46} width={180} height={134} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={550} y={62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">2-Layer LSTM (512 hidden)</text>
        {/* Top LSTM Layer 2 cells */}
        {[472, 530, 588].map((lx, li) => (
          <g key={`l2-${li}`}>
            <rect x={lx} y={74} width={40} height={26} rx="5" fill="#C7F9CC" stroke="#444444" strokeWidth="1.1" />
            <text x={lx + 20} y={90} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="9.2" fontWeight="700">
              {li === 1 ? 'LSTM₂' : `h₂,${li === 0 ? 't-1' : 't'}`}
            </text>
          </g>
        ))}
        {/* Bottom LSTM Layer 1 cells */}
        {[472, 530, 588].map((lx, li) => (
          <g key={`l1-${li}`}>
            <rect x={lx} y={124} width={40} height={26} rx="5" fill="#CBEBFF" stroke="#444444" strokeWidth="1.1" />
            <text x={lx + 20} y={140} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="9.2" fontWeight="700">
              {li === 1 ? 'LSTM₁' : `h₁,${li === 0 ? 't-1' : 't'}`}
            </text>
          </g>
        ))}
        {/* Temporal horizontal & vertical recurrent arrows */}
        <Arrow d="M 512 87 L 529 87" markerId={id} />
        <Arrow d="M 570 87 L 587 87" markerId={id} />
        <Arrow d="M 512 137 L 529 137" markerId={id} />
        <Arrow d="M 570 137 L 587 137" markerId={id} />
        <Arrow d="M 492 124 L 492 101" markerId={id} />
        <Arrow d="M 550 124 L 550 101" markerId={id} />
        <Arrow d="M 608 124 L 608 101" markerId={id} />
        <text x={550} y={170} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.8">
          x₁ … x₆₃ (39-dim) · BatchNorm
        </text>
      </g>
      <NodeBox x={460} y={192} w={180} h={36} title="Regularization" sub="Dropout 0.1 · Adam lr=1e-3" tone="neutral" />
      <Arrow d="M 428 166 L 444 166 L 444 137 L 459 137" markerId={id} />
      <Arrow d="M 550 180 L 550 191" markerId={id} dashed />

      {/* Stage 4: Classification Output + Held-Out Evaluation */}
      <NodeBox x={678} y={48} w={176} h={40} title="FC + Softmax Head" sub="Binary logits: P(TB | x)" tone="violet" />
      <NodeBox x={678} y={102} w={176} h={40} title="TB / Non-TB Decision" sub="Thresholded screening label" tone="green" />
      <g>
        <rect x={678} y={156} width={176} height={72} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={766} y={170} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Held-Out Test (10%)</text>
        {[
          { lbl: 'Rec', v: 84.8, c: '#FFF4B8' },
          { lbl: 'Acc', v: 83.9, c: '#CBEBFF' },
          { lbl: 'F1', v: 83.0, c: '#C7F9CC' },
        ].map((m, mi) => (
          <g key={m.lbl}>
            <text x={688} y={186 + mi * 14} fill="#333333" fontFamily={SERIF} fontSize="8.8">{m.lbl}</text>
            <rect x={712} y={178 + mi * 14} width={96} height={8} rx="2" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.6" />
            <rect x={712} y={178 + mi * 14} width={m.v * 0.96} height={8} rx="2" fill={m.c} stroke="#444444" strokeWidth="0.7" />
            <text x={846} y={186 + mi * 14} textAnchor="end" fill="#111111" fontFamily={SERIF} fontSize="8.5" fontWeight="700">{m.v.toFixed(1)}%</text>
          </g>
        ))}
      </g>
      <Arrow d="M 640 87 L 656 87 L 656 68 L 677 68" markerId={id} />
      <Arrow d="M 766 88 L 766 101" markerId={id} />
      <Arrow d="M 766 142 L 766 155" markerId={id} dashed />

      <EdgeLabel x={440} y={260} text="80% train / 10% val / 10% test · ReduceLROnPlateau · Early stopping (10 epochs)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   4. FinVibe (C2C): Multimodal WhatsApp Glyphs → Extraction → pgvector Cylinder → Ledger
   ============================================================================ */
function FinVibePipelineSvg({ lang }: { lang: Lang }) {
  const id = 'finvibe'
  return (
    <SvgCanvas
      id={id}
      height={280}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur multimodal FinVibe' : 'Multimodal architecture diagram for FinVibe'}
    >
      <Zone x={12} y={12} w={184} h={240} title="1. WhatsApp Input" tone="neutral" />
      <Zone x={208} y={12} w={216} h={240} title="2. Multimodal Engines" tone="blue" />
      <Zone x={436} y={12} w={218} h={240} title="3. Storage & RAG Core" tone="green" />
      <Zone x={666} y={12} w={202} h={240} title="4. MSME Outputs" tone="violet" />

      {/* Stage 1: Real modality mini-glyphs (chat bubble, audio wave, transfer slip) */}
      <g>
        <rect x={24} y={50} width={160} height={46} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <path d="M 34 62 h 22 a 4 4 0 0 1 4 4 v 10 a 4 4 0 0 1 -4 4 h -14 l -6 5 v -5 h -2 a 4 4 0 0 1 -4 -4 v -10 a 4 4 0 0 1 4 -4 z" fill="#C7F9CC" stroke="#333333" strokeWidth="1" />
        <line x1={37} y1={69} x2={53} y2={69} stroke="#333333" strokeWidth="0.9" />
        <line x1={37} y1={74} x2={48} y2={74} stroke="#333333" strokeWidth="0.9" />
        <text x={120} y={70} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Informal Text (ID)</text>
        <text x={120} y={84} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="8.6">&ldquo;habis 20rb / 1.5jt&rdquo;</text>
      </g>
      <g>
        <rect x={24} y={110} width={160} height={46} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <path d="M 32 133 L 36 133 L 39 124 L 42 142 L 46 121 L 49 144 L 53 127 L 56 138 L 60 133" fill="none" stroke="#1E3A8A" strokeWidth="1.4" />
        <text x={120} y={130} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Voice Note (OGG)</text>
        <text x={120} y={144} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.6">WhatsApp audio stream</text>
      </g>
      <g>
        <rect x={24} y={170} width={160} height={48} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        {/* Mini receipt slip icon */}
        <path d="M 34 179 h 22 v 30 l -4 -3 l -4 3 l -3 -3 l -4 3 l -4 -3 l -3 3 z" fill="#FFF4B8" stroke="#333333" strokeWidth="1" />
        <line x1={38} y1={186} x2={52} y2={186} stroke="#333333" strokeWidth="0.85" />
        <line x1={38} y1={191} x2={50} y2={191} stroke="#333333" strokeWidth="0.85" />
        <line x1={38} y1={196} x2={52} y2={196} stroke="#333333" strokeWidth="0.85" />
        <text x={120} y={191} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Transfer Receipt</text>
        <text x={120} y={205} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.6">BCA · Mandiri · QRIS</text>
      </g>
      <text x={104} y={240} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="9">
        Meta Webhook → FastAPI
      </text>

      {/* Stage 2 */}
      <NodeBox x={222} y={52} w={188} h={42} title="IndoBERT NER" sub="Intent (in/out) + nominal" tone="blue" />
      <NodeBox x={222} y={112} w={188} h={42} title="Whisper ASR" sub="Speech-to-text → NER" tone="blue" />
      <NodeBox x={222} y={172} w={188} h={44} title="YOLOv8 Nano + PaddleOCR" sub="Success-status receipt parser" tone="blue" />
      <Arrow d="M 184 73 L 221 73" markerId={id} />
      <Arrow d="M 184 133 L 221 133" markerId={id} />
      <Arrow d="M 184 194 L 221 194" markerId={id} />

      {/* Stage 3: Keyword Gate + Database Cylinder + Vector Space RAG */}
      <NodeBox x={450} y={48} w={190} h={40} title="Server Keyword Gate" sub="Blocks unconfirmed chat intents" tone="gold" />
      {/* Cylindrical database + pgvector visual */}
      <g>
        <rect x={450} y={104} width={190} height={64} rx="7" fill="#C7F9CC" stroke="#444444" strokeWidth="1.2" />
        {/* DB cylinder icon */}
        <path d="M 464 123 v 28 c 0 4 10 7 22 7 s 22 -3 22 -7 v -28" fill="#FFFFFF" stroke="#333333" strokeWidth="1.1" />
        <ellipse cx={486} cy={123} rx={22} ry={6} fill="#CBEBFF" stroke="#333333" strokeWidth="1.1" />
        <path d="M 464 137 c 0 4 10 7 22 7 s 22 -3 22 -7" fill="none" stroke="#555555" strokeWidth="0.9" />
        <text x={574} y={128} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">PostgreSQL</text>
        <text x={574} y={142} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">+ pgvector</text>
        <text x={574} y={157} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.5">Ledger · Redis · Fraud</text>
      </g>
      <NodeBox x={450} y={184} w={190} h={48} title="Phi-3 Mini RAG" sub="Cosine retrieval · grounded advice" tone="green" />
      <Arrow d="M 410 73 L 430 73 L 430 136 L 449 136" markerId={id} />
      <Arrow d="M 410 133 L 449 133" markerId={id} />
      <Arrow d="M 410 194 L 430 194 L 430 136 L 449 136" markerId={id} />
      <Arrow d="M 545 88 L 545 103" markerId={id} dashed />
      <Arrow d="M 545 168 L 545 183" markerId={id} />

      {/* Stage 4: Stacked Ledger Document + Credit Score + Advisory */}
      <g>
        <rect x={686} y={54} width={166} height={58} rx="7" fill="#E9D8FA" stroke="#666666" strokeWidth="1" opacity="0.85" />
        <rect x={682} y={50} width={166} height={58} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        {/* Mini financial ledger table lines */}
        <rect x={692} y={59} width={36} height={40} rx="3" fill="#F8FAFC" stroke="#444444" strokeWidth="0.9" />
        <line x1={696} y1={68} x2={724} y2={68} stroke="#1E3A8A" strokeWidth="1.4" />
        <line x1={696} y1={75} x2={724} y2={75} stroke="#64748B" strokeWidth="0.8" />
        <line x1={696} y1={82} x2={724} y2={82} stroke="#64748B" strokeWidth="0.8" />
        <line x1={696} y1={89} x2={718} y2={89} stroke="#2E7D32" strokeWidth="1.1" />
        <text x={788} y={73} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.8" fontWeight="700">SAK EMKM PDF</text>
        <text x={788} y={88} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.8">ReportLab ledger</text>
      </g>
      <NodeBox x={682} y={124} w={166} h={44} title="MSME Credit Score" sub="Cash-flow risk indicator" tone="violet" />
      <NodeBox x={682} y={184} w={166} h={48} title="Sourced Advisory" sub="Reference-backed replies" tone="violet" />
      <Arrow d="M 640 136 L 658 136 L 658 79 L 681 79" markerId={id} />
      <Arrow d="M 640 136 L 681 146" markerId={id} />
      <Arrow d="M 640 208 L 681 208" markerId={id} />

      <EdgeLabel x={440} y={268} text="FastAPI · Docker · 25 pytest checks (endpoints, DB ops, conversation keyword gate)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   5. SIGAP-DIY: Price Spike Time-Series + Rainfall Hyetograph → Rolling Window → 4-Tier
   ============================================================================ */
function SigapPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'sigap'
  return (
    <SvgCanvas
      id={id}
      height={288}
      ariaLabel={lang === 'id' ? 'Diagram pipeline ilmiah SIGAP-DIY' : 'Scientific pipeline diagram for SIGAP-DIY'}
    >
      <Zone x={12} y={12} w={204} h={246} title="1. Price & Climate Signals" tone="neutral" />
      <Zone x={228} y={12} w={218} h={246} title="2. Feature Engineering" tone="blue" />
      <Zone x={458} y={12} w={198} h={246} title="3. Rolling-Origin Model" tone="green" />
      <Zone x={668} y={12} w={200} h={246} title="4. Protocol & Robustness" tone="violet" />

      {/* Stage 1: Chili Price Spike Curve + ERA5 Rainfall Hyetograph */}
      <g>
        <rect x={26} y={46} width={176} height={88} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={114} y={61} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">TPID DIY Price Series</text>
        {/* Threshold line +25% */}
        <line x1={38} y1={82} x2={190} y2={82} stroke="#B91C1C" strokeWidth="0.9" strokeDasharray="3 2" />
        <text x={186} y={79} textAnchor="end" fill="#B91C1C" fontFamily={SERIF} fontStyle="italic" fontSize="8">+25% spike</text>
        <polyline points="38,112 56,108 72,110 88,96 104,72 118,86 134,104 150,98 166,76 184,92" fill="none" stroke="#1E3A8A" strokeWidth="1.5" />
        <circle cx={104} cy={72} r="3" fill="#B91C1C" />
        <circle cx={166} cy={76} r="3" fill="#B91C1C" />
        <text x={114} y={126} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.5">12 markets · 30,138 clean rows</text>
      </g>
      <g>
        <rect x={26} y={150} width={176} height={92} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={114} y={165} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">ERA5 Rainfall Hyetograph</text>
        {/* Rainfall anomaly bars */}
        {[12, 22, 30, 18, 28, 36, 14, 10, 24, 32].map((rh, ri) => (
          <rect
            key={ri}
            x={40 + ri * 14.5}
            y={220 - rh}
            width={10}
            height={rh}
            rx="1.5"
            fill={rh >= 28 ? '#7B80FF' : '#CBEBFF'}
            stroke="#444444"
            strokeWidth="0.7"
          />
        ))}
        <line x1={36} y1={220} x2={190} y2={220} stroke="#333333" strokeWidth="0.9" />
        <text x={114} y={234} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.5">9 production regions (1991–2026)</text>
      </g>

      {/* Stage 2 */}
      <NodeBox x={242} y={50} w={190} h={52} title="Price & Calendar Features" sub="4w/8w mom · 8w vol · sin/cos" tone="blue" />
      <NodeBox x={242} y={118} w={190} h={42} title="Forward Label (t + 4 wk)" sub="Red chili jump > 25% · 3 rules" tone="neutral" />
      <NodeBox x={242} y={176} w={190} h={56} title="Distributed Rain Lags" sub="1–4 wk · 5–8 wk · 9–16 wk anom." tone="gold" />
      <Arrow d="M 202 90 L 241 90" markerId={id} />
      <Arrow d="M 202 198 L 241 198" markerId={id} />

      {/* Stage 3: Ridge Logistic + Expanding Rolling-Origin Window Visual */}
      <SumCircle cx={480} cy={136} symbol="+" />
      <NodeBox x={504} y={50} w={140} h={46} title="Ridge Logistic" sub="C = 0.5 · balanced" tone="green" />
      <g>
        <rect x={504} y={110} width={140} height={72} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={574} y={125} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Rolling-Origin CV</text>
        {/* Expanding train + 4w purge + test bars */}
        {[0, 1, 2].map((w) => (
          <g key={w}>
            <rect x={514} y={133 + w * 12} width={44 + w * 18} height={8} rx="1.5" fill="#C7F9CC" stroke="#444444" strokeWidth="0.7" />
            <rect x={558 + w * 18} y={133 + w * 12} width={10} height={8} rx="1" fill="#FFF4B8" stroke="#666666" strokeWidth="0.6" />
            <rect x={568 + w * 18} y={133 + w * 12} width={16} height={8} rx="1.5" fill="#CBEBFF" stroke="#444444" strokeWidth="0.7" />
          </g>
        ))}
        <text x={574} y={176} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.2">train · 4w purge · weekly test</text>
      </g>
      <NodeBox x={504} y={196} w={140} h={44} title="Adaptive Alarm" sub="p ≥ q₀.₆₅ (prior 26 wk)" tone="gold" />
      <Arrow d="M 432 76 L 480 76 L 480 122" markerId={id} />
      <Arrow d="M 432 204 L 480 204 L 480 150" markerId={id} dashed />
      <Arrow d="M 493 136 L 498 136 L 498 73 L 503 73" markerId={id} />
      <Arrow d="M 574 96 L 574 109" markerId={id} />
      <Arrow d="M 574 182 L 574 195" markerId={id} />

      {/* Stage 4: 4-Tier Alert Gauge + Evaluation + Placebo */}
      <g>
        <rect x={682} y={50} width={172} height={54} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={768} y={66} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">TPID 4-Tier Status</text>
        {[
          { lbl: 'Safe', c: '#C7F9CC' },
          { lbl: 'Watch', c: '#FFF4B8' },
          { lbl: 'Alert', c: '#FFD8A8' },
          { lbl: 'Peak', c: '#F4C2C2' },
        ].map((tier, ti) => (
          <g key={tier.lbl}>
            <rect x={692 + ti * 39} y={74} width={35} height={20} rx="4" fill={tier.c} stroke="#444444" strokeWidth="0.8" />
            <text x={709.5 + ti * 39} y={87.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8.5" fontWeight="700">{tier.lbl}</text>
          </g>
        ))}
      </g>
      <NodeBox x={682} y={120} w={172} h={52} title="70-Week Test (DIY)" sub="AUC 0.746 → 0.825 · FA 25.0%" tone="green" />
      <NodeBox x={682} y={188} w={172} h={52} title="32-Yr Placebo Audit" sub="0/32 beat actual (p=0.030)" tone="blue" />
      <Arrow d="M 644 218 L 658 218 L 658 77 L 681 77" markerId={id} />
      <Arrow d="M 658 146 L 681 146" markerId={id} />
      <Arrow d="M 768 172 L 768 187" markerId={id} dashed />

      <EdgeLabel x={440} y={276} text="Dashed path isolates SIGAP-D climate anomaly features above the price+calendar baseline" />
    </SvgCanvas>
  )
}

/* ============================================================================
   6. PASS: Football Possession Segmentation (preserved untouched as requested)
   ============================================================================ */
function PassPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'pass'
  return (
    <SvgCanvas
      id={id}
      height={285}
      ariaLabel={lang === 'id' ? 'Diagram pipeline akademik segmentasi penguasaan bola PASS' : 'Academic pipeline diagram for PASS football possession segmentation'}
    >
      <Zone x={12} y={12} w={162} h={244} title="1. Input Tracking" tone="neutral" />
      <Zone x={186} y={12} w={212} h={244} title="2. Representation" tone="blue" />
      <Zone x={410} y={12} w={212} h={244} title="3. Model Ensemble" tone="green" />
      <Zone x={634} y={12} w={234} h={244} title="4. Decoding (dead45)" tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={24} y={56} w={138} h={64} title="Automatic Tracking" sub="199,319 fr · 41% ball miss" tone="neutral" />
      <NodeBox x={24} y={148} w={138} h={58} title="Resample + Mirror" sub="25 → 5 fps · 2 team views" tone="blue" />
      <Arrow d="M 93 120 L 93 147" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={200} y={52} w={122} h={42} title="Team Shape" sub="23 frame channels" tone="blue" />
      <NodeBox x={200} y={114} w={122} h={42} title="Ball + Validity" sub="1 + 5 channels" tone="gold" />
      <NodeBox x={200} y={176} w={122} h={42} title="Player Set" sub="48 × 10 unordered" tone="green" />
      <MiniMatrix x={338} y={96} label="29ch×T" sub="+ player set" />

      <Arrow d="M 162 177 L 178 177 L 178 73 L 199 73" markerId={id} />
      <Arrow d="M 178 135 L 199 135" markerId={id} />
      <Arrow d="M 178 197 L 199 197" markerId={id} />
      <Arrow d="M 322 73 L 337 108" markerId={id} />
      <Arrow d="M 322 135 L 337 120" markerId={id} />
      <Arrow d="M 322 197 L 337 134" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={424} y={64} w={134} h={56} title="Short-Loss PP-TCN" sub="3 seeds × 2 views · 6 blocks" tone="green" stacked />
      <NodeBox x={424} y={156} w={134} h={56} title="Set-Seq BiGRU" sub="2-layer · hidden 32" tone="gold" />
      <SumCircle cx={592} cy={138} symbol="+" />

      <Arrow d="M 388 122 L 402 122 L 402 92 L 423 92" markerId={id} />
      <Arrow d="M 402 122 L 402 184 L 423 184" markerId={id} />
      <Arrow d="M 564 92 L 592 92 L 592 124" markerId={id} />
      <EdgeLabel x={582} y={84} text="0.75" />
      <Arrow d="M 558 184 L 592 184 L 592 152" markerId={id} />
      <EdgeLabel x={582} y={199} text="0.25" />

      {/* Stage 4 */}
      <NodeBox x={648} y={54} w={96} h={42} title="Dead Mask" sub="p_D > 0.45 (≥1s)" tone="neutral" />
      <NodeBox x={648} y={114} w={96} h={42} title="Team Evidence" sub="κ log p_T + gate" tone="blue" />
      <NodeBox x={758} y={54} w={98} h={42} title="Rate ρ" sub="3.64 / min → λ" tone="gold" />
      <NodeBox x={758} y={114} w={98} h={48} title="Reset Viterbi" sub="2-state H/A pass" tone="violet" />
      <NodeBox x={674} y={186} w={182} h={48} title="Merge < 1 s → 25 fps" sub="spellF1 0.772 · macroF1 0.901" tone="green" />

      <Arrow d="M 605 138 L 626 138 L 626 75 L 647 75" markerId={id} />
      <Arrow d="M 696 96 L 696 113" markerId={id} />
      <Arrow d="M 744 135 L 757 135" markerId={id} />
      <Arrow d="M 807 96 L 807 113" markerId={id} dashed />
      <Arrow d="M 807 162 L 807 185" markerId={id} />

      <EdgeLabel x={440} y={273} text="Selected from 96 configs (12 prob families × 8 decoders) on 19 external matches (IDSSE + SkillCorner)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   7. CodeSight: Tactile Flowchart Blocks + BBox Detections → AST Tree → Speech Waves
   ============================================================================ */
function CodeSightPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'codesight'
  return (
    <SvgCanvas
      id={id}
      height={264}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur ilmiah CodeSight' : 'Scientific architecture diagram for CodeSight'}
    >
      <Zone x={12} y={12} w={210} h={222} title="1. Tactile Blocks" tone="neutral" />
      <Zone x={234} y={12} w={212} h={222} title="2. Edge Detection" tone="blue" />
      <Zone x={458} y={12} w={196} h={222} title="3. Spatial AST Graph" tone="green" />
      <Zone x={666} y={12} w={202} h={222} title="4. Accessible Output" tone="violet" />

      {/* Stage 1: Geometric flowchart shapes + camera capture */}
      <rect x={30} y={50} width={78} height={26} rx="13" fill="#CBEBFF" stroke="#444444" strokeWidth="1.2" />
      <text x={69} y={67} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Start / End</text>

      <rect x={124} y={50} width={80} height={26} rx="3" fill="#C7F9CC" stroke="#444444" strokeWidth="1.2" />
      <text x={164} y={67} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Process</text>

      <polygon points="69,92 108,109 69,126 30,109" fill="#FFF4B8" stroke="#444444" strokeWidth="1.2" />
      <text x={69} y={112.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="9.5" fontWeight="700">Decision</text>

      <polygon points="134,96 206,96 196,122 124,122" fill="#E9D8FA" stroke="#444444" strokeWidth="1.2" />
      <text x={165} y={112.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">I / O</text>

      <NodeBox x={30} y={152} w={174} h={56} title="Webcam Frame" sub="Lighting & orientation shifts" tone="neutral" />
      <Arrow d="M 117 128 L 117 151" markerId={id} />

      {/* Stage 2: Mini Bounding-Box Detection Frame + ONNX INT8 */}
      <g>
        <rect x={250} y={48} width={180} height={82} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={340} y={62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Custom YOLOv8 Detections</text>
        {/* Detected boxes inside camera viewport */}
        <rect x={264} y={70} width={54} height={22} rx="2" fill="#CBEBFF" stroke="#1E3A8A" strokeWidth="1" strokeDasharray="3 1.5" />
        <text x={291} y={84} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8">start 0.96</text>
        <rect x={338} y={72} width={78} height={22} rx="2" fill="#FFF4B8" stroke="#92400E" strokeWidth="1" strokeDasharray="3 1.5" />
        <text x={377} y={86} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8">decision 0.94</text>
        <rect x={298} y={100} width={74} height={20} rx="2" fill="#C7F9CC" stroke="#166534" strokeWidth="1" strokeDasharray="3 1.5" />
        <text x={335} y={113} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8">process 0.95</text>
      </g>
      <NodeBox x={250} y={148} w={180} h={62} title="ONNX INT8 Quantized" sub="farras_int8.onnx · up to 3× CPU FPS" tone="gold" />
      <Arrow d="M 204 180 L 222 180 L 222 89 L 249 89" markerId={id} />
      <Arrow d="M 340 130 L 340 147" markerId={id} />

      {/* Stage 3: Visual Directed AST Tree Graph + Code Synthesis */}
      <g>
        <rect x={474} y={48} width={164} height={90} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={556} y={62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Spatial AST Graph</text>
        {/* Tree nodes and directed edges */}
        <circle cx={556} cy={78} r="9" fill="#CBEBFF" stroke="#333333" strokeWidth="1" />
        <text x={556} y={81} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8" fontWeight="700">S</text>
        <circle cx={524} cy={112} r="9" fill="#FFF4B8" stroke="#333333" strokeWidth="1" />
        <text x={524} y={115} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8" fontWeight="700">if</text>
        <circle cx={588} cy={112} r="9" fill="#C7F9CC" stroke="#333333" strokeWidth="1" />
        <text x={588} y={115} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8" fontWeight="700">op</text>
        <line x1={549} y1={85} x2={530} y2={105} stroke="#333333" strokeWidth="1.1" />
        <line x1={563} y1={85} x2={582} y2={105} stroke="#333333" strokeWidth="1.1" />
        <text x={556} y={132} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.3">Top-down bbox ordering</text>
      </g>
      <NodeBox x={474} y={154} w={164} h={56} title="Code Translator" sub="Flowchart AST → runnable code" tone="green" />
      <Arrow d="M 430 179 L 446 179 L 446 93 L 473 93" markerId={id} />
      <Arrow d="M 556 138 L 556 153" markerId={id} />

      {/* Stage 4: Execution + Acoustic Sound-Wave Feedback Glyph */}
      <NodeBox x={682} y={54} w={170} h={54} title="Program Execution" sub="Run & validate logic blocks" tone="violet" />
      <g>
        <rect x={682} y={132} width={170} height={78} rx="7" fill="#CBEBFF" stroke="#444444" strokeWidth="1.2" />
        {/* Speaker + sound arcs */}
        <path d="M 696 164 h 7 l 8 -7 v 24 l -8 -7 h -7 z" fill="#FFFFFF" stroke="#333333" strokeWidth="1" />
        <path d="M 716 163 a 7 7 0 0 1 0 12 M 721 159 a 12 12 0 0 1 0 20" fill="none" stroke="#1E3A8A" strokeWidth="1.3" strokeLinecap="round" />
        <text x={788} y={165} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Spoken Audio</text>
        <text x={788} y={180} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Feedback</text>
        <text x={767} y={200} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.6">Screen-free learning loop</text>
      </g>
      <Arrow d="M 638 182 L 656 182 L 656 81 L 681 81" markerId={id} />
      <Arrow d="M 656 182 L 681 182" markerId={id} />

      <EdgeLabel x={440} y={252} text="OpenCV · ONNX Runtime · Real-time CPU inference for visually impaired education" />
    </SvgCanvas>
  )
}

/* ============================================================================
   8. Synthetic Data: Long-Tail Distribution → SDXL Denoising Trajectory → Balanced Split
   ============================================================================ */
function SyntheticDataPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'synth'
  return (
    <SvgCanvas
      id={id}
      height={282}
      ariaLabel={lang === 'id' ? 'Diagram pipeline data sintetis SDXL LoRA' : 'Scientific pipeline diagram for SDXL LoRA synthetic data'}
    >
      <Zone x={12} y={28} w={188} h={220} title="1. Long-Tail Source Data" tone="neutral" />
      <Zone x={212} y={28} w={218} h={220} title="2. SDXL + LoRA Diffusion" tone="blue" />
      <Zone x={442} y={28} w={196} h={220} title="3. Rebalanced Split" tone="green" />
      <Zone x={650} y={28} w={218} h={220} title="4. Downstream Eval" tone="violet" />

      {/* Stage 1: Visual Long-Tail Class Histogram */}
      <g>
        <rect x={26} y={66} width={160} height={92} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={106} y={81} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Class Skew (Real)</text>
        {[46, 40, 32, 16, 10, 7].map((bh, bi) => (
          <rect
            key={bi}
            x={42 + bi * 21}
            y={140 - bh}
            width={14}
            height={bh}
            rx="1.5"
            fill={bi >= 3 ? '#FFF4B8' : '#CBEBFF'}
            stroke="#444444"
            strokeWidth="0.8"
          />
        ))}
        <line x1={36} y1={140} x2={176} y2={140} stroke="#333333" strokeWidth="0.9" />
        <text x={106} y={152} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.3">Scarce minority classes (amber)</text>
      </g>
      <NodeBox x={26} y={174} w={160} h={48} title="Minority Subset" sub="Selected for LoRA tuning" tone="gold" />
      <Arrow d="M 106 158 L 106 173" markerId={id} />

      {/* Stage 2: Diffusion Reverse-Denoising Trajectory Glyph (x_T -> x_t -> x_0) */}
      <NodeBox x={228} y={66} w={186} h={46} title="Stable Diffusion XL + LoRA" sub="Frozen base + low-rank adapters" tone="blue" />
      <g>
        <rect x={228} y={128} width={186} height={96} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={321} y={143} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Reverse Denoising Process</text>
        {/* x_T pure noise box */}
        <rect x={240} y={154} width={34} height={34} rx="3" fill="#E2E8F0" stroke="#444444" strokeWidth="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
          <rect key={d} x={244 + (d % 3) * 9} y={158 + Math.floor(d / 3) * 9} width={5} height={5} fill={d % 2 === 0 ? '#64748B' : '#94A3B8'} />
        ))}
        {/* x_t intermediate box */}
        <rect x={304} y={154} width={34} height={34} rx="3" fill="#CBEBFF" stroke="#444444" strokeWidth="0.9" />
        <circle cx={321} cy={167} r="6" fill="#64748B" opacity="0.6" />
        <path d="M 311 184 Q 321 173, 331 184" fill="#64748B" opacity="0.55" />
        {/* x_0 clean synthetic portrait box */}
        <rect x={368} y={154} width={34} height={34} rx="3" fill="#C7F9CC" stroke="#444444" strokeWidth="0.9" />
        <circle cx={385} cy={166} r="6" fill="#334155" />
        <path d="M 374 186 Q 385 173, 396 186 Z" fill="#334155" />
        <Arrow d="M 274 171 L 303 171" markerId={id} />
        <Arrow d="M 338 171 L 367 171" markerId={id} />
        <text x={257} y={201} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9">x_T</text>
        <text x={321} y={201} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9">x_t</text>
        <text x={385} y={201} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9">x_0 (syn)</text>
        <text x={321} y={216} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.3">Class-conditioned minority synthesis</text>
      </g>
      <Arrow d="M 186 198 L 204 198 L 204 89 L 227 89" markerId={id} />
      <Arrow d="M 321 112 L 321 127" markerId={id} />

      {/* Stage 3: Rebalanced Histogram (Real + Synthetic Top-Up) */}
      <SumCircle cx={468} cy={144} symbol="+" />
      <g>
        <rect x={494} y={92} width={132} height={106} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={560} y={108} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Balanced Split</text>
        {[46, 40, 36, 16, 10, 8].map((realH, bi) => {
          const synH = Math.max(0, 42 - realH)
          return (
            <g key={bi}>
              <rect x={506 + bi * 18} y={172 - realH} width={12} height={realH} fill="#CBEBFF" stroke="#444444" strokeWidth="0.7" />
              {synH > 0 && (
                <rect x={506 + bi * 18} y={172 - realH - synH} width={12} height={synH} fill="#C7F9CC" stroke="#444444" strokeWidth="0.7" strokeDasharray="2 1" />
              )}
            </g>
          )
        })}
        <line x1={502} y1={172} x2={618} y2={172} stroke="#333333" strokeWidth="0.9" />
        <text x={560} y={188} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.3">Real (blue) + Synth (green)</text>
      </g>
      <Arrow d="M 186 80 L 193 80 L 193 17 L 468 17 L 468 130" markerId={id} dashed />
      <EdgeLabel x={332} y={12} text="real training split" />
      <Arrow d="M 414 176 L 468 176 L 468 158" markerId={id} />
      <Arrow d="M 481 144 L 493 144" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={668} y={72} w={184} h={46} title="XGBoost Classifier" sub="Tabular / extracted features" tone="violet" />
      <NodeBox x={668} y={134} w={184} h={46} title="Vision Transformer (ViT)" sub="End-to-end visual features" tone="violet" />
      <NodeBox x={668} y={196} w={184} h={40} title="Ethnicity Classification" sub="Macro-F1 & minority recall" tone="green" />
      <Arrow d="M 626 144 L 644 144 L 644 95 L 667 95" markerId={id} />
      <Arrow d="M 644 144 L 644 157 L 667 157" markerId={id} />
      <Arrow d="M 760 180 L 760 195" markerId={id} />

      <EdgeLabel x={440} y={268} text="Real split + SDXL/LoRA synthetic augmentation evaluated across classical & transformer classifiers" />
    </SvgCanvas>
  )
}

/* ============================================================================
   9. Audio Classification: Waveform → K-Means Voronoi Scatter → HMM State Graph vs NB
   ============================================================================ */
function AudioClassPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'audio'
  return (
    <SvgCanvas
      id={id}
      height={272}
      ariaLabel={lang === 'id' ? 'Diagram perbandingan pipeline HMM dan Naive Bayes' : 'Scientific comparison pipeline of HMM vs Naive Bayes'}
    >
      <Zone x={12} y={12} w={184} h={230} title="1. Audio & MFCC" tone="neutral" />
      <Zone x={208} y={12} w={196} h={230} title="2. Vector Quantization" tone="blue" />
      <Zone x={416} y={12} w={224} h={230} title="3. Dual Model Paradigms" tone="green" />
      <Zone x={652} y={12} w={216} h={230} title="4. Benchmark Results" tone="violet" />

      {/* Stage 1: Urban audio waveform + MFCC */}
      <g>
        <rect x={26} y={48} width={156} height={74} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={104} y={64} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Urban Sound Clips</text>
        <path d="M 36 90 L 44 82 L 50 98 L 58 75 L 66 104 L 74 80 L 82 95 L 92 72 L 100 106 L 108 78 L 116 99 L 126 84 L 136 96 L 146 80 L 156 94 L 168 90" fill="none" stroke="#1E3A8A" strokeWidth="1.35" />
        <text x={104} y={115} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.5">Short vs long · 20%–100% split</text>
      </g>
      <NodeBox x={26} y={144} w={156} h={62} title="MFCC Extraction" sub="Spectral envelope frames" tone="blue" />
      <Arrow d="M 104 122 L 104 143" markerId={id} />

      {/* Stage 2: K-Means 2D Cluster Scatter Plot + Codeword Sequence */}
      <g>
        <rect x={224} y={48} width={164} height={96} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={306} y={63} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">K-Means Voronoi (K)</text>
        {/* Partition lines */}
        <line x1={302} y1={70} x2={292} y2={132} stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 2" />
        <line x1={238} y1={104} x2={374} y2={98} stroke="#94A3B8" strokeWidth="0.9" strokeDasharray="3 2" />
        {/* Cluster 1 (blue) */}
        {[[252, 82], [262, 76], [272, 86], [258, 92]].map(([cx, cy], i) => (
          <circle key={`c1-${i}`} cx={cx} cy={cy} r="2.8" fill="#7B80FF" />
        ))}
        {/* Cluster 2 (green) */}
        {[[326, 78], [342, 84], [334, 90], [352, 76]].map(([cx, cy], i) => (
          <circle key={`c2-${i}`} cx={cx} cy={cy} r="2.8" fill="#2E7D32" />
        ))}
        {/* Cluster 3 (amber) */}
        {[[318, 114], [334, 120], [348, 110], [326, 124]].map(([cx, cy], i) => (
          <circle key={`c3-${i}`} cx={cx} cy={cy} r="2.8" fill="#D97706" />
        ))}
        {/* Centroid crosses */}
        <text x={264} y={88} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">×</text>
        <text x={338} y={85} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">×</text>
        <text x={331} y={120} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">×</text>
        <text x={306} y={138} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.3">K ∈ &#123;32, 64, …, 512&#125;</text>
      </g>
      <NodeBox x={224} y={162} w={164} h={46} title="Symbolic Codewords" sub="[c₁₂, c₀₄, c₁₉, c₀₄, …]" tone="gold" />
      <Arrow d="M 182 175 L 198 175 L 198 96 L 223 96" markerId={id} />
      <Arrow d="M 306 144 L 306 161" markerId={id} />

      {/* Stage 3: HMM 3-State Markov Transition Graph vs NB Bag-of-Codewords Histogram */}
      <g>
        <rect x={432} y={48} width={192} height={82} rx="7" fill="#C7F9CC" stroke="#444444" strokeWidth="1.2" />
        <text x={528} y={63} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Hidden Markov Model</text>
        {[466, 528, 590].map((sx, si) => (
          <g key={si}>
            <circle cx={sx} cy={92} r="13" fill="#FFFFFF" stroke="#333333" strokeWidth="1.1" />
            <text x={sx} y={95.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontStyle="italic" fontSize="9.5" fontWeight="700">S_{si + 1}</text>
            <path d={`M ${sx - 6} 80 C ${sx - 10} 69, ${sx + 10} 69, ${sx + 6} 80`} fill="none" stroke="#444444" strokeWidth="0.9" />
          </g>
        ))}
        <Arrow d="M 479 92 L 514 92" markerId={id} />
        <Arrow d="M 541 92 L 576 92" markerId={id} />
        <text x={528} y={122} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="8.5">Sequential transitions P(s_t | s_t-1)</text>
      </g>
      <g>
        <rect x={432} y={146} width={192} height={80} rx="7" fill="#CBEBFF" stroke="#444444" strokeWidth="1.2" />
        <text x={528} y={161} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Multinomial Naive Bayes</text>
        {[14, 28, 18, 34, 10, 24, 16].map((h, hi) => (
          <rect key={hi} x={464 + hi * 19} y={206 - h} width={12} height={h} rx="1.5" fill="#FFFFFF" stroke="#333333" strokeWidth="0.85" />
        ))}
        <line x1={458} y1={206} x2={598} y2={206} stroke="#333333" strokeWidth="0.9" />
        <text x={528} y={219} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="8.5">Bag-of-codewords frequency P(c | f)</text>
      </g>
      <Arrow d="M 388 185 L 406 185 L 406 89 L 431 89" markerId={id} />
      <Arrow d="M 406 185 L 431 185" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={668} y={58} w={184} h={62} title="HMM (K = 32)" sub="85% Accuracy · compact codebook" tone="neutral" />
      <NodeBox x={668} y={154} w={184} h={66} title="Naive Bayes (Full Set)" sub="90% Accuracy · 95% Precision" tone="green" />
      <Arrow d="M 624 89 L 667 89" markerId={id} />
      <Arrow d="M 624 186 L 667 186" markerId={id} />

      <EdgeLabel x={440} y={260} text="3 evaluation axes: codebook granularity (32–512), training size (20–100%), audio clip duration" />
    </SvgCanvas>
  )
}

/* ============================================================================
   10. Cough Pose & DoA: Polar Wavefront Azimuth + Skeletal Pose Keypoints → Spatial Match
   ============================================================================ */
function CoughPosePipelineSvg({ lang }: { lang: Lang }) {
  const id = 'coughpose'
  return (
    <SvgCanvas
      id={id}
      height={264}
      ariaLabel={lang === 'id' ? 'Diagram fusi arah datang suara dan deteksi pose' : 'Scientific dual-stream diagram for cough DoA and pose fusion'}
    >
      <Zone x={14} y={12} w={218} h={218} title="1. Multimodal Sensors" tone="neutral" />
      <Zone x={246} y={12} w={278} h={218} title="2. Parallel Estimation" tone="blue" />
      <Zone x={538} y={12} w={328} h={218} title="3. Angular-Spatial Fusion" tone="green" />

      {/* Stage 1 */}
      <NodeBox x={28} y={54} w={190} h={58} title="Multi-Channel Mic Array" sub="Synchronized acoustic capture" tone="neutral" />
      <NodeBox x={28} y={142} w={190} h={58} title="Group RGB Camera" sub="Multi-person classroom / clinic view" tone="neutral" />

      {/* Stage 2: Polar Azimuth Arc (DoA) + Human Stick-Figure Skeletal Pose */}
      <g>
        <rect x={262} y={48} width={246} height={74} rx="7" fill="#CBEBFF" stroke="#444444" strokeWidth="1.2" />
        {/* Mini polar DoA radar arc */}
        <path d="M 276 108 A 34 34 0 0 1 344 108" fill="#FFFFFF" stroke="#444444" strokeWidth="1" />
        <path d="M 288 108 A 22 22 0 0 1 332 108" fill="none" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="2 2" />
        <line x1={310} y1={108} x2={332} y2={82} stroke="#B91C1C" strokeWidth="1.6" />
        <circle cx={310} cy={108} r="3" fill="#1E3A8A" />
        <text x={329} y={97} fill="#B91C1C" fontFamily={SERIF} fontStyle="italic" fontSize="9.5" fontWeight="700">θ</text>
        <text x={426} y={76} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.8" fontWeight="700">Direction of Arrival</text>
        <text x={426} y={92} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9.2">Acoustic azimuth θ_DoA</text>
      </g>
      <g>
        <rect x={262} y={138} width={246} height={78} rx="7" fill="#E9D8FA" stroke="#444444" strokeWidth="1.2" />
        {/* Skeletal pose figure inside bounding box */}
        <rect x={278} y={147} width={56} height={60} rx="3" fill="#FFFFFF" stroke="#666666" strokeWidth="0.9" strokeDasharray="3 2" />
        <circle cx={306} cy={158} r="5.5" fill="none" stroke="#1E3A8A" strokeWidth="1.4" />
        <line x1={306} y1={164} x2={306} y2={185} stroke="#1E3A8A" strokeWidth="1.4" />
        <line x1={292} y1={172} x2={320} y2={172} stroke="#1E3A8A" strokeWidth="1.4" />
        <line x1={306} y1={185} x2={296} y2={202} stroke="#1E3A8A" strokeWidth="1.4" />
        <line x1={306} y1={185} x2={316} y2={202} stroke="#1E3A8A" strokeWidth="1.4" />
        {[[306, 158], [292, 172], [320, 172], [306, 185]].map(([kx, ky], ki) => (
          <circle key={ki} cx={kx} cy={ky} r="2.2" fill="#B91C1C" />
        ))}
        <text x={422} y={168} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.8" fontWeight="700">Visual Pose Keypoints</text>
        <text x={422} y={184} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="9.2">Person coords (x_i, y_i)</text>
      </g>
      <Arrow d="M 218 83 L 261 83" markerId={id} />
      <Arrow d="M 218 171 L 261 171" markerId={id} />

      {/* Stage 3: Top-Down Spatial Sector Matching Active Cougher */}
      <SumCircle cx={574} cy={130} symbol="⊗" />
      <g>
        <rect x={604} y={54} width={246} height={154} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={727} y={71} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="11" fontWeight="700">Active Cougher Localization</text>
        {/* Top-down field of view + highlighted azimuth cone */}
        <path d="M 727 180 L 652 110 A 104 104 0 0 1 802 110 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="0.9" />
        <path d="M 727 180 L 744 106 A 78 78 0 0 1 782 118 Z" fill="#C7F9CC" stroke="#2E7D32" strokeWidth="1" opacity="0.85" />
        {/* 3 people dots, middle-right matched as active cougher */}
        <circle cx={678} cy={124} r="6.5" fill="#E2E8F0" stroke="#444444" strokeWidth="1" />
        <text x={678} y={127} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="7.5">P₁</text>
        <circle cx={714} cy={118} r="6.5" fill="#E2E8F0" stroke="#444444" strokeWidth="1" />
        <text x={714} y={121} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="7.5">P₂</text>
        <circle cx={762} cy={124} r="8" fill="#FFF4B8" stroke="#B91C1C" strokeWidth="1.6" />
        <text x={762} y={127} textAnchor="middle" fill="#B91C1C" fontFamily={SERIF} fontSize="8" fontWeight="700">P₃</text>
        <circle cx={727} cy={180} r="4" fill="#1E3A8A" />
        <text x={727} y={199} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontStyle="italic" fontSize="8.8">
          argmin_i |θ_DoA − atan2(x_i, y_i)| → P₃
        </text>
      </g>
      <Arrow d="M 508 85 L 574 85 L 574 116" markerId={id} />
      <Arrow d="M 508 177 L 574 177 L 574 144" markerId={id} />
      <Arrow d="M 587 130 L 603 130" markerId={id} />

      <EdgeLabel x={440} y={252} text="Cross-modal alignment between acoustic azimuth and visual human pose keypoints" />
    </SvgCanvas>
  )
}

/* ============================================================================
   11. Oil Palm Mapping: Drone Serpentine Flight → Crown Map → Ganoderma → Route
   ============================================================================ */
function OilPalmPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'oilpalm'
  const crowns = [
    { x: 482, y: 80, status: 'ok' },
    { x: 512, y: 80, status: 'warn' },
    { x: 542, y: 80, status: 'ok' },
    { x: 572, y: 80, status: 'ok' },
    { x: 602, y: 80, status: 'warn' },
    { x: 482, y: 108, status: 'ok' },
    { x: 512, y: 108, status: 'vacant' },
    { x: 542, y: 108, status: 'warn' },
    { x: 572, y: 108, status: 'ok' },
    { x: 602, y: 108, status: 'ok' },
  ]
  return (
    <SvgCanvas
      id={id}
      height={272}
      ariaLabel={lang === 'id' ? 'Diagram usulan pipeline pemetaan sawit drone RGB' : 'Proposed scientific pipeline diagram for RGB drone oil palm mapping'}
    >
      <Zone x={12} y={12} w={196} h={230} title="1. Aerial Photogrammetry" tone="neutral" />
      <Zone x={220} y={12} w={208} h={230} title="2. Automated Mapping" tone="blue" />
      <Zone x={440} y={12} w={204} h={230} title="3. Canopy Screening" tone="green" />
      <Zone x={656} y={12} w={212} h={230} title="4. Routing (Proposed)" tone="gold" />

      {/* Stage 1: Serpentine Drone Flight Grid */}
      <g>
        <rect x={26} y={48} width={168} height={82} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={110} y={63} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">RGB Drone Survey Grid</text>
        <path d="M 44 76 H 176 V 90 H 44 V 104 H 176 V 118 H 60" fill="none" stroke="#1E3A8A" strokeWidth="1.3" strokeDasharray="4 2" />
        <circle cx={60} cy={118} r="3.5" fill="#1E3A8A" />
        <line x1={54} y1={112} x2={66} y2={124} stroke="#1E3A8A" strokeWidth="1.2" />
        <line x1={66} y1={112} x2={54} y2={124} stroke="#1E3A8A" strokeWidth="1.2" />
      </g>
      <NodeBox x={26} y={148} w={168} h={60} title="OpenDroneMap" sub="Orthomosaic · DSM · poses" tone="blue" />
      <Arrow d="M 110 130 L 110 147" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={236} y={54} w={176} h={58} title="Road & Trench Segm." sub="Automated situation map" tone="blue" />
      <NodeBox x={236} y={146} w={176} h={62} title="Tree ID & Vacant Spots" sub="Per-planting-point inventory" tone="blue" />
      <Arrow d="M 194 178 L 210 178 L 210 83 L 235 83" markerId={id} />
      <Arrow d="M 210 178 L 235 178" markerId={id} />

      {/* Stage 3: Visual Canopy Crown Map (Healthy Green / Suspect Amber / Vacant Dashed) */}
      <g>
        <rect x={456} y={48} width={172} height={84} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={542} y={62} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Crown Screening Map</text>
        {crowns.map((c, ci) =>
          c.status === 'vacant' ? (
            <circle key={ci} cx={c.x} cy={c.y} r="9" fill="none" stroke="#94A3B8" strokeWidth="1" strokeDasharray="2 2" />
          ) : (
            <circle
              key={ci}
              cx={c.x}
              cy={c.y}
              r="9.5"
              fill={c.status === 'warn' ? '#FFF4B8' : '#C7F9CC'}
              stroke={c.status === 'warn' ? '#B91C1C' : '#2E7D32'}
              strokeWidth={c.status === 'warn' ? '1.4' : '1'}
            />
          ),
        )}
        <text x={542} y={126} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.2">Green: healthy · Red: Ganoderma · ○ vacant</text>
      </g>
      <NodeBox x={456} y={148} w={172} h={60} title="Ganoderma Priority Score" sub="Per-crown visual symptom rank" tone="green" />
      <Arrow d="M 412 178 L 430 178 L 430 90 L 455 90" markerId={id} />
      <Arrow d="M 542 132 L 542 147" markerId={id} />

      {/* Stage 4: Priority Inspection Route Polyline */}
      <g>
        <rect x={672} y={48} width={180} height={84} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={762} y={63} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.2" fontWeight="700">Priority Inspection Route</text>
        <polyline points="694,112 728,84 776,106 824,80" fill="none" stroke="#B91C1C" strokeWidth="1.5" strokeDasharray="4 2" />
        {[
          [694, 112, '1'],
          [728, 84, '2'],
          [776, 106, '3'],
          [824, 80, '4'],
        ].map(([rx, ry, num]) => (
          <g key={String(num)}>
            <circle cx={Number(rx)} cy={Number(ry)} r="8" fill="#FFF4B8" stroke="#B91C1C" strokeWidth="1.2" />
            <text x={Number(rx)} y={Number(ry) + 3} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="8.5" fontWeight="700">{num}</text>
          </g>
        ))}
        <text x={762} y={126} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.2">Targeted check vs random census</text>
      </g>
      <NodeBox x={672} y={148} w={180} h={60} title="Harvest Route Plan" sub="Planned field census (~2,000 trees)" tone="gold" />
      <Arrow d="M 628 178 L 646 178 L 646 90 L 671 90" markerId={id} />
      <Arrow d="M 412 83 L 424 83 L 424 228 L 646 228 L 646 178 L 671 178" markerId={id} dashed />

      <EdgeLabel x={440} y={260} text="BPDP 2026 Research Proposal (planned system design; ~2,000-tree field census proposed)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   12. RAGAM: Nitik Batik Geometric Dot Tile → k-NN Retrieval → Anomaly Diff → Artisan Loop
   ============================================================================ */
function RagamPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'ragam'
  return (
    <SvgCanvas
      id={id}
      height={264}
      ariaLabel={lang === 'id' ? 'Diagram alur usulan RAGAM peninjauan motif batik nitik' : 'Proposed scientific workflow diagram for RAGAM nitik batik review'}
    >
      <Zone x={12} y={12} w={180} h={220} title="1. Nitik Sketch Input" tone="neutral" />
      <Zone x={204} y={12} w={218} h={220} title="2. Motif Retrieval" tone="blue" />
      <Zone x={434} y={12} w={206} h={220} title="3. Anomaly Diff Map" tone="green" />
      <Zone x={652} y={12} w={216} h={220} title="4. Artisan Loop (Prop.)" tone="gold" />

      {/* Stage 1: Geometric Nitik Batik Dot-Rosette Motif Tile */}
      <g>
        <rect x={26} y={54} width={152} height={152} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={102} y={71} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Draft Nitik Motif</text>
        {/* 5x5 symmetric geometric batik nitik pattern */}
        <rect x={60} y={82} width={84} height={84} rx="4" fill="#FFFDF5" stroke="#8B5A2B" strokeWidth="1.1" />
        {[0, 1, 2, 3, 4].map((ri) =>
          [0, 1, 2, 3, 4].map((ci) => {
            const isCenter = ri === 2 && ci === 2
            const isCross = ri === 2 || ci === 2
            return (
              <circle
                key={`${ri}-${ci}`}
                cx={72 + ci * 15}
                cy={94 + ri * 15}
                r={isCenter ? 4.2 : isCross ? 3.2 : 2}
                fill={isCenter ? '#8B5A2B' : isCross ? '#1E3A8A' : '#B48C5A'}
              />
            )
          }),
        )}
        <text x={102} y={184} textAnchor="middle" fill="#333333" fontFamily={SERIF} fontSize="8.8">Young designer sketch</text>
        <text x={102} y={197} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontStyle="italic" fontSize="8.4">Geometric dot-grid upload</text>
      </g>

      {/* Stage 2: Reference Corpus + k-NN Similarity */}
      <NodeBox x={220} y={54} w={186} h={56} title="Reference Corpus" sub="Batik Nitik 960 + Sarimbit 120" tone="blue" stacked />
      <NodeBox x={220} y={140} w={186} h={64} title="Visual Similarity Search" sub="Cloth-level split · top-k motifs" tone="blue" />
      <Arrow d="M 178 130 L 196 130 L 196 172 L 219 172" markerId={id} />
      <Arrow d="M 313 116 L 313 139" markerId={id} dashed />

      {/* Stage 3: Visual Anomaly Diff Overlay Grid */}
      <g>
        <rect x={450} y={56} width={174} height={150} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={537} y={73} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10.5" fontWeight="700">Visual Diff Overlay</text>
        {[0, 1, 2, 3].map((ri) =>
          [0, 1, 2, 3].map((ci) => {
            const anomaly = (ri === 1 && ci === 2) || (ri === 2 && ci === 1)
            return (
              <rect
                key={`${ri}-${ci}`}
                x={493 + ci * 22}
                y={84 + ri * 20}
                width={20}
                height={18}
                rx="2"
                fill={anomaly ? '#F4C2C2' : '#C7F9CC'}
                stroke={anomaly ? '#B91C1C' : '#64748B'}
                strokeWidth={anomaly ? '1.3' : '0.7'}
              />
            )
          }),
        )}
        <text x={537} y={181} textAnchor="middle" fill="#B91C1C" fontFamily={SERIF} fontStyle="italic" fontSize="8.6">Highlighted motif deviation</text>
        <text x={537} y={195} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="8.4">Proposed BatikGAN extension</text>
      </g>
      <Arrow d="M 406 172 L 424 172 L 424 131 L 449 131" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={668} y={56} w={184} h={58} title="Expert Artisan Review" sub="Human decides motif validity" tone="gold" />
      <NodeBox x={668} y={142} w={184} h={62} title="Consented Revision Log" sub="Documented rationale & ethics" tone="violet" />
      <Arrow d="M 624 131 L 642 131 L 642 85 L 667 85" markerId={id} />
      <Arrow d="M 760 114 L 760 141" markerId={id} />

      <EdgeLabel x={440} y={252} text="BUDAYA GO! 2026 Proposal (not yet artisan-tested; decision-support only)" />
    </SvgCanvas>
  )
}

export function AcademicPipeline({ projectId, lang }: { projectId: string; lang: Lang }) {
  switch (projectId) {
    case 'cd-ter':
      return <CdterPipelineSvg lang={lang} />
    case 'chest-xray':
      return <ChestXRayPipelineSvg lang={lang} />
    case 'tb-cough':
      return <TbCoughPipelineSvg lang={lang} />
    case 'finvibe':
      return <FinVibePipelineSvg lang={lang} />
    case 'sigap-diy':
      return <SigapPipelineSvg lang={lang} />
    case 'pass':
      return <PassPipelineSvg lang={lang} />
    case 'codesight':
      return <CodeSightPipelineSvg lang={lang} />
    case 'synthetic-data':
      return <SyntheticDataPipelineSvg lang={lang} />
    case 'audio-classification':
      return <AudioClassPipelineSvg lang={lang} />
    case 'cough-pose':
      return <CoughPosePipelineSvg lang={lang} />
    case 'oil-palm-drone-mapping':
      return <OilPalmPipelineSvg lang={lang} />
    case 'ragam':
      return <RagamPipelineSvg lang={lang} />
    default:
      return null
  }
}
