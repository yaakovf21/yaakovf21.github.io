import { useEffect, type ReactNode } from 'react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { faq, nav, needs, never, onboarding, report, roles, split, steps, watch } from './content'
import { openWhatsApp } from './whatsapp'

function Cta({
  children,
  onClick,
  href,
  tone = 'gold',
  wide = false,
  size = 'lg',
}: {
  children: string
  onClick?: () => void
  href?: string
  tone?: 'gold' | 'quiet'
  wide?: boolean
  size?: 'md' | 'lg'
}) {
  const look = `${tone === 'gold' ? 'bg-[#e4c06a] text-[#1c1408]' : 'bg-[#1c1c1f] text-[#f6f1e6]'} ${wide ? 'w-full' : ''}`
  const button = href ? (
    <GlassButton asChild material="tinted" size={size} className={look}>
      <a href={href}>{children}</a>
    </GlassButton>
  ) : (
    <GlassButton type={onClick ? 'button' : 'submit'} material="tinted" size={size} className={look} onClick={onClick}>
      {children}
    </GlassButton>
  )
  return <span className={`cta ${tone === 'gold' ? 'cta-gold' : 'cta-quiet'} ${wide ? 'is-wide' : ''}`}>{button}</span>
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <GlassCard tint={0.78} blur={8} className={`panel ${className}`}>
      {children}
    </GlassCard>
  )
}

function Section({
  id,
  kicker,
  title,
  lede,
  children,
}: {
  id: string
  kicker: string
  title: string
  lede?: string
  children: ReactNode
}) {
  return (
    <section className="section wrap" id={id}>
      <header className="section-head">
        <p className="kicker">{kicker}</p>
        <h2 className="display">{title}</h2>
        {lede ? <p className="lede">{lede}</p> : null}
      </header>
      {children}
    </section>
  )
}

export function App() {
  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.dataset.entered = ''
      try {
        sessionStorage.setItem('ah-entered', '1')
      } catch {
        /* private mode */
      }
    }, 900)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-bar">
          <a className="brand" href="#top">
            <img src="./logo-nav.png" alt="" width={40} height={40} />
            <span>Auto Hustle</span>
          </a>
          <nav className="nav-desktop" aria-label="Page">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button type="button" className="nav-wa" onClick={openWhatsApp}>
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
          <div className="hero-copy">
            <p className="kicker">Done-for-you eBay</p>
            <h1 className="display hero-title">Your store, run for you.</h1>
            <p className="lede">We list, fulfill, and handle customers. $0 upfront. You keep 40%.</p>
            <div className="hero-actions">
              <Cta tone="gold" onClick={openWhatsApp}>
                Message on WhatsApp
              </Cta>
              <Cta tone="quiet" href="#how">
                How it works
              </Cta>
            </div>
          </div>
          <div className="hero-logo">
            <img src="./logo-mark.png" alt="Auto Hustle. A crowned man on a throne of Amazon boxes." />
          </div>
        </section>

        <Section id="how" kicker="How it works" title="Three steps.">
          <ol className="cards cards-3">
            {steps.map((step) => (
              <li key={step.n}>
                <Panel className="card">
                  <span className="num">{step.n}</span>
                  <h3>{step.t}</h3>
                  <p>{step.d}</p>
                </Panel>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="need" kicker="What you need" title="Four things." lede="No setup fee. No stock to buy in advance.">
          <ul className="checks">
            {needs.map((item) => (
              <li key={item.t}>
                <Panel className="check">
                  <span className="mark" aria-hidden>
                    ✓
                  </span>
                  <div>
                    <h3>{item.t}</h3>
                    <p>{item.d}</p>
                  </div>
                </Panel>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="onboarding" kicker="Onboarding" title="What happens, in order." lede="Older accounts start selling sooner. New accounts take longer. We don’t put a date on it.">
          <ol className="timeline">
            {onboarding.map((step) => (
              <li key={step.n}>
                <span className="num">{step.n}</span>
                <div>
                  <h3>{step.t}</h3>
                  <p>{step.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="roles" kicker="Who does what" title="Your side, and ours.">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col"> </th>
                  <th scope="col">You</th>
                  <th scope="col">Auto Hustle</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((row) => (
                  <tr key={row.item}>
                    <th scope="row">{row.item}</th>
                    <td data-label="You">{row.you}</td>
                    <td data-label="Auto Hustle">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section
          id="money"
          kicker="Profit split"
          title="How a month is totaled."
          lede="eBay pays your bank. Your card or PayPal pays the source order. We invoice 60%."
        >
          <div className="split-layout">
            <Panel className="sheet" role="group" aria-label="Example monthly split">
              <p className="sheet-label">Example</p>
              <table>
                <tbody>
                  {split.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">
                        {row.label}
                        <span>{row.note}</span>
                      </th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="fine">Example only. Results vary. Prime is $16 in a month where it applies.</p>
            </Panel>
            <div className="split-aside">
              <p className="lede">You keep the card points on top of the 40%. They are not part of the split.</p>
              <Cta tone="gold" onClick={openWhatsApp}>
                Message on WhatsApp
              </Cta>
            </div>
          </div>
        </Section>

        <Section id="report" kicker="Monthly report" title="One spreadsheet. Every order.">
          <ul className="cards cards-3">
            {report.map((item) => (
              <li key={item.t}>
                <Panel className="card">
                  <h3>{item.t}</h3>
                  <p>{item.d}</p>
                </Panel>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="safety" kicker="Account safety" title="What we never do.">
          <div className="safety">
            <ul className="plain">
              {never.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="plain plain-soft">
              {watch.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="faq" kicker="FAQ" title="Short answers.">
          <div className="faq">
            {faq.map((item) => (
              <details key={item.id} id={item.id}>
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
        </Section>

        <Section id="contact" kicker="Contact" title="WhatsApp is the way in." lede="Tell us whether the eBay account is old or new.">
          <div className="contact">
            <Cta tone="gold" wide onClick={openWhatsApp}>
              Message on WhatsApp
            </Cta>
            <p className="or">or send a note</p>
            <form action="https://formspree.io/f/mojneebb" method="POST" id="contactForm">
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
              <Cta tone="gold" wide>
                Send
              </Cta>
            </form>
          </div>
        </Section>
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
    </>
  )
}
