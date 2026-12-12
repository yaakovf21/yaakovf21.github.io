import { useEffect, useState, type ReactNode } from 'react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { facts, faq, money, nav, needs, safety, statement, steps, who } from './content'
import { openWhatsApp } from './whatsapp'

function Cluster({ children }: { children: ReactNode }) {
  return (
    <div className="cluster">
      <div className="cluster-row">{children}</div>
    </div>
  )
}

function WhatsAppButton({ wide = false }: { wide?: boolean }) {
  return (
    <GlassButton
      type="button"
      material="tinted"
      size="lg"
      className={`bg-[#e4c06a] text-[#1c1408] ${wide ? 'w-full' : ''}`}
      onClick={openWhatsApp}
    >
      Message on WhatsApp
    </GlassButton>
  )
}

function SecondaryLink({ href, children }: { href: string; children: string }) {
  return (
    <GlassButton asChild material="tinted" size="lg" className="bg-[#241c12] text-[#f3ead8]">
      <a href={href}>{children}</a>
    </GlassButton>
  )
}

function Frame({
  id,
  children,
  className = '',
}: {
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`frame ${className}`}>
      <div className="column">
        <span className="rivet" style={{ left: -0.5, top: -0.5, translate: '-50% -50%' }} />
        <span className="rivet" style={{ right: -0.5, top: -0.5, translate: '50% -50%' }} />
        <div className="column-pad">{children}</div>
      </div>
    </section>
  )
}

function Callout({ title, body }: { title: string; body: string }) {
  return (
    <Frame>
      <div className="callout">
        <div>
          <h2 className="display section-title">{title}</h2>
          <p className="prose">{body}</p>
        </div>
        <Cluster>
          <WhatsAppButton />
          <SecondaryLink href="#contact">Send a message</SecondaryLink>
        </Cluster>
      </div>
    </Frame>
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
    }, 1400)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const el = document.getElementById('contact')
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setHideFloat(entry.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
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
          <a className="header-cta" href="#contact">
            Start
          </a>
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
        <section className="hero" id="top">
          <span className="hero-light a" aria-hidden />
          <span className="hero-light b" aria-hidden />
          <span className="hero-light c" aria-hidden />
          <div className="column">
            <div className="column-pad hero-grid">
              <div>
                <p className="eyebrow enter" style={{ ['--d' as string]: '0.05s' }}>
                  Done-for-you eBay dropshipping
                </p>
                <h1 className="display hero-title enter" style={{ ['--d' as string]: '0.12s' }}>
                  Your eBay store, run for you.
                </h1>
                <p className="lead enter" style={{ ['--d' as string]: '0.2s' }}>
                  We list Amazon products on your eBay account. When a customer pays, we buy the item and handle
                  shipping and customer service.
                </p>
                <p className="lead enter" style={{ ['--d' as string]: '0.26s' }}>
                  $0 upfront. Each month we invoice 60% of net profit. You pay by Zelle and keep 40%.
                </p>
                <div className="enter" style={{ ['--d' as string]: '0.34s' }}>
                  <Cluster>
                    <WhatsAppButton />
                    <SecondaryLink href="#how">How it works</SecondaryLink>
                  </Cluster>
                </div>
              </div>
              <div className="logo-wrap enter" style={{ ['--d' as string]: '0.18s' }}>
                <span className="logo-glow" aria-hidden />
                <img
                  src="./logo-mark.png"
                  alt="Auto Hustle. A crowned man in sunglasses on a throne of Amazon boxes, with eBay and Amazon crowns and the words Auto Hustle."
                />
              </div>
              <div className="facts" style={{ gridColumn: '1 / -1' }}>
                {facts.map((fact) => (
                  <div key={fact.k}>
                    <strong>{fact.k}</strong>
                    <span>{fact.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Frame id="who">
          <p className="eyebrow">Who this is for</p>
          <h2 className="display section-title">An account that’s sitting there.</h2>
          <p className="prose">An idle eBay account is the usual start. Older accounts are much better.</p>
          <div className="card-grid">
            {who.map((item) => (
              <article key={item.t} className="panel">
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </Frame>

        <Frame id="need">
          <p className="eyebrow">What you need</p>
          <h2 className="display section-title">Four things. That’s the list.</h2>
          <div className="need-list">
            {needs.map((item) => (
              <article key={item.n} className="need">
                <div className="need-n">{item.n}</div>
                <div>
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </div>
              </article>
            ))}
          </div>
        </Frame>

        <Frame id="how">
          <p className="eyebrow">How it works</p>
          <h2 className="display section-title">Three steps. You do the first one.</h2>
          <div className="steps">
            {steps.map((step) => (
              <article key={step.n} className="step">
                <div className="step-n">{step.n}</div>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
              </article>
            ))}
          </div>
        </Frame>

        <Callout
          title="If the account is just sitting there, send it over."
          body="Tell us whether the eBay account is old or new, and whether you already have Amazon."
        />

        <Frame id="money">
          <div className="split">
            <div>
              <p className="eyebrow">How the money flows</p>
              <h2 className="display section-title">Your bank. Your card. Then Zelle.</h2>
              <ul className="money-list">
                {money.map((item) => (
                  <li key={item.t}>
                    <strong>{item.t}</strong> {item.d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="scene">
              <div className="wallpaper" aria-hidden>
                <span className="d1" />
                <span className="d2" />
                <span className="d3" />
              </div>
              <GlassCard className="statement" role="group" aria-label="Example monthly statement">
                <p className="statement-kicker">Example</p>
                <div className="statement-rows">
                  {statement.map((row) => (
                    <div
                      key={row.label}
                      className={row.dim ? 'dim' : row.gold ? 'gold' : row.total ? 'total' : undefined}
                    >
                      <span>{row.label}</span>
                      <span>{row.value}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
              <p className="example-note">Example only. Results vary. Your orders will not match these figures.</p>
            </div>
          </div>
        </Frame>

        <Frame id="aged">
          <p className="eyebrow">Why aged accounts matter</p>
          <h2 className="display section-title">Older accounts are much better.</h2>
          <p className="prose">
            eBay already trusts an older account, so it tends to start selling sooner. A new account can still be used.
            It takes much longer.
          </p>
          <p className="prose">
            One account only gets so much room to list. That’s why we use yours, and why we also run this on our own
            accounts.
          </p>
        </Frame>

        <Frame id="safety">
          <p className="eyebrow">Account safety</p>
          <h2 className="display section-title">How the store is run, not a guarantee.</h2>
          <p className="prose">
            Careful volume, answered buyers, and someone watching account health. On Amazon we only buy. We don’t sell
            on it, and we don’t promise eBay won’t limit an account.
          </p>
          <div className="safety-grid">
            {safety.map((item) => (
              <article key={item.t} className="panel safety">
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </Frame>

        <Frame id="faq">
          <p className="eyebrow">FAQ</p>
          <h2 className="display section-title">Short answers.</h2>
          <div className="faq-list">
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
                    {item.a.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </details>
            ))}
          </div>
        </Frame>

        <Frame id="contact">
          <div className="contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="display section-title">WhatsApp is the way in.</h2>
              <p className="prose">Tell us what accounts you have. The form works too. We reply to both.</p>
            </div>
            <div className="panel">
              <WhatsAppButton wide />
              <div className="or">or have us reach out</div>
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
                <GlassButton type="submit" material="tinted" size="lg" className="w-full bg-[#e4c06a] text-[#1c1408]">
                  Send
                </GlassButton>
              </form>
            </div>
          </div>
        </Frame>
      </main>

      <footer className="site-footer">
        <p>
          © 2026 Auto Hustle
          <br />
          Not affiliated with eBay Inc. or Amazon.com Inc.
          <br />
          Developed by: SevDev
          <br />
          Glass components from{' '}
          <a href="https://github.com/bilalgursen/liquid-glass">Liquid Glass UI</a> by Bilal Abdullah Gürşen, MIT.
        </p>
      </footer>

      <button type="button" className="float-wa" hidden={hideFloat} onClick={openWhatsApp} aria-label="Message on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4 4.5A2.5 2.5 0 0 1 6.5 2h11A2.5 2.5 0 0 1 20 4.5v9A2.5 2.5 0 0 1 17.5 16H9l-4.2 3.2c-.7.5-1.8 0-1.8-.9V4.5z"
          />
        </svg>
      </button>
    </>
  )
}
