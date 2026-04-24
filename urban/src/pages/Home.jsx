import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import './Home.css'

const DesignIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9"/>
    <path d="M12 3v9l4 4"/>
    <path d="M16 3l-4 4-4-4"/>
  </svg>
)

const QualityIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9"/>
    <path d="M9 12l2 2 4-4"/>
  </svg>
)

const ShippingIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
)

const features = [
  {
    icon: <DesignIcon />,
    title: 'Diseño Único',
    desc: 'Piezas exclusivas con estética urbana y minimalista',
  },
  {
    icon: <QualityIcon />,
    title: 'Calidad Premium',
    desc: 'Materiales de alta calidad para máxima durabilidad',
  },
  {
    icon: <ShippingIcon />,
    title: 'Envío Rápido',
    desc: 'Entrega express en 24-48 horas',
  },
]

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <Header />

      <main>
        {/* HERO */}
        <section className="home-hero">
          <div className="home-hero__content">
            <h1 className="home-hero__title">
              Estilo Urbano
              <span>Redefinido</span>
            </h1>
            <p className="home-hero__subtitle">
              Descubre nuestra colección exclusiva de ropa urbana minimalista
            </p>
            <button
              className="home-hero__btn"
              onClick={() => navigate('/productos')}
            >
              Explorar Colección
            </button>
          </div>
        </section>

        {/* FEATURES */}
        <section className="home-features">
          <div className="container">
            <div className="home-features__grid">
              {features.map((f, i) => (
                <div key={i} className="feature-card">
                  <div className="feature-card__icon">{f.icon}</div>
                  <h3 className="feature-card__title">{f.title}</h3>
                  <p className="feature-card__desc">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home