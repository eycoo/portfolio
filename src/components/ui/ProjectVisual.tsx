import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Maximize2, X } from 'lucide-react'
import { AcademicPipeline, type Lang } from './AcademicPipelines'

interface BarDatum {
  label: string
  value: number
  display: string
  highlight?: 'accent' | 'green' | 'gold'
  meta?: string
}

interface CxrScenario {
  id: string
  label: { en: string; id: string }
  short: string
  auc: string
  rows: BarDatum[]
}

const CXR_SCENARIOS: CxrScenario[] = [
  {
    id: 'S1',
    label: { en: 'S1 Balanced', id: 'S1 Seimbang' },
    short: 'S1',
    auc: '76.95%',
    rows: [
      { label: 'MedSD (FE+FA)', value: 43.90, display: '43.90%', highlight: 'accent', meta: 'AUC 76.95%' },
      { label: 'DINOv2', value: 32.61, display: '32.61%' },
      { label: 'ConvNeXtV2', value: 29.37, display: '29.37%' },
      { label: 'MaxViT', value: 24.54, display: '24.54%' },
    ],
  },
  {
    id: 'S2',
    label: { en: 'S2 Balanced + FSA', id: 'S2 Seimbang + FSA' },
    short: 'S2',
    auc: '77.47%',
    rows: [
      { label: 'MedSD (FE+FA)', value: 45.17, display: '45.17%', highlight: 'accent', meta: 'AUC 77.47%' },
      { label: 'ConvNeXtV2', value: 32.98, display: '32.98%' },
      { label: 'DINOv2', value: 31.91, display: '31.91%' },
      { label: 'MaxViT', value: 23.10, display: '23.10%' },
    ],
  },
  {
    id: 'S3',
    label: { en: 'S3 Imbalanced (10:1)', id: 'S3 Tidak Seimbang (10:1)' },
    short: 'S3',
    auc: '76.02%',
    rows: [
      { label: 'MedSD (FE+FA)', value: 38.55, display: '38.55%', highlight: 'accent', meta: 'AUC 76.02%' },
      { label: 'MaxViT', value: 24.94, display: '24.94%' },
      { label: 'ConvNeXtV2', value: 24.81, display: '24.81%' },
      { label: 'DINOv2', value: 23.78, display: '23.78%' },
    ],
  },
  {
    id: 'S4',
    label: { en: 'S4 Imbalanced + FSA', id: 'S4 Tidak Seimbang + FSA' },
    short: 'S4',
    auc: '78.78%',
    rows: [
      { label: 'MedSD (FE+FA)', value: 30.43, display: '30.43%', highlight: 'accent', meta: 'AUC 78.78%' },
      { label: 'MaxViT', value: 25.72, display: '25.72%' },
      { label: 'DINOv2', value: 24.78, display: '24.78%' },
      { label: 'ConvNeXtV2', value: 18.61, display: '18.61%' },
    ],
  },
]

const FIGURE_CAPTIONS: Record<string, { en: string; id: string }> = {
  'chest-xray': {
    en: 'Figure: Frozen Stable Diffusion U-Net feature extraction and Dual Feature Aggregation pipeline.',
    id: 'Gambar: Pipeline ekstraksi fitur Stable Diffusion U-Net berbobot tetap dan Dual Feature Aggregation.',
  },
  'cd-ter': {
    en: 'Figure: Four-stage CD-TER / AG-CDTER cryptic-pocket conformer selection framework on frozen BioEmu v1.1.',
    id: 'Gambar: Kerangka kerja empat tahap CD-TER / AG-CDTER untuk seleksi konformer kantong kriptik pada BioEmu v1.1.',
  },
  'tb-cough': {
    en: 'Figure: End-to-end 16 kHz cough audio segmentation, 39-dim MFCC extraction, and stacked LSTM architecture.',
    id: 'Gambar: Arsitektur menyeluruh segmentasi audio batuk 16 kHz, ekstraksi MFCC 39 dimensi, dan LSTM bertingkat.',
  },
  finvibe: {
    en: 'Figure: Multimodal WhatsApp ingestion, extraction engines, PostgreSQL + pgvector RAG core, and MSME outputs.',
    id: 'Gambar: Arsitektur multimodal WhatsApp, mesin ekstraksi, inti RAG PostgreSQL + pgvector, dan luaran UMKM.',
  },
  'sigap-diy': {
    en: 'Figure: SIGAP-D price-and-climate pipeline comparing distributed rainfall lags against a no-weather baseline.',
    id: 'Gambar: Pipeline harga dan iklim SIGAP-D dengan anomali curah hujan berkelambanan dibanding pembanding tanpa cuaca.',
  },
  pass: {
    en: 'Figure: Four-stage PASS possession segmentation ensemble (PP-TCN + BiGRU) and rate-calibrated Viterbi decoder.',
    id: 'Gambar: Ansambel segmentasi penguasaan bola PASS empat tahap (PP-TCN + BiGRU) dan dekoder Viterbi terkalibrasi.',
  },
  codesight: {
    en: 'Figure: Real-time tactile flowchart block detection via ONNX INT8 YOLOv8, spatial AST parsing, and audio feedback.',
    id: 'Gambar: Deteksi balok diagram alur real-time berbasis YOLOv8 ONNX INT8, pengurai AST spasial, dan umpan balik suara.',
  },
  'synthetic-data': {
    en: 'Figure: SDXL + LoRA fine-tuning pipeline augmenting scarce Indonesian ethnic classes for XGBoost and ViT.',
    id: 'Gambar: Pipeline fine-tuning SDXL + LoRA untuk augmentasi kelas etnis minoritas bagi XGBoost dan ViT.',
  },
  'audio-classification': {
    en: 'Figure: MFCC + K-Means vector quantization comparing sequential HMM against frequency-based Multinomial Naive Bayes.',
    id: 'Gambar: Kuantisasi vektor MFCC + K-Means yang membandingkan HMM sekuensial dan Multinomial Naive Bayes.',
  },
  'cough-pose': {
    en: 'Figure: Dual-stream acoustic Direction-of-Arrival and visual pose fusion for active cougher localization.',
    id: 'Gambar: Fusi dua aliran Direction-of-Arrival akustik dan deteksi pose visual untuk lokalisasi sumber batuk.',
  },
  'oil-palm-drone-mapping': {
    en: 'Figure: Proposed BPDP RGB-drone photogrammetry, tree inventory, Ganoderma screening, and priority routing pipeline.',
    id: 'Gambar: Usulan pipeline fotogrametri drone RGB BPDP, inventarisasi pokok, skrining Ganoderma, dan rute prioritas.',
  },
  ragam: {
    en: 'Figure: Proposed BUDAYA GO! 2026 workflow pairing nitik batik motif retrieval with artisan-guided anomaly review.',
    id: 'Gambar: Usulan alur kerja BUDAYA GO! 2026 yang memadukan pencarian referensi motif nitik dan ulasan perajin.',
  },
}

function HorizontalBarChart({
  title,
  items,
  max,
  reference,
  footnote,
  ariaLabel,
}: {
  title: string
  items: BarDatum[]
  max: number
  reference?: { value: number; label: string }
  footnote?: string
  ariaLabel: string
}) {
  return (
    <div className="viz-panel" role="figure" aria-label={ariaLabel}>
      <p className="viz-title">{title}</p>
      <div className="viz-bars">
        {reference && (
          <div
            className="viz-ref"
            style={{ left: `${Math.min(100, (reference.value / max) * 100)}%` }}
            aria-hidden="true"
          >
            <span className="viz-ref__label">{reference.label}</span>
          </div>
        )}
        {items.map((item) => {
          const pct = Math.max(4, Math.min(100, (item.value / max) * 100))
          const tone = item.highlight ? `viz-bar__fill--${item.highlight}` : ''
          return (
            <div key={item.label} className="viz-bar">
              <div className="viz-bar__head">
                <span className={item.highlight ? 'viz-bar__name viz-bar__name--strong' : 'viz-bar__name'}>
                  {item.label}
                </span>
                <span className="viz-bar__val tabular-nums">
                  {item.display}
                  {item.meta ? <span className="viz-bar__meta"> · {item.meta}</span> : null}
                </span>
              </div>
              <div className="viz-bar__track">
                <div className={`viz-bar__fill ${tone}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          )
        })}
      </div>
      {footnote && <p className="viz-foot">{footnote}</p>}
    </div>
  )
}

export function HeroSpotlightChart({ lang }: { lang: Lang }) {
  const rows = [
    { label: 'AutoDock Vina (15 targets)', raw: 0.380, debiased: -0.065 },
    { label: 'Vinardo (15 targets)', raw: 0.286, debiased: -0.095 },
    { label: 'Prospective (4 targets)', raw: 0.322, debiased: -0.010 },
  ]
  const scaleMin = -0.18
  const scaleMax = 0.44
  const toX = (v: number) => ((v - scaleMin) / (scaleMax - scaleMin)) * 100
  const zeroX = toX(0)

  return (
    <div
      className="spotlight-chart"
      role="figure"
      aria-label={lang === 'id' ? 'Penghapusan bias volume kantong oleh CD-TER' : 'Pocket-volume bias elimination by CD-TER across docking baselines'}
    >
      <div className="viz-head-row">
        <p className="viz-title">Pocket-volume bias ρ_vol (closer to 0 is better)</p>
        <div className="viz-legend" aria-hidden="true">
          <span><i className="viz-swatch viz-swatch--muted" />Raw</span>
          <span><i className="viz-swatch viz-swatch--green" />CD-TER</span>
        </div>
      </div>
      <div className="viz-diverge">
        <div className="viz-diverge__zero" style={{ left: `${zeroX}%` }} aria-hidden="true">
          <span>0</span>
        </div>
        {rows.map((r) => {
          const rawLeft = Math.min(zeroX, toX(r.raw))
          const rawW = Math.abs(toX(r.raw) - zeroX)
          const debLeft = Math.min(zeroX, toX(r.debiased))
          const debW = Math.max(2, Math.abs(toX(r.debiased) - zeroX))
          return (
            <div key={r.label} className="viz-diverge__row">
              <div className="viz-bar__head">
                <span className="viz-bar__name">{r.label}</span>
                <span className="viz-bar__val tabular-nums">
                  +{r.raw.toFixed(3)} → <strong className="viz-val--green">{r.debiased.toFixed(3)}</strong>
                </span>
              </div>
              <div className="viz-diverge__tracks">
                <div className="viz-diverge__track">
                  <div className="viz-diverge__bar viz-diverge__bar--muted" style={{ left: `${rawLeft}%`, width: `${rawW}%` }} />
                </div>
                <div className="viz-diverge__track">
                  <div className="viz-diverge__bar viz-diverge__bar--green" style={{ left: `${debLeft}%`, width: `${debW}%` }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ChestXRayResults({ lang }: { lang: Lang }) {
  const [scenarioIndex, setScenarioIndex] = useState(1)
  const scenario = CXR_SCENARIOS[scenarioIndex]

  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Benchmark Macro F1 Chest X-Ray pada 4 skenario' : 'Chest X-Ray Macro F1 benchmark across 4 scenarios'}
    >
      <div className="viz-head-row">
        <p className="viz-title">
          {lang === 'id' ? `Macro F1 · ${scenario.label.id}` : `Macro F1 · ${scenario.label.en}`}
        </p>
        <div className="viz-pills" role="group" aria-label={lang === 'id' ? 'Pilih skenario uji' : 'Select test scenario'}>
          {CXR_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              aria-pressed={scenarioIndex === idx}
              className={`viz-pill ${scenarioIndex === idx ? 'viz-pill--on' : ''}`}
              onClick={() => setScenarioIndex(idx)}
            >
              {sc.short}
            </button>
          ))}
        </div>
      </div>
      <div className="viz-bars">
        {scenario.rows.map((item) => (
          <div key={item.label} className="viz-bar">
            <div className="viz-bar__head">
              <span className={item.highlight ? 'viz-bar__name viz-bar__name--strong' : 'viz-bar__name'}>
                {item.label}
              </span>
              <span className="viz-bar__val tabular-nums">
                {item.display}
                {item.meta ? <span className="viz-bar__meta"> · {item.meta}</span> : null}
              </span>
            </div>
            <div className="viz-bar__track">
              <div
                className={`viz-bar__fill ${item.highlight ? 'viz-bar__fill--accent' : ''}`}
                style={{ width: `${(item.value / 50) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="viz-foot">
        {lang === 'id'
          ? 'MedSD unggul pada semua 4 skenario uji (dataset normal 6 kelas)'
          : 'MedSD led all 4 test protocols (6-class normal evaluation set)'}
      </p>
    </div>
  )
}

function TBCoughResults({ lang }: { lang: Lang }) {
  const metrics: BarDatum[] = [
    { label: 'Recall', value: 84.79, display: '84.79%', highlight: 'gold' },
    { label: lang === 'id' ? 'Akurasi' : 'Accuracy', value: 83.91, display: '83.91%', highlight: 'accent' },
    { label: 'F1 Score', value: 83.00, display: '83.00%', highlight: 'accent' },
    { label: lang === 'id' ? 'Presisi' : 'Precision', value: 81.27, display: '81.27%', highlight: 'accent' },
  ]
  return (
    <HorizontalBarChart
      title={lang === 'id' ? 'Evaluasi data uji (10% dari 2.244 sampel)' : 'Held-out test set (10% of 2,244 samples)'}
      ariaLabel={lang === 'id' ? 'Metrik evaluasi deteksi batuk TB' : 'TB cough detection evaluation metrics'}
      items={metrics}
      max={100}
      footnote="1,039 TB · 1,205 Non-TB · 80/10/10 split · CIDRZ + Forced Coughs"
    />
  )
}

function CDTERResults({ lang }: { lang: Lang }) {
  const rows = [
    { label: 'Vina (15 targets)', raw: 0.380, debiased: -0.065 },
    { label: 'Vinardo (15 targets)', raw: 0.286, debiased: -0.095 },
    { label: lang === 'id' ? 'Prospektif (4 target)' : 'Prospective (4 targets)', raw: 0.322, debiased: -0.010 },
  ]
  const scaleMin = -0.2
  const scaleMax = 0.45
  const toX = (v: number) => ((v - scaleMin) / (scaleMax - scaleMin)) * 100
  const zeroX = toX(0)

  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Penghapusan bias volume kantong oleh CD-TER' : 'Pocket-volume bias elimination by CD-TER'}
    >
      <div className="viz-head-row">
        <p className="viz-title">
          {lang === 'id' ? 'Bias volume kantong ρ_vol (mendekati 0 lebih baik)' : 'Pocket-volume bias ρ_vol (closer to 0 is better)'}
        </p>
        <div className="viz-legend" aria-hidden="true">
          <span><i className="viz-swatch viz-swatch--muted" />Raw</span>
          <span><i className="viz-swatch viz-swatch--green" />CD-TER</span>
        </div>
      </div>

      <div className="viz-diverge">
        <div className="viz-diverge__zero" style={{ left: `${zeroX}%` }} aria-hidden="true">
          <span>0</span>
        </div>
        {rows.map((r) => {
          const rawLeft = Math.min(zeroX, toX(r.raw))
          const rawW = Math.abs(toX(r.raw) - zeroX)
          const debLeft = Math.min(zeroX, toX(r.debiased))
          const debW = Math.max(2, Math.abs(toX(r.debiased) - zeroX))
          return (
            <div key={r.label} className="viz-diverge__row">
              <div className="viz-bar__head">
                <span className="viz-bar__name">{r.label}</span>
                <span className="viz-bar__val tabular-nums">
                  +{r.raw.toFixed(3)} → <strong className="viz-val--green">{r.debiased.toFixed(3)}</strong>
                </span>
              </div>
              <div className="viz-diverge__tracks">
                <div className="viz-diverge__track">
                  <div className="viz-diverge__bar viz-diverge__bar--muted" style={{ left: `${rawLeft}%`, width: `${rawW}%` }} />
                </div>
                <div className="viz-diverge__track">
                  <div className="viz-diverge__bar viz-diverge__bar--green" style={{ left: `${debLeft}%`, width: `${debW}%` }} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <dl className="viz-kpis">
        <div>
          <dt>{lang === 'id' ? 'Lolos QC OpenMM' : 'OpenMM Clash-Free'}</dt>
          <dd className="tabular-nums">98.5%</dd>
        </div>
        <div>
          <dt>{lang === 'id' ? 'Percepatan CPU (ChEMBL)' : 'CPU Speedup vs FlowDock'}</dt>
          <dd className="tabular-nums">911×–1,379×</dd>
        </div>
        <div>
          <dt>Dengue E (BioEmu vs FD)</dt>
          <dd className="tabular-nums">4.60 Å / 43.79 Å</dd>
        </div>
      </dl>
    </div>
  )
}

function SigapResults({ lang }: { lang: Lang }) {
  const items: BarDatum[] = [
    { label: lang === 'id' ? 'SIGAP-D + posisi harga' : 'SIGAP-D + price pos.', value: 0.851, display: '0.851', highlight: 'green', meta: 'p=0.030' },
    { label: lang === 'id' ? 'SIGAP-D (utama)' : 'SIGAP-D (main)', value: 0.825, display: '0.825', highlight: 'accent', meta: 'Sens 63.6%' },
    { label: lang === 'id' ? 'Cuaca saja' : 'Weather only', value: 0.781, display: '0.781' },
    { label: lang === 'id' ? 'Harga + kalender' : 'Price + calendar', value: 0.746, display: '0.746', meta: 'Sens 54.5%' },
    { label: lang === 'id' ? 'Momentum harga' : 'Price momentum', value: 0.645, display: '0.645' },
    { label: lang === 'id' ? 'Kalender saja' : 'Calendar only', value: 0.461, display: '0.461' },
  ]

  return (
    <HorizontalBarChart
      title={lang === 'id' ? 'AUC prediksi lonjakan cabai rawit merah (70 minggu)' : "Red bird's-eye chili spike AUC (70 test weeks)"}
      ariaLabel={lang === 'id' ? 'Perbandingan AUC komponen model SIGAP-DIY' : 'SIGAP-DIY component AUC comparison'}
      items={items}
      max={1.0}
      reference={{ value: 0.5, label: '0.50' }}
      footnote={
        lang === 'id'
          ? 'Unggul atas 32/32 tahun plasebo (p = 0,030) · alarm palsu turun 29,2% → 25,0%'
          : 'Beat 32/32 placebo years (p = 0.030) · false alarms cut 29.2% → 25.0%'
      }
    />
  )
}

function PassResults({ lang }: { lang: Lang }) {
  const rows = [
    { label: 'PASS (Submitted)', spell: 0.772, macro: 0.901, strong: true },
    { label: 'smooth125', spell: 0.424, macro: 0.581 },
    { label: 'smooth50 (official)', spell: 0.326, macro: 0.621 },
    { label: 'smooth25', spell: 0.287, macro: 0.620 },
    { label: 'raw', spell: 0.038, macro: 0.597 },
  ]

  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Perbandingan spellF1 dan macroF1 PASS terhadap baseline' : 'PASS spellF1 and macroF1 comparison against baselines'}
    >
      <div className="viz-head-row">
        <p className="viz-title">
          {lang === 'id' ? 'Evaluasi publik 5 menit (7.500 frame, 17 segmen)' : '5-min public evaluation (7,500 frames, 17 spells)'}
        </p>
        <div className="viz-legend" aria-hidden="true">
          <span><i className="viz-swatch viz-swatch--accent" />spellF1</span>
          <span><i className="viz-swatch viz-swatch--green" />macroF1</span>
        </div>
      </div>

      <div className="viz-bars">
        {rows.map((row) => (
          <div key={row.label} className="viz-bar">
            <div className="viz-bar__head">
              <span className={row.strong ? 'viz-bar__name viz-bar__name--strong' : 'viz-bar__name'}>{row.label}</span>
              <span className="viz-bar__val tabular-nums">
                {row.spell.toFixed(3)} <span className="viz-bar__meta">/ {row.macro.toFixed(3)}</span>
              </span>
            </div>
            <div className="viz-pair">
              <div className="viz-bar__track">
                <div
                  className={`viz-bar__fill ${row.strong ? 'viz-bar__fill--accent' : ''}`}
                  style={{ width: `${Math.max(4, row.spell * 100)}%` }}
                />
              </div>
              <div className="viz-bar__track">
                <div
                  className={`viz-bar__fill ${row.strong ? 'viz-bar__fill--green' : 'viz-bar__fill--dim'}`}
                  style={{ width: `${row.macro * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="viz-foot">
        {lang === 'id'
          ? 'Atribusi IG: 49,6% bentuk tim · 35,9% himpunan pemain · 12,6% bola'
          : 'IG attribution: 49.6% team shape · 35.9% player set · 12.6% ball'}
      </p>
    </div>
  )
}

function AudioClassResults({ lang }: { lang: Lang }) {
  return (
    <HorizontalBarChart
      title={lang === 'id' ? 'Hasil terbaik pada data latih penuh (K = 32–512)' : 'Best reported scores on full training split (K = 32–512)'}
      ariaLabel={lang === 'id' ? 'Perbandingan skor Naive Bayes dan HMM' : 'Naive Bayes and HMM benchmark scores'}
      items={[
        { label: lang === 'id' ? 'Naive Bayes (Presisi)' : 'Naive Bayes (Precision)', value: 95, display: '95%', highlight: 'green' },
        { label: lang === 'id' ? 'Naive Bayes (Akurasi)' : 'Naive Bayes (Accuracy)', value: 90, display: '90%', highlight: 'accent' },
        { label: lang === 'id' ? 'HMM (Akurasi, K=32)' : 'HMM (Accuracy, K=32)', value: 85, display: '85%' },
      ]}
      max={100}
      footnote={
        lang === 'id'
          ? '3 sumbu uji: ukuran codebook (32–512), porsi data latih (20–100%), durasi klip'
          : '3 test axes: codebook size (32–512), train split (20–100%), clip duration'
      }
    />
  )
}

function AcademicFigureFrame({
  projectId,
  lang,
}: {
  projectId: string
  lang: Lang
}) {
  const [zoomed, setZoomed] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const caption = FIGURE_CAPTIONS[projectId]?.[lang] ?? ''

  useEffect(() => {
    if (!zoomed) return
    const trigger = triggerRef.current
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setZoomed(false)
      }
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      trigger?.focus()
    }
  }, [zoomed])

  return (
    <figure className="acad-figure">
      <div className="acad-stage">
        <AcademicPipeline projectId={projectId} lang={lang} />
      </div>
      <div className="acad-meta-row">
        {caption && <figcaption className="acad-caption">{caption}</figcaption>}
        <button
          ref={triggerRef}
          type="button"
          className="acad-zoom-btn"
          aria-haspopup="dialog"
          aria-label={lang === 'id' ? 'Perbesar diagram pipeline' : 'Expand pipeline diagram'}
          onClick={() => setZoomed(true)}
        >
          <Maximize2 aria-hidden="true" size={14} />
          <span>{lang === 'id' ? 'Perbesar' : 'Expand'}</span>
        </button>
      </div>

      {zoomed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={caption || (lang === 'id' ? 'Diagram pipeline diperbesar' : 'Expanded pipeline diagram')}
            className="acad-modal"
            onClick={(e) => {
              if (e.target === e.currentTarget) setZoomed(false)
            }}
          >
            <div className="acad-modal__box">
              <div className="acad-modal__head">
                <p className="acad-modal__caption">{caption}</p>
                <button
                  ref={closeRef}
                  type="button"
                  className="acad-modal__close"
                  onClick={() => setZoomed(false)}
                >
                  <X aria-hidden="true" size={16} />
                  <span>{lang === 'id' ? 'Tutup' : 'Close'}</span>
                </button>
              </div>
              <div className="acad-modal__canvas">
                <AcademicPipeline projectId={projectId} lang={lang} />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </figure>
  )
}

function PassVideoPreview({ lang }: { lang: Lang }) {
  return (
    <figure className="acad-figure">
      <div className="acad-stage acad-stage--media">
        <video
          className="viz-video"
          src="/portfolio/videos/pass_demo.webm#t=0.5"
          width={1280}
          height={720}
          controls
          playsInline
          preload="metadata"
          aria-label={
            lang === 'id'
              ? 'Video demo aplikasi peninjauan penguasaan bola PASS'
              : 'PASS match possession review web application demo video'
          }
        />
      </div>
      <figcaption className="acad-caption">
        {lang === 'id'
          ? 'Video: Demo aplikasi web peninjauan penguasaan bola PASS (klip 5 menit publik, 27,5 dtk).'
          : 'Video: Walkthrough of the PASS match possession review web application (public 5-min clip, 27.5 s).'}
      </figcaption>
    </figure>
  )
}

const RESULTS_IDS = new Set(['chest-xray', 'tb-cough', 'cd-ter', 'sigap-diy', 'pass', 'audio-classification'])
const VIDEO_IDS = new Set(['pass'])

export default function ProjectVisual({ projectId, lang }: { projectId: string; lang: Lang }) {
  const hasVideo = VIDEO_IDS.has(projectId)
  const hasResults = RESULTS_IDS.has(projectId)
  const [mode, setMode] = useState<'video' | 'pipeline' | 'results'>(hasVideo ? 'video' : 'pipeline')

  return (
    <div className="viz-wrap">
      {(hasResults || hasVideo) && (
        <div className="viz-tabs" role="group" aria-label={lang === 'id' ? 'Mode visualisasi' : 'Visualization view'}>
          {hasVideo && (
            <button
              type="button"
              aria-pressed={mode === 'video'}
              className={`viz-tab ${mode === 'video' ? 'viz-tab--on' : ''}`}
              onClick={() => setMode('video')}
            >
              {lang === 'id' ? 'Preview Video' : 'Video Preview'}
            </button>
          )}
          <button
            type="button"
            aria-pressed={mode === 'pipeline'}
            className={`viz-tab ${mode === 'pipeline' ? 'viz-tab--on' : ''}`}
            onClick={() => setMode('pipeline')}
          >
            {lang === 'id' ? 'Diagram Pipeline' : 'Pipeline Diagram'}
          </button>
          {hasResults && (
            <button
              type="button"
              aria-pressed={mode === 'results'}
              className={`viz-tab ${mode === 'results' ? 'viz-tab--on' : ''}`}
              onClick={() => setMode('results')}
            >
              {lang === 'id' ? 'Hasil & Analisis' : 'Results & Analysis'}
            </button>
          )}
        </div>
      )}

      {mode === 'video' && projectId === 'pass' ? (
        <PassVideoPreview lang={lang} />
      ) : mode === 'pipeline' ? (
        <AcademicFigureFrame projectId={projectId} lang={lang} />
      ) : (
        <>
          {projectId === 'chest-xray' && <ChestXRayResults lang={lang} />}
          {projectId === 'tb-cough' && <TBCoughResults lang={lang} />}
          {projectId === 'cd-ter' && <CDTERResults lang={lang} />}
          {projectId === 'sigap-diy' && <SigapResults lang={lang} />}
          {projectId === 'pass' && <PassResults lang={lang} />}
          {projectId === 'audio-classification' && <AudioClassResults lang={lang} />}
        </>
      )}
    </div>
  )
}
