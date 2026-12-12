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
   2. Chest X-Ray: Frozen Medical Stable Diffusion + Dual Feature Aggregation
   ============================================================================ */
function ChestXRayPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'cxr'
  return (
    <SvgCanvas
      id={id}
      height={285}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur akademik klasifikasi rontgen dada' : 'Academic architecture diagram for chest X-ray classification'}
    >
      <Zone x={12} y={12} w={184} h={244} title={lang === 'id' ? '1. Encoding Laten' : '1. Latent Encoding'} tone="neutral" />
      <Zone x={208} y={12} w={200} h={244} title={lang === 'id' ? '2. Frozen SD U-Net' : '2. Frozen SD U-Net'} tone="blue" />
      <Zone x={420} y={12} w={236} h={244} title={lang === 'id' ? '3. Dual Feature Aggr.' : '3. Dual Feature Aggr.'} tone="green" />
      <Zone x={668} y={12} w={200} h={244} title={lang === 'id' ? '4. FSA & Klasifikasi' : '4. FSA & Classifier'} tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={26} y={54} w={156} h={48} title="Chest X-Ray (512×512)" sub='+ prompt "A chest X-ray"' tone="neutral" />
      <NodeBox x={26} y={122} w={156} h={46} title="Frozen VAE Encoder" sub="z ∈ ℝ^(4×64×64)" tone="blue" />
      <NodeBox x={26} y={188} w={156} h={44} title="Noise Injection" sub="scheduler · timestep t = 10" tone="gold" />
      <Arrow d="M 104 102 L 104 121" markerId={id} />
      <Arrow d="M 104 168 L 104 187" markerId={id} />

      {/* Stage 2 */}
      <VerticalBox x={222} y={56} w={44} h={176} title="SD v1.4 + LoRA" sub="single forward pass" tone="blue" />
      <NodeBox x={280} y={70} w={116} h={58} title="BlockFeature" sub="up_blocks [B,C,H,W]" tone="blue" stacked />
      <NodeBox x={280} y={156} w={116} h={58} title="AttentionHook" sub="cross-attn maps" tone="violet" stacked />
      <Arrow d="M 182 210 L 198 210 L 198 144 L 221 144" markerId={id} />
      <Arrow d="M 266 144 L 272 144 L 272 99 L 279 99" markerId={id} />
      <Arrow d="M 266 144 L 272 144 L 272 185 L 279 185" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={434} y={64} w={110} h={44} title="DFATB" sub="Spatial + Channel Attn" tone="green" />
      <NodeBox x={434} y={128} w={110} h={44} title="FAFN Gating" sub="Feed-forward gate" tone="green" />
      <NodeBox x={434} y={192} w={110} h={44} title="Diff. Denoising" sub="attn-guided filter" tone="gold" />
      <SumCircle cx={574} cy={144} symbol="⊕" />
      <VerticalBox x={600} y={76} w={42} h={140} title="GAP + Proj" sub="z ∈ ℝ¹²⁸" tone="green" />

      <Arrow d="M 402 99 L 418 99 L 418 86 L 433 86" markerId={id} />
      <Arrow d="M 402 185 L 418 185 L 418 214 L 433 214" markerId={id} />
      <Arrow d="M 489 108 L 489 127" markerId={id} />
      <Arrow d="M 489 172 L 489 191" markerId={id} />
      <Arrow d="M 544 86 L 574 86 L 574 130" markerId={id} />
      <Arrow d="M 544 150 L 560 144" markerId={id} />
      <Arrow d="M 544 214 L 574 214 L 574 158" markerId={id} />
      <Arrow d="M 587 144 L 599 144" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={684} y={54} w={168} h={46} title="Feature Space Aug. (FSA)" sub="SMOTE → N(0,0.01²) → Mixup" tone="gold" />
      <NodeBox x={684} y={120} w={168} h={48} title="MLP Head (Trainable)" sub="LN(128) → 512 → GELU → Drop 0.3" tone="violet" />
      <NodeBox x={684} y={190} w={168} h={46} title="6 Thoracic Classes" sub="Macro F1 45.17% · AUC 77.47%" tone="blue" />
      <Arrow d="M 642 144 L 683 144" markerId={id} />
      <Arrow d="M 642 144 L 660 144 L 660 77 L 683 77" markerId={id} dashed />
      <Arrow d="M 768 100 L 768 119" markerId={id} dashed />
      <Arrow d="M 768 168 L 768 189" markerId={id} />

      <EdgeLabel x={440} y={273} text={lang === 'id' ? 'Evaluasi 4 skenario (Balanced/Imbalanced × None/FSA) vs DINOv2, MaxViT, ConvNeXtV2' : '4-scenario evaluation (Balanced/Imbalanced × None/FSA) vs DINOv2, MaxViT, ConvNeXtV2'} />
    </SvgCanvas>
  )
}

/* ============================================================================
   3. TB Cough Detection: Audio Waveform → MFCC → Stacked LSTM
   ============================================================================ */
function TbCoughPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'tb'
  return (
    <SvgCanvas
      id={id}
      height={265}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur akademik deteksi batuk TB berbasis LSTM' : 'Academic architecture diagram for LSTM TB cough detection'}
    >
      <Zone x={12} y={12} w={200} h={224} title={lang === 'id' ? '1. Akuisisi & Segmentasi' : '1. Audio & Segmentation'} tone="neutral" />
      <Zone x={224} y={12} w={212} h={224} title={lang === 'id' ? '2. Ekstraksi MFCC' : '2. Acoustic Features'} tone="blue" />
      <Zone x={448} y={12} w={204} h={224} title={lang === 'id' ? '3. Stacked LSTM' : '3. Stacked LSTM'} tone="green" />
      <Zone x={664} y={12} w={204} h={224} title={lang === 'id' ? '4. Klasifikasi & Evaluasi' : '4. Decision & Eval'} tone="gold" />

      {/* Stage 1 */}
      <g>
        <rect x={28} y={50} width={168} height={64} rx="7" fill="#FFFFFF" stroke="#444444" strokeWidth="1.2" />
        <text x={112} y={67} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="11" fontWeight="700">
          Raw Audio (16 kHz WAV)
        </text>
        <path d="M 40 92 L 50 92 L 56 78 L 62 104 L 70 84 L 76 98 L 84 92 L 100 92 L 106 74 L 114 106 L 122 80 L 128 100 L 136 92 L 184 92" fill="none" stroke="#1E3A8A" strokeWidth="1.5" />
      </g>
      <NodeBox x={28} y={136} w={168} h={46} title={lang === 'id' ? 'Segmentasi Batuk' : 'Cough Segmentation'} sub="Spectral power threshold · 1.0 s" tone="neutral" />
      <text x={112} y={214} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="9.2">
        CIDRZ + Forced Coughs (n = 2,244)
      </text>
      <Arrow d="M 112 114 L 112 135" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={240} y={50} w={180} h={44} title="STFT & Mel Filterbank" sub="FFT 512 · hop 256 · 40 mels · 60–6k Hz" tone="blue" />
      <NodeBox x={240} y={112} w={180} h={46} title="39-dim MFCC Stack" sub="13 base + Δ + ΔΔ coefficients" tone="blue" stacked />
      <NodeBox x={240} y={176} w={180} h={42} title="Normalize & Pad" sub="Fixed tensor [39 × 63 frames]" tone="neutral" />
      <Arrow d="M 196 159 L 214 159 L 214 72 L 239 72" markerId={id} />
      <Arrow d="M 330 94 L 330 111" markerId={id} />
      <Arrow d="M 330 164 L 330 175" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={464} y={54} w={172} h={46} title="LSTM Layer 1" sub="512 hidden units + BatchNorm" tone="green" />
      <NodeBox x={464} y={118} w={172} h={46} title="LSTM Layer 2" sub="512 hidden units + BatchNorm" tone="green" />
      <NodeBox x={464} y={180} w={172} h={40} title="Regularization" sub="Dropout (0.1) · Adam lr=1e-3" tone="neutral" />
      <Arrow d="M 420 197 L 438 197 L 438 77 L 463 77" markerId={id} />
      <Arrow d="M 550 100 L 550 117" markerId={id} />
      <Arrow d="M 550 164 L 550 179" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={680} y={56} w={172} h={44} title="Fully Connected + Softmax" sub="Binary logits (TB vs Non-TB)" tone="violet" />
      <NodeBox x={680} y={120} w={172} h={48} title="Held-Out Test (10%)" sub="Acc 83.91% · Rec 84.79% · F1 83.00%" tone="gold" />
      <NodeBox x={680} y={184} w={172} h={36} title="Gold Medal Gemastik XVIII" sub="1,039 TB · 1,205 Non-TB · seed 42" tone="gold" />
      <Arrow d="M 636 200 L 654 200 L 654 78 L 679 78" markerId={id} />
      <Arrow d="M 766 100 L 766 119" markerId={id} />
      <Arrow d="M 766 168 L 766 183" markerId={id} dashed />

      <EdgeLabel x={440} y={253} text="80% train / 10% val / 10% test · ReduceLROnPlateau · Early stopping (10 epochs)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   4. FinVibe (C2C): Multimodal WhatsApp Financial Assistant
   ============================================================================ */
function FinVibePipelineSvg({ lang }: { lang: Lang }) {
  const id = 'finvibe'
  return (
    <SvgCanvas
      id={id}
      height={280}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur multimodal FinVibe' : 'Multimodal architecture diagram for FinVibe'}
    >
      <Zone x={12} y={12} w={176} h={240} title={lang === 'id' ? '1. Input WhatsApp' : '1. WhatsApp Input'} tone="neutral" />
      <Zone x={200} y={12} w={224} h={240} title={lang === 'id' ? '2. Ekstraksi Multimodal' : '2. Multimodal Engines'} tone="blue" />
      <Zone x={436} y={12} w={218} h={240} title={lang === 'id' ? '3. Basis Data & RAG' : '3. Storage & RAG Core'} tone="green" />
      <Zone x={666} y={12} w={202} h={240} title={lang === 'id' ? '4. Luaran UMKM' : '4. MSME Outputs'} tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={24} y={54} w={152} h={42} title={lang === 'id' ? 'Pesan Teks (ID)' : 'Informal Text (ID)'} sub='e.g. "habis 20rb / 1.5jt"' tone="neutral" />
      <NodeBox x={24} y={114} w={152} h={42} title="Voice Note (Audio)" sub="WhatsApp OGG / base64" tone="neutral" />
      <NodeBox x={24} y={174} w={152} h={42} title={lang === 'id' ? 'Foto Bukti Transfer' : 'Receipt / Slip Photo'} sub="BCA · Mandiri · BRI · QRIS" tone="neutral" />
      <text x={100} y={238} textAnchor="middle" fill="#555555" fontFamily={SERIF} fontSize="9.2">
        Meta Webhook → FastAPI
      </text>

      {/* Stage 2 */}
      <NodeBox x={214} y={54} w={196} h={42} title="IndoBERT NER" sub="Intent (income/expense) + nominal" tone="blue" />
      <NodeBox x={214} y={114} w={196} h={42} title="Whisper ASR" sub="Speech-to-text → NER pipeline" tone="blue" />
      <NodeBox x={214} y={174} w={196} h={42} title="YOLOv8 Nano + PaddleOCR" sub="Success-status receipt parser" tone="blue" />
      <Arrow d="M 176 75 L 213 75" markerId={id} />
      <Arrow d="M 176 135 L 213 135" markerId={id} />
      <Arrow d="M 176 195 L 213 195" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={450} y={54} w={190} h={44} title="Server Keyword Gate" sub="Blocks unconfirmed chat intents" tone="gold" />
      <NodeBox x={450} y={116} w={190} h={48} title="PostgreSQL + pgvector" sub="Ledger DB · Redis Queue · Fraud" tone="green" stacked />
      <NodeBox x={450} y={186} w={190} h={46} title="Phi-3 Mini RAG" sub="Source-grounded advisory" tone="green" />
      <Arrow d="M 410 75 L 430 75 L 430 140 L 449 140" markerId={id} />
      <Arrow d="M 410 135 L 449 135" markerId={id} />
      <Arrow d="M 410 195 L 430 195 L 430 140 L 449 140" markerId={id} />
      <Arrow d="M 545 98 L 545 115" markerId={id} dashed />
      <Arrow d="M 545 170 L 545 185" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={682} y={56} w={170} h={46} title="SAK EMKM PDF" sub="Automated ReportLab ledger" tone="violet" />
      <NodeBox x={682} y={120} w={170} h={46} title={lang === 'id' ? 'Skor Kredit UMKM' : 'MSME Credit Score'} sub="Cash-flow risk indicator" tone="violet" />
      <NodeBox x={682} y={184} w={170} h={46} title={lang === 'id' ? 'Saran Keuangan' : 'Sourced Advisory'} sub="Reference-backed replies" tone="violet" />
      <Arrow d="M 646 140 L 660 140 L 660 79 L 681 79" markerId={id} />
      <Arrow d="M 646 140 L 681 143" markerId={id} />
      <Arrow d="M 640 209 L 681 207" markerId={id} />

      <EdgeLabel x={440} y={268} text="FastAPI · Docker · 25 pytest checks (endpoints, DB ops, conversation keyword gate)" />
    </SvgCanvas>
  )
}

/* ============================================================================
   5. SIGAP-DIY: Climate-Informed Food Price Early Warning (Gambar 3.1)
   ============================================================================ */
function SigapPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'sigap'
  return (
    <SvgCanvas
      id={id}
      height={285}
      ariaLabel={lang === 'id' ? 'Diagram pipeline akademik SIGAP-DIY' : 'Academic pipeline diagram for SIGAP-DIY'}
    >
      <Zone x={12} y={12} w={204} h={244} title={lang === 'id' ? '1. Data Harga & Iklim' : '1. Price & Climate Data'} tone="neutral" />
      <Zone x={228} y={12} w={218} h={244} title={lang === 'id' ? '2. Rekayasa Fitur' : '2. Feature Engineering'} tone="blue" />
      <Zone x={458} y={12} w={198} h={244} title={lang === 'id' ? '3. Model & Validasi' : '3. Rolling-Origin Model'} tone="green" />
      <Zone x={668} y={12} w={200} h={244} title={lang === 'id' ? '4. Protokol & Uji Ketahanan' : '4. Protocol & Robustness'} tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={26} y={50} w={176} h={48} title="Portal TPID DIY" sub="12 markets · 30,138 clean rows" tone="neutral" />
      <NodeBox x={26} y={114} w={176} h={38} title="Outlier & Eligibility" sub="0.5×–2× med · 3 gating rules" tone="gold" />
      <NodeBox x={26} y={178} w={176} h={52} title="ERA5 Open-Meteo" sub="9 production regions (1991–2026)" tone="blue" />
      <Arrow d="M 114 98 L 114 113" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={242} y={54} w={190} h={56} title={lang === 'id' ? 'Fitur Harga & Musim' : 'Price & Calendar Features'} sub="4w/8w mom · 8w vol · 26w dev · sin/cos" tone="blue" />
      <NodeBox x={242} y={124} w={190} h={40} title="Spike Label (t + 4 wk)" sub="Price jump > 25% (chili)" tone="neutral" />
      <NodeBox x={242} y={178} w={190} h={56} title={lang === 'id' ? 'Anomali Hujan Lag' : 'Distributed Rain Lags'} sub="1–4 wk · 5–8 wk · 9–16 wk vs normal" tone="gold" />
      <Arrow d="M 202 133 L 222 133 L 222 82 L 241 82" markerId={id} />
      <Arrow d="M 202 204 L 241 204" markerId={id} />

      {/* Stage 3 */}
      <SumCircle cx={480} cy={136} symbol="+" />
      <NodeBox x={504} y={62} w={138} h={54} title="Ridge Logistic" sub="C = 0.5 · balanced weights" tone="green" />
      <NodeBox x={504} y={134} w={138} h={46} title="Rolling-Origin" sub="Weekly retrain · 4w purge" tone="green" />
      <NodeBox x={504} y={196} w={138} h={42} title="Adaptive Alarm" sub="p ≥ q₀.₆₅ (prior 26 wk)" tone="gold" />
      <Arrow d="M 432 82 L 480 82 L 480 122" markerId={id} />
      <Arrow d="M 432 206 L 480 206 L 480 150" markerId={id} dashed />
      <Arrow d="M 493 136 L 498 136 L 498 89 L 503 89" markerId={id} />
      <Arrow d="M 573 116 L 573 133" markerId={id} />
      <Arrow d="M 573 180 L 573 195" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={682} y={54} w={172} h={48} title="TPID 4-Tier Status" sub="Green · Yellow · Orange · Red" tone="violet" />
      <NodeBox x={682} y={118} w={172} h={52} title="70-Week Test (DIY)" sub="AUC 0.746 → 0.825 · FA 25.0%" tone="green" />
      <NodeBox x={682} y={186} w={172} h={50} title="32-Yr Placebo Audit" sub="0/32 beat actual (p=0.030) · 19 cities" tone="blue" />
      <Arrow d="M 642 217 L 658 217 L 658 78 L 681 78" markerId={id} />
      <Arrow d="M 658 144 L 681 144" markerId={id} />
      <Arrow d="M 768 170 L 768 185" markerId={id} dashed />

      <EdgeLabel x={440} y={273} text={lang === 'id' ? 'Garis putus-putus menandai jalur anomali cuaca SIGAP-D dibanding pembanding tanpa cuaca' : 'Dashed path isolates SIGAP-D climate anomaly features above the price+calendar baseline'} />
    </SvgCanvas>
  )
}

/* ============================================================================
   6. PASS: Football Possession Segmentation (Fig. 2 of carried_by_admin.pdf)
   ============================================================================ */
function PassPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'pass'
  return (
    <SvgCanvas
      id={id}
      height={285}
      ariaLabel={lang === 'id' ? 'Diagram pipeline akademik segmentasi penguasaan bola PASS' : 'Academic pipeline diagram for PASS football possession segmentation'}
    >
      <Zone x={12} y={12} w={162} h={244} title={lang === 'id' ? '1. Input Tracking' : '1. Input Tracking'} tone="neutral" />
      <Zone x={186} y={12} w={212} h={244} title={lang === 'id' ? '2. Representasi' : '2. Representation'} tone="blue" />
      <Zone x={410} y={12} w={212} h={244} title={lang === 'id' ? '3. Ansambel Model' : '3. Model Ensemble'} tone="green" />
      <Zone x={634} y={12} w={234} h={244} title={lang === 'id' ? '4. Dekoder (dead45)' : '4. Decoding (dead45)'} tone="violet" />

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
   7. CodeSight: Tactile Flowchart Blocks → YOLOv8 INT8 ONNX → Code & Speech
   ============================================================================ */
function CodeSightPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'codesight'
  return (
    <SvgCanvas
      id={id}
      height={260}
      ariaLabel={lang === 'id' ? 'Diagram arsitektur akademik CodeSight' : 'Academic architecture diagram for CodeSight'}
    >
      <Zone x={12} y={12} w={210} h={218} title={lang === 'id' ? '1. Balok Diagram Alur' : '1. Tactile Blocks'} tone="neutral" />
      <Zone x={234} y={12} w={212} h={218} title={lang === 'id' ? '2. Deteksi Edge INT8' : '2. Edge Detection'} tone="blue" />
      <Zone x={458} y={12} w={196} h={218} title={lang === 'id' ? '3. Graf & Sintesis Kode' : '3. Graph & Codegen'} tone="green" />
      <Zone x={666} y={12} w={202} h={218} title={lang === 'id' ? '4. Eksekusi & Suara' : '4. Accessible Output'} tone="violet" />

      {/* Actual flowchart geometric primitives inside Zone 1 */}
      <rect x={30} y={54} width={78} height={26} rx="13" fill="#CBEBFF" stroke="#444444" strokeWidth="1.2" />
      <text x={69} y={71} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Start / End</text>

      <rect x={124} y={54} width={80} height={26} rx="3" fill="#C7F9CC" stroke="#444444" strokeWidth="1.2" />
      <text x={164} y={71} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">Process</text>

      <polygon points="69,96 108,113 69,130 30,113" fill="#FFF4B8" stroke="#444444" strokeWidth="1.2" />
      <text x={69} y={116.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="9.5" fontWeight="700">Decision</text>

      <polygon points="134,100 206,100 196,126 124,126" fill="#E9D8FA" stroke="#444444" strokeWidth="1.2" />
      <text x={165} y={116.5} textAnchor="middle" fill="#111111" fontFamily={SERIF} fontSize="10" fontWeight="700">I / O</text>

      <NodeBox x={30} y={154} w={174} h={52} title="Webcam Stream" sub="Varying lighting & orientations" tone="neutral" />
      <Arrow d="M 117 132 L 117 153" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={250} y={58} w={180} h={58} title="Custom YOLOv8" sub="4 flowchart block classes" tone="blue" />
      <NodeBox x={250} y={144} w={180} h={62} title="ONNX INT8 Quantized" sub="farras_int8.onnx · up to 3× CPU FPS" tone="gold" />
      <Arrow d="M 204 180 L 222 180 L 222 87 L 249 87" markerId={id} />
      <Arrow d="M 340 116 L 340 143" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={474} y={62} w={164} h={56} title="Spatial Graph Parser" sub="Bounding-box order → AST" tone="green" />
      <NodeBox x={474} y={146} w={164} h={56} title="Code Translator" sub="Flowchart AST → runnable code" tone="green" />
      <Arrow d="M 430 175 L 446 175 L 446 90 L 473 90" markerId={id} />
      <Arrow d="M 556 118 L 556 145" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={682} y={62} w={170} h={56} title={lang === 'id' ? 'Eksekusi Program' : 'Program Execution'} sub="Run & validate logic blocks" tone="violet" />
      <NodeBox x={682} y={146} w={170} h={56} title={lang === 'id' ? 'Umpan Balik Suara' : 'Spoken Audio Feedback'} sub="Screen-free learning loop" tone="blue" />
      <Arrow d="M 638 174 L 656 174 L 656 90 L 681 90" markerId={id} />
      <Arrow d="M 656 174 L 681 174" markerId={id} />

      <EdgeLabel x={440} y={248} text="OpenCV · ONNX Runtime · Real-time CPU inference for visually impaired education" />
    </SvgCanvas>
  )
}

/* ============================================================================
   8. Synthetic Data for Indonesian Ethnicities: SDXL + LoRA → XGBoost & ViT
   ============================================================================ */
function SyntheticDataPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'synth'
  return (
    <SvgCanvas
      id={id}
      height={255}
      ariaLabel={lang === 'id' ? 'Diagram pipeline data sintetis SDXL LoRA' : 'Academic pipeline diagram for SDXL LoRA synthetic data'}
    >
      <Zone x={12} y={12} w={188} h={212} title={lang === 'id' ? '1. Dataset Tidak Seimbang' : '1. Scarce Source Data'} tone="neutral" />
      <Zone x={212} y={12} w={218} h={212} title={lang === 'id' ? '2. Fine-Tuning Generatif' : '2. Generative Tuning'} tone="blue" />
      <Zone x={442} y={12} w={196} h={212} title={lang === 'id' ? '3. Augmentasi Latih' : '3. Train Augmentation'} tone="green" />
      <Zone x={650} y={12} w={218} h={212} title={lang === 'id' ? '4. Evaluasi Downstream' : '4. Downstream Eval'} tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={26} y={64} w={160} h={56} title={lang === 'id' ? 'Dataset Etnis Indonesia' : 'Indonesian Ethnicities'} sub="Long-tail class distribution" tone="neutral" stacked />
      <NodeBox x={26} y={148} w={160} h={48} title={lang === 'id' ? 'Kelas Minoritas' : 'Underrepresented'} sub="Low sample count subset" tone="gold" />
      <Arrow d="M 106 126 L 106 147" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={228} y={62} w={186} h={54} title="Stable Diffusion XL" sub="Frozen base weights + LoRA rank" tone="blue" />
      <NodeBox x={228} y={144} w={186} h={54} title="Class-Conditioned Gen." sub="Synthetic minority images" tone="blue" stacked />
      <Arrow d="M 186 172 L 204 172 L 204 89 L 227 89" markerId={id} />
      <Arrow d="M 321 116 L 321 143" markerId={id} />

      {/* Stage 3 */}
      <SumCircle cx={476} cy={124} symbol="+" />
      <NodeBox x={504} y={88} w={122} h={72} title={lang === 'id' ? 'Set Latih Gabungan' : 'Augmented Split'} sub="Real + Synthetic SDXL" tone="green" />
      <Arrow d="M 186 92 L 476 92 L 476 110" markerId={id} dashed />
      <EdgeLabel x={332} y={48} text={lang === 'id' ? 'data asli' : 'real train split'} />
      <Arrow d="M 420 171 L 476 171 L 476 138" markerId={id} />
      <Arrow d="M 489 124 L 503 124" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={668} y={58} w={184} h={46} title="XGBoost Classifier" sub="Tabular / extracted features" tone="violet" />
      <NodeBox x={668} y={118} w={184} h={46} title="Vision Transformer (ViT)" sub="End-to-end visual features" tone="violet" />
      <NodeBox x={668} y={178} w={184} h={34} title={lang === 'id' ? 'Akurasi Meningkat (↑)' : 'Higher Accuracy (↑)'} tone="green" />
      <Arrow d="M 626 124 L 644 124 L 644 81 L 667 81" markerId={id} />
      <Arrow d="M 644 124 L 644 141 L 667 141" markerId={id} />
      <Arrow d="M 760 164 L 760 177" markerId={id} />

      <EdgeLabel x={440} y={244} text="Real split + SDXL/LoRA synthetic augmentation evaluated across classical & transformer classifiers" />
    </SvgCanvas>
  )
}

/* ============================================================================
   9. Audio Classification: HMM (Sequential) vs Multinomial NB (Frequency)
   ============================================================================ */
function AudioClassPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'audio'
  return (
    <SvgCanvas
      id={id}
      height={265}
      ariaLabel={lang === 'id' ? 'Diagram perbandingan pipeline HMM dan Naive Bayes' : 'Academic comparison pipeline of HMM vs Naive Bayes'}
    >
      <Zone x={12} y={12} w={184} h={224} title={lang === 'id' ? '1. Audio & MFCC' : '1. Audio & MFCC'} tone="neutral" />
      <Zone x={208} y={12} w={196} h={224} title={lang === 'id' ? '2. Kuantisasi Vektor' : '2. Vector Quantization'} tone="blue" />
      <Zone x={416} y={12} w={224} h={224} title={lang === 'id' ? '3. Dua Paradigma Model' : '3. Dual Model Paradigms'} tone="green" />
      <Zone x={652} y={12} w={216} h={224} title={lang === 'id' ? '4. Skenario & Hasil' : '4. Benchmark Results'} tone="violet" />

      {/* Stage 1 */}
      <NodeBox x={26} y={56} w={156} h={52} title="Urban Sound Clips" sub="Short vs long · 20%–100% split" tone="neutral" />
      <NodeBox x={26} y={142} w={156} h={58} title="MFCC Extraction" sub="Spectral envelope frames" tone="blue" />
      <Arrow d="M 104 108 L 104 141" markerId={id} />

      {/* Stage 2 */}
      <NodeBox x={224} y={62} w={164} h={56} title="K-Means Clustering" sub="Codebook K ∈ {32 … 512}" tone="blue" />
      <NodeBox x={224} y={148} w={164} h={56} title="Symbolic Codewords" sub="Discrete sequence tokens" tone="gold" />
      <Arrow d="M 182 171 L 198 171 L 198 90 L 223 90" markerId={id} />
      <Arrow d="M 306 118 L 306 147" markerId={id} />

      {/* Stage 3 */}
      <NodeBox x={432} y={56} w={192} h={66} title="Hidden Markov Model" sub="Sequential state transitions P(s_t | s_{t-1})" tone="green" />
      <NodeBox x={432} y={148} w={192} h={66} title="Multinomial Naive Bayes" sub="Bag-of-codewords frequency P(c | f)" tone="blue" />
      <Arrow d="M 388 176 L 406 176 L 406 89 L 431 89" markerId={id} />
      <Arrow d="M 406 176 L 431 181" markerId={id} />

      {/* Stage 4 */}
      <NodeBox x={668} y={60} w={184} h={58} title="HMM (K = 32)" sub="85% Accuracy · compact codebook" tone="neutral" />
      <NodeBox x={668} y={148} w={184} h={64} title="Naive Bayes (Full Set)" sub="90% Accuracy · 95% Precision" tone="green" />
      <Arrow d="M 624 89 L 667 89" markerId={id} />
      <Arrow d="M 624 181 L 667 180" markerId={id} />

      <EdgeLabel x={440} y={253} text="3 evaluation axes: codebook granularity (32–512), training size (20–100%), audio clip duration" />
    </SvgCanvas>
  )
}

/* ============================================================================
   10. Cough Pose Detection & Direction of Arrival (DoA)
   ============================================================================ */
function CoughPosePipelineSvg({ lang }: { lang: Lang }) {
  const id = 'coughpose'
  return (
    <SvgCanvas
      id={id}
      height={248}
      ariaLabel={lang === 'id' ? 'Diagram fusi arah datang suara dan deteksi pose' : 'Academic dual-stream diagram for cough DoA and pose fusion'}
    >
      <Zone x={14} y={12} w={224} h={204} title={lang === 'id' ? '1. Sensor Multimodal' : '1. Multimodal Input'} tone="neutral" />
      <Zone x={252} y={12} w={278} h={204} title={lang === 'id' ? '2. Estimasi Paralel' : '2. Parallel Estimation'} tone="blue" />
      <Zone x={544} y={12} w={322} h={204} title={lang === 'id' ? '3. Fusi & Lokalisasi' : '3. Angular-Spatial Fusion'} tone="green" />

      {/* Stage 1 */}
      <NodeBox x={30} y={54} w={192} h={56} title="Multi-Channel Audio" sub="Acoustic cough event capture" tone="neutral" />
      <NodeBox x={30} y={136} w={192} h={56} title="Group Camera Frame" sub="Multi-person RGB scene" tone="neutral" />

      {/* Stage 2 */}
      <NodeBox x={270} y={54} w={242} h={56} title="Direction of Arrival (DoA)" sub="Estimated sound azimuth angle θ" tone="blue" />
      <NodeBox x={270} y={136} w={242} h={56} title="Visual Pose Detection" sub="Per-person spatial coordinates (x_i, y_i)" tone="violet" />
      <Arrow d="M 222 82 L 269 82" markerId={id} />
      <Arrow d="M 222 164 L 269 164" markerId={id} />

      {/* Stage 3 */}
      <SumCircle cx={586} cy={123} symbol="⊗" />
      <NodeBox x={622} y={70} w={226} h={106} title={lang === 'id' ? 'Lokalisasi Sumber Batuk' : 'Active Cougher Localization'} sub="Angular-to-person correspondence in group" tone="green" />
      <Arrow d="M 512 82 L 586 82 L 586 109" markerId={id} />
      <Arrow d="M 512 164 L 586 164 L 586 137" markerId={id} />
      <Arrow d="M 599 123 L 621 123" markerId={id} />

      <EdgeLabel x={440} y={236} text="Cross-modal alignment between acoustic azimuth and visual human pose keypoints" />
    </SvgCanvas>
  )
}

/* ============================================================================
   11. Oil Palm Mapping with RGB Drones (BPDP 2026 Research Proposal)
   ============================================================================ */
function OilPalmPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'oilpalm'
  return (
    <SvgCanvas
      id={id}
      height={265}
      ariaLabel={lang === 'id' ? 'Diagram usulan pipeline pemetaan sawit drone RGB' : 'Proposed academic pipeline diagram for RGB drone oil palm mapping'}
    >
      <Zone x={12} y={12} w={196} h={224} title={lang === 'id' ? '1. Fotogrametri Drone' : '1. Aerial Photogrammetry'} tone="neutral" />
      <Zone x={220} y={12} w={208} h={224} title={lang === 'id' ? '2. Inventarisasi Peta' : '2. Automated Mapping'} tone="blue" />
      <Zone x={440} y={12} w={204} h={224} title={lang === 'id' ? '3. Skrining Ganoderma' : '3. Disease Screening'} tone="green" />
      <Zone x={656} y={12} w={212} h={224} title={lang === 'id' ? '4. Rute & Sensus (Usulan)' : '4. Routing (Proposed)'} tone="gold" />

      <NodeBox x={26} y={56} w={168} h={54} title="Annual RGB Drone Flight" sub="Plantation block imagery" tone="neutral" />
      <NodeBox x={26} y={144} w={168} h={60} title="OpenDroneMap" sub="Orthomosaic · DSM · camera poses" tone="blue" />
      <Arrow d="M 110 110 L 110 143" markerId={id} />

      <NodeBox x={236} y={56} w={176} h={58} title="Road & Trench Segm." sub="Automated situation map" tone="blue" />
      <NodeBox x={236} y={144} w={176} h={60} title="Tree ID & Vacant Spots" sub="Per-planting-point inventory" tone="blue" />
      <Arrow d="M 194 174 L 210 174 L 210 85 L 235 85" markerId={id} />
      <Arrow d="M 210 174 L 235 174" markerId={id} />

      <NodeBox x={456} y={56} w={172} h={58} title="Crown Re-Cropping" sub="Per-tree canopy extraction" tone="green" />
      <NodeBox x={456} y={144} w={172} h={60} title="Ganoderma Screening" sub="Visual symptom priority score" tone="green" />
      <Arrow d="M 412 174 L 430 174 L 430 85 L 455 85" markerId={id} />
      <Arrow d="M 542 114 L 542 143" markerId={id} />

      <NodeBox x={672} y={56} w={180} h={58} title="Priority Inspection List" sub="vs random / sequential census" tone="gold" />
      <NodeBox x={672} y={144} w={180} h={60} title="Harvest Route Plan" sub="Planned field census (~2,000 trees)" tone="gold" />
      <Arrow d="M 628 174 L 646 174 L 646 85 L 671 85" markerId={id} />
      <Arrow d="M 412 85 L 424 85 L 424 222 L 646 222 L 646 174 L 671 174" markerId={id} dashed />

      <EdgeLabel x={440} y={253} text={lang === 'id' ? 'Proposal Riset BPDP 2026 (rancangan sistem, sensus lapangan ~2.000 pohon direncanakan)' : 'BPDP 2026 Research Proposal (planned system design; ~2,000-tree field census proposed)'} />
    </SvgCanvas>
  )
}

/* ============================================================================
   12. RAGAM: Nitik Batik Sketch Review (BUDAYA GO! 2026 Proposal)
   ============================================================================ */
function RagamPipelineSvg({ lang }: { lang: Lang }) {
  const id = 'ragam'
  return (
    <SvgCanvas
      id={id}
      height={255}
      ariaLabel={lang === 'id' ? 'Diagram alur usulan RAGAM peninjauan motif batik nitik' : 'Proposed academic workflow diagram for RAGAM nitik batik review'}
    >
      <Zone x={12} y={12} w={180} h={212} title={lang === 'id' ? '1. Unggah Sketsa' : '1. Sketch Input'} tone="neutral" />
      <Zone x={204} y={12} w={218} h={212} title={lang === 'id' ? '2. Pencarian Referensi' : '2. Motif Retrieval'} tone="blue" />
      <Zone x={434} y={12} w={206} h={212} title={lang === 'id' ? '3. Pemetaan Anomali' : '3. Anomaly Mapping'} tone="green" />
      <Zone x={652} y={12} w={216} h={212} title={lang === 'id' ? '4. Ulasan Perajin (Usulan)' : '4. Artisan Loop (Prop.)'} tone="gold" />

      <NodeBox x={26} y={84} w={152} h={64} title={lang === 'id' ? 'Sketsa Motif Baru' : 'Draft Motif Sketch'} sub="Young batik designer upload" tone="neutral" />

      <NodeBox x={220} y={56} w={186} h={54} title="Reference Corpus" sub="Batik Nitik 960 + Sarimbit 120" tone="blue" stacked />
      <NodeBox x={220} y={138} w={186} h={56} title="Visual Similarity Search" sub="Cloth-level split · nearest motifs" tone="blue" />
      <Arrow d="M 178 116 L 196 116 L 196 166 L 219 166" markerId={id} />
      <Arrow d="M 313 116 L 313 137" markerId={id} dashed />

      <NodeBox x={450} y={82} w={174} h={68} title="Visual Diff Highlight" sub="Proposed BatikGAN extension" tone="green" />
      <Arrow d="M 406 166 L 424 166 L 424 116 L 449 116" markerId={id} />

      <NodeBox x={668} y={58} w={184} h={54} title={lang === 'id' ? 'Diskusi Pembatik Senior' : 'Expert Artisan Review'} sub="Human decides motif validity" tone="gold" />
      <NodeBox x={668} y={138} w={184} h={56} title={lang === 'id' ? 'Catatan Revisi Berizin' : 'Consented Revision Log'} sub="Documented rationale & ethics" tone="violet" />
      <Arrow d="M 624 116 L 642 116 L 642 85 L 667 85" markerId={id} />
      <Arrow d="M 760 112 L 760 137" markerId={id} />

      <EdgeLabel x={440} y={244} text={lang === 'id' ? 'Proposal BUDAYA GO! 2026 (belum diuji lapangan; bukan penerbit sertifikat IG)' : 'BUDAYA GO! 2026 Proposal (not yet artisan-tested; decision-support only)'} />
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
