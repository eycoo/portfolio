import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface StageSpec {
  id: string
  tab: string
  heading: string
  formula: string
  detail: string
  axisLabel: string
  metricIndex: 0 | 1 | 2
}

const STAGES: StageSpec[] = [
  {
    id: 'relax',
    tab: '1. Relax',
    heading: 'BioEmu v1.1 + OpenMM Relaxation',
    formula: 'C_clash < 2.2 Å (excl. SG–SG)',
    detail: 'Disulfide-aware OpenMM clears raw side-chain clashes across 40 conformers.',
    axisLabel: 'Uniform prior 1/N',
    metricIndex: 0,
  },
  {
    id: 'bias',
    tab: '2. Bias',
    heading: 'Raw Vina Pocket-Volume Trap',
    formula: 'E(x, L) = E_spec + b(x)',
    detail: 'Inflated cavity x₃ scores highest via spurious volume contacts (ρ_vol +0.380).',
    axisLabel: 'Raw Vina score −E(x, L)',
    metricIndex: 1,
  },
  {
    id: 'decoys',
    tab: '3. Decoys',
    heading: 'Contrastive Decoy Subtraction',
    formula: 's̃_α = −E(x, L) + α Ē_D(x)',
    detail: 'RDKit decoys also fit dilated trap x₃, cancelling additive volume bias b(x).',
    axisLabel: 'Contrastive score s̃_α',
    metricIndex: 1,
  },
  {
    id: 'reweight',
    tab: '4. Reweight',
    heading: 'Boltzmann + KDE Reweighting',
    formula: 'w_i(β*) ∝ exp(κ ln p̂ + β* s̃_α)',
    detail: 'Brent ESS calibration (γ = 0.50) concentrates weight onto holo conformer x₂.',
    axisLabel: 'Boltzmann weight w_i(β*)',
    metricIndex: 2,
  },
]

const STEP_MS = 3400

export default function CdterMechanismViz() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setPlaying(false)
        setStep(2)
      }
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView || reducedMotion) return
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % STAGES.length)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [playing, inView, reducedMotion])

  const current = STAGES[step]

  const selectStep = (index: number) => {
    setStep(index)
    setPlaying(false)
  }

  return (
    <div
      ref={rootRef}
      className="cdter-mech"
      data-step={step}
      data-playing={playing && inView && !reducedMotion ? 'true' : 'false'}
      aria-label="Interactive step-by-step visualization of CD-TER cryptic-pocket conformer selection"
    >
      <div className="cdter-mech__bar">
        <div className="cdter-mech__steps" role="tablist" aria-label="CD-TER mechanism stages">
          {STAGES.map((stage, i) => {
            const active = i === step
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cdter-mech__tab ${active ? 'cdter-mech__tab--on' : ''}`}
                onClick={() => selectStep(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    selectStep((i + 1) % STAGES.length)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    selectStep((i - 1 + STAGES.length) % STAGES.length)
                  }
                }}
              >
                <span>{stage.tab}</span>
                {active && (
                  <span
                    key={`prog-${step}-${playing ? 'play' : 'pause'}`}
                    className="cdter-mech__tab-bar"
                    style={{ ['--step-ms' as string]: `${STEP_MS}ms` }}
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className="cdter-mech__play"
          aria-pressed={!playing}
          aria-label={playing ? 'Pause CD-TER animation' : 'Play CD-TER animation'}
          onClick={() => {
            if (reducedMotion) {
              setStep((prev) => (prev + 1) % STAGES.length)
              return
            }
            setPlaying((p) => !p)
          }}
        >
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>
      </div>

      <div className="cdter-mech__head">
        <div className="cdter-mech__title-row">
          <span className="cdter-mech__stage-title">{current.heading}</span>
          <span className="cdter-mech__formula">{current.formula}</span>
        </div>
        <p className="cdter-mech__detail">{current.detail}</p>
      </div>

      <svg
        className="cdter-mech__svg"
        viewBox="0 0 480 250"
        role="img"
        aria-label={`${current.heading}: ${current.detail}`}
      >
        <defs>
          <pattern id="cdter-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#F6B846" strokeWidth="1.2" opacity="0.5" />
          </pattern>
        </defs>

        {/* Subtle chamber lane dividers */}
        <line x1="160" y1="14" x2="160" y2="226" stroke="#242934" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="320" y1="14" x2="320" y2="226" stroke="#242934" strokeWidth="1" strokeDasharray="3 4" />

        {/* Conformer Archetype Headers */}
        <text x="80" y="18" textAnchor="middle" className="cdter-mech__col-label">
          x₁ · Apo Closed
        </text>
        <text
          x="240"
          y="18"
          textAnchor="middle"
          className={`cdter-mech__col-label ${step >= 2 ? 'cdter-mech__col-label--holo' : ''}`}
        >
          x₂ · Holo Cryptic
        </text>
        <text
          x="400"
          y="18"
          textAnchor="middle"
          className={`cdter-mech__col-label ${step === 1 ? 'cdter-mech__col-label--warn' : ''}`}
        >
          x₃ · Dilated Cavity
        </text>

        {/* ==================== POCKET 1: APO CLOSED (x1) ==================== */}
        <g className="cdter-mech__pocket cdter-mech__pocket--c1">
          {/* Left & right closed protein lobes */}
          <path
            d="M 24 114 L 24 68 C 24 56, 42 52, 58 58 C 70 62, 76 74, 76 92 C 76 102, 74 110, 72 114 Z"
            fill="#1D222D"
            stroke="#4F5A6E"
            strokeWidth="1.5"
          />
          <path
            d="M 136 114 L 136 68 C 136 56, 118 52, 102 58 C 90 62, 84 74, 84 92 C 84 102, 86 110, 88 114 Z"
            fill="#1D222D"
            stroke="#4F5A6E"
            strokeWidth="1.5"
          />
          <line x1="22" y1="114" x2="138" y2="114" stroke="#363E4E" strokeWidth="1.2" />
          {/* Steric clash marks cleared in Step 0 */}
          <g className="cdter-mech__clash">
            <path d="M 75 76 L 85 86 M 85 76 L 75 86" stroke="#F6B846" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M 76 93 L 84 101 M 84 93 L 76 101" stroke="#F6B846" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </g>

        {/* ==================== POCKET 2: HOLO CRYPTIC (x2) ==================== */}
        <g className="cdter-mech__pocket cdter-mech__pocket--c2">
          {/* Subtle selection ring active in Step 3 */}
          <rect
            x="176"
            y="44"
            width="128"
            height="76"
            rx="10"
            className="cdter-mech__holo-ring"
          />
          {/* Sculpted cryptic pocket contour matching hexagonal ligand L */}
          <path
            d="M 184 114 L 184 68 C 184 56, 198 54, 212 60 L 218 68 L 214 84 L 224 102 L 256 102 L 266 84 L 262 68 L 268 60 C 282 54, 296 56, 296 68 L 296 114 Z"
            fill="#1D222D"
            className="cdter-mech__contour-c2"
            strokeWidth="1.6"
          />
          <line x1="182" y1="114" x2="298" y2="114" stroke="#363E4E" strokeWidth="1.2" />
          {/* OpenMM clash mark cleared in Step 0 */}
          <g className="cdter-mech__clash">
            <path d="M 218 62 L 226 70 M 226 62 L 218 70" stroke="#F6B846" strokeWidth="1.6" strokeLinecap="round" />
          </g>
          {/* H-bond specific contacts active in Steps 2-3 */}
          <g className="cdter-mech__hbonds">
            <line x1="216" y1="84" x2="225" y2="84" stroke="#4AE098" strokeWidth="1.4" strokeDasharray="2 2" />
            <line x1="255" y1="84" x2="264" y2="84" stroke="#4AE098" strokeWidth="1.4" strokeDasharray="2 2" />
            <line x1="240" y1="97" x2="240" y2="102" stroke="#4AE098" strokeWidth="1.4" strokeDasharray="2 2" />
          </g>
        </g>

        {/* ==================== POCKET 3: DILATED CAVITY (x3) ==================== */}
        <g className="cdter-mech__pocket cdter-mech__pocket--c3">
          {/* Artificially wide, over-dilated non-specific pocket */}
          <path
            d="M 340 114 L 340 66 C 340 55, 350 53, 358 60 L 362 96 C 362 104, 372 106, 400 106 C 428 106, 438 104, 438 96 L 442 60 C 450 53, 460 55, 460 66 L 460 114 Z"
            fill="#1D222D"
            className="cdter-mech__contour-c3"
            strokeWidth="1.6"
          />
          <line x1="338" y1="114" x2="462" y2="114" stroke="#363E4E" strokeWidth="1.2" />
          {/* Volume span marker active in Step 1 */}
          <g className="cdter-mech__vol-arc">
            <line x1="365" y1="68" x2="435" y2="68" stroke="#F6B846" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="400" y="63" textAnchor="middle" fill="#F6B846" fontSize="8.5" fontWeight="600">
              large V_pocket
            </text>
          </g>
        </g>

        {/* ==================== ANIMATED COGNATE LIGANDS (L) ==================== */}
        {/* Cognate L in x1 (blocked outside closed cleft) */}
        <g className="cdter-mech__lig cdter-mech__lig--c1">
          <polygon
            points="80,38 91,44 91,56 80,62 69,56 69,44"
            fill="#193354"
            stroke="#68AEFF"
            strokeWidth="1.7"
          />
          <text x="80" y="53" textAnchor="middle" fill="#E8F2FF" fontSize="9.5" fontWeight="700">L</text>
        </g>

        {/* Cognate L in x2 (snugly docks into shaped cryptic pocket) */}
        <g className="cdter-mech__lig cdter-mech__lig--c2">
          <polygon
            points="240,38 253,45 253,58 240,65 227,58 227,45"
            fill="#193354"
            className="cdter-mech__lig-c2-poly"
            strokeWidth="1.8"
          />
          <text x="240" y="55" textAnchor="middle" fill="#F3F8FF" fontSize="10" fontWeight="700">L</text>
        </g>

        {/* Cognate L in x3 (loosely enters wide dilated cavity) */}
        <g className="cdter-mech__lig cdter-mech__lig--c3">
          <polygon
            points="386,38 397,44 397,56 386,62 375,56 375,44"
            fill="#193354"
            stroke="#68AEFF"
            strokeWidth="1.6"
          />
          <text x="386" y="53" textAnchor="middle" fill="#E8F2FF" fontSize="9.5" fontWeight="700">L</text>
        </g>

        {/* ==================== ANIMATED RDKIT DECOYS (D) ==================== */}
        {/* Decoy D in x1 (blocked) */}
        <g className="cdter-mech__dec cdter-mech__dec--c1">
          <polygon points="103,38 115,58 91,58" fill="#322819" stroke="#F6B846" strokeWidth="1.4" />
          <text x="103" y="55" textAnchor="middle" fill="#FCE2A6" fontSize="8.8" fontWeight="700">D</text>
        </g>

        {/* Decoy D in x2 (rejected by shaped holo pocket) */}
        <g className="cdter-mech__dec cdter-mech__dec--c2">
          <polygon points="274,36 286,56 262,56" fill="#322819" stroke="#F6B846" strokeWidth="1.5" />
          <text x="274" y="53" textAnchor="middle" fill="#FCE2A6" fontSize="8.8" fontWeight="700">D</text>
          <text x="292" y="45" fill="#F6B846" fontSize="9.5" fontWeight="700">✕</text>
        </g>

        {/* Decoy D in x3 (fits effortlessly into dilated bowl -> exposes bias!) */}
        <g className="cdter-mech__dec cdter-mech__dec--c3">
          <polygon points="416,38 429,59 403,59" fill="#322819" stroke="#F6B846" strokeWidth="1.6" />
          <text x="416" y="56" textAnchor="middle" fill="#FCE2A6" fontSize="9" fontWeight="700">D</text>
        </g>

        {/* ==================== SYNCHRONIZED SCORE / WEIGHT BARS ==================== */}
        <line x1="16" y1="130" x2="464" y2="130" stroke="#242934" strokeWidth="1" />
        <text x="18" y="146" className="cdter-mech__axis-label">
          {current.axisLabel}
        </text>

        {/* Baseline at y = 216, max bar height = 56px (y = 160..216) */}
        <line x1="24" y1="216" x2="456" y2="216" stroke="#363E4E" strokeWidth="1.1" />

        {/* Ghost bias cancellation region on x3 visible in Step 2 (Decoys) */}
        <g className="cdter-mech__cut">
          <rect
            x="374"
            y="163"
            width="52"
            height="37"
            rx="3"
            fill="url(#cdter-hatch)"
            stroke="#F6B846"
            strokeWidth="1.1"
            strokeDasharray="3 2"
          />
          <rect x="378" y="174" width="44" height="15" rx="3" fill="#12141A" opacity="0.92" />
          <text x="400" y="185" textAnchor="middle" fill="#F6B846" fontSize="9.2" fontWeight="700">
            −α Ē_D
          </text>
        </g>

        {/* Bar 1 (x1 Apo) */}
        <rect x="54" y="160" width="52" height="56" rx="4" className="cdter-mech__bar-fill cdter-mech__bar-fill--c1" />
        {/* Bar 2 (x2 Holo) */}
        <rect x="214" y="160" width="52" height="56" rx="4" className="cdter-mech__bar-fill cdter-mech__bar-fill--c2" />
        {/* Bar 3 (x3 Dilated) */}
        <rect x="374" y="160" width="52" height="56" rx="4" className="cdter-mech__bar-fill cdter-mech__bar-fill--c3" />

        {/* Dynamic rank callouts */}
        <text x="400" y="156" textAnchor="middle" className="cdter-mech__tag cdter-mech__tag--bias">
          #1 Volume Trap
        </text>
        <text x="240" y="156" textAnchor="middle" className="cdter-mech__tag cdter-mech__tag--specific">
          #1 Debiased
        </text>
        <text x="240" y="156" textAnchor="middle" className="cdter-mech__tag cdter-mech__tag--selected">
          Selected Holo
        </text>

        {/* Legend Footer */}
        <g transform="translate(0, 238)">
          <polygon points="48,-4 53,-1 53,4 48,7 43,4 43,-1" fill="#193354" stroke="#68AEFF" strokeWidth="1.2" />
          <text x="59" y="4" fill="#B8C0CE" fontSize="9.5">Cognate ligand L</text>

          <polygon points="184,-4 190,6 178,6" fill="#322819" stroke="#F6B846" strokeWidth="1.2" />
          <text x="196" y="4" fill="#B8C0CE" fontSize="9.5">RDKit decoys D</text>

          <rect x="310" y="-3" width="9" height="9" rx="2" fill="#4AE098" />
          <text x="325" y="4" fill="#B8C0CE" fontSize="9.5">CD-TER selected holo</text>
        </g>
      </svg>

      <dl className="cdter-mech__metrics">
        <div className={current.metricIndex === 0 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>OpenMM Clash-Free</dt>
          <dd>98.5%</dd>
        </div>
        <div className={current.metricIndex === 1 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>Volume Bias ρ_vol</dt>
          <dd>+0.380 → −0.065</dd>
        </div>
        <div className={current.metricIndex === 2 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>ChEMBL CPU Speedup</dt>
          <dd>911×–1,379×</dd>
        </div>
      </dl>
    </div>
  )
}
