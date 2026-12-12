import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface ConformerPoint {
  f: number
  v: number // normalized pocket volume [0..1] over [89.3, 845.5] A^3
  r: number // standardized Raw Vina score (-E)
  c: number // standardized CD-TER(alpha=0.50) score (-E + 0.5 * E_decoy)
  w: number // Brent-calibrated Boltzmann+KDE weight w_i(beta*), ESS gamma=0.50
  h: 0 | 1 // 1 = holo-like (rmsd_holo < rmsd_apo), 0 = apo-like
}

// Real 40-conformer prospective BioEmu v1.1 ensemble: Calmodulin-1 / TFP (P0DP23)
// Source: bioemu-ligand-selection/results/prospective_ag_cdter/prospective_per_frame_P0DP23.csv
const CONFORMERS: ConformerPoint[] = [
  { f: 0, v: 0.0, r: -0.922, c: -1.034, w: 0.0091, h: 0 },
  { f: 1, v: 0.4772, r: -0.414, c: -0.281, w: 0.0059, h: 0 },
  { f: 2, v: 0.1862, r: 1.714, c: 1.822, w: 0.0404, h: 1 },
  { f: 3, v: 0.1255, r: -1.254, c: -1.837, w: 0.0045, h: 1 },
  { f: 4, v: 0.069, r: 2.155, c: 2.127, w: 0.0556, h: 1 },
  { f: 5, v: 0.2256, r: -0.87, c: -0.981, w: 0.0102, h: 1 },
  { f: 6, v: 0.327, r: 2.194, c: 1.165, w: 0.0347, h: 1 },
  { f: 7, v: 0.3295, r: -0.335, c: 0.0, w: 0.0269, h: 0 },
  { f: 8, v: 0.5761, r: -0.401, c: -0.49, w: 0.0063, h: 0 },
  { f: 9, v: 0.529, r: 2.27, c: 2.67, w: 0.138, h: 1 },
  { f: 10, v: 0.088, r: -0.9, c: -1.296, w: 0.0085, h: 1 },
  { f: 11, v: 0.9862, r: -0.082, c: -1.162, w: 0.0052, h: 1 },
  { f: 12, v: 0.7431, r: 0.425, c: 0.773, w: 0.0463, h: 1 },
  { f: 13, v: 0.0049, r: -1.048, c: -0.277, w: 0.0124, h: 0 },
  { f: 14, v: 0.6446, r: 0.959, c: 1.028, w: 0.0522, h: 0 },
  { f: 15, v: 0.0468, r: -0.883, c: -0.808, w: 0.0114, h: 1 },
  { f: 16, v: 0.5829, r: 0.191, c: -0.196, w: 0.0221, h: 1 },
  { f: 17, v: 0.4788, r: -0.619, c: 0.032, w: 0.0061, h: 0 },
  { f: 18, v: 0.4678, r: -0.165, c: -0.302, w: 0.0181, h: 1 },
  { f: 19, v: 0.004, r: -0.158, c: 0.732, w: 0.0475, h: 1 },
  { f: 20, v: 0.8507, r: 0.594, c: 0.388, w: 0.0333, h: 1 },
  { f: 21, v: 0.1904, r: -0.14, c: -0.257, w: 0.0119, h: 0 },
  { f: 22, v: 0.2616, r: -0.12, c: 0.244, w: 0.0324, h: 0 },
  { f: 23, v: 0.0621, r: 0.952, c: 1.159, w: 0.0099, h: 0 },
  { f: 24, v: 0.3623, r: -0.297, c: -0.366, w: 0.0197, h: 1 },
  { f: 25, v: 0.3969, r: -1.09, c: -1.157, w: 0.005, h: 1 },
  { f: 26, v: 0.4697, r: -0.358, c: -0.377, w: 0.009, h: 0 },
  { f: 27, v: 0.2282, r: 0.216, c: 0.611, w: 0.0473, h: 1 },
  { f: 28, v: 0.2189, r: 1.125, c: 1.463, w: 0.0721, h: 1 },
  { f: 29, v: 0.3642, r: -0.118, c: 0.458, w: 0.0265, h: 0 },
  { f: 30, v: 0.4052, r: -0.707, c: -1.151, w: 0.0038, h: 0 },
  { f: 31, v: 0.1861, r: -0.153, c: 0.136, w: 0.0336, h: 1 },
  { f: 32, v: 0.009, r: -0.302, c: -0.202, w: 0.0218, h: 1 },
  { f: 33, v: 0.0024, r: -0.411, c: -0.054, w: 0.0205, h: 1 },
  { f: 34, v: 0.3871, r: -1.014, c: -1.025, w: 0.0033, h: 0 },
  { f: 35, v: 0.2798, r: -1.094, c: -1.026, w: 0.0113, h: 1 },
  { f: 36, v: 0.3221, r: -0.847, c: -0.883, w: 0.0099, h: 0 },
  { f: 37, v: 0.7838, r: 0.073, c: -0.315, w: 0.0081, h: 1 },
  { f: 38, v: 1.0, r: 2.517, c: 1.145, w: 0.0459, h: 1 },
  { f: 39, v: 0.4483, r: -0.684, c: -0.476, w: 0.0135, h: 0 },
]

// Exact OLS trend lines in (v in [0..1], z-score) computed on prospective_per_frame_P0DP23.csv
const OLS_RAW = { m: 1.054, b: -0.372 }
const OLS_CD = { m: 0.233, b: -0.082 }

// Plot bounds in SVG viewBox 0 0 460 250
const X0 = 46
const X1 = 442
const Y0 = 208 // bottom (z = -2.1)
const Y1 = 22  // top (z = +2.95)
const Z_MIN = -2.1
const Z_MAX = 2.95

const mapX = (v: number) => X0 + v * (X1 - X0)
const mapY = (z: number) => Y0 - ((z - Z_MIN) / (Z_MAX - Z_MIN)) * (Y0 - Y1)

const DURATION = 12.6

interface PhaseSpec {
  id: string
  label: string
  start: number
  showcase: number
}

const PHASES: PhaseSpec[] = [
  { id: 'raw', label: '01 Raw Vina', start: 0.0, showcase: 3.4 },
  { id: 'debias', label: '02 Decoy Debias', start: 4.2, showcase: 7.4 },
  { id: 'reweight', label: '03 Boltzmann', start: 8.4, showcase: 11.4 },
]

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (u: number) => {
  const c = clamp01(u)
  return c * c * (3 - 2 * c)
}
const seg = (t: number, t0: number, t1: number) => smooth((t - t0) / (t1 - t0))
const lerp = (a: number, b: number, u: number) => a + (b - a) * u

function phaseAt(t: number): number {
  for (let i = PHASES.length - 1; i >= 0; i--) {
    if (t >= PHASES[i].start) return i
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
        setTime(PHASES[2].showcase)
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

  const phaseIdx = phaseAt(time)
  const phase = PHASES[phaseIdx]

  const jumpPhase = (idx: number) => {
    if (reducedMotion || !playing) {
      setTime(PHASES[idx].showcase)
    } else {
      setTime(PHASES[idx].start)
    }
  }

  /* ==================== SEQUENTIAL MANIM INTERPOLATIONS ==================== */

  // Phase 1 (0.0 -> 4.2s): Axes draw, 40 conformers appear left-to-right by volume, raw bias trendline draws
  const axesDraw = seg(time, 0.05, 0.75)
  const trendDraw = seg(time, 1.45, 2.25)

  // Phase 2 (4.2 -> 8.4s): Points glide from Raw Vina z to CD-TER z; trendline rotates flat; displacement vectors show shift
  const debiasProg = seg(time, 4.45, 6.25)
  const trailOp = seg(time, 4.35, 4.95) * (1 - seg(time, 7.6, 8.3))

  // Phase 3 (8.4 -> 12.6s): Point radius & opacity morph into exact Boltzmann weights w_i(beta*); top conformer highlighted
  const boltzProg = seg(time, 8.65, 10.2)
  const trendOp = trendDraw * (1 - 0.62 * boltzProg)
  const topRingDraw = seg(time, 9.6, 10.65)
  const summaryOp = seg(time, 9.9, 10.75)

  // Smoothly interpolated trendline & Spearman rho readout
  const slope = lerp(OLS_RAW.m, OLS_CD.m, debiasProg)
  const intercept = lerp(OLS_RAW.b, OLS_CD.b, debiasProg)
  const rhoLive = lerp(0.312, 0.025, debiasProg)
  const trendY0 = mapY(intercept)
  const trendY1 = mapY(slope + intercept)

  // Key landmark points (Frame 38 = largest dilated cavity; Frame 9 = top Boltzmann holo conformer)
  const f38 = CONFORMERS[38]
  const f9 = CONFORMERS[9]
  const f38X = mapX(f38.v)
  const f38Y = mapY(lerp(f38.r, f38.c, debiasProg))
  const f9X = mapX(f9.v)
  const f9Y = mapY(lerp(f9.r, f9.c, debiasProg))

  const f38NoteOp = seg(time, 2.2, 2.75) * (1 - seg(time, 7.8, 8.4))
  const f9NoteOp = seg(time, 6.1, 6.75)

  return (
    <figure
      ref={rootRef}
      className="cdter-plot"
      data-phase={phaseIdx}
      data-playing={playing && inView && !reducedMotion ? 'true' : 'false'}
      aria-label="Sequential Manim-style visualization of CD-TER debiasing and Boltzmann reweighting across 40 real BioEmu conformers of Calmodulin-1 (P0DP23)"
    >
      <div className="cdter-plot__head">
        <span className="cdter-plot__context">Calmodulin-1 (P0DP23) · 40 BioEmu conformers</span>
        <span className="cdter-plot__math" aria-live="polite">
          {phaseIdx === 0 && <>−E(x, L)</>}
          {phaseIdx === 1 && (
            <>
              s̃<sub>0.5</sub> = −E(x, L) + 0.5 Ē<sub>D</sub>(x)
            </>
          )}
          {phaseIdx === 2 && (
            <>
              w<sub>i</sub>(β*) ∝ exp(κ ln p̂ + β* s̃<sub>0.5</sub>)
            </>
          )}
        </span>
      </div>

      <svg
        className="cdter-plot__svg"
        viewBox="0 0 460 250"
        role="img"
        aria-label={`CD-TER phase ${phase.label}: real 40-conformer score vs pocket volume transformation`}
      >
        {/* Minimal zero-score reference hairline */}
        <line
          x1={X0}
          y1={mapY(0)}
          x2={X1}
          y2={mapY(0)}
          stroke="#272C36"
          strokeWidth="1"
          strokeDasharray="2 4"
          opacity={axesDraw}
        />

        {/* Clean Manim Coordinate Axes (Create stroke-draw) */}
        <g stroke="#505868" strokeWidth="1.15" fill="none">
          <line
            x1={X0}
            y1={Y0}
            x2={X1}
            y2={Y0}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - axesDraw}
          />
          <line
            x1={X0}
            y1={Y0}
            x2={X0}
            y2={Y1}
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - axesDraw}
          />
        </g>

        {/* Minimal axis labels & endpoints */}
        <g opacity={axesDraw} fill="#9AA4B5" fontSize="9.5">
          <text x={X0} y={Y0 + 15} textAnchor="start">89 Å³</text>
          <text x={(X0 + X1) / 2} y={Y0 + 16} textAnchor="middle" fill="#B6BFCE">
            Pocket volume{' '}
            <tspan fontFamily="STIX Two Text, Times New Roman, Georgia, serif" fontStyle="italic">V</tspan>
            <tspan dy="2.2" fontSize="7.2">pocket</tspan>
          </text>
          <text x={X1} y={Y0 + 15} textAnchor="end">846 Å³</text>

          <text
            x={15}
            y={(Y0 + Y1) / 2}
            textAnchor="middle"
            fill="#B6BFCE"
            transform={`rotate(-90 15 ${(Y0 + Y1) / 2})`}
          >
            Standardized score (z)
          </text>
          <text x={X0 - 7} y={mapY(0) + 3} textAnchor="end">0</text>
          <text x={X0 - 7} y={mapY(2) + 3} textAnchor="end">+2</text>
          <text x={X0 - 7} y={mapY(-1) + 3} textAnchor="end">−1</text>
        </g>

        {/* Minimal top-left redundant encoding legend (Solid Accent = Holo-like, Open Ring = Apo-like) */}
        <g opacity={axesDraw} transform={`translate(${X0 + 10}, ${Y1 + 10})`}>
          <circle cx="0" cy="0" r="3.4" fill="#8BB9FF" />
          <text x="8" y="3.2" fill="#C4CCD9" fontSize="9.2">Holo-like (25)</text>
          <circle cx="88" cy="0" r="3.2" fill="none" stroke="#9AA4B5" strokeWidth="1.25" />
          <text x="96" y="3.2" fill="#9AA4B5" fontSize="9.2">Apo-like (15)</text>
        </g>

        {/* OLS Volume-Bias Trend Line (rotates smoothly from +0.312 -> +0.025) */}
        {trendDraw > 0.01 && (
          <g opacity={trendOp}>
            <line
              x1={X0}
              y1={trendY0}
              x2={X1}
              y2={trendY1}
              stroke="#E2E7F0"
              strokeWidth="1.35"
              strokeDasharray="4 3"
              pathLength={1}
              strokeDashoffset={1 - trendDraw}
            />
            <text
              x={X1 - 2}
              y={lerp(trendY1 - 9, trendY1 + 15, debiasProg)}
              textAnchor="end"
              fill="#E2E7F0"
              fontSize="10"
              fontFamily="STIX Two Text, Times New Roman, Georgia, serif"
              fontStyle="italic"
            >
              ρ<tspan dy="2.2" fontSize="7.4" fontStyle="normal">vol</tspan>
              <tspan dy="-2.2"> = {rhoLive >= 0 ? `+${rhoLive.toFixed(3)}` : rhoLive.toFixed(3)}</tspan>
            </text>
          </g>
        )}

        {/* Subtle vertical displacement trails during Decoy Debiasing (Beat 2) */}
        {trailOp > 0.01 && (
          <g opacity={trailOp}>
            {CONFORMERS.map((pt) => {
              if (Math.abs(pt.c - pt.r) < 0.45) return null
              const px = mapX(pt.v)
              const py0 = mapY(pt.r)
              const py1 = mapY(lerp(pt.r, pt.c, debiasProg))
              return (
                <line
                  key={`tr-${pt.f}`}
                  x1={px}
                  y1={py0}
                  x2={px}
                  y2={py1}
                  stroke={pt.c > pt.r ? '#8BB9FF' : '#8590A3'}
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
              )
            })}
          </g>
        )}

        {/* 40 REAL BioEmu Conformers (solid accent = holo-like, open ring = apo-like) */}
        {CONFORMERS.map((pt) => {
          // Sequential Manim FadeIn left-to-right ordered by pocket volume
          const enter = seg(time, 0.35 + pt.v * 0.9, 0.72 + pt.v * 0.9)
          if (enter <= 0.01) return null

          const cx = mapX(pt.v)
          const cy = mapY(lerp(pt.r, pt.c, debiasProg))

          // Radius & opacity smoothly morph in Phase 3 proportional to real Boltzmann weight w_i(beta*)
          const baseR = pt.h ? 3.5 : 3.0
          const targetR = 1.9 + Math.sqrt(pt.w / 0.138) * 7.6
          const r = lerp(baseR, targetR, boltzProg)

          const baseOp = pt.h ? 0.92 : 0.78
          const targetOp = Math.min(1, 0.2 + Math.pow(pt.w / 0.138, 0.55) * 0.8)
          const op = enter * lerp(baseOp, targetOp, boltzProg)

          if (pt.h === 1) {
            return (
              <circle
                key={pt.f}
                cx={cx}
                cy={cy}
                r={r}
                fill="#8BB9FF"
                fillOpacity={op}
                stroke="#0F1218"
                strokeWidth="0.6"
                strokeOpacity={op * 0.7}
              />
            )
          }

          return (
            <circle
              key={pt.f}
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="#9AA4B5"
              strokeWidth="1.25"
              strokeOpacity={op}
            />
          )
        })}

        {/* Manim Create() focus ring around top Boltzmann conformer (Frame 9, w = 13.8%) */}
        {topRingDraw > 0.01 && (
          <circle
            cx={f9X}
            cy={f9Y}
            r="14.5"
            fill="none"
            stroke="#8BB9FF"
            strokeWidth="1.15"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - topRingDraw}
          />
        )}

        {/* Quiet, non-overlapping scientific annotations on key real conformers */}
        {f38NoteOp > 0.01 && (
          <text
            x={f38X - 9}
            y={f38Y + 3}
            textAnchor="end"
            fill="#C4CCD9"
            fontSize="9.2"
            opacity={f38NoteOp}
          >
            {debiasProg < 0.5 ? 'dilated #1 (raw)' : 'dilated drops −1.4σ'}
          </text>
        )}

        {f9NoteOp > 0.01 && (
          <text
            x={f9X + 19}
            y={f9Y + 3}
            textAnchor="start"
            fill="#F4F5F7"
            fontSize="9.5"
            fontWeight="500"
            opacity={f9NoteOp}
          >
            {boltzProg > 0.5 ? 'top holo · w = 13.8%' : 'holo #1'}
          </text>
        )}

        {/* Final quantitative outcome tucked cleanly in open bottom-right space (Phase 3) */}
        {summaryOp > 0.01 && (
          <text
            x={X1 - 2}
            y={Y0 - 10}
            textAnchor="end"
            fill="#D4D8E0"
            fontSize="9.5"
            opacity={summaryOp}
          >
            Holo mass 62.5% → 77.0% · ΔRMSD −1.74 Å
          </text>
        )}
      </svg>

      {/* Ultra-minimal editorial phase strip (no heavy pills, no slider, >=44px tap targets) */}
      <div className="cdter-plot__foot">
        <div className="cdter-plot__phases" role="tablist" aria-label="CD-TER transformation phases">
          {PHASES.map((item, i) => {
            const active = i === phaseIdx
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cdter-plot__phase ${active ? 'cdter-plot__phase--on' : ''}`}
                onClick={() => jumpPhase(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault()
                    jumpPhase((i + 1) % PHASES.length)
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault()
                    jumpPhase((i - 1 + PHASES.length) % PHASES.length)
                  }
                }}
              >
                {item.label}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className="cdter-plot__toggle"
          aria-pressed={!playing}
          aria-label={playing ? 'Pause CD-TER animation' : 'Play CD-TER animation'}
          onClick={() => {
            if (reducedMotion) {
              setTime(PHASES[(phaseIdx + 1) % PHASES.length].showcase)
              return
            }
            setPlaying((p) => !p)
          }}
        >
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
        </button>
      </div>
    </figure>
  )
}
