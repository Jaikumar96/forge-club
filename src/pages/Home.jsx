import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Star, Zap } from 'lucide-react'
import { coaches, programs, stats, testimonials } from '../data'
import { Counter, Reveal } from '../components/SiteChrome'

export default function HomePage({ onBook }) {
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroY = useTransform(heroProgress, [0, 1], [0, 130])
  const currentTestimonial = testimonials[testimonialIndex]

  const changeTestimonial = (direction) => {
    setTestimonialIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <>
      <section className="hero" ref={heroRef}>
        <div className="hero-grid" aria-hidden="true" />
        <motion.div
          className="hero-media"
          style={{ y: reduceMotion ? 0 : heroY }}
          initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.15, ease: [0.76, 0, 0.24, 1] }}
        >
          <img src={`${import.meta.env.BASE_URL}images/hero.jpg`} alt="Athlete preparing for a heavy barbell lift at FORGE" />
          <div className="hero-media-overlay" />
        </motion.div>

        <div className="hero-content">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
          >
            <span className="pulse-dot" />
            Strength · Conditioning · Community
          </motion.div>

          <h1>
            <motion.span
              initial={reduceMotion ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.4, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >BUILT</motion.span>
            <motion.span
              className="hero-line-two"
              initial={reduceMotion ? false : { y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.52, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            >FOR <em>MORE.</em></motion.span>
          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.7 }}
          >
            Expert coaching. Purposeful programming. A Bengaluru community that expects more from you—and gives more back.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.7 }}
          >
            <motion.button
              className="button button-primary"
              type="button"
              onClick={() => onBook()}
              whileHover={reduceMotion ? undefined : { scale: 1.035 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            >
              Start your free trial <ArrowUpRight size={20} />
            </motion.button>
            <Link className="button button-ghost" to="/programs">
              Explore programs <ArrowDown size={19} />
            </Link>
          </motion.div>

          <motion.div
            className="hero-proof"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.7 }}
          >
            <div className="avatar-stack" aria-hidden="true">
              <img src={`${import.meta.env.BASE_URL}images/avatar-1.jpg`} alt="" />
              <img src={`${import.meta.env.BASE_URL}images/avatar-2.jpg`} alt="" />
              <img src={`${import.meta.env.BASE_URL}images/avatar-3.jpg`} alt="" />
            </div>
            <div>
              <span className="proof-stars">★★★★★</span>
              <p>Trusted by 1,800+ members</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-rating-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.05, duration: 0.7 }}
        >
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="rating-number">4.9<span>/5</span></span>
            <span className="rating-label">Google rating<br />from 320+ reviews</span>
            <span className="rating-stars">★★★★★</span>
          </motion.div>
        </motion.div>

        <span className="hero-side-label">Est. 2018 — Bengaluru, India</span>
        <a className="scroll-cue" href="#programs-preview">
          <span>Scroll to explore</span><ArrowDown size={18} />
        </a>
      </section>

      <div className="ticker" aria-hidden="true">
        <motion.div
          className="ticker-track"
          animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
        >
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              {['NO EXCUSES', 'JUST PROGRESS', 'SHOW UP', 'GET STRONGER', 'FORGE TOGETHER'].map((item) => (
                <span key={`${copy}-${item}`}>{item}<Zap size={22} fill="currentColor" /></span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      <section className="stats-strip" aria-label="Club statistics">
        {stats.map((stat, index) => (
          <Reveal className="stat-item" key={stat.label} delay={index * 0.08}>
            <strong><Counter value={stat.value} suffix={stat.suffix} /></strong>
            <span>{stat.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="programs section-pad" id="programs-preview">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">What we do</span>
            <h2>TRAIN WITH<br /><span>PURPOSE.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>No random workouts. Every session is designed to move you forward, with coaching that meets you where you are.</p>
            <Link className="text-link" to="/programs">View all programs <ArrowUpRight size={18} /></Link>
          </Reveal>
        </div>

        <div className="program-preview-grid">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <Reveal className="program-preview-card" key={program.id} delay={index * 0.1}>
                <Link to={`/programs#${program.id}`} aria-label={`Explore ${program.name}`}>
                  <img src={program.image} alt={program.alt} />
                  <div className="program-preview-shade" />
                  <span className="program-preview-number">{program.number}</span>
                  <span className="program-preview-icon"><Icon size={22} /></span>
                  <div className="program-preview-copy">
                    <span>{program.category}</span>
                    <h3>{program.name}</h3>
                    <p>{program.description}</p>
                    <div className="program-preview-bottom">
                      <small><Clock3 size={14} /> {program.duration}</small>
                      <span><ArrowUpRight size={21} /></span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="club section-pad">
        <div className="club-grid">
          <Reveal className="club-image-wrap">
            <img className="club-image" src={`${import.meta.env.BASE_URL}images/club-floor.jpg`} alt="FORGE Bengaluru strength club floor" />
            <div className="club-image-shade" />
            <motion.div
              className="access-card"
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="access-dot" />
              <div><strong>24/7</strong><span>Member access</span></div>
              <ArrowUpRight size={22} />
            </motion.div>
            <span className="club-image-label">The floor is yours.</span>
          </Reveal>

          <Reveal className="club-copy" delay={0.12}>
            <span className="eyebrow eyebrow-light">The FORGE difference</span>
            <h2>MORE THAN<br />A <span>GYM.</span></h2>
            <p className="club-lead">A place that meets you where you are—and refuses to leave you there.</p>
            <p>Great training is equal parts science, sweat, and support. Our Bengaluru coaches build the plan, the floor brings the energy, and you bring the work.</p>
            <div className="club-benefits">
              <div><span><ArrowRight size={16} /></span><p><strong>Coaching, not guesswork</strong>Every session led by certified experts.</p></div>
              <div><span><ArrowRight size={16} /></span><p><strong>Progress you can see</strong>Monthly check-ins and real benchmarks.</p></div>
              <div><span><ArrowRight size={16} /></span><p><strong>People in your corner</strong>A community that keeps you accountable.</p></div>
              <div><span><ArrowRight size={16} /></span><p><strong>Built around your life</strong>Early birds, night owls, and every schedule between.</p></div>
            </div>
            <Link className="button button-outline-light" to="/club">Explore the club <ArrowRight size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="coaches section-pad">
        <div className="section-heading coaches-heading">
          <Reveal>
            <span className="eyebrow">The people in your corner</span>
            <h2>REAL COACHES.<br /><span>REAL SUPPORT.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>Our coaches learn your goals, your history, and what makes you tick. Then they build the plan around you.</p>
            <Link className="text-link" to="/coaches">Meet the full team <ArrowUpRight size={18} /></Link>
          </Reveal>
        </div>

        <div className="coach-grid">
          {coaches.slice(0, 2).map((coach, index) => (
            <Reveal className="coach-card" key={coach.name} delay={index * 0.12}>
              <img src={coach.image} alt={coach.alt} />
              <div className="coach-shade" />
              <span className="coach-index">0{index + 1}</span>
              <div className="coach-card-copy">
                <span className="coach-role">{coach.role}</span>
                <h3>{coach.name}</h3>
                <p>{coach.quote}</p>
                <div className="coach-card-bottom">
                  <span>{coach.credential}</span>
                  <Link to="/coaches" aria-label={`Meet ${coach.name}`}><ArrowUpRight size={22} /></Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="home-membership section-pad">
        <Reveal className="home-membership-heading">
          <span className="eyebrow eyebrow-light">Membership made simple</span>
          <h2>YOUR GOALS.<br /><span>YOUR PLAN.</span></h2>
          <p>Flexible memberships, transparent pricing, and a 7-day free trial on every plan.</p>
          <Link className="button button-primary" to="/membership">Compare memberships <ArrowRight size={18} /></Link>
        </Reveal>
        <div className="home-membership-card">
          <span className="eyebrow eyebrow-light">Starting from</span>
          <strong><small>₹</small>1,499<span>/ month</span></strong>
          <p>Full gym access. No enrollment fee.<br />UPI, cards, and net banking accepted.</p>
          <button className="text-link text-link-light" type="button" onClick={() => onBook('Open Gym')}>
            Start with Open Gym <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <section className="testimonials section-pad" aria-label="Member stories">
        <div className="testimonial-grid">
          <Reveal className="testimonial-title">
            <span className="eyebrow">Member stories</span>
            <h2>THE WORK<br /><span>SPEAKS.</span></h2>
            <div className="testimonial-controls">
              <button type="button" onClick={() => changeTestimonial(-1)} aria-label="Previous review"><ChevronLeft size={23} /></button>
              <button type="button" onClick={() => changeTestimonial(1)} aria-label="Next review"><ChevronRight size={23} /></button>
            </div>
          </Reveal>

          <Reveal className="testimonial-stage" delay={0.1}>
            <span className="quote-mark" aria-hidden="true">“</span>
            <AnimatePresenceContent testimonial={currentTestimonial} index={testimonialIndex} reduceMotion={reduceMotion} />
            <div className="testimonial-dots" aria-label="Choose review">
              {testimonials.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={index === testimonialIndex ? 'active' : ''}
                  onClick={() => setTestimonialIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-pressed={index === testimonialIndex}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function AnimatePresenceContent({ testimonial, index, reduceMotion }) {
  return (
    <motion.div
      className="testimonial-slide"
      key={index}
      initial={reduceMotion ? false : { opacity: 0, x: 35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="testimonial-stars" aria-label="5 out of 5 stars">
        {[0, 1, 2, 3, 4].map((star) => <Star key={star} size={18} fill="currentColor" />)}
      </div>
      <blockquote>“{testimonial.quote}”</blockquote>
      <div className="testimonial-person">
        <img src={testimonial.image} alt="" />
        <div><strong>{testimonial.name}</strong><span>{testimonial.detail}</span></div>
      </div>
      <div className="testimonial-result"><Zap size={17} fill="currentColor" />{testimonial.result}</div>
    </motion.div>
  )
}
