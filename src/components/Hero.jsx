import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Globe, platforms } from './icons.jsx'
import { asset } from './sections/content.js'
import { QuickEnquiry } from './sections/Sections.jsx'
import { useTheme } from '../theme.jsx'
import './Hero.css'

const stats = [
  { value: '15+', label: 'Years of Tally expertise' },
  { value: '5★', label: 'Certified Tally partner' },
]

const badges = ['5-Star Certified Tally Partner', 'GST-ready deployments', 'Onsite & remote support']

export default function Hero() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const { theme } = useTheme()
  const loop = asset(theme === 'dark' ? 'hero-loop-dark.mp4' : 'hero-loop.mp4')

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Some browsers block autoplay until the element is explicitly nudged.
    const play = video.play()
    if (play?.catch) play.catch(() => {})

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      setReady(true)
    }
  }, [loop])

  return (
    <section className="hero">
      <div className="hero__media">
        <video
          ref={videoRef}
          className={`hero__video ${ready ? 'is-ready' : ''}`}
          src={loop}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => setReady(true)}
        />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__rules" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__lead">
          <p className="hero__note">
            <Globe className="hero__note-icon" />
            <span>Authorised 5-Star Tally Partner<br />Vashi, Navi Mumbai, India</span>
          </p>

          <h1 className="hero__title">
            Enterprise IT<br />
            Built for Scale<br />
            Not <em>Guesswork</em>
          </h1>

          <p className="hero__sub">
            TallyPrime ERP, Spine HR &amp; payroll and Pucho AI automation,
            implemented, integrated and supported by certified experts.
          </p>

          <div className="hero__cta">
            <a className="btn btn--brand hero__go" href="#contact">
              Book a free demo
              <span className="hero__go-dot" aria-hidden="true"><ArrowRight /></span>
            </a>
            <a className="btn btn--light hero__trial" href="#contact">Start 7-day free trial</a>
          </div>

          <ul className="hero__badges">
            {badges.map((b) => (
              <li key={b}><Check />{b}</li>
            ))}
          </ul>

          <div className="hero__proof">
            <div className="hero__faces" aria-hidden="true">
              <i style={{ '--a': '#48c7ec', '--b': '#9fe3f6' }} />
              <i style={{ '--a': '#62518f', '--b': '#a797e0' }} />
              <i style={{ '--a': '#00aee4', '--b': '#62518f' }} />
              <i style={{ '--a': '#2b2450', '--b': '#7c6bb8' }} />
            </div>
            <span className="hero__proof-text">
              <strong>Trusted across 6 industries</strong>
              Manufacturing, retail, pharma, FMCG, services &amp; education
            </span>
          </div>

          <ul className="hero__stats">
            {stats.map((stat) => (
              <li key={stat.label} className="stat">
                <span className="stat__mark" aria-hidden="true">*</span>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
                <span className="stat__rule" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </div>

        <aside className="hero__card" aria-labelledby="quick-h">
          <QuickEnquiry />
        </aside>
      </div>

      <div className="hero__foot">
        <span className="hero__watermark" aria-hidden="true">ERP</span>
        <div className="hero__partners">
          <span className="hero__partners-label">Platforms we deliver</span>
          <ul>
            {platforms.map((platform) => (
              <li key={platform.name}>
                {platform.mark}
                <span>{platform.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
