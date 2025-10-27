import type { NextPage } from 'next'
import Head from 'next/head'
import Link from 'next/link'

import styles from '../styles/HittaKonsulter.module.css'

const ArrowRight = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 13L17.17 13L11.59 18.59L13 20L21 12L13 4L11.59 5.41L17.17 11L3 11V13Z"
      fill="#333333"
    />
  </svg>
)

const CheckIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"
      fill="#FF9C8E"
    />
  </svg>
)

const HittaKonsulter: NextPage = () => {
  const pageTitle = 'Hitta konsulter | Frilansare Sverige'
  const pageDescription =
    'Hitta rätt frilanskonsult för ditt uppdrag. Över 2000 erfarna svenska frilansare inom utveckling, design, data, marknad och mer. Publicera ditt uppdrag gratis.'
  const pageUrl = 'https://frilansaresverige.se/hitta-konsulter'
  const ogImage = 'https://frilansaresverige.se/og-hitta-konsulter.png'

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description: pageDescription,
    url: pageUrl,
  }

  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Hur snabbt får jag svar på mitt uppdrag?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Många uppdrag får svar inom några timmar. Vår community är aktiv och engagerad, och konsulter som matchar ditt behov brukar svara snabbt.',
        },
      },
      {
        '@type': 'Question',
        name: 'Kostar det något att publicera ett uppdrag?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nej, det är helt kostnadsfritt att publicera uppdrag och nå ut till över 2000 frilansare. Du betalar endast om du väljer att anlita en konsult.',
        },
      },
      {
        '@type': 'Question',
        name: 'Vilka typer av kompetenser finns tillgängliga?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Vår community täcker ett brett spektrum: Utveckling (webb, app, backend), Design/UX, Data/AI, Marknad/Growth, Produkt, Tech Lead, DevOps, och mycket mer.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hur väljer jag rätt konsult?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Du får ansökningar från intresserade konsulter med information om deras kompetens och erfarenhet. Du väljer själv vem du vill arbeta med baserat på dina behov.',
        },
      },
      {
        '@type': 'Question',
        name: 'Hur hanteras kontrakt och betalning?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Du och konsulten hanterar kontrakt och betalning direkt mellan varandra. Vi tillhandahåller endast plattformen för att hitta varandra - inga mellanhänder eller extra avgifter.',
        },
      },
    ],
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={pageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData),
          }}
        />
      </Head>

      {/* Hero Section */}
      <section className={styles.hero}>
        <h1>Hitta rätt frilanskonsult för ditt uppdrag</h1>
        <p className={styles.heroSubhead}>
          Över 2000 erfarna svenska frilansare redo att hjälpa dig. Publicera
          ditt uppdrag och få svar från relevanta konsulter inom några timmar.
        </p>
        <div className={styles.heroCtas}>
          <Link href="https://uppdrag.frilansaresverige.se/">
            <a className="primary-button">
              Posta ditt uppdrag
              <ArrowRight />
            </a>
          </Link>
          <a href="#kompetenser" className={styles.secondaryButton}>
            Se exempel på kompetenser
          </a>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <h2>Så här fungerar det</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepNumber}>1</div>
            <h3>Beskriv ditt behov</h3>
            <p>
              Publicera ditt uppdrag med information om vad du söker och vilka
              kompetenser som behövs.
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>2</div>
            <h3>Få svar från relevanta konsulter</h3>
            <p>
              Konsulter som matchar ditt behov hör av sig med information om sin
              kompetens och erfarenhet.
            </p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepNumber}>3</div>
            <h3>Välj och kom igång</h3>
            <p>
              Du väljer den konsult som passar bäst för ditt uppdrag och
              påbörjar samarbetet direkt.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise & Categories */}
      <section id="kompetenser" className={styles.expertise}>
        <h2>Kompetensområden</h2>
        <p className={styles.expertiseIntro}>
          Vår community täcker ett brett spektrum av kompetenser inom tech och
          digital utveckling.
        </p>
        <div className={styles.categories}>
          <span className={styles.categoryPill}>Utveckling</span>
          <span className={styles.categoryPill}>Design/UX</span>
          <span className={styles.categoryPill}>Data/AI</span>
          <span className={styles.categoryPill}>Marknad/Growth</span>
          <span className={styles.categoryPill}>Produkt</span>
          <span className={styles.categoryPill}>Tech Lead</span>
          <span className={styles.categoryPill}>DevOps</span>
          <span className={styles.categoryPill}>Backend</span>
          <span className={styles.categoryPill}>Frontend</span>
          <span className={styles.categoryPill}>Fullstack</span>
          <span className={styles.categoryPill}>Mobile</span>
          <span className={styles.categoryPill}>Cloud</span>
        </div>
      </section>

      {/* Proof & Trust */}
      <section className={styles.proof}>
        <h2>Varför välja Frilansare Sverige?</h2>
        <div className={styles.proofPoints}>
          <div className={styles.proofPoint}>
            <CheckIcon />
            <div>
              <h3>Över 2000 medlemmar</h3>
              <p>Sveriges största community för frilansare</p>
            </div>
          </div>
          <div className={styles.proofPoint}>
            <CheckIcon />
            <div>
              <h3>Snabb respons</h3>
              <p>Många uppdrag får svar inom några timmar</p>
            </div>
          </div>
          <div className={styles.proofPoint}>
            <CheckIcon />
            <div>
              <h3>Direkt kontakt</h3>
              <p>Inga mellanhänder - du pratar direkt med konsulterna</p>
            </div>
          </div>
          <div className={styles.proofPoint}>
            <CheckIcon />
            <div>
              <h3>Kostnadsfritt</h3>
              <p>
                Ingen avgift för att publicera uppdrag eller hitta konsulter
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Block */}
      <section className={styles.ctaBlock}>
        <h2>Publicera ditt uppdrag gratis</h2>
        <p>
          Ingen bindning. Snabb respons. Nå ut till över 2000 erfarna frilansare
          idag.
        </p>
        <Link href="https://uppdrag.frilansaresverige.se/">
          <a className="primary-button">
            Kom igång
            <ArrowRight />
          </a>
        </Link>
      </section>

      {/* FAQ */}
      <section className={styles.faq}>
        <h2>Vanliga frågor</h2>
        <div className={styles.faqList}>
          <details className={styles.faqItem}>
            <summary>Hur snabbt får jag svar på mitt uppdrag?</summary>
            <p>
              Många uppdrag får svar inom några timmar. Vår community är aktiv
              och engagerad, och konsulter som matchar ditt behov brukar svara
              snabbt.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Kostar det något att publicera ett uppdrag?</summary>
            <p>
              Nej, det är helt kostnadsfritt att publicera uppdrag och nå ut
              till över 2000 frilansare. Du betalar endast om du väljer att
              anlita en konsult.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Vilka typer av kompetenser finns tillgängliga?</summary>
            <p>
              Vår community täcker ett brett spektrum: Utveckling (webb, app,
              backend), Design/UX, Data/AI, Marknad/Growth, Produkt, Tech Lead,
              DevOps, och mycket mer.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Hur väljer jag rätt konsult?</summary>
            <p>
              Du får ansökningar från intresserade konsulter med information om
              deras kompetens och erfarenhet. Du väljer själv vem du vill arbeta
              med baserat på dina behov.
            </p>
          </details>
          <details className={styles.faqItem}>
            <summary>Hur hanteras kontrakt och betalning?</summary>
            <p>
              Du och konsulten hanterar kontrakt och betalning direkt mellan
              varandra. Vi tillhandahåller endast plattformen för att hitta
              varandra - inga mellanhänder eller extra avgifter.
            </p>
          </details>
        </div>
      </section>
    </div>
  )
}

export default HittaKonsulter
