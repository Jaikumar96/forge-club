import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  Play,
  X,
} from 'lucide-react'
import { contact, navItems, plans } from '../data'

const TODAY = new Date().toISOString().split('T')[0]

const pageTitles = {
  '/': 'FORGE — Built For More',
  '/programs': 'Training Programs — FORGE Bengaluru',
  '/club': 'The Club — FORGE Bengaluru',
  '/coaches': 'Our Coaches — FORGE Bengaluru',
  '/membership': 'Membership — FORGE Bengaluru',
  '/contact': 'Contact & Free Trial — FORGE Bengaluru',
}

export function Brand() {
  return (
    <span className="brand-lockup">
      <span className="brand-mark" aria-hidden="true">F</span>
      <span className="brand-name">
        FORGE
        <small>Strength Club · India</small>
      </span>
    </span>
  )
}

export function Reveal({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || reduceMotion) return

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    })

    return () => controls.stop()
  }, [inView, reduceMotion, value])

  return (
    <span ref={ref}>
      {(reduceMotion && inView ? value : display).toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.title = pageTitles[pathname] || 'FORGE — Built For More'

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    const scrollToHash = () => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }

    scrollToHash()
    const timer = window.setTimeout(scrollToHash, 150)

    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}

function Header({ onBook }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/" aria-label="FORGE home" onClick={() => setMenuOpen(false)}>
          <Brand />
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink key={item.href} to={item.href} end={item.href === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button className="header-cta" type="button" onClick={() => onBook()}>
          Start free trial <ArrowUpRight size={17} />
        </button>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            key={pathname}
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            <span className="eyebrow eyebrow-light">Explore FORGE</span>
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: 25 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + index * 0.06 }}
              >
                <NavLink to={item.href} end={item.href === '/'} onClick={() => setMenuOpen(false)}>
                  <span>0{index + 1}</span>{item.label}<ArrowUpRight size={26} />
                </NavLink>
              </motion.div>
            ))}
            <button className="button button-primary" type="button" onClick={() => { setMenuOpen(false); onBook() }}>
              Start free trial <ArrowRight size={19} />
            </button>
            <p>{contact.addressLine1}<br />{contact.memberHours}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}

function Footer({ onBook }) {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/" aria-label="FORGE home"><Brand /></Link>
          <p>Built for the work.<br />Made for India’s strength community.</p>
          <div className="footer-socials" aria-label="Social channels">
            <span aria-hidden="true"><Camera size={18} /></span>
            <span aria-hidden="true"><Play size={18} fill="currentColor" /></span>
          </div>
        </div>

        <div className="footer-column">
          <span className="footer-label">Explore</span>
          {navItems.filter((item) => item.href !== '/').map((item) => (
            <Link key={item.href} to={item.href}>{item.label}</Link>
          ))}
        </div>

        <div className="footer-column">
          <span className="footer-label">Visit</span>
          <p><MapPin size={17} />{contact.addressLine1}<br />{contact.addressLine2}</p>
          <p><Clock3 size={17} />{contact.memberHours}<br />{contact.staffedHours}</p>
        </div>

        <div className="footer-column">
          <span className="footer-label">Get in touch</span>
          <a href={`mailto:${contact.email}`}><Mail size={17} />{contact.email}</a>
          <a href={`tel:${contact.phoneHref}`}><Phone size={17} />{contact.phone}</a>
          <button type="button" className="footer-trial" onClick={() => onBook()}>Book a free tour <ArrowUpRight size={17} /></button>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 FORGE Strength Club India</span>
        <span>Bengaluru born. Built different.</span>
        <Link to="/">Back to home <ArrowUpRight size={15} /></Link>
      </div>
    </footer>
  )
}

export function PageHero({ eyebrow, title, accent, description, image }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="page-hero">
      <img className="page-hero-image" src={image} alt="" />
      <div className="page-hero-shade" />
      <motion.div
        className="page-hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="eyebrow eyebrow-light">{eyebrow}</span>
        <h1>{title}<br /><span>{accent}</span></h1>
        <p>{description}</p>
      </motion.div>
      <span className="page-hero-location">Indiranagar · Bengaluru · India</span>
    </section>
  )
}

export function FinalCTA({ onBook }) {
  const reduceMotion = useReducedMotion()

  return (
    <section className="final-cta">
      <div className="cta-orbit cta-orbit-one" aria-hidden="true" />
      <div className="cta-orbit cta-orbit-two" aria-hidden="true" />
      <Reveal className="final-cta-content">
        <span className="eyebrow">Your next chapter starts here</span>
        <h2>YOUR FIRST<br />SESSION IS <em>ON US.</em></h2>
        <p>Seven days. Full access. Everything to lose but your excuses.</p>
        <motion.button
          className="button button-dark"
          type="button"
          onClick={() => onBook()}
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        >
          Start your free trial <ArrowUpRight size={21} />
        </motion.button>
      </Reveal>
    </section>
  )
}

function BookingModal({ open, onClose, selectedPlan }) {
  const [submitted, setSubmitted] = useState(false)
  const [plan, setPlan] = useState(selectedPlan || 'All Access')
  const panelRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    const focusTimer = window.setTimeout(() => panelRef.current?.querySelector('button')?.focus(), 80)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.clearTimeout(focusTimer)
    }
  }, [open, onClose])

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={panelRef}
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <button className="modal-close" type="button" onClick={onClose} aria-label="Close booking form">
              <X size={22} />
            </button>

            <div className="booking-visual">
              <img src={`${import.meta.env.BASE_URL}images/booking.jpg`} alt="Barbell training at FORGE Bengaluru" />
              <div className="booking-visual-copy">
                <span className="eyebrow eyebrow-light">Your first move</span>
                <h2>SHOW UP.<br />WE’LL HANDLE THE REST.</h2>
                <p>One session. Zero pressure. A whole new standard.</p>
              </div>
            </div>

            <div className="booking-content">
              <AnimatePresence mode="popLayout">
                {submitted ? (
                  <motion.div
                    className="booking-success"
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <span className="success-icon"><Check size={34} /></span>
                    <span className="eyebrow">You’re on the list</span>
                    <h2 id="booking-title">LET’S GET TO WORK.</h2>
                    <p>Your free trial request has been saved. Our Bengaluru team will call you within one working day.</p>
                    <button className="button button-dark" type="button" onClick={onClose}>
                      Back to FORGE <ArrowRight size={18} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -12 }}
                  >
                    <span className="eyebrow">7-day free trial</span>
                    <h2 id="booking-title">START YOUR FORGE.</h2>
                    <p className="booking-intro">Tell us a little about you and we’ll match you with the right coach in Bengaluru.</p>

                    <form className="booking-form" onSubmit={handleSubmit}>
                      <label>
                        Full name
                        <input type="text" name="name" placeholder="Your name" required autoComplete="name" />
                      </label>
                      <div className="form-row">
                        <label>
                          Mobile number
                          <input type="tel" name="phone" placeholder="+91 98765 43210" required autoComplete="tel" />
                        </label>
                        <label>
                          Email address
                          <input type="email" name="email" placeholder="you@example.com" required autoComplete="email" />
                        </label>
                      </div>
                      <div className="form-row">
                        <label>
                          Membership
                          <select name="plan" value={plan} onChange={(event) => setPlan(event.target.value)}>
                            {plans.map((item) => <option key={item.name}>{item.name}</option>)}
                          </select>
                        </label>
                        <label>
                          Preferred date
                          <input type="date" name="date" min={TODAY} required />
                        </label>
                      </div>
                      <label>
                        What’s your main goal?
                        <select name="goal" defaultValue="Build strength">
                          <option>Build strength</option>
                          <option>Improve conditioning</option>
                          <option>Lose body fat</option>
                          <option>Move better</option>
                          <option>Train for an event</option>
                        </select>
                      </label>
                      <button className="button button-dark booking-submit" type="submit">
                        Claim my free trial <ArrowUpRight size={19} />
                      </button>
                      <p className="form-note">No payment required. No long-term commitment.</p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function SiteLayout({ children, onBook, bookingOpen, selectedPlan, onCloseBooking }) {
  return (
    <div className="site-shell">
      <ScrollProgress />
      <Header onBook={onBook} />
      <ScrollToTop />
      <main id="top">{children}</main>
      <FinalCTA onBook={onBook} />
      <Footer onBook={onBook} />
      <BookingModal
        key={`${bookingOpen}-${selectedPlan}`}
        open={bookingOpen}
        onClose={onCloseBooking}
        selectedPlan={selectedPlan}
      />
    </div>
  )
}
