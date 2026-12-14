import { useTranslation } from 'react-i18next'

function Home() {
  const { t } = useTranslation()

  return (
    <section>
      <h1>{t('pages.home.title')}</h1>
      <p className="muted">{t('pages.comingSoon')}</p>
    </section>
  )
}

export default Home
