import { useEffect, useState } from 'react'
import academicIllustration from './assets/academic-illustration.webp'
import letterIcon from './assets/letter-icon.webp'
import footerLogo from './assets/footer-logo.webp'
import avatarBayonle from './assets/testimonial-bayonle.webp'
import avatarEniola from './assets/testimonial-eniola.webp'
import avatarDavid from './assets/testimonial-david.webp'

const HERO_IMAGE = 'https://www.figma.com/api/mcp/asset/729aab94-49d4-4869-b7a8-bf78fc7a6eeb'
const RESULTS_IMAGE = 'https://www.figma.com/api/mcp/asset/1f9144fd-1659-48f1-87da-311968e83c9c'
const CTA_IMAGE = 'https://www.figma.com/api/mcp/asset/005c81cf-12de-42ae-801c-c742eb825141'
const LOGO_IMAGE = 'https://www.figma.com/api/mcp/asset/21f86fa3-af5c-4ee8-9a64-5280938aa78b'
const TRUSTPILOT_LOGO = 'https://www.figma.com/api/mcp/asset/b1a75934-8c38-4c36-ae6b-d0695236fd2c'

const services = [
  {
    number: '01',
    title: 'Academic Writing',
    tone: 'service-card--dark',
    copy:
      'Whether you are stuck on your project topic or need a full final-year research guide, Ceedr delivers clarity, structure, and polish.',
    bullets: ['Academic projects (UG & PG)', 'Statement of Purpose (SOP) writing', 'Application essays'],
    image: academicIllustration,
  },
  {
    number: '01',
    title: 'Career Writing',
    tone: 'service-card--mint',
    copy: 'Get noticed by recruiters with writing that positions you, not just describes you.',
    bullets: ['ATS-compliant CVs', 'Cover letters that connect', 'LinkedIn optimization & profile revamps'],
  },
  {
    number: '03',
    title: 'Business And Professional Writing',
    tone: 'service-card--blue',
    copy: 'Ideas do not fund themselves. We help you pitch them right.',
    bullets: ['Business proposals', 'Pitch decks (designed)', 'Company profiles'],
  },
]

const benefits = [
  'Human-first writing! No templates, no fluff.',
  'Fast delivery, with a real revision process.',
  'Over 300 clients across Nigeria.',
  'WhatsApp-based support. Get quick automated answers, and talk to real people, anytime.',
  'Student-friendly but pro-level quality',
]

const testimonials = [
  {
    quote:
      'I did not know what to expect but what they delivered was way beyond my expectations. They implemented all my feedback, responded promptly, and understood what I wanted perfectly (even more than I thought I did).',
    name: 'Bayonle',
    role: 'Video Editor',
    avatar: avatarBayonle,
  },
  {
    quote:
      'Ceedr handled my CV writing professionally and efficiently. The final document was clean, well-structured, and easy to use for applications. Turnaround time was great, and communication was smooth throughout.',
    name: 'Eniola',
    role: 'BSc Student',
    avatar: avatarEniola,
  },
  {
    quote:
      'This changed how I present myself professionally. The process felt collaborative, and the end result genuinely raised the quality of my applications. I am glad I trusted them with this.',
    name: 'David',
    role: 'Project Manager',
    avatar: avatarDavid,
  },
]

const steps = [
  {
    number: '01',
    title: null,
    body: 'Tap WhatsApp or fill the request form to tell us what you need.',
  },
  {
    number: '02',
    title: "Let's Talk Goals",
    body: "Job? School? Pitch? Project? We'll guide you on the best way to tell your story.",
  },
  {
    number: '03',
    title: 'Approve & Proceed',
    body: 'We share the plan, pricing, and timeline. You sign off, we get to work.',
  },
  {
    number: '04',
    title: 'We Write. You Shine.',
    body: 'Receive polished content with support and revisions to match.',
  },
]

const contactCards = [
  {
    label: 'Email',
    value: 'contact@ceedr.com.ng',
    href: 'mailto:contact@ceedr.com.ng',
    icon: 'mail',
  },
  {
    label: 'WhatsApp',
    value: '+2348158549532',
    href: 'https://wa.me/2348158549532',
    icon: 'whatsapp',
  },
  {
    label: 'Instagram',
    value: '@ceedrconsults',
    href: 'https://www.instagram.com/ceedrconsults',
    icon: 'instagram',
  },
  {
    label: 'X (Formerly Twitter)',
    value: '@ceedrconsults',
    href: 'https://x.com/ceedrconsults',
    icon: 'x',
  },
]

function Icon({ name }) {
  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.7 14.95L2 22l5.2-1.36A10 10 0 1 0 12 2Zm0 18.18a8.14 8.14 0 0 1-4.15-1.14l-.3-.18-3.08.8.82-3-.2-.31A8.18 8.18 0 1 1 12 20.18Zm4.49-5.9c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.24-.65.8-.8.96-.15.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.25-.74-.66-1.24-1.47-1.39-1.72-.14-.24-.02-.38.11-.5.12-.12.25-.29.37-.43.13-.15.17-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.41-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.84.82-.84 1.99 0 1.17.86 2.3.98 2.46.12.16 1.69 2.58 4.08 3.61.57.25 1.02.4 1.37.51.58.18 1.1.15 1.52.09.46-.07 1.47-.6 1.68-1.18.21-.57.21-1.07.15-1.18-.06-.11-.23-.17-.48-.29Z" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2v.51l9 5.4 9-5.4V7H3Zm18 10V9.84l-8.48 5.1a1 1 0 0 1-1.04 0L3 9.84V17h18Z" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5.25-3.16a1.09 1.09 0 1 1-1.09 1.09 1.09 1.09 0 0 1 1.09-1.09Z" fill="currentColor" />
      </svg>
    )
  }

  if (name === 'menu') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  if (name === 'close') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6 6l12 12M6 18L18 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 2H22l-6.77 7.73L23 22h-6.1l-4.78-6.82L6.16 22H3.05l7.24-8.28L1 2h6.25l4.32 6.18L18.9 2Zm-1.07 18h1.69L6.33 3.9H4.52L17.83 20Z" fill="currentColor" />
    </svg>
  )
}

function CheckBadge() {
  return (
    <svg className="benefit-list__icon" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d="M16 1l3.37 2.44 4.13-.43 1.69 3.8 3.8 1.69-.43 4.13L31 16l-2.44 3.37.43 4.13-3.8 1.69-1.69 3.8-4.13-.43L16 31l-3.37-2.44-4.13.43-1.69-3.8-3.8-1.69.43-4.13L1 16l2.44-3.37-.43-4.13 3.8-1.69 1.69-3.8 4.13.43L16 1z"
        fill="#41e496"
      />
      <path
        d="M10 16.3l4 4 8-8"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SectionLabel({ children }) {
  return (
    <div className="section-label">
      <span>{children}</span>
      <div className="section-label__line" />
    </div>
  )
}

function CTAButton({ href, children, variant = 'mint' }) {
  return (
    <a className={`cta-button cta-button--${variant}`} href={href}>
      {children}
    </a>
  )
}

export default function App() {
  const [isHeaderSticky, setIsHeaderSticky] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsHeaderSticky(window.scrollY > 80)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <div className="app-shell" id="top">
      <header className="hero">
        <div className="hero__pattern" aria-hidden="true" />
        <div className="container hero__inner">
          <div className={`hero-nav-shell ${isHeaderSticky ? 'hero-nav-shell--sticky' : ''}`}>
            <div className={`hero-nav ${isHeaderSticky ? 'hero-nav--sticky' : ''} ${isMenuOpen ? 'hero-nav--open' : ''}`}>
              <div className="hero-nav__frame">
                <a className="hero-nav__brand" href="#top" aria-label="Ceedr home" onClick={closeMenu}>
                  <img src={LOGO_IMAGE} alt="Ceedr" className="hero-nav__brand-image" fetchPriority="high" decoding="async" />
                </a>
                <div className="hero-nav__right">
                  <nav className="hero-nav__links" aria-label="Primary navigation">
                    <a href="#services" onClick={closeMenu}>Services</a>
                    <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
                    <a href="#contact" onClick={closeMenu}>Contact</a>
                  </nav>
                  <a className="hero-nav__cta" href="https://wa.me/2348158549532">
                    <span className="button-icon">
                      <Icon name="whatsapp" />
                    </span>
                    Chat With Us
                  </a>
                  <button
                    type="button"
                    className="hero-nav__menu"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    onClick={() => setIsMenuOpen((v) => !v)}
                  >
                    <Icon name={isMenuOpen ? 'close' : 'menu'} />
                  </button>
                </div>
              </div>
              {isMenuOpen ? (
                <div className="hero-nav__drawer" role="menu">
                  <a href="#services" onClick={closeMenu}>Services</a>
                  <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
                  <a href="#contact" onClick={closeMenu}>Contact</a>
                  <a href="https://wa.me/2348158549532" onClick={closeMenu} className="hero-nav__drawer-cta">
                    <span className="button-icon"><Icon name="whatsapp" /></span>
                    Chat With Us
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          <div className="hero-copy">
            <h1>
              It is not just what you have done, but how you{' '}
              <span className="hero-copy__icon" aria-hidden="true">
                <img src={letterIcon} alt="" decoding="async" />
              </span>{' '}
              write it.
            </h1>
            <p className="hero-copy__body">
              At Ceedr, we don&apos;t just write documents, we shape your career narrative. From standout
              CVs to academic finesse and business proposals that seal deals, Ceedr helps you write
              your way up.
            </p>
            <p className="hero-copy__support">
              For students. For professionals. For go-getters.
            </p>
            <p className="hero-copy__support">Get writing that works.</p>
            <div className="hero-copy__actions">
              <CTAButton href="https://wa.me/2348158549532" variant="white">
                <span className="button-icon"><Icon name="whatsapp" /></span>
                Chat With Us on WhatsApp
              </CTAButton>
              <CTAButton href="#request-form" variant="mint">Request a Service</CTAButton>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="hero-showcase__shadow hero-showcase__shadow--mint" />
            <div className="hero-showcase__shadow hero-showcase__shadow--dark" />
            <img src={HERO_IMAGE} alt="Professional using a laptop for writing support" fetchPriority="high" decoding="async" />
          </div>
        </div>
      </header>

      <main>
        <section className="section section--services" id="services">
          <div className="container">
            <SectionLabel>SERVICES</SectionLabel>
            <div className="section-heading section-heading--split">
              <h2>From Projects to Pitches,<br />We Have Your Back</h2>
            </div>
            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  key={service.title}
                  className={`service-card ${service.tone} ${index === 0 ? 'service-card--featured' : ''}`}
                >
                  <div className="service-card__content">
                    <div className="service-card__number">{service.number}</div>
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <ul>
                      {service.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                  {service.image ? (
                    <div className="service-card__art" aria-hidden="true">
                      <img src={service.image} alt="" loading="lazy" decoding="async" />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--results">
          <div className="container">
            <div className="results-card">
              <div className="results-card__body">
                <h2>Not Just Words, Results<br />That Speak</h2>
                <ul className="benefit-list">
                  {benefits.map((item) => (
                    <li key={item}>
                      <CheckBadge />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="results-card__footer">
                  We are not just service providers. We are your writing partners.
                </p>
              </div>
              <div className="results-card__image-wrap">
                <img src={RESULTS_IMAGE} alt="Client success story visual" className="results-card__image" loading="lazy" decoding="async" />
              </div>
            </div>
          </div>
        </section>

        <section className="section section--testimonials" id="testimonials">
          <div className="container">
            <SectionLabel>TESTIMONIALS</SectionLabel>
            <div className="section-heading section-heading--row">
              <h2>Receipts? We Have Plenty.<br />Read Them For Yourself.</h2>
              <div className="trustpilot-badge">
                <span>4 stars on</span>
                <img src={TRUSTPILOT_LOGO} alt="Trustpilot" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <article key={item.name} className="testimonial-card">
                  <div className="testimonial-card__stars" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <span key={star}>&#9733;</span>
                    ))}
                  </div>
                  <p className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</p>
                  <div className="testimonial-card__person">
                    <img className="testimonial-card__avatar" src={item.avatar} alt={item.name} loading="lazy" decoding="async" />
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--process">
          <div className="container">
            <div className="section-heading section-heading--row section-heading--process">
              <div>
                <SectionLabel>OUR PROCESS</SectionLabel>
                <h2>The Ceedr Process: Simple.<br />Smart. Seamless</h2>
              </div>
              <CTAButton href="#request-form" variant="dark">Work With Us</CTAButton>
            </div>
            <div className="process-grid">
              {steps.map((step, index) => (
                <article key={step.number} className="process-step">
                  <div className="process-step__head">
                    <span className="process-step__number">{step.number}</span>
                    {index < steps.length - 1 ? (
                      <span className="process-step__trail process-step__trail--desktop" aria-hidden="true" />
                    ) : null}
                  </div>
                  {step.title ? <h4 className="process-step__title">{step.title}</h4> : null}
                  <p>{step.body}</p>
                  {index < steps.length - 1 ? (
                    <span className="process-step__trail process-step__trail--mobile" aria-hidden="true" />
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cta-band">
          <div className="cta-band">
            <div className="cta-band__image-wrap">
              <img src={CTA_IMAGE} alt="Notebook and pencil ready for planning" className="cta-band__image" loading="lazy" decoding="async" />
            </div>
            <div className="cta-band__content">
              <h2>Let Us Turn Your Goals Into<br />Compelling Narratives</h2>
              <p>Whether it is your first job or your next big deal, Ceedr has the words that open doors.</p>
              <div className="cta-band__actions">
                <CTAButton href="https://wa.me/2348158549532" variant="white">
                  <span className="button-icon"><Icon name="whatsapp" /></span>
                  Chat With Us on WhatsApp
                </CTAButton>
                <CTAButton href="#request-form" variant="dark">Request a Service</CTAButton>
              </div>
            </div>
          </div>
        </section>

        <section className="section section--request" id="request-form">
          <div className="container request-layout">
            <div className="request-copy">
              <SectionLabel>REQUEST FORM</SectionLabel>
              <h2>Service Request Form</h2>
              <p className="request-copy__lead">
                <strong>Need Our Services? Let&apos;s Get Started</strong>
                <br />
                Fill out this quick form so we can understand what you need.
              </p>

              <div className="request-copy__contact" id="contact">
                <SectionLabel>CONTACT</SectionLabel>
                <h3>Got Questions? We<br />Have Pens</h3>
                <p>Have questions? Prefer to speak first? We&apos;re just a ping away.</p>
                <div className="contact-stack">
                  {contactCards.map((card) => (
                    <a className="contact-card" href={card.href} key={card.label} target="_blank" rel="noreferrer">
                      <span className="contact-card__icon"><Icon name={card.icon} /></span>
                      <span className="contact-card__text">
                        <strong>{card.label}</strong>
                        <span>{card.value}</span>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form className="request-form" onSubmit={(event) => event.preventDefault()}>
              <label>
                <span>Full Name</span>
                <input type="text" placeholder="Enter Full Name" />
              </label>
              <label>
                <span>Email Address:</span>
                <input type="email" placeholder="Enter Email Address" />
              </label>
              <label>
                <span>Phone Number, WhatsApp preferred:</span>
                <input type="tel" placeholder="Enter Phone Number" />
              </label>
              <label>
                <span>What Service Do You Need?</span>
                <select defaultValue="">
                  <option value="" disabled>Select Preferred Service</option>
                  <option>Academic Writing</option>
                  <option>Career Writing</option>
                  <option>Business and Professional Writing</option>
                </select>
              </label>
              <label>
                <span>Tell Us a Bit More:</span>
                <textarea rows="4" placeholder="Tell Us More" />
              </label>
              <label>
                <span>Preferred Delivery Timeline:</span>
                <select defaultValue="">
                  <option value="" disabled>Select Preferred Timeline</option>
                  <option>24 to 48 hours</option>
                  <option>3 to 5 days</option>
                  <option>1 week or more</option>
                </select>
              </label>
              <label>
                <span>How Did You Hear About Ceedr?</span>
                <select defaultValue="">
                  <option value="" disabled>Select...</option>
                  <option>Instagram</option>
                  <option>WhatsApp</option>
                  <option>X (Twitter)</option>
                  <option>Referral</option>
                </select>
              </label>
              <button type="submit" className="submit-button">Submit Form</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <a className="footer__brand" href="#top">
            <img src={footerLogo} alt="Ceedr" />
          </a>
          <h2>We are not just service providers. We are your writing partners.</h2>
          <form className="footer__newsletter" onSubmit={(event) => event.preventDefault()}>
            <input type="email" placeholder="Enter your Email" aria-label="Email address" />
            <button type="submit">Subscribe to Newsletter</button>
          </form>
          <div className="footer__links">
            <div>
              <a href="#services">Services</a>
              <a href="#testimonials">Testimonials</a>
              <a href="#contact">Contact</a>
            </div>
            <a href="#top">Back to Top</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
