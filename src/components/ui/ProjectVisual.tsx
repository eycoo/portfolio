import { useState } from 'react'

type Lang = 'en' | 'id'

interface BarDatum {
  label: string
  value: number
  display: string
  highlight?: 'accent' | 'green' | 'gold'
  meta?: string
}

interface PipelineStep {
  code: string
  title: string
  detail: string
  accent?: boolean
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

function LinearPipeline({
  title,
  steps,
  badge,
  footnote,
  ariaLabel,
}: {
  title: string
  steps: PipelineStep[]
  badge?: string
  footnote?: string
  ariaLabel: string
}) {
  return (
    <div className="viz-panel" role="figure" aria-label={ariaLabel}>
      <div className="viz-head-row">
        <p className="viz-title">{title}</p>
        {badge && <span className="viz-status">{badge}</span>}
      </div>
      <ol className="viz-pipe" aria-label={title}>
        {steps.map((step, idx) => (
          <li key={step.code} className="viz-pipe__item">
            <div className={`viz-node ${step.accent ? 'viz-node--accent' : ''}`}>
              <div className="viz-node__top">
                <span className="viz-node__code">{step.code}</span>
                {idx < steps.length - 1 && (
                  <span className="viz-node__step-arrow" aria-hidden="true">→</span>
                )}
              </div>
              <span className="viz-node__title">{step.title}</span>
              <span className="viz-node__detail">{step.detail}</span>
            </div>
          </li>
        ))}
      </ol>
      {footnote && <p className="viz-foot">{footnote}</p>}
    </div>
  )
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
      { label: 'MedSD (FE+FA)', value: 43.90, display: '43.90%', highlight: 'accent' as const, meta: 'AUC 76.95%' },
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
      { label: 'MedSD (FE+FA)', value: 45.17, display: '45.17%', highlight: 'accent' as const, meta: 'AUC 77.47%' },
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
      { label: 'MedSD (FE+FA)', value: 38.55, display: '38.55%', highlight: 'accent' as const, meta: 'AUC 76.02%' },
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
      { label: 'MedSD (FE+FA)', value: 30.43, display: '30.43%', highlight: 'accent' as const, meta: 'AUC 78.78%' },
      { label: 'MaxViT', value: 25.72, display: '25.72%' },
      { label: 'DINOv2', value: 24.78, display: '24.78%' },
      { label: 'ConvNeXtV2', value: 18.61, display: '18.61%' },
    ],
  },
]

export function HeroSpotlightChart({ lang }: { lang: Lang }) {
  const s2 = CXR_SCENARIOS[1]
  return (
    <div
      className="spotlight-chart"
      role="figure"
      aria-label={lang === 'id' ? 'Perbandingan Macro F1 pada Skenario 2' : 'Macro F1 comparison on Scenario 2'}
    >
      <p className="viz-title">
        {lang === 'id' ? 'Macro F1 lintas model (S2: seimbang + FSA)' : 'Macro F1 across 4 models (S2: balanced + FSA)'}
      </p>
      <div className="viz-bars viz-bars--compact">
        {s2.rows.map((row) => (
          <div key={row.label} className="viz-bar">
            <div className="viz-bar__head">
              <span className={row.highlight ? 'viz-bar__name viz-bar__name--strong' : 'viz-bar__name'}>
                {row.label}
              </span>
              <span className="viz-bar__val tabular-nums">{row.display}</span>
            </div>
            <div className="viz-bar__track">
              <div
                className={`viz-bar__fill ${row.highlight ? 'viz-bar__fill--accent' : ''}`}
                style={{ width: `${(row.value / 50) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ChestXRayVisual({ lang, mode }: { lang: Lang; mode: 'results' | 'pipeline' }) {
  const [scenarioIndex, setScenarioIndex] = useState(1)
  const scenario = CXR_SCENARIOS[scenarioIndex]

  if (mode === 'pipeline') {
    return (
      <LinearPipeline
        title={lang === 'id' ? 'Alur ekstraksi fitur difusi (6 kelas paru)' : 'Diffusion feature pipeline (6 thoracic classes)'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline klasifikasi rontgen dada' : 'Chest X-ray classification pipeline diagram'}
        steps={[
          { code: '01', title: 'Frozen VAE', detail: '512×512 → z (t=10)' },
          { code: '02', title: 'SD v1.4 U-Net', detail: 'LoRA + Attn Hooks' },
          { code: '03', title: 'Dual FA Module', detail: 'DFATB + FAFN → 128d', accent: true },
          { code: '04', title: 'MLP Head', detail: '128 → 512 → 6 cls' },
        ]}
        footnote={
          lang === 'id'
            ? 'Augmentasi ruang fitur (FSA): FS-SMOTE → Gaussian Noise → Mixup'
            : 'Feature space augmentation (FSA): FS-SMOTE → Gaussian Noise → Mixup'
        }
      />
    )
  }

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

function TBCoughVisual({ lang }: { lang: Lang }) {
  const metrics: BarDatum[] = [
    { label: 'Recall', value: 84.79, display: '84.79%', highlight: 'gold' },
    { label: lang === 'id' ? 'Akurasi' : 'Accuracy', value: 83.91, display: '83.91%', highlight: 'accent' },
    { label: 'F1 Score', value: 83.00, display: '83.00%', highlight: 'accent' },
    { label: lang === 'id' ? 'Presisi' : 'Precision', value: 81.27, display: '81.27%', highlight: 'accent' },
  ]
  const steps: PipelineStep[] = [
    { code: '01', title: 'Audio 16 kHz', detail: lang === 'id' ? 'Segmentasi batuk' : 'Cough segmentation' },
    { code: '02', title: 'MFCC 39-dim', detail: '13 + Δ + ΔΔ · 63 fr' },
    { code: '03', title: '2× LSTM (512)', detail: 'BatchNorm + Drop 0.1', accent: true },
    { code: '04', title: 'TB / Non-TB', detail: lang === 'id' ? 'Klasifikasi biner' : 'Binary output' },
  ]

  return (
    <div className="viz-split">
      <HorizontalBarChart
        title={lang === 'id' ? 'Evaluasi data uji (10% dari 2.244 sampel)' : 'Held-out test set (10% of 2,244 samples)'}
        ariaLabel={lang === 'id' ? 'Metrik evaluasi deteksi batuk TB' : 'TB cough detection evaluation metrics'}
        items={metrics}
        max={100}
        footnote="1,039 TB · 1,205 Non-TB · 80/10/10 split"
      />
      <LinearPipeline
        title={lang === 'id' ? 'Pipeline audio ke LSTM bertingkat' : 'Stacked LSTM audio pipeline'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline audio batuk TB' : 'TB cough audio pipeline diagram'}
        steps={steps}
        footnote="CIDRZ + Forced Coughs · FFT 512 · 60–6000 Hz"
      />
    </div>
  )
}

function CDTERVisual({ lang, mode }: { lang: Lang; mode: 'results' | 'pipeline' }) {
  if (mode === 'pipeline') {
    return (
      <LinearPipeline
        title={lang === 'id' ? 'Pipeline 5 pilar CD-TER / AG-CDTER' : 'Five-pillar CD-TER / AG-CDTER pipeline'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline 5 pilar CD-TER' : 'Five-pillar CD-TER pipeline diagram'}
        steps={[
          { code: '01', title: 'BioEmu v1.1', detail: '200 apo backbones' },
          { code: '02', title: 'Pack + OpenMM', detail: '40 frames · 98.5% QC' },
          { code: '03', title: 'Decoy Docking', detail: 'Vina / Vinardo + 6 RDKit' },
          { code: '04', title: 'CD-TER + KDE', detail: 'ESS γ=0.50 · AG gate', accent: true },
          { code: '05', title: 'GNINA 1.3', detail: '3D CNN pose rank' },
        ]}
        footnote={
          lang === 'id'
            ? '15 target utama (600 frame) · 2 OOD · 4 prospektif · 3.840 struktur ablasi'
            : '15 main targets (600 frames) · 2 OOD · 4 prospective · 3,840 ablation structures'
        }
      />
    )
  }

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

function FinVibeVisual({ lang }: { lang: Lang }) {
  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Diagram arsitektur multimodal FinVibe' : 'FinVibe multimodal architecture diagram'}
    >
      <p className="viz-title">
        {lang === 'id' ? 'Arsitektur multimodal WhatsApp ke laporan SAK EMKM' : 'Multimodal WhatsApp-to-SAK EMKM architecture'}
      </p>
      <div className="viz-fan">
        <div className="viz-fan__col">
          <div className="viz-node">
            <span className="viz-node__code">TXT</span>
            <span className="viz-node__title">IndoBERT NER</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Pesan transaksi ID' : 'Informal ID text'}</span>
          </div>
          <div className="viz-node">
            <span className="viz-node__code">AUD</span>
            <span className="viz-node__title">Whisper ASR</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Transkripsi voice note' : 'Voice note to text'}</span>
          </div>
          <div className="viz-node">
            <span className="viz-node__code">IMG</span>
            <span className="viz-node__title">YOLOv8n + PaddleOCR</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Pembacaan struk transfer' : 'Receipt & slip OCR'}</span>
          </div>
        </div>

        <span className="viz-arrow viz-arrow--center" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h9m0 0-3-3m3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <div className="viz-fan__col viz-fan__col--core">
          <div className="viz-node viz-node--accent">
            <span className="viz-node__code">RAG</span>
            <span className="viz-node__title">Phi-3 Mini + pgvector</span>
            <span className="viz-node__detail">PostgreSQL · FastAPI · Keyword Gate</span>
          </div>
          <div className="viz-out-chips">
            <span>SAK EMKM PDF</span>
            <span>{lang === 'id' ? 'Skor Kredit' : 'Credit Score'}</span>
            <span>{lang === 'id' ? 'Saran Rujukan' : 'Sourced Advice'}</span>
          </div>
        </div>
      </div>
      <p className="viz-foot">
        {lang === 'id' ? '3 modalitas input WhatsApp · 25 uji otomatis pytest' : '3 WhatsApp input modalities · 25 automated pytest checks'}
      </p>
    </div>
  )
}

function SigapVisual({ lang, mode }: { lang: Lang; mode: 'results' | 'pipeline' }) {
  if (mode === 'pipeline') {
    return (
      <LinearPipeline
        title={lang === 'id' ? 'Pipeline peringatan dini berbasis iklim' : 'Climate-informed early warning pipeline'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline SIGAP-DIY' : 'SIGAP-DIY pipeline diagram'}
        steps={[
          { code: '01', title: 'TPID + ERA5', detail: lang === 'id' ? 'Harga + hujan 9 sentra' : 'Prices + 9-region rain' },
          { code: '02', title: lang === 'id' ? 'Anomali Lag' : 'Distributed Lags', detail: '1–4, 5–8, 9–16 wk' },
          { code: '03', title: 'Ridge Logistic', detail: 'Rolling-origin (4w purge)', accent: true },
          { code: '04', title: lang === 'id' ? 'Protokol 4 Level' : '4-Tier Protocol', detail: lang === 'id' ? 'Hijau→Merah TPID' : 'Green→Red alerts' },
        ]}
        footnote={
          lang === 'id'
            ? 'Validasi plasebo waktu 32 tahun (p = 0,030) · 19 kota PIHPS'
            : '32-year seasonal placebo check (p = 0.030) · 19 PIHPS cities'
        }
      />
    )
  }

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

function PassVisual({ lang, mode }: { lang: Lang; mode: 'results' | 'pipeline' }) {
  if (mode === 'pipeline') {
    return (
      <LinearPipeline
        title={lang === 'id' ? 'Pipeline segmentasi 4 tahap (96 konfigurasi)' : '4-stage segmentation pipeline (96 configs)'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline PASS' : 'PASS pipeline diagram'}
        steps={[
          { code: '01', title: 'Tracking 5 fps', detail: '2 mirrored views' },
          { code: '02', title: 'Shape + Set', detail: '23 ch + 48×10 players' },
          { code: '03', title: 'TCN + BiGRU', detail: '75% PP-TCN · 25% GRU', accent: true },
          { code: '04', title: 'Rate Viterbi', detail: 'Dead mask + 1s merge' },
        ]}
        footnote={
          lang === 'id'
            ? '199.319 frame (41% bola hilang) · 19 pertandingan latih eksternal'
            : '199,319 frames (41% ball missing) · 19 external training matches'
        }
      />
    )
  }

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

function CodeSightVisual({ lang }: { lang: Lang }) {
  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Diagram sistem CodeSight dari balok fisik ke suara' : 'CodeSight tactile flowchart to code diagram'}
    >
      <p className="viz-title">
        {lang === 'id' ? 'Pengenalan balok diagram alur secara real-time' : 'Real-time tactile flowchart pipeline'}
      </p>
      <div className="viz-shapes" aria-hidden="true">
        <span className="viz-shape viz-shape--pill">Start / End</span>
        <span className="viz-shape viz-shape--rect">Process</span>
        <span className="viz-shape viz-shape--diamond"><span>Decision</span></span>
        <span className="viz-shape viz-shape--io"><span>I / O</span></span>
      </div>
      <ol className="viz-pipe viz-pipe--3" aria-label={lang === 'id' ? 'Tahapan CodeSight' : 'CodeSight stages'}>
        <li className="viz-pipe__item">
          <div className="viz-node viz-node--accent">
            <div className="viz-node__top">
              <span className="viz-node__code">01</span>
              <span className="viz-node__step-arrow" aria-hidden="true">→</span>
            </div>
            <span className="viz-node__title">YOLOv8 INT8</span>
            <span className="viz-node__detail">ONNX · up to 3× CPU FPS</span>
          </div>
        </li>
        <li className="viz-pipe__item">
          <div className="viz-node">
            <div className="viz-node__top">
              <span className="viz-node__code">02</span>
              <span className="viz-node__step-arrow" aria-hidden="true">→</span>
            </div>
            <span className="viz-node__title">{lang === 'id' ? 'Graf Logika' : 'Flow Graph'}</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Urutan balok → kode' : 'Block order → code'}</span>
          </div>
        </li>
        <li className="viz-pipe__item">
          <div className="viz-node">
            <div className="viz-node__top">
              <span className="viz-node__code">03</span>
            </div>
            <span className="viz-node__title">{lang === 'id' ? 'Umpan Suara' : 'Audio Feedback'}</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Tanpa layar visual' : 'Screen-free verification'}</span>
          </div>
        </li>
      </ol>
    </div>
  )
}

function SyntheticDataVisual({ lang }: { lang: Lang }) {
  return (
    <LinearPipeline
      title={lang === 'id' ? 'Alur augmentasi generatif SDXL + LoRA' : 'SDXL + LoRA generative augmentation pipeline'}
      ariaLabel={lang === 'id' ? 'Diagram pipeline data sintetis etnis Indonesia' : 'Synthetic Indonesian ethnicity data pipeline'}
      steps={[
        { code: '01', title: lang === 'id' ? 'Kelas Minoritas' : 'Scarce Classes', detail: lang === 'id' ? 'Etnis minim contoh' : 'Underrepresented groups' },
        { code: '02', title: 'SDXL + LoRA', detail: lang === 'id' ? 'Pelatihan ulang adaptif' : 'Fine-tuned generator', accent: true },
        { code: '03', title: lang === 'id' ? 'Data Sintetis' : 'Synthetic Set', detail: lang === 'id' ? 'Gabung ke data latih' : 'Merged into train split' },
        { code: '04', title: 'XGBoost & ViT', detail: lang === 'id' ? 'Akurasi meningkat ↑' : 'Higher accuracy ↑' },
      ]}
    />
  )
}

function AudioClassVisual({ lang, mode }: { lang: Lang; mode: 'results' | 'pipeline' }) {
  if (mode === 'pipeline') {
    return (
      <LinearPipeline
        title={lang === 'id' ? 'Pipeline klasifikasi audio berbasis MFCC + VQ' : 'MFCC + vector quantization audio pipeline'}
        ariaLabel={lang === 'id' ? 'Diagram pipeline perbandingan HMM dan Naive Bayes' : 'HMM vs Naive Bayes pipeline diagram'}
        steps={[
          { code: '01', title: 'Audio Clip', detail: lang === 'id' ? 'Variasi durasi' : 'Short vs long clips' },
          { code: '02', title: 'MFCC', detail: lang === 'id' ? 'Selubung spektral' : 'Spectral envelope' },
          { code: '03', title: 'K-Means VQ', detail: 'Codebook K=32..512' },
          { code: '04', title: 'HMM vs NB', detail: lang === 'id' ? 'Urutan vs frekuensi' : 'Sequence vs frequency', accent: true },
        ]}
      />
    )
  }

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

function CoughPoseVisual({ lang }: { lang: Lang }) {
  return (
    <div
      className="viz-panel"
      role="figure"
      aria-label={lang === 'id' ? 'Diagram fusi arah suara dan deteksi pose' : 'Sound direction and pose fusion diagram'}
    >
      <p className="viz-title">
        {lang === 'id' ? 'Fusi dua aliran: arah suara + pose visual' : 'Dual-stream fusion: acoustic DoA + visual pose'}
      </p>
      <div className="viz-fan">
        <div className="viz-fan__col">
          <div className="viz-node">
            <span className="viz-node__code">AUD</span>
            <span className="viz-node__title">Direction of Arrival</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Estimasi sudut sumber batuk' : 'Cough azimuth estimation'}</span>
          </div>
          <div className="viz-node">
            <span className="viz-node__code">VIS</span>
            <span className="viz-node__title">{lang === 'id' ? 'Deteksi Pose' : 'Pose Detection'}</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Posisi tiap orang di frame' : 'Per-person spatial coords'}</span>
          </div>
        </div>

        <span className="viz-arrow viz-arrow--center" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h9m0 0-3-3m3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <div className="viz-fan__col viz-fan__col--core">
          <div className="viz-node viz-node--accent">
            <span className="viz-node__code">OUT</span>
            <span className="viz-node__title">{lang === 'id' ? 'Lokalisasi Individu' : 'Active Cougher ID'}</span>
            <span className="viz-node__detail">{lang === 'id' ? 'Pencocokan sudut & posisi kelompok' : 'Angular-spatial group matching'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function OilPalmVisual({ lang }: { lang: Lang }) {
  return (
    <LinearPipeline
      title={lang === 'id' ? 'Alur pemetaan sawit & rute inspeksi' : 'Oil palm mapping & inspection pipeline'}
      badge={lang === 'id' ? 'Proposal BPDP' : 'BPDP Proposal'}
      ariaLabel={lang === 'id' ? 'Diagram pipeline proposal pemetaan sawit drone RGB' : 'RGB drone oil palm mapping proposal diagram'}
      steps={[
        { code: '01', title: 'RGB Drone', detail: 'OpenDroneMap + DSM' },
        { code: '02', title: lang === 'id' ? 'Inventarisasi' : 'Tree Census', detail: lang === 'id' ? 'ID pokok + titik kosong' : 'Tree IDs + vacant spots' },
        { code: '03', title: 'Ganoderma', detail: lang === 'id' ? 'Skrining gejala tajuk' : 'Crown symptom screen', accent: true },
        { code: '04', title: lang === 'id' ? 'Rute Prioritas' : 'Priority Route', detail: lang === 'id' ? 'Target ~2.000 pohon' : 'Planned ~2,000 trees' },
      ]}
    />
  )
}

function RagamVisual({ lang }: { lang: Lang }) {
  return (
    <LinearPipeline
      title={lang === 'id' ? 'Alur peninjauan sketsa motif batik nitik' : 'Nitik batik motif review workflow'}
      badge={lang === 'id' ? 'Proposal BUDAYA GO!' : 'BUDAYA GO! Proposal'}
      ariaLabel={lang === 'id' ? 'Diagram alur proposal RAGAM batik nitik' : 'RAGAM nitik batik workflow proposal diagram'}
      steps={[
        { code: '01', title: lang === 'id' ? 'Sketsa Motif' : 'Motif Sketch', detail: lang === 'id' ? 'Unggah rancangan baru' : 'Upload draft motif' },
        { code: '02', title: 'Nitik Retrieval', detail: 'Batik Nitik 960 (60 motif)' },
        { code: '03', title: lang === 'id' ? 'Peta Perbedaan' : 'Diff Overlay', detail: lang === 'id' ? 'Usulan ekstensi BatikGAN' : 'Proposed BatikGAN ext.', accent: true },
        { code: '04', title: lang === 'id' ? 'Ulasan Perajin' : 'Artisan Review', detail: lang === 'id' ? 'Catatan revisi berizin' : 'Consented revision log' },
      ]}
    />
  )
}

const DUAL_VIEW_IDS = new Set(['chest-xray', 'cd-ter', 'sigap-diy', 'pass', 'audio-classification'])

export default function ProjectVisual({ projectId, lang }: { projectId: string; lang: Lang }) {
  const [mode, setMode] = useState<'results' | 'pipeline'>('results')
  const hasTabs = DUAL_VIEW_IDS.has(projectId)

  return (
    <div className="viz-wrap">
      {hasTabs && (
        <div className="viz-tabs" role="group" aria-label={lang === 'id' ? 'Mode visualisasi' : 'Visualization view'}>
          <button
            type="button"
            aria-pressed={mode === 'results'}
            className={`viz-tab ${mode === 'results' ? 'viz-tab--on' : ''}`}
            onClick={() => setMode('results')}
          >
            {lang === 'id' ? 'Hasil & Analisis' : 'Results & Analysis'}
          </button>
          <button
            type="button"
            aria-pressed={mode === 'pipeline'}
            className={`viz-tab ${mode === 'pipeline' ? 'viz-tab--on' : ''}`}
            onClick={() => setMode('pipeline')}
          >
            Pipeline
          </button>
        </div>
      )}

      {projectId === 'chest-xray' && <ChestXRayVisual lang={lang} mode={mode} />}
      {projectId === 'tb-cough' && <TBCoughVisual lang={lang} />}
      {projectId === 'cd-ter' && <CDTERVisual lang={lang} mode={mode} />}
      {projectId === 'finvibe' && <FinVibeVisual lang={lang} />}
      {projectId === 'sigap-diy' && <SigapVisual lang={lang} mode={mode} />}
      {projectId === 'pass' && <PassVisual lang={lang} mode={mode} />}
      {projectId === 'codesight' && <CodeSightVisual lang={lang} />}
      {projectId === 'synthetic-data' && <SyntheticDataVisual lang={lang} />}
      {projectId === 'audio-classification' && <AudioClassVisual lang={lang} mode={mode} />}
      {projectId === 'cough-pose' && <CoughPoseVisual lang={lang} />}
      {projectId === 'oil-palm-drone-mapping' && <OilPalmVisual lang={lang} />}
      {projectId === 'ragam' && <RagamVisual lang={lang} />}
    </div>
  )
}
