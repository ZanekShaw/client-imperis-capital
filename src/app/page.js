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
          <p className="hero-eyebrow">Relationships · Partnerships · Growth</p>
          <h1>Wealth is built<br /><em>through the right people.</em></h1>
          <p className="hero-sub">
            Imperis Capital is a platform for growth — built on long-term relationships,
            strategic partnerships, and projects that move with purpose.
            If you're here, you're here for a reason.
          </p>
          <a href="#contact" className="btn-primary">Let's connect</a>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <p className="section-label">How We Move</p>
        <h2 className="section-title">Three pillars. One direction.</h2>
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
            <p className="section-label">How We Think</p>
            <h2 className="section-title">Long game thinking.<br /><em>Moved by the right people.</em></h2>
            <p>We operate in a small circle — by design. The people we build with get our full attention, full access, and a genuine seat at the table. Not a pitch deck. Not a template.</p>
            <p>Whether you're positioning wealth, building a portfolio, or launching something worth backing — the foundation is always the same: the right relationships, at the right time, moving in the right direction.</p>
          </div>
          <div className="approach-pillars">
            <div className="pillar">
              <h4 className="pillar-title">The Right Room</h4>
              <p className="pillar-desc">Access and relationships create leverage that capital alone can't buy. We put the right people in the same room — and let it compound from there.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Compounding Trust</h4>
              <p className="pillar-desc">Relationships compound just like wealth. We invest in both over time — building the kind of trust that turns into real opportunity.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Shared Upside</h4>
              <p className="pillar-desc">We move alongside the people we build with. Alignment isn't a talking point — it's how we operate.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="cta-section" id="contact">
        <p className="section-label">Get in the Room</p>
        <h2 className="section-title">Ready to build<br /><em>something worth building?</em></h2>
        <p className="cta-sub">If you've been pointed here, there's probably a reason. Let's have a conversation.</p>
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
