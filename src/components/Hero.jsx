import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Globe, platforms } from './icons.jsx'
import { asset } from './sections/content.js'
import './Hero.css'

const stats = [
  { value: '15+', label: 'Years of Tally expertise' },
  { value: '5★', label: 'Certified Tally partner' },
]

const bars = [34, 52, 44, 70, 88]

export default function Hero() {
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)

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
  }, [])

  return (
    <section className="hero">
      <div className="hero__media">
        <video
          ref={videoRef}
          className={`hero__video ${ready ? 'is-ready' : ''}`}
          src={asset('hero-loop.mp4')}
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
              Book a demo
              <span className="hero__go-dot" aria-hidden="true"><ArrowRight /></span>
            </a>

            <div className="hero__proof">
              <div className="hero__faces" aria-hidden="true">
                <i style={{ '--a': '#48c7ec', '--b': '#9fe3f6' }} />
                <i style={{ '--a': '#62518f', '--b': '#a797e0' }} />
                <i style={{ '--a': '#00aee4', '--b': '#62518f' }} />
                <i style={{ '--a': '#2b2450', '--b': '#7c6bb8' }} />
              </div>
              <span className="hero__proof-text">
                <strong>Trusted across 6 industries</strong>
                Onsite &amp; remote support
              </span>
            </div>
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

        <aside className="hero__ghost" aria-hidden="true">
          <div className="ghost__row">
            <div className="ghost__bars">
              {bars.map((h, i) => (
                <span key={i} style={{ height: `${h}%` }} />
              ))}
            </div>
            <p className="ghost__kpi"><strong>5</strong>Enterprise<br />Platforms</p>
          </div>
          <h2 className="ghost__title">One Connected Core</h2>
          <p className="ghost__copy">
            Finance, people and automation on a single foundation,
            configured for Indian compliance and supported for good.
          </p>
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
