import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
  GlassButton,
  GlassInput,
  GlassSlideToConfirm,
} from '@/components/liquid-glass'
import { checks, faq, nav, statement, stats, steps } from './content'
import { openWhatsApp } from './whatsapp'

/** The column the reference site uses: 1320px, rails on both sides. */
const column = 'relative mx-auto w-[calc(100%-2rem)] max-w-[1320px] border-x border-rail sm:w-[calc(100%-3rem)]'

const rivetAt: Record<'tl' | 'tr' | 'bl' | 'br', CSSProperties> = {
  tl: { left: -0.5, top: -0.5, translate: '-50% -50%' },
  tr: { right: -0.5, top: -0.5, translate: '50% -50%' },
  bl: { left: -0.5, bottom: -0.5, translate: '-50% 50%' },
  br: { right: -0.5, bottom: -0.5, translate: '50% 50%' },
}

function Rivets({ at = ['tl', 'tr'] }: { at?: (keyof typeof rivetAt)[] }) {
  return (
    <>
      {at.map((k) => (
        <i key={k} aria-hidden className="rivet" style={rivetAt[k]} />
      ))}
    </>
  )
}

function FrameSection({
  children,
  id,
  className = '',
  inner = '',
}: {
  children: ReactNode
  id?: string
  className?: string
  inner?: string
}) {
  return (
    <section id={id} className={`border-t border-rail ${className}`}>
      <div className={`${column} ${inner}`}>
        <Rivets />
        {children}
      </div>
    </section>
  )
}

const at = (d: number, rise?: string) => ({ '--d': `${d}s`, ...(rise ? { '--rise': rise } : {}) }) as CSSProperties

const h2 = 'font-display text-[32px] leading-[1.06] tracking-[-0.01em] text-balance text-foreground sm:text-[48px]'

const dock = [...nav, { href: '#contact', label: 'Start Earning' }]

function Dock() {
  const [hl, setHl] = useState<{ x: number; w: number; instant: boolean } | null>(null)
  const shown = useRef(false)
  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== 'mouse') return
    const el = event.currentTarget
    setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shown.current })
    shown.current = true
  }
  return (
    <nav aria-label="Page" className="rounded-full border border-border bg-surface/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <ul
        className="relative flex"
        onPointerLeave={() => {
          setHl(null)
          shown.current = false
        }}
      >
        <li
          aria-hidden
          className={`pointer-events-none absolute inset-y-0 left-0 rounded-full bg-muted shadow-[inset_0_0_0_1px_var(--border)] ${
            hl?.instant ? 'transition-opacity duration-150' : 'transition-[translate,width,opacity] duration-200'
          }`}
          style={{ translate: `${hl?.x ?? 0}px 0`, width: hl?.w ?? 0, opacity: hl ? 1 : 0 }}
        />
        {dock.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              onPointerEnter={move}
              className="press relative z-10 flex h-8 items-center rounded-full px-3.5 text-ui whitespace-nowrap text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => {
      document.documentElement.setAttribute('data-entered', '')
      try {
        sessionStorage.setItem('ah-entered', '1')
      } catch {
        /* storage can be blocked */
      }
    }, 2800)
    return () => window.clearTimeout(id)
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 w-full border-b border-rail">
        <div
          aria-hidden
          className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${
            scrolled || menu ? 'bg-background/80 backdrop-blur-xl backdrop-saturate-150' : 'bg-transparent'
          }`}
        />
        <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
          <Rivets at={['bl', 'br']} />
          <a href="#top" className="flex shrink-0 items-center gap-2.5 text-foreground" aria-label="Auto Hustle">
            <img src="./logo-nav.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
            <span className="text-[13px] font-medium tracking-[0.14em]">AUTO HUSTLE</span>
          </a>
          <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
            <Dock />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <a
              href="#contact"
              className="press hidden h-8 items-center rounded-full px-3 text-ui text-muted-foreground hover:text-foreground md:hidden"
            >
              Start Earning
            </a>
            <button
              type="button"
              className="press inline-flex size-9 items-center justify-center rounded-full text-foreground md:hidden"
              aria-expanded={menu}
              aria-label="Page"
              onClick={() => setMenu((open) => !open)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                {menu ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
        {menu ? (
          <div className="border-t border-rail md:hidden">
            <nav aria-label="Page" className={`${column} flex flex-col px-2 py-2`}>
              {dock.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex h-11 items-center rounded-lg px-3 text-body text-foreground hover:bg-muted"
                  onClick={() => setMenu(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main id="main" className="-mt-16">
        <section className="relative overflow-hidden" id="top">
          <div className={`${column} bg-background`}>
            <div className="relative flex min-h-[max(560px,100svh)] flex-col items-center justify-center px-4 pt-28 pb-20 text-center sm:px-5 sm:pt-32 sm:pb-24">
              <h1 className="font-display text-[40px] leading-[1.02] tracking-[-0.015em] text-balance text-foreground sm:text-[clamp(52px,6.4vw,92px)]">
                <span className="enter -m-6 block p-6" style={at(0.4)}>
                  WE MANAGE YOUR EBAY.
                  <br />
                  YOU KEEP THE PROFIT.
                </span>
              </h1>
              <p
                className="enter mt-6 max-w-[40ch] text-lead leading-relaxed text-balance text-muted-foreground sm:text-[19px]"
                style={at(0.6, '12px')}
              >
                Use your eBay account to earn passive income with zero work on your part and no risk. We do all the work
                and split the profit 60/40.
              </p>
              <div className="enter mt-12 flex w-full flex-col items-center" style={at(0.75, '12px')}>
                <div className="-mx-6 -mt-12 mb-1 box-content w-full max-w-sm rounded-[80px] px-6 pt-12 pb-4 sm:-mx-20 sm:px-20">
                  <GlassSlideToConfirm
                    size="xl"
                    fill={false}
                    resetAfter={1400}
                    pendingLabel="Get Started"
                    successLabel="Get Started"
                    onConfirm={() => {
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Get Started
                  </GlassSlideToConfirm>
                </div>
                <a href="#how-it-works" className="relative z-10 text-body text-muted-foreground transition-colors duration-150 hover:text-foreground">
                  How It Works
                </a>
              </div>
            </div>
          </div>
        </section>

        <FrameSection>
          <ul className="grid grid-cols-1 gap-px bg-rail sm:grid-cols-3">
            {stats.map((item) => (
              <li key={item.v} className="flex min-w-0 flex-col items-center gap-3 bg-background px-4 py-14 text-center sm:py-20">
                <span className="text-[56px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums sm:text-[72px]">
                  {item.k}
                </span>
                <span className="text-body-sm text-muted-foreground">{item.v}</span>
              </li>
            ))}
          </ul>
        </FrameSection>

        <FrameSection id="how-it-works" className="scroll-mt-16" inner="px-6 py-28 sm:px-10 md:py-40">
          <h2 className={`${h2} mx-auto max-w-[20ch] text-center`}>How It Works</h2>
          <p className="mx-auto mt-4 max-w-[42ch] text-center text-lead text-pretty text-muted-foreground">
            Simple 3-step process to monetize your commerce accounts.
          </p>
          <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-3 md:gap-8">
            {steps.map((step) => (
              <div key={step.n} className="flex flex-col items-center text-center">
                <p className="text-[64px] leading-none font-semibold tracking-[-0.05em] text-foreground tabular-nums sm:text-[80px]">
                  {step.n}
                </p>
                <p className="mt-4 text-lead font-medium tracking-[-0.01em] text-foreground">{step.t}</p>
                <p className="mt-3 max-w-[32ch] text-body leading-relaxed text-pretty text-muted-foreground">{step.d}</p>
                {step.note ? (
                  <p className="mt-3 max-w-[32ch] text-body leading-relaxed text-pretty text-muted-foreground">{step.note}</p>
                ) : null}
              </div>
            ))}
          </div>
        </FrameSection>

        <FrameSection id="earnings" className="scroll-mt-16" inner="p-2 sm:p-3">
          <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--background),var(--muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
            <div className="mx-auto flex max-w-[34rem] flex-col items-center gap-4 text-center">
              <h2 className={h2}>Real Numbers.</h2>
              <p className="max-w-[46ch] text-lead text-pretty text-muted-foreground">
                This is arbitrage. We buy low on Amazon and sell high on eBay.
              </p>
            </div>
            <div className="mx-auto mt-14 grid max-w-[1040px] gap-5 md:grid-cols-[5fr_6fr] md:items-start">
              <ul className="flex flex-col justify-center gap-4 px-1 text-body leading-relaxed text-muted-foreground">
                {checks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-code">
                <div className="flex h-10 items-center justify-between gap-3 border-b border-border px-4">
                  <span className="font-mono text-caption text-muted-foreground">TYPICAL MONTHLY STATEMENT</span>
                  <span className="font-mono text-caption text-kind-new">ACTIVE</span>
                </div>
                <dl className="px-4 py-2">
                  {statement.map((row) => (
                    <div
                      key={row.label}
                      className={`flex items-baseline justify-between gap-4 py-2 text-ui ${
                        row.total ? 'mt-1 border-t border-border pt-3 font-medium text-foreground' : ''
                      } ${row.strong ? 'font-medium text-foreground' : ''}`}
                    >
                      <dt className={row.strong || row.total ? '' : 'text-muted-foreground'}>{row.label}</dt>
                      <dd className="m-0 font-mono tabular-nums">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="px-4 pb-4 text-center text-caption text-faint">Estimates based on active performance. Results may vary.</p>
              </div>
            </div>
          </div>
        </FrameSection>

        <FrameSection id="faq" className="scroll-mt-16" inner="px-6 py-28 sm:px-10 md:py-36">
          <h2 className={`${h2} text-center`}>FAQ</h2>
          <div className="mx-auto mt-12 max-w-3xl">
            <GlassAccordion variant="tiles">
              {faq.map((item) => (
                <GlassAccordionItem key={item.q} value={item.q}>
                  <GlassAccordionTrigger>{item.q}</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p>{item.a}</p>
                  </GlassAccordionContent>
                </GlassAccordionItem>
              ))}
            </GlassAccordion>
          </div>
        </FrameSection>

        <FrameSection id="contact" className="scroll-mt-16" inner="p-2 sm:p-3">
          <div className="rounded-[28px] bg-[linear-gradient(to_bottom,var(--background),var(--muted)_420px)] px-6 pt-24 pb-14 sm:px-12 md:pt-32 md:pb-16">
            <div className="mx-auto flex max-w-[34rem] flex-col items-center gap-4 text-center">
              <h2 className={h2}>Start Hustling</h2>
              <p className="max-w-[46ch] text-lead text-pretty text-muted-foreground">Fill out the form or WhatsApp us. We reply fast.</p>
            </div>
            <form action="https://formspree.io/f/mojneebb" method="POST" id="contactForm" className="mx-auto mt-12 flex w-full max-w-md flex-col items-stretch gap-5">
              <GlassButton type="button" size="lg" material="tinted" className="w-full bg-neutral-900 text-white" onClick={openWhatsApp}>
                Message on WhatsApp
              </GlassButton>
              <p className="text-center text-caption tracking-[0.12em] text-faint uppercase">Or, have us reach out</p>
              <label className="flex flex-col gap-2 text-caption font-medium tracking-[0.04em] text-muted-foreground">
                Name
                <GlassInput name="name" required autoComplete="name" clearLabel="Clear name" className="w-full" />
              </label>
              <label className="flex flex-col gap-2 text-caption font-medium tracking-[0.04em] text-muted-foreground">
                WhatsApp / Phone
                <GlassInput name="phone" type="tel" required autoComplete="tel" clearLabel="Clear phone" className="w-full" />
              </label>
              <label className="flex flex-col gap-2 text-caption font-medium tracking-[0.04em] text-muted-foreground">
                Message
                <textarea
                  name="message"
                  required
                  className="min-h-32 w-full resize-y rounded-[20px] border border-black/10 bg-white/70 px-4 py-3 text-base text-neutral-900 shadow-sm backdrop-blur-md outline-none"
                />
              </label>
              <GlassButton type="submit" size="lg" material="tinted" className="w-full bg-neutral-900 text-white">
                Send
              </GlassButton>
            </form>
          </div>
        </FrameSection>
      </main>

      <footer className="w-full border-t border-rail">
        <div className={`${column} flex flex-col items-start gap-4 px-6 pt-14 pb-10 sm:px-10`}>
          <Rivets />
          <img src="./logo-nav.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
          <p className="max-w-[36ch] text-ui leading-relaxed text-muted-foreground">
            Use your eBay account to earn passive income with zero work on your part and no risk. We do all the work and
            split the profit 60/40.
          </p>
        </div>
        <div className="border-t border-rail">
          <div className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-caption text-faint sm:px-10`}>
            <Rivets />
            <p>
              &copy; 2026 Auto Hustle
              <br />
              Not affiliated with eBay Inc. or Amazon.com Inc.
              <br />
              Developed by: SevDev
              <br />
              Glass components from{' '}
              <a href="https://github.com/bilalgursen/liquid-glass" className="text-muted-foreground hover:text-foreground">
                Liquid Glass UI
              </a>{' '}
              by Bilal Abdullah Gürşen, MIT.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
