import { useEffect, useState, type ReactNode } from 'react'

import { GlassButton, GlassCard } from '@/components/liquid-glass'
import {
  briefs,
  facts,
  faq,
  handles,
  nav,
  needs,
  onboarding,
  safety,
  statement,
  steps,
  who,
} from './content'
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
                  We list Amazon products on your eBay account. When a customer pays, we buy the item on Amazon with
                  your card and handle shipping and customer service. You don’t list, pack, or answer buyers.
                </p>
                <p className="lead enter" style={{ ['--d' as string]: '0.26s' }}>
                  $0 upfront. At month end we invoice 60% of net profit. You pay by Zelle and keep 40%, plus your card
                  points.
                </p>
                <div className="enter" style={{ ['--d' as string]: '0.34s' }}>
                  <Cluster>
                    <WhatsAppButton />
                    <SecondaryLink href="#how">How it works</SecondaryLink>
                  </Cluster>
                </div>
                <p className="note enter" style={{ ['--d' as string]: '0.42s' }}>
                  Read this page before you message us. The basics — money, accounts, codes, taxes — are all here.
                </p>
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

        <Frame>
          <p className="eyebrow">Straight answers</p>
          <h2 className="display section-title">The questions people ask first.</h2>
          <div className="brief-list">
            {briefs.map((item) => (
              <a key={item.href} className="brief" href={item.href}>
                <strong>{item.q}</strong>
                <p>{item.a}</p>
              </a>
            ))}
          </div>
        </Frame>

        <Frame id="who">
          <p className="eyebrow">Who this is for</p>
          <h2 className="display section-title">An account that’s sitting there.</h2>
          <p className="prose">
            Auto Hustle is for people who have an eBay account they aren’t really using, and for people who are willing
            to open one. Aged accounts are the best fit. If you don’t have eBay or Amazon yet, we can still talk — setup
            is part of onboarding, and a new account simply takes longer.
          </p>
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
          <p className="prose">
            No inventory budget, no software to learn, no shift to cover. You do need accounts that can sell and buy, a
            card that can carry orders until eBay pays out, and a habit of answering when a code shows up.
          </p>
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

        <Frame id="onboarding">
          <div className="split">
            <div>
              <p className="eyebrow">Onboarding</p>
              <h2 className="display section-title">What actually happens, in order.</h2>
              <p className="prose">
                Aged accounts start selling sooner, because eBay already trusts them. A new account takes much longer to
                ramp up. Recent purchase history helps. It does not replace account age.
              </p>
              <p className="prose">
                We won’t put a number of days on it, and we won’t promise a first sale by a certain date. The sequence
                is the same either way.
              </p>
            </div>
            <ol className="timeline">
              {onboarding.map((item, i) => (
                <li key={item.t} className="onboard">
                  <div className="onboard-n">{i + 1}</div>
                  <div>
                    <h3>{item.t}</h3>
                    <p>{item.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Frame>

        <Callout
          title="If the account is just sitting there, send it over."
          body="WhatsApp is the fastest way. Tell us whether the eBay account is old or new, and whether you already have Amazon."
        />

        <Frame id="handle">
          <p className="eyebrow">What we handle</p>
          <h2 className="display section-title">The store, after you hand it over.</h2>
          <p className="prose">
            A dedicated team member manages each store: listings, orders, and customer service. We currently run 40+
            active client stores. Some of those also run eBay-to-eBay, for example auto parts.
          </p>
          <div className="handle-grid">
            {handles.map((item) => (
              <article key={item.t} className="panel handle">
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </article>
            ))}
          </div>
        </Frame>

        <Frame id="transparency">
          <p className="eyebrow">Full transparency</p>
          <h2 className="display section-title">Every order, on one sheet.</h2>
          <p className="prose">
            At the end of the month you get a spreadsheet of every order: sale price, cost, eBay fees, and profit, plus
            the totals. That is the basis of the invoice.
          </p>
          <p className="prose">
            You can compare it with your bank and your card statement anytime. eBay payouts land in your bank. Amazon
            charges land on your card. If a line doesn’t match, you’ll see it, and you can ask us about that line.
          </p>
        </Frame>

        <Frame id="money">
          <div className="split">
            <div>
              <p className="eyebrow">How the money flows</p>
              <h2 className="display section-title">Your bank. Your card. Then Zelle.</h2>
              <ul className="money-list">
                <li>
                  <strong>eBay pays you.</strong>
                  Payouts go to your bank account. We don’t sit between you and eBay.
                </li>
                <li>
                  <strong>Your card pays Amazon.</strong>
                  Only after the customer has paid. Several orders can be on the card before a payout arrives, which is
                  why the limit matters. Points and cashback stay yours.
                </li>
                <li>
                  <strong>Prime is part of the math.</strong>
                  Amazon Prime membership cost is taken into account when we calculate net profit. It isn’t left as a
                  surprise on your side.
                </li>
                <li>
                  <strong>You Zelle 60%.</strong>
                  Net profit is sales minus product cost, eBay fees, and Prime. We invoice our 60%. You keep 40%.
                </li>
              </ul>
            </div>
            <div className="scene" aria-hidden={false}>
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
          <h2 className="display section-title">eBay already knows an old account.</h2>
          <p className="prose">
            An older eBay account has history. eBay trusts it more than an account that was opened last week, so it
            tends to start selling faster. Limits on how much you can list and sell are usually further along, and the
            marketplace is more willing to show the products.
          </p>
          <p className="prose">
            A new account can still be used. It has to earn that trust, and the ramp is much longer. Buying a few things
            on the account helps a little. It does not stand in for years of history.
          </p>
          <p className="prose">
            The same limit problem is why we want your account in the first place, and why we also run this on our own
            accounts. One account only gets so much room. Spreading stores across accounts is how the work scales.
          </p>
        </Frame>

        <Frame id="safety">
          <p className="eyebrow">Account safety</p>
          <h2 className="display section-title">How the store is run, not a guarantee.</h2>
          <p className="prose">
            We protect the eBay account by the way the work is done: careful volume, fast customer service, returns
            handled properly, and someone watching account health. Marketplaces still make their own decisions. We
            don’t promise an account won’t be limited or restricted.
          </p>
          <p className="prose">
            On Amazon, the account is a buyer account. We purchase items for customers who already paid on eBay. We are
            not selling on your Amazon account.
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

        <Frame id="models">
          <p className="eyebrow">Other models</p>
          <h2 className="display section-title">Mostly Amazon to eBay. Not only that.</h2>
          <p className="prose">
            The usual store lists Amazon products on eBay. Some stores also run eBay-to-eBay, for example auto parts,
            where the source of the item is another eBay listing rather than Amazon.
          </p>
          <p className="prose">
            If you only have eBay, or you have eBay and AliExpress and not Amazon, reach out and tell us. We’ll go over
            options with you. This page isn’t a promise that every combination is a fit.
          </p>
        </Frame>

        <Callout
          title="Bring the account you actually have."
          body="Old, new, missing Amazon, eBay only — start with what’s true. We’ll tell you plainly whether we can run it."
        />

        <Frame id="faq">
          <p className="eyebrow">FAQ</p>
          <h2 className="display section-title">The long version.</h2>
          <p className="prose">
            Written from the questions people actually send. No income promises, and no tax advice.
          </p>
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
              <p className="prose">
                Most people message us there. If you’ve read this page, you already have the model, the split, and what
                we need from you — lead with your accounts.
              </p>
              <p className="prose">
                Prefer a form? Leave your name, a number, and a note. We reply to both.
              </p>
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
