import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'

interface SceneSpec {
  id: string
  tab: string
  start: number
  showcase: number
  heading: string
  detail: string
  metricIndex: 0 | 1 | 2
}

const DURATION = 16.0

const SCENES: SceneSpec[] = [
  {
    id: 'relax',
    tab: '1. Relax',
    start: 0.0,
    showcase: 3.1,
    heading: 'BioEmu v1.1 + OpenMM Relaxation',
    detail: 'Protein pockets draw in; OpenMM sweeps away raw steric clashes (98.5% clean).',
    metricIndex: 0,
  },
  {
    id: 'bias',
    tab: '2. Bias',
    start: 3.6,
    showcase: 7.2,
    heading: 'Raw Vina Volume Confounding',
    detail: 'Cognate ligand L docks; dilated cavity x₃ stacks spurious bias b(x) (ρ_vol +0.380).',
    metricIndex: 1,
  },
  {
    id: 'decoys',
    tab: '3. Decoys',
    start: 7.6,
    showcase: 11.7,
    heading: 'Contrastive Decoy Subtraction',
    detail: 'RDKit decoys D reject holo x₂ but fit dilated x₃, cancelling b(x) (ρ_vol −0.065).',
    metricIndex: 1,
  },
  {
    id: 'reweight',
    tab: '4. Reweight',
    start: 12.2,
    showcase: 15.2,
    heading: 'Boltzmann + KDE Reweighting',
    detail: 'Brent ESS calibration (γ = 0.50) concentrates weight onto holo conformer x₂.',
    metricIndex: 2,
  },
]

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (u: number) => {
  const c = clamp01(u)
  return c * c * (3 - 2 * c)
}
const seg = (t: number, t0: number, t1: number) => smooth((t - t0) / (t1 - t0))
const lerp = (a: number, b: number, u: number) => a + (b - a) * u

function quadPt(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  u: number,
): [number, number] {
  const m = 1 - u
  return [m * m * x0 + 2 * m * u * cx + u * u * x1, m * m * y0 + 2 * m * u * cy + u * u * y1]
}

function sceneIndexAt(t: number): number {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (t >= SCENES[i].start) return i
  }
  return 0
}

export default function CdterMechanismViz() {
  const rootRef = useRef<HTMLDivElement>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [inView, setInView] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReducedMotion(mq.matches)
      if (mq.matches) {
        setPlaying(false)
        setTime(SCENES[2].showcase)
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
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !inView || reducedMotion) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.08)
      last = now
      setTime((prev) => {
        const next = prev + dt
        return next >= DURATION ? next - DURATION : next
      })
      raf = window.requestAnimationFrame(tick)
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
  }, [playing, inView, reducedMotion])

  const step = sceneIndexAt(time)
  const scene = SCENES[step]

  const jumpScene = (index: number) => {
    if (reducedMotion || !playing) {
      setTime(SCENES[index].showcase)
    } else {
      setTime(SCENES[index].start)
    }
  }

  /* ==================== SEQUENTIAL MANIM TIMELINE INTERPOLATIONS ==================== */

  // Beat 1 (0.0 -> 3.6s): Sequential Create() of 3 pockets, clash fadeout via OpenMM sweep, axes & uniform bars
  const drawP1 = seg(time, 0.05, 0.65)
  const drawP2 = seg(time, 0.3, 0.9)
  const drawP3 = seg(time, 0.55, 1.15)
  const fillP1 = seg(time, 0.55, 1.05)
  const fillP2 = seg(time, 0.8, 1.3)
  const fillP3 = seg(time, 1.05, 1.55)
  const colLabel1 = seg(time, 0.5, 0.95)
  const colLabel2 = seg(time, 0.75, 1.2)
  const colLabel3 = seg(time, 1.0, 1.45)

  // OpenMM scanline sweep left -> right (1.5s -> 2.75s)
  const sweepProg = seg(time, 1.5, 2.75)
  const sweepX = lerp(18, 464, sweepProg)
  const sweepOpacity = seg(time, 1.42, 1.6) * (1 - seg(time, 2.6, 2.85))

  // Steric clashes appear before sweep, then dissolve sequentially as sweep passes each pocket
  const clash1 = seg(time, 0.85, 1.15) * (1 - seg(time, 1.68, 1.98))
  const clash2 = seg(time, 1.05, 1.35) * (1 - seg(time, 2.04, 2.34))
  const clash3 = seg(time, 1.25, 1.5) * (1 - seg(time, 2.38, 2.66))
  const cleanBadgeOpacity = seg(time, 2.55, 2.95) * (1 - seg(time, 3.35, 3.65))

  // Coordinate axes Create() (2.3s -> 3.0s)
  const drawAxes = seg(time, 2.25, 2.95)
  const uniformBar = seg(time, 2.7, 3.3)

  // Beat 2 (3.6 -> 7.6s): Cognate Ligands L fly sequentially via MoveAlongPath; Raw Vina bias stacks on x3
  const lig1In = seg(time, 4.0, 4.6)
  const lig1Bounce = seg(time, 4.55, 4.95)
  const lig1Shift = seg(time, 8.05, 8.55) - seg(time, 12.2, 12.7)
  const [l1xBase, l1yBase] = quadPt(56, 28, 72, 34, 80, 52, lig1In)
  const l1x = l1xBase - 11 * lig1Shift
  const l1y = l1yBase - 9 * lig1Bounce
  const l1Op = seg(time, 3.9, 4.18) * lerp(1, 0.28, seg(time, 12.5, 13.2))

  const lig2In = seg(time, 4.55, 5.45)
  const [l2x, l2y] = quadPt(218, 26, 236, 44, 240, 84, lig2In)
  const l2Op = seg(time, 4.45, 4.75)

  const lig3In = seg(time, 5.15, 6.0)
  const lig3Shift = seg(time, 9.0, 9.55) - seg(time, 12.2, 12.8)
  const [l3xBase, l3yBase] = quadPt(376, 26, 394, 46, 400, 84, lig3In)
  const l3x = l3xBase - 16 * lig3Shift
  const l3y = l3yBase
  const l3Op = seg(time, 5.05, 5.35) * lerp(1, 0.28, seg(time, 12.5, 13.2))

  const volBraceDraw = seg(time, 5.85, 6.45) * (1 - seg(time, 9.6, 10.1))
  const biasTagOp = seg(time, 6.65, 7.15) * (1 - seg(time, 9.9, 10.35))

  // Beat 3 (7.6 -> 12.2s): RDKit Decoys D fly sequentially, reject holo x2, fit dilated x3, crush bias b(x)
  const dec1In = seg(time, 8.1, 8.75)
  const [d1x, d1y] = quadPt(122, 26, 112, 34, 102, 46, dec1In)
  const d1Op = seg(time, 8.0, 8.25) * (1 - seg(time, 12.15, 12.65))

  const dec2In = seg(time, 8.6, 9.2)
  const dec2Bounce = seg(time, 9.15, 9.55)
  const [d2xBase, d2yBase] = quadPt(292, 24, 274, 40, 266, 56, dec2In)
  const d2x = d2xBase + 10 * dec2Bounce
  const d2y = d2yBase - 12 * dec2Bounce
  const d2Op = seg(time, 8.5, 8.75) * (1 - seg(time, 12.15, 12.65))
  const rejectMarkOp = seg(time, 9.15, 9.45) * (1 - seg(time, 12.15, 12.65))

  const dec3In = seg(time, 9.15, 9.95)
  const [d3x, d3y] = quadPt(436, 26, 424, 48, 416, 84, dec3In)
  const d3Op = seg(time, 9.05, 9.3) * (1 - seg(time, 12.15, 12.65))

  // Manim cancellation of b(x) on x3 (10.1 -> 11.2s)
  const cancelProg = seg(time, 10.1, 11.15)
  const cancelGhostOp = seg(time, 10.15, 10.65) * (1 - seg(time, 12.2, 12.75))
  const debiasedTagOp = seg(time, 10.75, 11.25) * (1 - seg(time, 12.35, 12.8))
  const hbondDraw = seg(time, 10.35, 11.0)

  // Beat 4 (12.2 -> 16.0s): Boltzmann softmax curve draws, weights concentrate on x2, Manim SurroundingRectangle draws
  const boltzCurveDraw = seg(time, 12.6, 13.75)
  const holoRectDraw = seg(time, 13.25, 14.2)
  const selectedTagOp = seg(time, 13.65, 14.15)
  const dimSidePockets = lerp(1, 0.48, seg(time, 12.6, 13.4))

  // Continuous synchronized bar heights (baseline y = 216, max height = 56)
  const MAX_BAR = 56
  const h1 =
    uniformBar * 0.34 +
    seg(time, 4.5, 5.1) * (0.16 - 0.34) +
    seg(time, 10.2, 11.0) * (0.14 - 0.16) +
    seg(time, 13.0, 14.0) * (0.08 - 0.14)

  const h2 =
    uniformBar * 0.34 +
    seg(time, 5.1, 5.8) * (0.64 - 0.34) +
    seg(time, 10.4, 11.25) * (0.84 - 0.64) +
    seg(time, 13.0, 14.0) * (0.92 - 0.84)

  const h3Spec =
    uniformBar * 0.34 +
    seg(time, 5.65, 6.2) * (0.26 - 0.34) +
    seg(time, 13.0, 14.0) * (0.13 - 0.26)

  // Stacked volume-bias block b(x) on x3 grows in Beat 2 (0 -> 0.68) and collapses in Beat 3 (0.68 -> 0)
  const h3Bias = seg(time, 6.0, 6.8) * 0.68 * (1 - cancelProg)

  const bar1Px = Math.max(0, h1 * MAX_BAR)
  const bar2Px = Math.max(0, h2 * MAX_BAR)
  const bar3SpecPx = Math.max(0, h3Spec * MAX_BAR)
  const bar3BiasPx = Math.max(0, h3Bias * MAX_BAR)

  // Pocket stroke colors evolve smoothly across phases
  const isDebiased = time >= 10.45
  const isBiasPhase = time >= 5.75 && time < 10.25
  const c2Stroke = isDebiased ? '#83C167' : time >= 4.85 ? '#58C4DD' : '#58647A'
  const c3Stroke = isBiasPhase ? '#FF7B72' : '#58647A'
  const bar2Fill = isDebiased ? '#83C167' : time >= 4.85 ? '#58C4DD' : '#5D6A80'
  const bar3SpecFill = time >= 5.6 && time < 12.8 ? '#58C4DD' : '#4E596D'

  const axisLabel =
    time < 3.6
      ? 'Prior 1/N'
      : time < 7.6
        ? 'Raw Vina  −E(x, L)'
        : time < 12.2
          ? 'Contrastive  s̃_α'
          : 'Boltzmann  w_i(β*)'

  return (
    <div
      ref={rootRef}
      className="cdter-mech"
      data-step={step}
      data-playing={playing && inView && !reducedMotion ? 'true' : 'false'}
      aria-label="Manim-style sequential visualization of CD-TER cryptic-pocket conformer selection"
    >
      <div className="cdter-mech__bar">
        <div className="cdter-mech__steps" role="tablist" aria-label="CD-TER sequential chapters">
          {SCENES.map((s, i) => {
            const active = i === step
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cdter-mech__tab ${active ? 'cdter-mech__tab--on' : ''}`}
                onClick={() => jumpScene(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    jumpScene((i + 1) % SCENES.length)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    jumpScene((i - 1 + SCENES.length) % SCENES.length)
                  }
                }}
              >
                <span>{s.tab}</span>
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
              setTime(SCENES[(step + 1) % SCENES.length].showcase)
              return
            }
            setPlaying((p) => !p)
          }}
        >
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="cdter-mech__play"
          aria-label="Replay CD-TER animation from start"
          onClick={() => {
            setTime(0)
            if (!reducedMotion) setPlaying(true)
          }}
        >
          <RotateCcw size={13} aria-hidden="true" />
        </button>
      </div>

      {/* Manim MathTex Header: Color-Coded Sequential Formula */}
      <div className="cdter-mech__head">
        <div className="cdter-mech__title-row">
          <span className="cdter-mech__stage-title">{scene.heading}</span>
          <span className="cdter-mech__mathtex" aria-live="polite">
            {step === 0 && (
              <>
                <span className="mtex-white">OpenMM</span>
                <span className="mtex-muted"> · </span>
                <span className="mtex-green">C_clash &lt; 2.2 Å</span>
              </>
            )}
            {step === 1 && (
              <>
                <span className="mtex-blue">−E(x, L)</span>
                <span className="mtex-white"> = −E_spec + </span>
                <span className="mtex-red" style={{ opacity: seg(time, 3.85, 4.4) }}>b(x)</span>
              </>
            )}
            {step === 2 && (
              <>
                <span className="mtex-green">s̃_α</span>
                <span className="mtex-white"> = </span>
                <span className="mtex-blue">−E(x, L)</span>
                <span className="mtex-gold" style={{ opacity: seg(time, 7.75, 8.3) }}> + α Ē_D(x)</span>
              </>
            )}
            {step === 3 && (
              <>
                <span className="mtex-green">w_i(β*)</span>
                <span className="mtex-white"> ∝ exp(κ ln p̂ + β* </span>
                <span className="mtex-green">s̃_α</span>
                <span className="mtex-white">)</span>
              </>
            )}
          </span>
        </div>
        <p className="cdter-mech__detail">{scene.detail}</p>
      </div>

      {/* Manim Chalkboard SVG Stage */}
      <svg
        className="cdter-mech__svg"
        viewBox="0 0 480 250"
        role="img"
        aria-label={`${scene.heading}: ${scene.detail}`}
      >
        <defs>
          <pattern id="manim-bias-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#FF7B72" strokeWidth="1.2" opacity="0.65" />
          </pattern>
          <linearGradient id="manim-sweep" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#58C4DD" stopOpacity="0" />
            <stop offset="50%" stopColor="#58C4DD" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#58C4DD" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint Manim NumberPlane grid */}
        <g stroke="#191E28" strokeWidth="0.75">
          {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440].map((gx) => (
            <line key={`vx-${gx}`} x1={gx} y1="8" x2={gx} y2="226" />
          ))}
          {[32, 72, 112, 152, 192].map((gy) => (
            <line key={`hy-${gy}`} x1="12" y1={gy} x2="468" y2={gy} />
          ))}
        </g>

        {/* Chamber Headers (fade in sequentially with pockets) */}
        <text x="80" y="18" textAnchor="middle" fill="#A7B4C6" fontSize="10" fontWeight="600" opacity={colLabel1 * dimSidePockets}>
          x₁ · Apo Closed
        </text>
        <text
          x="240"
          y="18"
          textAnchor="middle"
          fill={isDebiased ? '#83C167' : '#ECEFF4'}
          fontSize="10"
          fontWeight="600"
          opacity={colLabel2}
        >
          x₂ · Holo Cryptic
        </text>
        <text
          x="400"
          y="18"
          textAnchor="middle"
          fill={isBiasPhase ? '#FF7B72' : '#A7B4C6'}
          fontSize="10"
          fontWeight="600"
          opacity={colLabel3 * dimSidePockets}
        >
          x₃ · Dilated Cavity
        </text>

        {/* ==================== POCKET 1: APO CLOSED (Manim Create stroke-draw) ==================== */}
        <g opacity={dimSidePockets}>
          <path
            d="M 24 114 L 24 68 C 24 56, 42 52, 58 58 C 70 62, 76 74, 76 92 C 76 102, 74 110, 72 114 Z"
            fill="#181D27"
            fillOpacity={fillP1}
            stroke="#58647A"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawP1}
          />
          <path
            d="M 136 114 L 136 68 C 136 56, 118 52, 102 58 C 90 62, 84 74, 84 92 C 84 102, 86 110, 88 114 Z"
            fill="#181D27"
            fillOpacity={fillP1}
            stroke="#58647A"
            strokeWidth="1.5"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawP1}
          />
          {clash1 > 0.01 && (
            <g opacity={clash1}>
              <path d="M 75 76 L 85 86 M 85 76 L 75 86" stroke="#FF7B72" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 76 93 L 84 101 M 84 93 L 76 101" stroke="#FF7B72" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          )}
        </g>

        {/* ==================== POCKET 2: HOLO CRYPTIC (Manim Create + SurroundingRectangle) ==================== */}
        <g>
          {/* Manim SurroundingRectangle draws stroke-by-stroke in Beat 4 */}
          {holoRectDraw > 0.01 && (
            <rect
              x="176"
              y="44"
              width="128"
              height="76"
              rx="8"
              fill="#83C167"
              fillOpacity={0.07 * holoRectDraw}
              stroke="#83C167"
              strokeWidth="1.5"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - holoRectDraw}
            />
          )}
          <path
            d="M 184 114 L 184 68 C 184 56, 198 54, 212 60 L 218 68 L 214 84 L 224 102 L 256 102 L 266 84 L 262 68 L 268 60 C 282 54, 296 56, 296 68 L 296 114 Z"
            fill="#181D27"
            fillOpacity={fillP2}
            stroke={c2Stroke}
            strokeWidth="1.65"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawP2}
          />
          {clash2 > 0.01 && (
            <g opacity={clash2}>
              <path d="M 218 62 L 226 70 M 226 62 L 218 70" stroke="#FF7B72" strokeWidth="1.7" strokeLinecap="round" />
            </g>
          )}
          {hbondDraw > 0.01 && (
            <g stroke="#83C167" strokeWidth="1.45" strokeDasharray="2 2" opacity={hbondDraw}>
              <line x1="216" y1="84" x2="225" y2="84" />
              <line x1="255" y1="84" x2="264" y2="84" />
              <line x1="240" y1="97" x2="240" y2="102" />
            </g>
          )}
        </g>

        {/* ==================== POCKET 3: DILATED CAVITY ==================== */}
        <g opacity={dimSidePockets}>
          <path
            d="M 340 114 L 340 66 C 340 55, 350 53, 358 60 L 362 96 C 362 104, 372 106, 400 106 C 428 106, 438 104, 438 96 L 442 60 C 450 53, 460 55, 460 66 L 460 114 Z"
            fill="#181D27"
            fillOpacity={fillP3}
            stroke={c3Stroke}
            strokeWidth="1.65"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawP3}
          />
          {clash3 > 0.01 && (
            <g opacity={clash3}>
              <path d="M 358 66 L 366 74 M 366 66 L 358 74" stroke="#FF7B72" strokeWidth="1.6" strokeLinecap="round" />
            </g>
          )}
          {volBraceDraw > 0.01 && (
            <g opacity={volBraceDraw}>
              <line
                x1="365"
                y1="66"
                x2="435"
                y2="66"
                stroke="#FF7B72"
                strokeWidth="1.25"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - volBraceDraw}
              />
              <text x="400" y="61" textAnchor="middle" fill="#FF7B72" fontSize="8.6" fontWeight="600" fontFamily="STIX Two Text, Georgia, serif" fontStyle="italic">
                large V_pocket
              </text>
            </g>
          )}
        </g>

        {/* OpenMM Relaxation Sweep Line (Beat 1) */}
        {sweepOpacity > 0.01 && (
          <g opacity={sweepOpacity}>
            <rect x={sweepX - 10} y="42" width="20" height="76" fill="url(#manim-sweep)" opacity="0.35" />
            <line x1={sweepX} y1="42" x2={sweepX} y2="118" stroke="#58C4DD" strokeWidth="1.6" />
          </g>
        )}

        {/* OpenMM 98.5% Clean Badge (end of Beat 1) */}
        {cleanBadgeOpacity > 0.01 && (
          <text
            x="240"
            y="127"
            textAnchor="middle"
            fill="#83C167"
            fontSize="9.2"
            fontWeight="600"
            opacity={cleanBadgeOpacity}
          >
            OpenMM relaxed · 98.5% clash-free (591/600)
          </text>
        )}

        {/* ==================== SEQUENTIAL COGNATE LIGANDS (L) ==================== */}
        {l1Op > 0.01 && (
          <g transform={`translate(${l1x.toFixed(1)}, ${l1y.toFixed(1)})`} opacity={l1Op}>
            <polygon points="0,-11 10,-5.5 10,5.5 0,11 -10,5.5 -10,-5.5" fill="#132B3A" stroke="#58C4DD" strokeWidth="1.6" />
            <text x="0" y="3.5" textAnchor="middle" fill="#ECEFF4" fontSize="9.5" fontWeight="700">L</text>
          </g>
        )}
        {l2Op > 0.01 && (
          <g transform={`translate(${l2x.toFixed(1)}, ${l2y.toFixed(1)})`} opacity={l2Op}>
            <polygon
              points="0,-12.5 12,-6 12,6 0,12.5 -12,6 -12,-6"
              fill={isDebiased ? '#163122' : '#132B3A'}
              stroke={isDebiased ? '#83C167' : '#58C4DD'}
              strokeWidth="1.8"
            />
            <text x="0" y="3.5" textAnchor="middle" fill="#ECEFF4" fontSize="10" fontWeight="700">L</text>
          </g>
        )}
        {l3Op > 0.01 && (
          <g transform={`translate(${l3x.toFixed(1)}, ${l3y.toFixed(1)})`} opacity={l3Op}>
            <polygon points="0,-11 10,-5.5 10,5.5 0,11 -10,5.5 -10,-5.5" fill="#132B3A" stroke="#58C4DD" strokeWidth="1.6" />
            <text x="0" y="3.5" textAnchor="middle" fill="#ECEFF4" fontSize="9.5" fontWeight="700">L</text>
          </g>
        )}

        {/* ==================== SEQUENTIAL RDKIT DECOYS (D) ==================== */}
        {d1Op > 0.01 && (
          <g transform={`translate(${d1x.toFixed(1)}, ${d1y.toFixed(1)})`} opacity={d1Op}>
            <polygon points="0,-10 11,9 -11,9" fill="#312414" stroke="#F0AC5F" strokeWidth="1.5" />
            <text x="0" y="6" textAnchor="middle" fill="#FCE2A6" fontSize="8.8" fontWeight="700">D</text>
          </g>
        )}
        {d2Op > 0.01 && (
          <g transform={`translate(${d2x.toFixed(1)}, ${d2y.toFixed(1)})`} opacity={d2Op}>
            <polygon points="0,-10 11,9 -11,9" fill="#312414" stroke="#F0AC5F" strokeWidth="1.5" />
            <text x="0" y="6" textAnchor="middle" fill="#FCE2A6" fontSize="8.8" fontWeight="700">D</text>
            {rejectMarkOp > 0.01 && (
              <text x="16" y="-2" fill="#FF7B72" fontSize="10.5" fontWeight="700" opacity={rejectMarkOp}>✕</text>
            )}
          </g>
        )}
        {d3Op > 0.01 && (
          <g transform={`translate(${d3x.toFixed(1)}, ${d3y.toFixed(1)})`} opacity={d3Op}>
            <polygon points="0,-10 11.5,10 -11.5,10" fill="#312414" stroke="#F0AC5F" strokeWidth="1.6" />
            <text x="0" y="6.5" textAnchor="middle" fill="#FCE2A6" fontSize="9" fontWeight="700">D</text>
          </g>
        )}

        {/* ==================== MANIM COORDINATE AXES & SEQUENTIAL BARS ==================== */}
        {/* Axes draw via Create() in Beat 1 */}
        <g opacity={drawAxes > 0.01 ? 1 : 0}>
          <line
            x1="22"
            y1="216"
            x2="458"
            y2="216"
            stroke="#5D6A80"
            strokeWidth="1.25"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawAxes}
          />
          <line
            x1="22"
            y1="216"
            x2="22"
            y2="144"
            stroke="#5D6A80"
            strokeWidth="1.25"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - drawAxes}
          />
          <path d="M 19 149 L 22 143 L 25 149" fill="none" stroke="#5D6A80" strokeWidth="1.2" opacity={drawAxes} />
          <text
            x="30"
            y="150"
            fill="#A7B4C6"
            fontSize="9.5"
            fontFamily="STIX Two Text, Georgia, serif"
            fontStyle="italic"
            opacity={drawAxes}
          >
            {axisLabel}
          </text>
        </g>

        {/* Faint cancelled bias ghost outline on x3 during Beat 3 */}
        {cancelGhostOp > 0.01 && (
          <g opacity={cancelGhostOp}>
            <rect
              x="374"
              y={216 - 0.94 * MAX_BAR}
              width="52"
              height={0.68 * MAX_BAR}
              rx="3"
              fill="none"
              stroke="#F0AC5F"
              strokeWidth="1.15"
              strokeDasharray="3 2"
            />
            <rect x="378" y="174" width="44" height="15" rx="3" fill="#0E1117" opacity="0.92" />
            <text x="400" y="185" textAnchor="middle" fill="#F0AC5F" fontSize="9.2" fontWeight="700" fontFamily="STIX Two Text, Georgia, serif" fontStyle="italic">
              −α Ē_D
            </text>
          </g>
        )}

        {/* Bar 1 (x1 Apo) */}
        {bar1Px > 0.5 && (
          <rect x="54" y={216 - bar1Px} width="52" height={bar1Px} rx="3" fill="#4E596D" />
        )}

        {/* Bar 2 (x2 Holo) */}
        {bar2Px > 0.5 && (
          <rect x="214" y={216 - bar2Px} width="52" height={bar2Px} rx="3" fill={bar2Fill} />
        )}

        {/* Bar 3 Base (x3 specific) + Stacked Volume Bias Block b(x) */}
        {bar3SpecPx > 0.5 && (
          <rect x="374" y={216 - bar3SpecPx} width="52" height={bar3SpecPx} rx="3" fill={bar3SpecFill} />
        )}
        {bar3BiasPx > 0.5 && (
          <g>
            <rect
              x="374"
              y={216 - bar3SpecPx - bar3BiasPx}
              width="52"
              height={bar3BiasPx}
              rx="2"
              fill="url(#manim-bias-hatch)"
              stroke="#FF7B72"
              strokeWidth="1.25"
            />
            {bar3BiasPx > 14 && (
              <g>
                <rect
                  x="386"
                  y={216 - bar3SpecPx - bar3BiasPx / 2 - 7}
                  width="28"
                  height="13"
                  rx="2"
                  fill="#0E1117"
                  opacity="0.88"
                />
                <text
                  x="400"
                  y={216 - bar3SpecPx - bar3BiasPx / 2 + 3}
                  textAnchor="middle"
                  fill="#FF7B72"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="STIX Two Text, Georgia, serif"
                  fontStyle="italic"
                >
                  b(x)
                </text>
              </g>
            )}
          </g>
        )}

        {/* Manim Smooth Boltzmann Probability Density Curve (Beat 4) */}
        {boltzCurveDraw > 0.01 && (
          <path
            d="M 44 214 C 110 214, 152 211, 184 196 C 206 184, 220 154, 240 154 C 260 154, 274 184, 296 196 C 328 211, 370 214, 436 214"
            fill="none"
            stroke="#83C167"
            strokeWidth="1.9"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - boltzCurveDraw}
          />
        )}

        {/* Dynamic Manim Callout Annotations */}
        {biasTagOp > 0.01 && (
          <text x="400" y="156" textAnchor="middle" fill="#FF7B72" fontSize="9.2" fontWeight="700" opacity={biasTagOp}>
            #1 Bias Trap (ρ_vol +0.380)
          </text>
        )}
        {debiasedTagOp > 0.01 && (
          <text x="240" y="156" textAnchor="middle" fill="#83C167" fontSize="9.2" fontWeight="700" opacity={debiasedTagOp}>
            #1 Debiased (ρ_vol −0.065)
          </text>
        )}
        {selectedTagOp > 0.01 && (
          <text x="240" y="146" textAnchor="middle" fill="#83C167" fontSize="9.4" fontWeight="700" opacity={selectedTagOp}>
            Selected Holo (ESS γ = 0.50)
          </text>
        )}

        {/* Compact Manim Legend */}
        <g transform="translate(0, 238)">
          <polygon points="46,-4 51,-1 51,4 46,7 41,4 41,-1" fill="#132B3A" stroke="#58C4DD" strokeWidth="1.2" />
          <text x="57" y="4" fill="#A7B4C6" fontSize="9.3">Cognate L</text>

          <polygon points="154,-4 160,6 148,6" fill="#312414" stroke="#F0AC5F" strokeWidth="1.2" />
          <text x="166" y="4" fill="#A7B4C6" fontSize="9.3">RDKit decoys D</text>

          <rect x="278" y="-3" width="9" height="9" rx="2" fill="url(#manim-bias-hatch)" stroke="#FF7B72" strokeWidth="1" />
          <text x="293" y="4" fill="#A7B4C6" fontSize="9.3">Volume bias b(x)</text>

          <rect x="394" y="-3" width="9" height="9" rx="2" fill="#83C167" />
          <text x="408" y="4" fill="#A7B4C6" fontSize="9.3">Holo</text>
        </g>
      </svg>

      {/* Interactive Timeline Scrubber */}
      <div className="cdter-mech__scrub">
        <input
          type="range"
          min={0}
          max={DURATION}
          step={0.05}
          value={Number(time.toFixed(2))}
          aria-label="Scrub CD-TER sequential animation timeline"
          className="cdter-mech__range"
          onChange={(e) => {
            setPlaying(false)
            setTime(parseFloat(e.target.value))
          }}
        />
        <span className="cdter-mech__clock tabular-nums" aria-hidden="true">
          {time.toFixed(1)}s / {DURATION.toFixed(0)}s
        </span>
      </div>

      <dl className="cdter-mech__metrics">
        <div className={scene.metricIndex === 0 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>OpenMM Clash-Free</dt>
          <dd>98.5%</dd>
        </div>
        <div className={scene.metricIndex === 1 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>Volume Bias ρ_vol</dt>
          <dd>+0.380 → −0.065</dd>
        </div>
        <div className={scene.metricIndex === 2 ? 'cdter-mech__metric cdter-mech__metric--on' : 'cdter-mech__metric'}>
          <dt>ChEMBL CPU Speedup</dt>
          <dd>911×–1,379×</dd>
        </div>
      </dl>
    </div>
  )
}
