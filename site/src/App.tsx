import { useEffect, useState, type ReactNode } from 'react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { facts, faq, nav, points, statement, steps } from './content'
import { openWhatsApp } from './whatsapp'

function useLiveGlass() {
  const [live, setLive] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setLive(!mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return live
}

function Hot({
  tone,
  children,
  onClick,
  href,
  wide = false,
  size = 'xl',
}: {
  tone: 'go' | 'wa'
  children: string
  onClick?: () => void
  href?: string
  wide?: boolean
  size?: 'md' | 'lg' | 'xl'
}) {
  const look = `${tone === 'wa' ? 'bg-[#3dff9a] text-[#03140c]' : 'bg-[#ffc53d] text-[#1a0d00]'} ${wide ? 'w-full' : ''}`
  const button = href ? (
    <GlassButton asChild material="tinted" size={size} className={look}>
      <a href={href}>{children}</a>
    </GlassButton>
  ) : (
    <GlassButton type={onClick ? 'button' : 'submit'} material="tinted" size={size} className={look} onClick={onClick}>
      {children}
    </GlassButton>
  )
  return (
    <span className={`hot hot-${tone} ${wide ? 'is-wide' : ''}`}>
      <span className="hot-shine" aria-hidden />
      {button}
    </span>
  )
}

function Pane({ children, className = '' }: { children: ReactNode; className?: string }) {
  const live = useLiveGlass()
  return (
    <GlassCard live={live} tint={0.34} blur={8} className={`pane ${className}`}>
      {children}
    </GlassCard>
  )
}

export function App() {
  const [hideFloat, setHideFloat] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.dataset.entered = ''
      try {
        sessionStorage.setItem('ah-entered', '1')
      } catch {
        /* private mode */
      }
    }, 1200)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const el = document.getElementById('contact')
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setHideFloat(entry.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden>
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
        <span className="blob b4" />
        <span className="blob b5" />
        <span className="blob b6" />
      </div>

      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            <img src="./logo-nav.png" alt="" width={44} height={44} />
            <span className="brand-name">Auto Hustle</span>
          </a>
          <nav className="nav-desktop" aria-label="Page">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button type="button" className="header-hot" onClick={openWhatsApp}>
            <span className="hot-shine" aria-hidden />
            WhatsApp
          </button>
        </div>
        <nav className="nav-scroll" aria-label="Page">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy enter">
            <p className="eyebrow">Done-for-you eBay</p>
            <h1 className="display hero-title">Your store, run for you.</h1>
            <p className="lede">We list, fulfill, and handle customers. $0 upfront. You keep 40%.</p>
            <div className="cta-row">
              <Hot tone="wa" onClick={openWhatsApp}>
                Message on WhatsApp
              </Hot>
              <Hot tone="go" href="#how">
                How it works
              </Hot>
            </div>
          </div>
          <div className="logo-wrap enter">
            <img
              src="./logo-mark.png"
              alt="Auto Hustle. A crowned man on a throne of Amazon boxes."
            />
          </div>
          <ul className="facts">
            {facts.map((fact) => (
              <li key={fact.k}>
                <Pane className="fact">
                  <strong>{fact.k}</strong>
                  <span>{fact.v}</span>
                </Pane>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap band" id="how">
          <p className="eyebrow">How it works</p>
          <h2 className="display section-title">Three steps. We do the selling.</h2>
          <div className="steps">
            {steps.map((step) => (
              <Pane key={step.n} className="step">
                <span className="step-n">{step.n}</span>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </Pane>
            ))}
          </div>
        </section>

        <section className="wrap band" id="need">
          <p className="eyebrow">What you bring</p>
          <h2 className="display section-title">An account. A card. A quick reply.</h2>
          <div className="points">
            {points.map((item) => (
              <Pane key={item.t} className="point">
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </Pane>
            ))}
          </div>
        </section>

        <section className="wrap band" id="money">
          <div className="money">
            <div>
              <p className="eyebrow">The split</p>
              <h2 className="display section-title">Your bank. Your card. Then Zelle.</h2>
              <p className="lede">eBay pays you. Your card pays Amazon after the sale. We invoice 60% of net profit.</p>
              <div className="cta-row">
                <Hot tone="wa" onClick={openWhatsApp}>
                  Message on WhatsApp
                </Hot>
              </div>
            </div>
            <Pane className="statement" role="group" aria-label="Example monthly statement">
              <p className="kicker">Example</p>
              <div className="rows">
                {statement.map((row) => (
                  <div key={row.label} className={row.dim ? 'dim' : row.gold ? 'gold' : row.total ? 'total' : undefined}>
                    <span>{row.label}</span>
                    <span>{row.value}</span>
                  </div>
                ))}
              </div>
              <p className="fine">Example only. Results vary.</p>
            </Pane>
          </div>
        </section>

        <section className="wrap band" id="faq">
          <p className="eyebrow">FAQ</p>
          <h2 className="display section-title">The short version.</h2>
          <div className="faq">
            {faq.map((item) => (
              <details key={item.id} id={item.id} className="disclose">
                <summary>
                  <span>{item.q}</span>
                  <span className="plus" aria-hidden>
                    +
                  </span>
                </summary>
                <div className="faq-body">
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="wrap band" id="contact">
          <div className="contact">
            <div>
              <p className="eyebrow">Start</p>
              <h2 className="display section-title">WhatsApp is the way in.</h2>
              <p className="lede">Tell us if the eBay account is old or new.</p>
            </div>
            <div className="contact-card">
              <Hot tone="wa" wide onClick={openWhatsApp}>
                Message on WhatsApp
              </Hot>
              <p className="or">or send a note</p>
              <form className="form" action="https://formspree.io/f/mojneebb" method="POST" id="contactForm">
                <label>
                  Name
                  <input type="text" name="name" autoComplete="name" required />
                </label>
                <label>
                  WhatsApp / Phone
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  Message
                  <textarea name="message" required />
                </label>
                <Hot tone="go" wide>
                  Send
                </Hot>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © 2026 Auto Hustle
          <br />
          Not affiliated with eBay Inc. or Amazon.com Inc.
          <br />
          Developed by: SevDev
          <br />
          Glass components from <a href="https://github.com/bilalgursen/liquid-glass">Liquid Glass UI</a> by Bilal
          Abdullah Gürşen, MIT.
        </p>
      </footer>

      <button type="button" className="float-hot" hidden={hideFloat} onClick={openWhatsApp} aria-label="Message on WhatsApp">
        <span className="hot-shine" aria-hidden />
        WhatsApp
      </button>
    </>
  )
}
