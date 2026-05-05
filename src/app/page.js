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

      {/* ABOUT */}
      <section className="approach" id="about">
        <div className="approach-body">
          <div className="approach-text">
            <p className="section-label">About {config.founderName}</p>
            <h2 className="section-title">Grounded thinking.<br /><em>Real results.</em></h2>
            <p>Imperis Capital was created to connect people with practical opportunities — across property, business growth, and strategic positioning. Not theory, not noise. Just clear thinking and the right moves at the right time.</p>
            <p>{config.founderName} brings a client-focused background across relationship management, operations, and recruitment, with years spent working directly alongside business owners and stakeholders. His approach is straightforward: understand your position, cut through the complexity, and help you make confident decisions.</p>
            <p>The focus is on property, capital growth, and business strategy — built on long-term relationships, not transactions.</p>
          </div>
          <div className="approach-pillars">
            <div className="pillar">
              <h4 className="pillar-title">Clarity First</h4>
              <p className="pillar-desc">Complex situations get clear answers. The goal is always to give you a precise picture of where you stand and what to do next — without overcomplicating the process.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Long-Term Relationships</h4>
              <p className="pillar-desc">This isn't transactional. The focus is on building trust over time — the kind of relationship where you can pick up the phone and get a straight answer.</p>
            </div>
            <div className="pillar">
              <h4 className="pillar-title">Where Value Is Created</h4>
              <p className="pillar-desc">Whether it's property, capital growth, or business strategy — the work is identifying where real value can be created and helping you move toward it with conviction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACT */}
      <section className="cta-section" id="contact">
        <p className="section-label">Let's Talk</p>
        <h2 className="section-title">Ready to move<br />with purpose?</h2>
        <p className="cta-sub">Call or email me directly. A conversation costs nothing.</p>
        <div className="cta-buttons">
          <a href={`tel:${config.phone}`} className="btn-primary">Call {config.phoneDisplay}</a>
          <a href={`mailto:${config.email}`} className="btn-secondary">Email {config.emailDisplay}</a>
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
