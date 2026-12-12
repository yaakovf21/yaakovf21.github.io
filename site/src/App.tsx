import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { checks, faq, nav, statement, stats, steps } from './content'
import { openWhatsApp } from './whatsapp'

function GlassLink({ href, children, quiet = false }: { href: string; children: string; quiet?: boolean }) {
  return (
    <GlassButton asChild size="lg" material={quiet ? 'clear' : 'tinted'} className={quiet ? '' : 'bg-neutral-900 text-white'}>
      <a href={href}>{children}</a>
    </GlassButton>
  )
}

export function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="bar">
          <a className="brand" href="#top">
            <img src="./logo-nav.png" alt="" width={40} height={40} />
            <span>AUTO HUSTLE</span>
          </a>
          <nav className="nav-desktop" aria-label="Page">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="nav-cta" href="#contact">
            Start Earning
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
        <section className="hero wrap" id="top">
          <p className="hero-logo">
            <img src="./logo-mark.png" alt="Auto Hustle" />
          </p>
          <h1 className="display">
            WE MANAGE YOUR EBAY.
            <br />
            YOU KEEP THE PROFIT.
          </h1>
          <p className="lede">
            Use your eBay account to earn passive income with zero work on your part and no risk. We do all the work and
            split the profit 60/40.
          </p>
          <div className="actions">
            <GlassLink href="#contact">Get Started</GlassLink>
            <GlassLink href="#how-it-works" quiet>
              How It Works
            </GlassLink>
          </div>
        </section>

        <section className="stats wrap" aria-label="Summary">
          <ul>
            {stats.map((item) => (
              <li key={item.v}>
                <GlassCard className="stat">
                  <strong>{item.k}</strong>
                  <span>{item.v}</span>
                </GlassCard>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap" id="how-it-works">
          <header className="section-head">
            <h2 className="display">How It Works</h2>
            <p>Simple 3-step process to monetize your commerce accounts.</p>
          </header>
          <ol className="grid-3">
            {steps.map((step) => (
              <li key={step.n}>
                <GlassCard className="card">
                  <span className="num">{step.n}</span>
                  <h3>{step.t}</h3>
                  <p>{step.d}</p>
                  {step.note ? <p className="note">{step.note}</p> : null}
                </GlassCard>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap" id="earnings">
          <div className="split">
            <div>
              <h2 className="display">Real Numbers.</h2>
              <p>This is arbitrage. We buy low on Amazon and sell high on eBay.</p>
              <ul className="ticks">
                {checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <GlassCard className="sheet" role="group" aria-label="TYPICAL MONTHLY STATEMENT">
              <div className="sheet-top">
                <span>TYPICAL MONTHLY STATEMENT</span>
                <span className="live">ACTIVE</span>
              </div>
              <dl>
                {statement.map((row) => (
                  <div key={row.label} className={row.strong ? 'strong' : row.total ? 'total' : undefined}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="fine">Estimates based on active performance. Results may vary.</p>
            </GlassCard>
          </div>
        </section>

        <section className="section wrap" id="faq">
          <h2 className="display">FAQ</h2>
          <div className="faq">
            {faq.map((item) => (
              <details key={item.q}>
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

        <section className="section wrap" id="contact">
          <header className="section-head">
            <h2 className="display">Start Hustling</h2>
            <p>Fill out the form or WhatsApp us. We reply fast.</p>
          </header>
          <div className="contact">
            <GlassButton type="button" size="lg" material="tinted" className="w-full bg-neutral-900 text-white" onClick={openWhatsApp}>
              Message on WhatsApp
            </GlassButton>
            <p className="or">Or, have us reach out</p>
            <form action="https://formspree.io/f/mojneebb" method="POST" id="contactForm">
              <label>
                Name
                <input type="text" name="name" required />
              </label>
              <label>
                WhatsApp / Phone
                <input type="tel" name="phone" required />
              </label>
              <label>
                Message
                <textarea name="message" required />
              </label>
              <GlassButton type="submit" size="lg" material="tinted" className="w-full bg-neutral-900 text-white">
                Send
              </GlassButton>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          &copy; 2026 Auto Hustle
          <br />
          Not affiliated with eBay Inc. or Amazon.com Inc.
          <br />
          Developed by: SevDev
          <br />
          Glass components from <a href="https://github.com/bilalgursen/liquid-glass">Liquid Glass UI</a> by Bilal
          Abdullah Gürşen, MIT.
        </p>
      </footer>

      <button type="button" className="float" onClick={openWhatsApp} aria-label="Message on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4 4.5A2.5 2.5 0 0 1 6.5 2h11A2.5 2.5 0 0 1 20 4.5v9A2.5 2.5 0 0 1 17.5 16H9l-4.2 3.2c-.7.5-1.8 0-1.8-.9V4.5z"
          />
        </svg>
      </button>
    </>
  )
}
