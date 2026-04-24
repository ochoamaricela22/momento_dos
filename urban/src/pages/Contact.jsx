import Header from '../components/Header'
import Footer from '../components/Footer'
import './Contact.css'

// Iconos SVG consistentes con el estilo de Urban
const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
)

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    // Capturamos los datos del formulario usando los IDs de los inputs
    const formData = {
      nombre: document.getElementById('name').value,
      email: document.getElementById('email').value,
      asunto: document.getElementById('subject').value,
      mensaje: document.getElementById('message').value,
      fechaEnvio: new Date().toLocaleString()
    };

    // 1. Mostrar en la pestaña 'Console' de forma legible
    console.log("%c--- Nuevo Mensaje Recibido ---", "color: #2ecc71; font-weight: bold; font-size: 12px;");
    console.table(formData);

    // 2. Guardar en el LocalStorage para persistencia
    // Convertimos el objeto a string porque LocalStorage solo guarda texto
    localStorage.setItem('contacto_urban', JSON.stringify(formData));

    // Feedback visual para el usuario
    alert('¡Gracias! Tus datos han sido capturados. Revisa la consola (F12) para ver el objeto guardado.');
    
    // Opcional: Limpiar el formulario después de enviar
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <Header />

      <main>
        <section className="contact-hero">
          <div className="container">
            <h1>Contacto</h1>
            <p>Estamos aquí para ayudarte con tu estilo urbano</p>
          </div>
        </section>

        <section className="contact-section">
          <div className="container">
            <div className="contact-grid">
              
              {/* Información de contacto */}
              <div className="contact-info">
                <h2 className="contact-info__title">Nuestros Canales</h2>
                <div className="contact-info__items">
                  <div className="contact-info__item">
                    <div className="contact-info__icon"><MailIcon /></div>
                    <div>
                      <h4 className="contact-info__label">Email</h4>
                      <p className="contact-info__value">hello@urban.com</p>
                    </div>
                  </div>
                  <div className="contact-info__item">
                    <div className="contact-info__icon"><PhoneIcon /></div>
                    <div>
                      <h4 className="contact-info__label">Teléfono</h4>
                      <p className="contact-info__value">+34 900 123 456</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Formulario */}
              <div className="contact-form-box">
                <h2 className="contact-form-box__title">Escríbenos</h2>
                <div className="contact-demo-notice">
                  <p><strong>Nota:</strong> Este formulario se guardará en tu almacenamiento local.</p>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form__row">
                    <div className="contact-form__group">
                      <label htmlFor="name">Nombre</label>
                      <input type="text" id="name" placeholder="Tu nombre" required />
                    </div>
                    <div className="contact-form__group">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" placeholder="tu@email.com" required />
                    </div>
                  </div>

                  <div className="contact-form__group">
                    <label htmlFor="subject">Asunto</label>
                    <select id="subject">
                      <option value="general">Consulta General</option>
                      <option value="order">Estado de Pedido</option>
                      <option value="returns">Devoluciones</option>
                    </select>
                  </div>

                  <div className="contact-form__group">
                    <label htmlFor="message">Mensaje</label>
                    <textarea id="message" rows="5" placeholder="¿En qué podemos ayudarte?" required></textarea>
                  </div>

                  <button type="submit" className="contact-form__submit">
                    Enviar Mensaje
                  </button>
                </form>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Contact