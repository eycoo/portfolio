import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="hair">
      <div className="shell flex flex-wrap items-center justify-between gap-x-5 py-4">
        <p className="t-label text-ink-3">© 2026 Ahmad Naufal Farras</p>
        <a href="#top" className="split-trigger t-label text-ink-2 underline underline-offset-4">
          {t('footer.top')}
        </a>
      </div>
    </footer>
  )
}
