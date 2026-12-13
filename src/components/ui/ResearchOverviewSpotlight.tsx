import { type ReactNode, useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import SpotlightCard from './SpotlightCard'

interface ConformerPoint {
  f: number
  v: number
  r: number
  c: number
  w: number
  h: 0 | 1
}

// Real 40-conformer prospective BioEmu v1.1 ensemble: Calmodulin-1 / TFP (P0DP23)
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

const OLS_RAW = { m: 1.054, b: -0.372 }
const OLS_CD = { m: 0.233, b: -0.082 }

const MEDSD_MODELS = ['MedSD (FE+FA)', 'ConvNeXtV2', 'DINOv2', 'MaxViT']
const MEDSD_S2 = [45.17, 32.98, 31.91, 23.1]
const MEDSD_S3 = [38.55, 24.81, 23.78, 24.94]

const SIGAP_ROWS: [string, number, boolean][] = [
  ['SIGAP-D + price pos.', 0.851, true],
  ['SIGAP-D (main)', 0.825, true],
  ['Weather only', 0.781, false],
  ['Price + calendar', 0.746, false],
  ['Price momentum', 0.645, false],
  ['Calendar only', 0.461, false],
]

const PASS_ROWS: [string, number, number, boolean][] = [
  ['PASS (Ensemble)', 0.772, 0.901, true],
  ['smooth125', 0.424, 0.581, false],
  ['smooth50 (official)', 0.326, 0.621, false],
  ['smooth25', 0.287, 0.62, false],
  ['raw', 0.038, 0.597, false],
]

interface SlideSpec {
  id: string
  ariaName: string
  title: string
  formula: ReactNode
  winLine: string
  subLine: string
  href: string
}

const SLIDES: SlideSpec[] = [
  {
    id: 'cd-ter',
    ariaName: 'CD-TER on BioEmu v1.1',
    title: 'CD-TER on BioEmu v1.1',
    formula: (
      <>
        <var>s̃</var>
        <sub>0.5</sub>
        <span className="math-bin">=</span>−<var>E</var>(<var>x</var>, <var>L</var>)
        <span className="math-bin">+</span>0.5{' '}
        <span className="math-bar">
          <var>E</var>
        </span>
        <sub>
          <var>D</var>
        </sub>
        (<var>x</var>)
      </>
    ),
    winLine: 'Cuts Vina bias from +0.380 to -0.065',
    subLine: '911x to 1,379x faster than FlowDock',
    href: '#project-cd-ter-title',
  },
  {
    id: 'medsd',
    ariaName: 'MedSD Chest X-Ray',
    title: 'MedSD Chest X-Ray',
    formula: (
      <>
        <strong className="math-vec">z</strong>
        <span className="math-bin">=</span>
        <span className="math-op">DFA</span>(<span className="math-cal">F</span>
        <sub>SD</sub>(<strong className="math-vec">x</strong>, <var>t</var>
        <span className="math-bin">=</span>10))
      </>
    ),
    winLine: '45.17% Macro F1 (+12.19 vs ConvNeXtV2)',
    subLine: 'Beats DINOv2, MaxViT, and ConvNeXtV2 (4/4)',
    href: '#project-chest-xray-title',
  },
  {
    id: 'sigap-diy',
    ariaName: 'SIGAP-DIY Price Warning',
    title: 'SIGAP-DIY Price Warning',
    formula: (
      <>
        <span className="math-op">logit</span>(<var>p</var>
        <sub>
          <var>t</var>
        </sub>
        )<span className="math-bin">=</span>
        <strong className="math-vec">w</strong>
        <sup>⊤</sup>
        <strong className="math-vec">x</strong>
        <sub>
          <var>t</var>
        </sub>
        <span className="math-bin">+</span>
        <span className="math-sum" aria-label="sum from k equals 1 to 3">
          <span className="math-sum__top">3</span>
          <span className="math-sum__sig">∑</span>
          <span className="math-sum__bot">k=1</span>
        </span>
        <var>γ</var>
        <sub>
          <var>k</var>
        </sub>{' '}
        <var>r&#x0304;</var>
        <sub>
          <var>t</var>,ℓ<sub>k</sub>
        </sub>
      </>
    ),
    winLine: 'Raises AUC from 0.746 to 0.825 vs no-weather',
    subLine: 'Beats all 32 placebo years (p = 0.030)',
    href: '#project-sigap-diy-title',
  },
  {
    id: 'pass',
    ariaName: 'PASS Possession Engine',
    title: 'PASS Possession Engine',
    formula: (
      <>
        <strong className="math-vec">ŷ</strong>
        <span className="math-bin">=</span>
        <span className="math-op">Viterbi</span>(0.75 <var>p</var>
        <sub>TCN</sub>
        <span className="math-bin">+</span>0.25 <var>p</var>
        <sub>GRU</sub>)
      </>
    ),
    winLine: '0.772 spellF1 vs 0.326 official baseline',
    subLine: '0.901 macroF1 and 2.4x gain over smooth50',
    href: '#project-pass-title',
  },
]

// Portfolio-native palette tokens aligned with --color-elev (#15171b), --color-accent (#8bb9ff), gold (#f3c669)
const C = {
  surface: '#15171b',
  track: '#1d2129',
  axis: '#657085',
  zero: '#272c36',
  baseBar: '#5d687d',
  baseBar2: '#3b4352',
  ink: '#f4f5f7',
  ink2: '#d4d8e0',
  ink3: '#a7afbe',
  accent: '#8bb9ff',
  accentMid: '#5384ce',
  accentSoft: '#b8d4ff',
  gold: '#f3c669',
}

const SCENE_DUR = 4.2
const DURATION = SCENE_DUR * SLIDES.length
const SHOWCASE_LT = 3.35

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (u: number) => {
  const c = clamp01(u)
  return c * c * (3 - 2 * c)
}
const seg = (t: number, t0: number, t1: number) => smooth((t - t0) / (t1 - t0))
const lerp = (a: number, b: number, u: number) => a + (b - a) * u

// CD-TER SVG plot bounds inside unified viewBox 0 0 460 256
const CD_X0 = 42
const CD_X1 = 446
const CD_Y0 = 216
const CD_Y1 = 16
const Z_MIN = -2.1
const Z_MAX = 3.22
const mapCdX = (v: number) => CD_X0 + v * (CD_X1 - CD_X0)
const mapCdY = (z: number) => CD_Y0 - ((z - Z_MIN) / (Z_MAX - Z_MIN)) * (CD_Y0 - CD_Y1)

interface ResearchOverviewSpotlightProps {
  label: string
  inspectLabel: string
}

export default function ResearchOverviewSpotlight({ label, inspectLabel }: ResearchOverviewSpotlightProps) {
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
        setTime(SHOWCASE_LT)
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
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.08))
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

  const safeTime = ((time % DURATION) + DURATION) % DURATION
  const si = Math.max(0, Math.min(SLIDES.length - 1, Math.floor(safeTime / SCENE_DUR)))
  const lt = safeTime - si * SCENE_DUR
  const slide = SLIDES[si]

  // Keep full opacity when paused or reduced-motion so manual jumps look crisp immediately
  const env = playing && !reducedMotion ? seg(lt, 0.0, 0.34) * (1 - seg(lt, SCENE_DUR - 0.34, SCENE_DUR)) : 1

  const jumpSlide = (idx: number) => {
    const target = ((idx % SLIDES.length) + SLIDES.length) % SLIDES.length
    if (reducedMotion || !playing) {
      setTime(target * SCENE_DUR + SHOWCASE_LT)
    } else {
      setTime(target * SCENE_DUR + 0.04)
    }
  }

  return (
    <div ref={rootRef} className="spotlight-reel" data-slide={slide.id}>
      <SpotlightCard as="article" className="spotlight" aria-labelledby="spotlight-title">
        <div className="spotlight__body spotlight-reel__grid">
          {/* Left Narrative Column: identical 3-tier hierarchy (Title -> Method Formula -> Result vs Baseline/SOTA) */}
          <div className="spotlight-reel__copy">
            <span className="spotlight-reel__eyebrow t-label text-ink-3">
              <span className="live-dot" aria-hidden="true" />
              {label}
            </span>

            <div className="spotlight-reel__slide" style={{ opacity: env }}>
              <h2 id="spotlight-title" className="spotlight-reel__title text-ink">
                {slide.title}
              </h2>

              <div className="spotlight-reel__formula" aria-live="polite">
                <span>{slide.formula}</span>
              </div>

              <div className="spotlight-reel__results">
                <p className="spotlight-reel__win">{slide.winLine}</p>
                <p className="spotlight-reel__sub">{slide.subLine}</p>
              </div>
            </div>

            <div className="spotlight-reel__footer">
              <a className="spotlight__link t-label" href={slide.href}>
                {inspectLabel} <span aria-hidden="true">↓</span>
              </a>

              <div className="spotlight-reel__controls">
                <div className="spotlight-reel__progress" role="tablist" aria-label="Featured research slides">
                  {SLIDES.map((item, idx) => {
                    const active = idx === si
                    const fill = idx < si ? 1 : active ? clamp01(lt / SCENE_DUR) : 0
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={`Show ${item.ariaName}`}
                        className={`spotlight-reel__seg ${active ? 'spotlight-reel__seg--on' : ''}`}
                        onClick={() => jumpSlide(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'ArrowRight') {
                            e.preventDefault()
                            jumpSlide(idx + 1)
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault()
                            jumpSlide(idx - 1)
                          }
                        }}
                      >
                        <span className="spotlight-reel__track" aria-hidden="true">
                          <span
                            className={`spotlight-reel__fill ${idx < si ? 'spotlight-reel__fill--done' : ''}`}
                            style={{ width: `${(fill * 100).toFixed(1)}%` }}
                          />
                          {active && (
                            <span
                              className="spotlight-reel__tip"
                              style={{ left: `${(fill * 100).toFixed(1)}%` }}
                            />
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  className="spotlight-reel__toggle"
                  aria-pressed={!playing}
                  aria-label={playing ? 'Pause featured research reel' : 'Play featured research reel'}
                  onClick={() => {
                    if (reducedMotion) {
                      jumpSlide(si + 1)
                      return
                    }
                    setPlaying((p) => {
                      const next = !p
                      if (!next) setTime(si * SCENE_DUR + SHOWCASE_LT)
                      return next
                    })
                  }}
                >
                  {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Animated Data Visualization (identical 4 real-data charts, portfolio-native palette) */}
          <figure className="spotlight-reel__viz" aria-label={`Animated results for ${slide.ariaName}`}>
            {si === 0 && <CdterSlideSvg lt={lt} env={env} />}
            {si === 1 && <MedSdSlideSvg lt={lt} env={env} />}
            {si === 2 && <SigapSlideSvg lt={lt} env={env} />}
            {si === 3 && <PassSlideSvg lt={lt} env={env} />}
          </figure>
        </div>
      </SpotlightCard>
    </div>
  )
}

function CdterSlideSvg({ lt, env }: { lt: number; env: number }) {
  const axesP = seg(lt, 0.06, 0.5) * env
  const debP = seg(lt, 1.1, 2.25)
  const bolP = seg(lt, 2.25, 3.15)
  const ringP = seg(lt, 2.65, 3.25) * env
  const trailOp = seg(lt, 1.05, 1.45) * (1 - seg(lt, 2.55, 3.0)) * env

  const slope = lerp(OLS_RAW.m, OLS_CD.m, debP)
  const intercept = lerp(OLS_RAW.b, OLS_CD.b, debP)
  const rhoNow = lerp(0.312, 0.025, debP)
  const trA = seg(lt, 0.4, 0.85) * (1 - 0.5 * bolP) * env

  const f9 = CONFORMERS[9]
  const f9X = mapCdX(f9.v)
  const f9Y = mapCdY(lerp(f9.r, f9.c, debP))

  return (
    <svg className="spotlight-reel__svg" viewBox="0 0 460 256" role="img" aria-label="CD-TER 40-conformer scatter to Boltzmann reweighting">
      {/* Zero baseline */}
      <line
        x1={CD_X0}
        y1={mapCdY(0)}
        x2={CD_X1}
        y2={mapCdY(0)}
        stroke={C.zero}
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity={axesP}
      />

      {/* Axes */}
      <g stroke={C.axis} strokeWidth="1.15" fill="none">
        <line
          x1={CD_X0}
          y1={CD_Y0}
          x2={CD_X1}
          y2={CD_Y0}
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - axesP}
        />
        <line
          x1={CD_X0}
          y1={CD_Y0}
          x2={CD_X0}
          y2={CD_Y1}
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - axesP}
        />
      </g>

      {/* Axis labels */}
      <g opacity={axesP} fill={C.ink3} fontSize="10">
        <text x={CD_X0} y={CD_Y0 + 18} textAnchor="start">89 Å³</text>
        <text x={(CD_X0 + CD_X1) / 2} y={CD_Y0 + 19} textAnchor="middle" fill={C.ink2}>
          Pocket volume{' '}
          <tspan fontFamily="STIX Two Text, Times New Roman, Georgia, serif" fontStyle="italic">V</tspan>
          <tspan dy="2.2" fontSize="7.5">pocket</tspan>
          <tspan dy="-2.2"> (P0DP23)</tspan>
        </text>
        <text x={CD_X1} y={CD_Y0 + 18} textAnchor="end">846 Å³</text>
        <text
          x={14}
          y={(CD_Y0 + CD_Y1) / 2}
          textAnchor="middle"
          fill={C.ink2}
          transform={`rotate(-90 14 ${(CD_Y0 + CD_Y1) / 2})`}
        >
          Score (<tspan fontFamily="STIX Two Text, Times New Roman, Georgia, serif" fontStyle="italic">z</tspan>)
        </text>
      </g>

      {/* Top-left legend */}
      <g opacity={axesP} transform={`translate(${CD_X0 + 12}, ${CD_Y1 + 10})`}>
        <circle cx="0" cy="0" r="3.4" fill={C.accent} />
        <text x="9" y="3.4" fill={C.ink2} fontSize="9.8">Holo (25)</text>
        <circle cx="80" cy="0" r="3.2" fill="none" stroke={C.ink3} strokeWidth="1.2" />
        <text x="89" y="3.4" fill={C.ink3} fontSize="9.8">Apo (15)</text>
      </g>

      {/* Volume-bias trendline */}
      {trA > 0.01 && (
        <g opacity={trA}>
          <line
            x1={CD_X0}
            y1={mapCdY(intercept)}
            x2={CD_X1}
            y2={mapCdY(slope + intercept)}
            stroke={C.gold}
            strokeWidth="1.35"
            strokeDasharray="5 4"
          />
          <text
            x={CD_X1}
            y={lerp(mapCdY(slope + intercept) - 10, mapCdY(slope + intercept) + 16, debP)}
            textAnchor="end"
            fill={C.gold}
            fontSize="10.5"
            fontFamily="STIX Two Text, Times New Roman, Georgia, serif"
            fontStyle="italic"
          >
            ρ<tspan dy="2.2" fontSize="7.6" fontStyle="normal">vol</tspan>
            <tspan dy="-2.2"> = {rhoNow >= 0 ? `+${rhoNow.toFixed(3)}` : rhoNow.toFixed(3)}</tspan>
          </text>
        </g>
      )}

      {/* Vertical displacement trails */}
      {trailOp > 0.01 && (
        <g opacity={trailOp}>
          {CONFORMERS.map((pt) => {
            if (Math.abs(pt.c - pt.r) < 0.45) return null
            const px = mapCdX(pt.v)
            return (
              <line
                key={`tr-${pt.f}`}
                x1={px}
                y1={mapCdY(pt.r)}
                x2={px}
                y2={mapCdY(lerp(pt.r, pt.c, debP))}
                stroke={pt.c > pt.r ? C.accent : C.baseBar}
                strokeWidth="1"
                strokeOpacity="0.48"
              />
            )
          })}
        </g>
      )}

      {/* 40 real BioEmu conformers */}
      {CONFORMERS.map((pt) => {
        const ep = seg(lt, 0.14 + pt.v * 0.45, 0.48 + pt.v * 0.45) * env
        if (ep <= 0.01) return null
        const cx = mapCdX(pt.v)
        const cy = mapCdY(lerp(pt.r, pt.c, debP))
        const r = lerp(pt.h ? 3.5 : 3.0, 1.9 + Math.sqrt(pt.w / 0.138) * 7.6, bolP)
        const op = ep * lerp(pt.h ? 0.92 : 0.78, Math.min(1, 0.24 + Math.pow(pt.w / 0.138, 0.55) * 0.76), bolP)

        if (pt.h === 1) {
          return (
            <circle
              key={pt.f}
              cx={cx}
              cy={cy}
              r={r}
              fill={C.accent}
              fillOpacity={op}
              stroke={C.surface}
              strokeWidth="0.6"
              strokeOpacity={op * 0.75}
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
            stroke="#8e99ad"
            strokeWidth="1.2"
            strokeOpacity={op}
          />
        )
      })}

      {/* Top holo focus ring + readout */}
      {ringP > 0.01 && (
        <g opacity={ringP}>
          <circle
            cx={f9X}
            cy={f9Y}
            r="14.5"
            fill="none"
            stroke={C.gold}
            strokeWidth="1.35"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - ringP}
          />
          <text
            x={f9X + 20}
            y={f9Y + 3.5}
            fill={C.gold}
            fontSize="10.2"
            fontWeight="600"
          >
            top holo, w = 13.8%
          </text>
        </g>
      )}
    </svg>
  )
}

function MedSdSlideSvg({ lt, env }: { lt: number; env: number }) {
  const grow = seg(lt, 0.16, 1.05)
  const morph = seg(lt, 1.85, 2.75)
  const protoLbl = morph < 0.5 ? 'Balanced + FSA' : 'Imbalanced split'
  const barX = 12
  const maxW = 434

  return (
    <svg className="spotlight-reel__svg" viewBox="0 0 460 256" role="img" aria-label="MedSD 6-class Chest X-Ray Macro F1 comparison">
      <text x={barX} y={24} fill={C.ink2} fontSize="11" fontWeight="600" opacity={env}>
        6-Class Chest X-Ray Macro F1 ({protoLbl})
      </text>

      {MEDSD_MODELS.map((name, idx) => {
        const y = 66 + idx * 48
        const val = lerp(MEDSD_S2[idx], MEDSD_S3[idx], morph) * grow
        const w = (val / 50) * maxW
        const isTop = idx === 0

        return (
          <g key={name} opacity={env}>
            <text
              x={barX}
              y={y - 8}
              fill={isTop ? C.ink : C.ink2}
              fontSize="11.2"
              fontWeight={isTop ? '600' : '400'}
            >
              {name}
            </text>
            <text
              x={barX + maxW}
              y={y - 8}
              textAnchor="end"
              fill={isTop ? C.gold : C.ink2}
              fontSize="11.2"
              fontWeight={isTop ? '600' : '400'}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {val.toFixed(2)}%
            </text>

            <rect x={barX} y={y} width={maxW} height={15} rx={3} fill={C.track} />
            {w > 1 && (
              <rect
                x={barX}
                y={y}
                width={w}
                height={15}
                rx={3}
                fill={isTop ? C.accent : C.baseBar}
                fillOpacity={isTop ? 0.96 : 0.85}
              />
            )}
            {isTop && w > 8 && (
              <rect x={barX + w - 5} y={y} width={5} height={15} rx={1.5} fill={C.gold} />
            )}
          </g>
        )
      })}
    </svg>
  )
}

function SigapSlideSvg({ lt, env }: { lt: number; env: number }) {
  const barX = 136
  const trackW = 266
  const refP = seg(lt, 0.1, 0.6) * env
  const xHalf = barX + (0.5 / 0.95) * trackW

  return (
    <svg className="spotlight-reel__svg" viewBox="0 0 460 256" role="img" aria-label="SIGAP-DIY 6-component red chili spike AUC ablation">
      <text x={barX} y={22} fill={C.ink2} fontSize="11" fontWeight="600" opacity={env}>
        Red chili spike AUC (70-week Yogyakarta test)
      </text>

      {/* 0.50 random reference line */}
      {refP > 0.01 && (
        <g opacity={refP}>
          <line
            x1={xHalf}
            y1={36}
            x2={xHalf}
            y2={36 + 190 * refP}
            stroke={C.axis}
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
          <text x={xHalf} y={244} textAnchor="middle" fill={C.ink3} fontSize="9.8">
            0.50 random
          </text>
        </g>
      )}

      {SIGAP_ROWS.map(([lbl, auc, hiFlag], idx) => {
        const y = 44 + idx * 31
        const bp = seg(lt, 0.22 + (5 - idx) * 0.16, 0.82 + (5 - idx) * 0.16)
        const w = ((auc * bp) / 0.95) * trackW
        const barCol = idx === 0 ? C.accent : hiFlag ? C.accentMid : C.baseBar

        return (
          <g key={lbl} opacity={env}>
            <text
              x={barX - 10}
              y={y + 11}
              textAnchor="end"
              fill={hiFlag ? C.ink : C.ink2}
              fontSize="10.4"
              fontWeight={hiFlag ? '600' : '400'}
            >
              {lbl}
            </text>

            <rect x={barX} y={y} width={trackW} height={15} rx={3} fill={C.track} />
            {w > 1 && (
              <rect
                x={barX}
                y={y}
                width={w}
                height={15}
                rx={3}
                fill={barCol}
                fillOpacity={hiFlag ? 0.96 : 0.84}
              />
            )}
            {idx === 0 && w > 8 && (
              <rect x={barX + w - 5} y={y} width={5} height={15} rx={1.5} fill={C.gold} />
            )}

            {bp > 0.2 && (
              <text
                x={barX + trackW + 10}
                y={y + 11.5}
                fill={idx === 0 ? C.gold : hiFlag ? C.ink : C.ink2}
                fontSize="10.6"
                fontWeight={hiFlag ? '600' : '400'}
                opacity={bp}
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {auc.toFixed(3)}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

function PassSlideSvg({ lt, env }: { lt: number; env: number }) {
  const barX = 132
  const trackW = 270

  return (
    <svg className="spotlight-reel__svg" viewBox="0 0 460 256" role="img" aria-label="PASS 5-decoder spellF1 and macroF1 evaluation">
      <text x={barX} y={20} fill={C.ink2} fontSize="11" fontWeight="600" opacity={env}>
        5-min tracking eval (7,500 frames, 17 spells)
      </text>

      {/* Legend */}
      <g opacity={env}>
        <rect x={barX} y={32} width={16} height={6} rx={1.5} fill={C.accent} />
        <text x={barX + 22} y={38} fill={C.ink2} fontSize="10">spellF1</text>
        <rect x={barX + 86} y={32} width={16} height={6} rx={1.5} fill={C.accentSoft} />
        <text x={barX + 108} y={38} fill={C.ink3} fontSize="10">macroF1</text>
      </g>

      {PASS_ROWS.map(([lbl, sf1, mf1, hiFlag], idx) => {
        const y = 58 + idx * 38
        const bp = seg(lt, 0.2 + (4 - idx) * 0.16, 0.84 + (4 - idx) * 0.16)
        const ws = ((sf1 * bp) / 0.95) * trackW
        const wm = ((mf1 * bp) / 0.95) * trackW

        return (
          <g key={lbl} opacity={env}>
            <text
              x={barX - 10}
              y={y + 13}
              textAnchor="end"
              fill={hiFlag ? C.ink : C.ink2}
              fontSize="10.4"
              fontWeight={hiFlag ? '600' : '400'}
            >
              {lbl}
            </text>

            {/* spellF1 bar */}
            <rect x={barX} y={y} width={trackW} height={9.5} rx={2} fill={C.track} />
            {ws > 1 && (
              <rect
                x={barX}
                y={y}
                width={ws}
                height={9.5}
                rx={2}
                fill={hiFlag ? C.accent : C.baseBar}
                fillOpacity={hiFlag ? 0.98 : 0.85}
              />
            )}
            {hiFlag && ws > 8 && (
              <rect x={barX + ws - 4.5} y={y} width={4.5} height={9.5} rx={1} fill={C.gold} />
            )}

            {/* macroF1 bar */}
            <rect x={barX} y={y + 12} width={trackW} height={9.5} rx={2} fill={C.track} />
            {wm > 1 && (
              <rect
                x={barX}
                y={y + 12}
                width={wm}
                height={9.5}
                rx={2}
                fill={hiFlag ? C.accentSoft : C.baseBar2}
                fillOpacity={hiFlag ? 0.9 : 0.92}
              />
            )}

            {bp > 0.2 && (
              <g opacity={bp} style={{ fontVariantNumeric: 'tabular-nums' }}>
                <text
                  x={barX + trackW + 10}
                  y={y + 8.5}
                  fill={hiFlag ? C.gold : C.ink2}
                  fontSize="10"
                  fontWeight={hiFlag ? '600' : '400'}
                >
                  {sf1.toFixed(3)}
                </text>
                <text
                  x={barX + trackW + 10}
                  y={y + 20.5}
                  fill={hiFlag ? C.ink2 : C.ink3}
                  fontSize="9.6"
                >
                  {mf1.toFixed(3)}
                </text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}
