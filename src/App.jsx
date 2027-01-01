import './App.css'

const DOWNLOAD = '/Popiteau-0.1.0.dmg'

const features = [
  {
    kicker: '01  Desktop',
    title: 'Il vit sous tes fenêtres',
    text: 'Popiteau nage sur le fond d’écran. Les icônes du bureau et tes apps restent au-dessus.',
  },
  {
    kicker: '02  Habitat',
    title: 'Un fond marin discret',
    text: 'Sable clair, cailloux et algues qui ondulent. Assez présent pour l’ambiance, assez calme pour travailler.',
  },
  {
    kicker: '03  Soin',
    title: 'Nourrir, grandir, récupérer',
    text: 'Un grain le fait grandir. S’il a trop mangé, il tombe malade. Un peu de jeûne, et il revient.',
  },
]

const specs = [
  ['macOS', '13+'],
  ['Puce', 'Apple Silicon + Intel'],
  ['Poids', '1,3 Mo'],
  ['Réseau', 'Aucun'],
]

function DownloadButton({ children, large = false }) {
  return (
    <a className={`cta ${large ? 'cta-large' : ''}`} href={DOWNLOAD} download>
      {children}
    </a>
  )
}

export default function App() {
  return (
    <div className="page">
      <div className="grid-bg" aria-hidden="true" />

      <header className="nav">
        <a className="brand" href="#top">
          <img src="/app-icon.png" alt="" />
          <span>Popiteau</span>
        </a>
        <nav>
          <a href="#habitat">Habitat</a>
          <a href="#install">Install</a>
          <DownloadButton>Télécharger</DownloadButton>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">macOS desktop pet</p>
            <h1>
              Popiteau
              <span> le gentil poisson.</span>
            </h1>
            <p className="lead">
              Popiteau nage derrière tes fenêtres, mange des grains, grandit, et
              reste hors de ton chemin. Un compagnon discret, pas une app de plus
              au premier plan.
            </p>
            <div className="hero-actions">
              <DownloadButton large>Télécharger pour macOS</DownloadButton>
              <a className="ghost" href="#install">
                Voir l’installation
              </a>
            </div>
            <dl className="specs">
              {specs.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-visual">
            <div className="orb orb-mint" />
            <div className="orb orb-blue" />
            <div className="device">
              <div className="device-bar">
                <span />
                <span />
                <span />
                <em>Desktop · Popiteau</em>
              </div>
              <div className="device-screen">
                <img src="/popiteau-head.png" alt="Popiteau, poisson géométrique" />
                <div className="sand" />
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="habitat">
          {features.map((feature) => (
            <article key={feature.kicker}>
              <p>{feature.kicker}</p>
              <h2>{feature.title}</h2>
              <span>{feature.text}</span>
            </article>
          ))}
        </section>

        <section className="install" id="install">
          <div>
            <p className="eyebrow">Installation</p>
            <h2>Trois gestes, puis il nage.</h2>
            <ol>
              <li>Télécharge le DMG et ouvre-le.</li>
              <li>Glisse Popiteau dans Applications.</li>
              <li>
                Au premier lancement, si macOS bloque l’app : Réglages Système →
                Confidentialité et sécurité → Ouvrir quand même.
              </li>
            </ol>
          </div>
          <div className="install-card">
            <img src="/app-icon.png" alt="Icône Popiteau" />
            <div>
              <strong>Popiteau 0.1.0</strong>
              <p>DMG universal · macOS 13+</p>
            </div>
            <DownloadButton>Télécharger</DownloadButton>
          </div>
        </section>
      </main>

      <footer>
        <span>Popiteau</span>
        <span>macOS desktop pet</span>
      </footer>
    </div>
  )
}
