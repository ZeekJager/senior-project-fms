import { ArrowRight, DatabaseBackup, Lock, Minus, Plus, ScrollText, ShieldCheck, WifiOff } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { BrandMark } from '@/components/BrandMark'
import { byRole, features, footerColumns, nav, overview, roles, ruleLead, rules, shots, stats, trust } from './content'
import { Loader, shouldPlayLoader } from './Loader'
import { DigitRoll, isWide, LineReveal, prefersReducedMotion, Reveal, useInView, useScrollProgress } from './motion'
import './landing.css'

const TRUST_ICONS = [WifiOff, ShieldCheck, ScrollText, Lock, DatabaseBackup]

/** The public page at `/`: what FMS is, shown with the real app. Signed-in visitors never see it (AppRouter sends them to their portal). */
export function LandingPage() {
  const [motion] = useState(() => !prefersReducedMotion())
  const [loading, setLoading] = useState(shouldPlayLoader)
  const [revealed, setRevealed] = useState(!loading)
  const onReveal = useCallback(() => setRevealed(true), [])
  const onDone = useCallback(() => setLoading(false), [])

  useEffect(() => {
    const previous = document.title
    document.title = 'FleetWay: fleet operations, built around your day'
    return () => {
      document.title = previous
    }
  }, [])

  // While the loader covers the page it must not scroll.
  useEffect(() => {
    if (!loading) return
    const before = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = before
    }
  }, [loading])

  return (
    <div className="lp" data-motion={motion ? 'on' : 'off'}>
      {loading && <Loader onReveal={onReveal} onDone={onDone} />}
      <a href="#main" className="lp-skip focus-ring">
        Skip to content
      </a>
      <Hero play={revealed} />
      <main id="main">
        <Stats />
        <Overview />
        <Product />
        <Rules />
        <Roles />
        <Platform />
        <ByRole />
        <Closing />
      </main>
      <Footer />
    </div>
  )
}

function Hero({ play }: { play: boolean }) {
  return (
    <header className="lp-hero">
      <div className="lp-hero-glass" aria-hidden="true" />
      <nav className="lp-nav" aria-label="Main" data-play={play || undefined}>
        <Link to="/" className="lp-brand focus-ring" aria-label="FleetWay, home">
          <BrandMark size="sm" />
          <span>FleetWay</span>
        </Link>
        <ul className="lp-nav-links">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="focus-ring">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <Link to="/login" className="lp-btn lp-btn-coral lp-btn-sm focus-ring">
          Sign in
        </Link>
      </nav>

      <div className="lp-hero-copy">
        <h1 className="lp-h1">
          <LineReveal lines={['Fleet operations,', 'built around', 'your day.']} play={play} baseDelay={80} />
        </h1>
        <p className="lp-hero-sub lp-after" data-play={play || undefined} style={{ '--d': '520ms' } as CSSProperties}>
          One system for dispatch, drivers, repairs and fuel. It replaces paper job cards and scattered spreadsheets for Ethiopian transport operators, and it keeps working where the signal does not.
        </p>
        <div className="lp-hero-actions lp-after" data-play={play || undefined} style={{ '--d': '640ms' } as CSSProperties}>
          <Link to="/login" className="lp-btn lp-btn-coral focus-ring">
            Sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a href="#product" className="lp-btn lp-btn-quiet focus-ring">
            See how it works
          </a>
        </div>
      </div>

      <figure className="lp-hero-shot lp-after" data-play={play || undefined} style={{ '--d': '760ms' } as CSSProperties}>
        <img src={shots.map.src} width={shots.map.width} height={shots.map.height} alt={shots.map.alt} fetchPriority="high" loading="eager" decoding="sync" />
        <figcaption>The running app, with demo data</figcaption>
      </figure>
    </header>
  )
}

function Stats() {
  const [ref, seen] = useInView<HTMLDivElement>(0.4)
  return (
    <section className="lp-band" aria-label="The system in numbers">
      <p className="lp-band-lead">Built for Ethiopian transport operators such as SMTSE and ACBSE</p>
      <div ref={ref} className="lp-stats">
        {stats.map((s) => (
          <div key={s.label} className="lp-stat">
            <DigitRoll value={s.value} play={seen} className="lp-stat-figure" />
            <p>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Overview() {
  return (
    <section className="lp-overview" aria-labelledby="overview-h">
      <Reveal>
        <h2 id="overview-h" className="lp-h2 lp-on-coral lp-center">
          Everything your fleet needs. <span className="lp-dim">Nothing it doesn&rsquo;t.</span>
        </h2>
      </Reveal>
      <div className="lp-cards">
        {overview.map((card, i) => (
          <Reveal key={card.title} delay={i * 110} className="lp-card">
            <div className="lp-card-shot">
              <img src={card.shot.src} width={card.shot.width} height={card.shot.height} alt={card.shot.alt} loading="lazy" decoding="async" style={{ '--i': i } as CSSProperties} />
            </div>
            <div className="lp-card-text">
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="lp-overview-note">Every picture on this page is a capture of the running app, with demo data.</p>
    </section>
  )
}

/** The pinned list: on a wide screen the picture stays put while the page scrolls through the features. Tabs work everywhere. */
function Product() {
  const [active, setActive] = useState(0)
  const ref = useScrollProgress<HTMLElement>(
    useCallback((p: number) => {
      if (!isWide()) return
      setActive(Math.min(features.length - 1, Math.floor(p * features.length)))
    }, []),
  )

  function choose(index: number) {
    setActive(index)
    const node = ref.current
    if (!node || !isWide()) return
    const span = node.offsetHeight - window.innerHeight
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (span * (index + 0.5)) / features.length, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const current = features[active]
  return (
    <section id="product" ref={ref} className="lp-product" style={{ '--n': features.length } as CSSProperties} aria-labelledby="product-h">
      <div className="lp-product-pin">
        <div className="lp-product-list">
          <h2 id="product-h" className="lp-h2">
            Operations that keep up.
          </h2>
          <div role="tablist" aria-label="Product areas" className="lp-tabs">
            {features.map((f, i) => (
              <div key={f.id} className="lp-tab" data-active={i === active || undefined}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${f.id}`}
                  aria-selected={i === active}
                  aria-controls="product-panel"
                  tabIndex={i === active ? 0 : -1}
                  className="lp-tab-button focus-ring"
                  onClick={() => choose(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') choose((i + 1) % features.length)
                    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') choose((i - 1 + features.length) % features.length)
                  }}
                >
                  {f.label}
                </button>
                <div className="lp-tab-body" aria-hidden={i !== active}>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div id="product-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className="lp-product-visual">
          {features.map((f, i) => (
            <div key={f.id} className={f.phone ? 'lp-visual lp-visual-phone' : 'lp-visual'} data-active={i === active || undefined} aria-hidden={i !== active}>
              {f.phone ? (
                <div className="lp-phone">
                  <img src={f.shot.src} width={f.shot.width} height={f.shot.height} alt={i === active ? f.shot.alt : ''} loading="lazy" decoding="async" />
                </div>
              ) : (
                <img src={f.shot.src} width={f.shot.width} height={f.shot.height} alt={i === active ? f.shot.alt : ''} loading="lazy" decoding="async" />
              )}
            </div>
          ))}
          <p className="lp-caption">Captured from the running app, with demo data.</p>
        </div>
      </div>
    </section>
  )
}

/** The dark section: a stack of rule cards fans out as it scrolls, and the list on the left follows. */
function Rules() {
  const [lit, setLit] = useState(0)
  const ref = useScrollProgress<HTMLElement>(useCallback((p: number) => setLit(Math.min(rules.length - 1, Math.floor(p * rules.length))), []))
  return (
    <section id="rules" ref={ref} className="lp-rules" style={{ '--n': rules.length } as CSSProperties} aria-labelledby="rules-h">
      <div className="lp-rules-pin">
        <div className="lp-rules-copy">
          <h2 id="rules-h" className="lp-h2 lp-on-dark">
            Your fleet. Your rules.
          </h2>
          <p className="lp-lede">The server enforces them, so the app cannot get around them.</p>
          <ul className="lp-rule-lead">
            {ruleLead.map((r, i) => (
              <li key={r.title} data-on={i === Math.min(2, Math.floor((lit / rules.length) * 3)) || undefined}>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <ol className="lp-fan" aria-label="The rules the server enforces">
          {rules.map((r, i) => (
            <li key={r.title} className="lp-fan-card" data-on={i === lit || undefined} style={{ '--i': i, '--k': rules.length - 1 - i, '--x': i > lit ? 1 : 0 } as CSSProperties}>
              <div className="lp-fan-head">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                <h3>{r.title}</h3>
              </div>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Roles() {
  return (
    <section id="roles" className="lp-roles" aria-labelledby="roles-h">
      <Reveal>
        <h2 id="roles-h" className="lp-h2 lp-center">
          Built for everyone in the yard.
        </h2>
        <p className="lp-lede lp-center">Nine roles. Each one opens only the screens its job needs.</p>
      </Reveal>
      <div className="lp-orbit" role="list" aria-label="The nine roles">
        <div className="lp-orbit-core" aria-hidden="true">
          <BrandMark />
        </div>
        <div className="lp-orbit-ring">
          {roles.map((r, i) => (
            <span key={r} role="listitem" className="lp-chip" style={{ '--a': `${(360 / roles.length) * i}deg` } as CSSProperties}>
              <span>{r}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Platform() {
  return (
    <section id="platform" className="lp-platform" aria-labelledby="platform-h">
      <Reveal>
        <h2 id="platform-h" className="lp-h2">
          Made for a working day, not a demo.
        </h2>
      </Reveal>
      <ul className="lp-trust">
        {trust.map((t, i) => {
          const Icon = TRUST_ICONS[i]
          return (
            <Reveal key={t.title} as="li" delay={i * 70}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}

function ByRole() {
  const [open, setOpen] = useState<number | null>(0)
  const group = useRef<HTMLDivElement>(null)
  return (
    <section className="lp-byrole" aria-labelledby="byrole-h">
      <Reveal>
        <h2 id="byrole-h" className="lp-h2">
          One system. Every role gets its own day.
        </h2>
      </Reveal>
      <div ref={group} className="lp-acc">
        {byRole.map((r, i) => {
          const isOpen = open === i
          return (
            <div key={r.role} className="lp-acc-row" data-open={isOpen || undefined}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`acc-${i}`} id={`acc-h-${i}`} className="lp-acc-button focus-ring" onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{r.role}</span>
                  {isOpen ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                </button>
              </h3>
              <div id={`acc-${i}`} role="region" aria-labelledby={`acc-h-${i}`} className="lp-acc-panel">
                <div>
                  <p>{r.body}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Closing() {
  return (
    <section className="lp-closing" aria-labelledby="closing-h">
      <Reveal>
        <h2 id="closing-h" className="lp-h2 lp-on-dark lp-center">
          Ready to run your fleet from one place?
        </h2>
        <p className="lp-center">
          <Link to="/login" className="lp-btn lp-btn-coral focus-ring">
            Sign in <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-footer-top">
        <div>
          <div className="lp-brand lp-brand-dark">
            <BrandMark size="sm" />
            <span>FleetWay</span>
          </div>
          <p className="lp-footer-tag">Every trip, on the record.</p>
        </div>
        <nav aria-label="Footer" className="lp-footer-cols">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="focus-ring">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="lp-footer-bottom">
        <p>&copy; 2026 FleetWay</p>
        <Link to="/login" className="focus-ring">
          Sign in
        </Link>
      </div>
    </footer>
  )
}
