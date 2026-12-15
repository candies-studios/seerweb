import { useState } from 'react'
import { ArrowRight, Check, Phone, platforms } from '../icons.jsx'
import { asset, clients, editions, faqs, industries, platformInfo, solutions, steps } from './content.js'
import './Sections.css'

const NOT_CONNECTED = 'This preview does not send enquiries yet. Please call +91-22-62466246 or email sales@visionsol.in.'

// Connect these handlers to your form endpoint or CRM; the prototype does not send anything.
export function QuickEnquiry() {
  const [note, setNote] = useState('')
  return (
    <form className="quick" aria-labelledby="quick-h" onSubmit={(e) => { e.preventDefault(); setNote(NOT_CONNECTED) }}>
      <p className="quick__tag">Free consultation</p>
      <h2 className="quick__title" id="quick-h">Get expert advice in one call</h2>
      <p className="quick__sub">Tell us what you need. A certified consultant will call you back.</p>
      <label>Your name<input type="text" name="name" autoComplete="name" required /></label>
      <label>Phone number<input type="tel" name="phone" autoComplete="tel" required /></label>
      <label>I'm interested in
        <select name="topic" defaultValue="New TallyPrime licence">
          <option>New TallyPrime licence</option>
          <option>Upgrade from Tally ERP 9</option>
          <option>Customisation &amp; add-ons</option>
          <option>Spine HRMS / Pucho AI</option>
          <option>AMC &amp; support</option>
        </select>
      </label>
      <button className="btn btn--brand quick__btn" type="submit">Request a call back</button>
      <p className="quick__note" role="status">{note || 'No obligation · Onsite in Navi Mumbai or online'}</p>
    </form>
  )
}

export function Editions() {
  return (
    <section className="section section--tint" id="editions" aria-labelledby="ed-h">
      <div className="section__inner reveal">
        <div className="head-row">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="h2" id="ed-h">Choose the right <em>TallyPrime</em> edition.</h2>
          </div>
          <p className="lede">Genuine licences at partner pricing, with setup and support from a 5-Star certified team. Ask us for today's best price.</p>
        </div>
        <div className="editions">
          {editions.map((ed) => (
            <article className={`edition ${ed.popular ? 'edition--popular' : ''}`} key={ed.name}>
              {ed.popular && <span className="edition__flag">Most popular</span>}
              <h3>{ed.name}</h3>
              <p className="edition__who">{ed.who}</p>
              <p className="edition__price">{ed.price}</p>
              <a className={`btn ${ed.popular ? 'btn--brand' : 'btn--light'} edition__cta`} href="#contact">{ed.cta}</a>
              <ul>
                {ed.features.map((f) => <li key={f}><Check />{f}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function UpgradeBand() {
  return (
    <section className="section section--slim" aria-labelledby="up-h">
      <div className="section__inner upgrade reveal">
        <div>
          <p className="upgrade__tag">Still on Tally ERP 9?</p>
          <h2 className="upgrade__title" id="up-h">Move to TallyPrime without losing a single entry.</h2>
          <p className="upgrade__sub">We back up, migrate and verify your data, then train your team on the new screens.</p>
        </div>
        <div className="upgrade__actions">
          <a className="btn btn--light" href="#contact">Plan my upgrade</a>
          <a className="upgrade__call" href="tel:+912262466246"><Phone />+91-22-62466246</a>
        </div>
      </div>
    </section>
  )
}

export function FloatingCall() {
  return (
    <a className="float-call" href="tel:+912262466246" aria-label="Call Seerweb on +91-22-62466246">
      <Phone />
      <span>Talk to an expert</span>
    </a>
  )
}

export function Clients() {
  const loop = [...clients, ...clients]
  return (
    <section className="clients" aria-labelledby="clients-h">
      <p className="clients__label" id="clients-h">Trusted by organisations across warehousing, manufacturing, distribution and education</p>
      <div className="clients__track">
        {loop.map((c, i) => (
          <div className="clients__chip" key={`${c.name}-${i}`} aria-hidden={i >= clients.length ? 'true' : undefined}>
            <img src={c.src} alt={i >= clients.length ? '' : c.name} loading="lazy" width="150" height="48" />
          </div>
        ))}
      </div>
    </section>
  )
}

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-h">
      <div className="section__inner about reveal">
        <div>
          <p className="eyebrow">Why Seerweb</p>
          <h2 className="h2" id="about-h">We turn disconnected tools into one <em>connected</em> core.</h2>
        </div>
        <div>
          <p className="lede">
            Seerweb is an enterprise technology and ERP solutions partner. For 15+ years we have
            implemented, customised and supported TallyPrime, and today we unite finance, people
            and automation for growing businesses across India.
          </p>
          <ul className="about__stats">
            <li className="stat">
              <span className="stat__mark" aria-hidden="true">*</span>
              <span className="stat__value">15+</span>
              <span className="stat__label">Years of expertise</span>
              <span className="stat__rule" aria-hidden="true" />
            </li>
            <li className="stat">
              <span className="stat__mark" aria-hidden="true">*</span>
              <span className="stat__value">5</span>
              <span className="stat__label">Enterprise platforms</span>
              <span className="stat__rule" aria-hidden="true" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Solutions() {
  const [active, setActive] = useState(0)
  const s = solutions[active]
  return (
    <section className="section section--tint" id="solutions" aria-labelledby="sol-h">
      <div className="section__inner reveal">
        <div className="head-row">
          <div>
            <p className="eyebrow">Solutions</p>
            <h2 className="h2" id="sol-h">One partner for the <em>full</em> stack.</h2>
          </div>
          <p className="lede">Select a capability to see how we deliver it, from first licence to everyday support.</p>
        </div>
        <div className="solutions">
          <ul className="solutions__list">
            {solutions.map((item, i) => (
              <li key={item.title}>
                <button type="button" className="sol-btn" aria-pressed={i === active} onClick={() => setActive(i)}>
                  <span className="sol-btn__num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="sol-btn__title">{item.title}</span>
                    <span className="sol-btn__short">{item.short}</span>
                  </span>
                  <ArrowRight />
                </button>
              </li>
            ))}
          </ul>
          <div className="glass sol-panel" aria-live="polite">
            <div className="sol-panel__body" key={active}>
              <p className="sol-panel__tag">{s.tag}</p>
              <h3>{s.title}</h3>
              <p>{s.long}</p>
              <ul>
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
            <a className="btn btn--light" href="#contact">Discuss this with an expert</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Platforms() {
  return (
    <section className="section" id="platforms" aria-labelledby="plat-h">
      <div className="section__inner reveal">
        <div className="head-row">
          <div>
            <p className="eyebrow">Platforms</p>
            <h2 className="h2" id="plat-h">Proven platforms, <em>expertly</em> deployed.</h2>
          </div>
          <p className="lede">We license, implement and support leading business software, configured for Indian compliance.</p>
        </div>
        <div className="platforms">
          {platforms.map((p) => (
            <article className="glass lift plat" key={p.name}>
              <span className="plat__icon" aria-hidden="true">{p.mark}</span>
              <h3>{p.name}</h3>
              <p>{platformInfo[p.name]}</p>
              <a className="link-arrow" href="#contact">Learn more <ArrowRight /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="section section--tint" aria-labelledby="proc-h">
      <div className="section__inner reveal">
        <div className="head-row">
          <div>
            <p className="eyebrow">How we deliver</p>
            <h2 className="h2" id="proc-h">From first call to <em>go-live</em>.</h2>
          </div>
        </div>
        <ol className="process">
          {steps.map(([title, text], i) => (
            <li className="step" key={title}>
              <span className="step__dot">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Industries() {
  return (
    <section className="section" id="industries" aria-labelledby="ind-h">
      <div className="section__inner reveal">
        <div className="head-row">
          <div>
            <p className="eyebrow">Industries</p>
            <h2 className="h2" id="ind-h">Configured for how <em>your</em> sector works.</h2>
          </div>
          <p className="lede">Industry-specific setups for inventory, compliance and reporting.</p>
        </div>
        <div className="industries">
          {industries.map(([title, text]) => (
            <article className="glass lift ind" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Voice() {
  return (
    <section className="section section--tint" aria-labelledby="voice-h">
      <figure className="voice reveal">
        <p className="eyebrow" id="voice-h">Client perspective</p>
        {/* Placeholder: replace with a genuine quote from one of the clients above. */}
        <blockquote>“[A genuine client quote about working with Seerweb, to be <em>collected</em> from one of our clients.]”</blockquote>
        <figcaption><strong>[Name]</strong> · [Role, Organisation]</figcaption>
      </figure>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="section__inner faq reveal">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="h2" id="faq-h">Questions, <em>answered</em>.</h2>
          <p className="lede">Can't find what you need? <a className="link-arrow" href="#contact">Talk to our team <ArrowRight /></a></p>
        </div>
        <ul className="faq__list">
          {faqs.map(([q, a], i) => {
            const isOpen = open === i
            return (
              <li className={`faq__item ${isOpen ? 'is-open' : ''}`} key={q}>
                <button type="button" className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                  {q}
                  <span className="faq__sign" aria-hidden="true">+</span>
                </button>
                {isOpen && <p className="faq__a">{a}</p>}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  const [note, setNote] = useState('')
  const onSubmit = (e) => {
    e.preventDefault()
    setNote(NOT_CONNECTED)
  }
  return (
    <section className="section" id="contact" aria-labelledby="contact-h">
      <div className="section__inner contact reveal">
        <div>
          <h2 className="h2" id="contact-h">Let's build your <em>enterprise</em> foundation.</h2>
          <p className="contact__lede">Book a free consultation with a certified consultant, at our Vashi office or online, or start a 7-day TallyPrime trial.</p>
          <address>
            <span>Office No. 1902, G Square Business Park, Sector 30A, Vashi, Navi Mumbai 400703, Maharashtra</span>
            <span><a href="tel:+912262466246">+91-22-62466246</a> · <a href="tel:+919999266246">+91 9999266246</a></span>
            <span><a href="mailto:sales@visionsol.in">sales@visionsol.in</a></span>
          </address>
        </div>
        <form className="form" onSubmit={onSubmit} aria-label="Enquiry">
          <label>Name<input type="text" name="name" autoComplete="name" required /></label>
          <label>Phone or email<input type="text" name="contact" autoComplete="email" required /></label>
          <label>Interested in
            <select name="topic" defaultValue="TallyPrime">
              <option>TallyPrime</option>
              <option>TallyPrime Server / Cloud</option>
              <option>Spine HRMS</option>
              <option>Pucho AI</option>
              <option>Training & AMC</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows="3" /></label>
          <button className="btn btn--brand" type="submit">Book a free consultation</button>
          <p className="form__note" role="status">{note}</p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          <a className="footer__brand" href="#main" aria-label="Seerweb home">
            <img src={asset('seerweb-logo.webp')} alt="Seerweb ERP Solution Pvt. Ltd." loading="lazy" width="58" height="68" />
          </a>
          <p className="footer__about">Enterprise technology and ERP solutions partner. Authorised 5-Star Certified Tally Partner.</p>
        </div>
        <div>
          <h3>Platforms</h3>
          <ul>
            <li><a href="#platforms">TallyPrime</a></li>
            <li><a href="#platforms">TallyPrime Server</a></li>
            <li><a href="#platforms">Tally Virtual User</a></li>
            <li><a href="#platforms">Spine HRMS</a></li>
            <li><a href="#platforms">Pucho AI</a></li>
          </ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            <li><a href="#solutions">AMC</a></li>
            <li><a href="#solutions">Tally Cloud</a></li>
            <li><a href="#solutions">Data Synchronisation</a></li>
            <li><a href="#solutions">Onsite &amp; Remote Support</a></li>
            <li><a href="#solutions">Training &amp; Implementation</a></li>
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>Vashi, Navi Mumbai 400703</li>
            <li><a href="tel:+912262466246">+91-22-62466246</a></li>
            <li><a href="mailto:sales@visionsol.in">sales@visionsol.in</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 Seerweb ERP Solution Pvt. Ltd. All rights reserved.</span>
        <div className="footer__social">
          <a href="https://www.linkedin.com/company/vision-solutions-tally">LinkedIn</a>
          <a href="https://www.youtube.com/channel/UCc87Rt4RHD4As-WxWF66RDw">YouTube</a>
          <a href="https://www.facebook.com/SeerwebERPSolutions/">Facebook</a>
          <a href="https://www.instagram.com/seerweb_">Instagram</a>
          <a href="https://seerweb.in/privacy-policy/">Privacy</a>
        </div>
      </div>
    </footer>
  )
}
