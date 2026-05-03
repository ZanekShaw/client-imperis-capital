import config from '../../config'
import ContactForm from '../components/ContactForm'

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">IMPERIS CAPITAL</a>
        <a href="#contact" className="nav-cta">Get in Touch</a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Property · Structure · Growth</p>
          <h1>Smarter decisions.<br /><em>Lasting returns.</em></h1>
          <p className="hero-sub">
            Imperis Capital is a boutique advisory firm helping individuals and businesses
            make better investment decisions — across property, structure, and growth strategy.
          </p>
          <a href="#contact" className="btn-primary">Start the conversation</a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <p className="section-label">What We Do</p>
        <h2 className="section-title">Three lanes. One direction.</h2>
        <div className="services-grid">
          {config.services.map((s) => (
            <div className="service-card" key={s.num}>
              <div className="service-num">{s.num}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* APPROACH */}
      <section className="approach" id="about">
        <div className="approach-body">
          <div className="approach-text">
            <p className="section-label">Our Approach</p>
            <h2 className="section-title">Institutional thinking.<br />Personal attention.</h2>
            <p>We work with a small number of clients — by design. Every engagement gets our full attention, not a template. We take time to understand your position before we make a single recommendation.</p>
            <p>Whether you're building a property portfolio, restructuring your assets, or scaling a business, the fundamentals are the same: clarity, patience, and the right moves at the right time.</p>
          </div>
          <div className="approach-pillars">
            <div className="pillar">
              <h4 className="pillar-title">Clarity First</h4>
              <p className="pillar-desc">We strip away complexity and give you a clear picture of where you are, where you want to go, and what it takes to get there.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Long-Term Thinking</h4>
              <p className="pillar-desc">Short-term gains are easy to chase. We focus on decisions that compound over time — the ones that actually matter.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Aligned Interests</h4>
              <p className="pillar-desc">We're in your corner. Our advice exists to serve your outcomes — not commissions, not volume, not a sales funnel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="cta-section" id="contact">
        <p className="section-label">Let's Talk</p>
        <h2 className="section-title">Ready to move<br />with purpose?</h2>
        <p className="cta-sub">A conversation costs nothing. Let's see if we're a fit.</p>
        <div className="cta-buttons">
          <a href={`tel:${config.phone}`} className="btn-primary">Call {config.phoneDisplay}</a>
          <a href={`mailto:${config.email}`} className="btn-secondary">Send an Email</a>
        </div>
        <br /><br />
        <ContactForm />
      </section>

      {/* FOOTER */}
      <footer>
        <span className="footer-logo">IMPERIS CAPITAL</span>
        <span className="footer-copy">© 2026 Imperis Capital. All rights reserved.</span>
      </footer>
    </>
  )
}
