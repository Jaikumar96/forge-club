import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Check, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '../data'
import { PageHero, Reveal } from '../components/SiteChrome'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact & free trial"
        title="LET’S TALK."
        accent="COME TRAIN."
        description="Visit our Indiranagar club, speak with a coach, or claim your 7-day free trial. Your first step starts here."
        image={`${import.meta.env.BASE_URL}images/contact-hero.jpg`}
      />

      <section className="contact-section section-pad">
        <div className="contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow">FORGE Bengaluru</span>
            <h2>FIND YOUR<br /><span>NEW TRAINING GROUND.</span></h2>
            <p>We’re on 100 Feet Road in Indiranagar, easy to reach from across Bengaluru.</p>

            <div className="contact-cards">
              <a href={`https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru`} target="_blank" rel="noreferrer">
                <span><MapPin size={21} /></span><div><strong>Visit us</strong><p>{contact.addressLine1}<br />{contact.addressLine2}</p></div><ArrowUpRight size={18} />
              </a>
              <a href={`tel:${contact.phoneHref}`}>
                <span><Phone size={21} /></span><div><strong>Call us</strong><p>{contact.phone}</p></div><ArrowUpRight size={18} />
              </a>
              <a href={`mailto:${contact.email}`}>
                <span><Mail size={21} /></span><div><strong>Email us</strong><p>{contact.email}</p></div><ArrowUpRight size={18} />
              </a>
              <div>
                <span><Clock3 size={21} /></span><div><strong>Opening hours</strong><p>{contact.memberHours}<br />{contact.staffedHours}</p></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="contact-form-card" delay={0.1}>
            <AnimatePresence mode="popLayout" initial={false}>
              {submitted ? (
                <motion.div className="contact-success" key="success" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <span className="success-icon"><Check size={34} /></span>
                  <span className="eyebrow">Message received</span>
                  <h2>WE’LL BE IN TOUCH.</h2>
                  <p>Your request has been saved. A FORGE Bengaluru coach will call you within one working day.</p>
                  <button className="button button-dark" type="button" onClick={() => setSubmitted(false)}>Send another message <ArrowRight size={18} /></button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <span className="eyebrow">Claim your free trial</span>
                  <h2>START YOUR FORGE.</h2>
                  <p className="booking-intro">Fill this in and our team will help you choose the right first session.</p>
                  <form className="booking-form contact-form" onSubmit={handleSubmit}>
                    <label>Full name<input type="text" name="name" placeholder="Your name" required autoComplete="name" /></label>
                    <div className="form-row">
                      <label>Mobile number<input type="tel" name="phone" placeholder="+91 98765 43210" required autoComplete="tel" /></label>
                      <label>Email address<input type="email" name="email" placeholder="you@example.com" required autoComplete="email" /></label>
                    </div>
                    <label>
                      I’m interested in
                      <select name="interest" defaultValue="7-day free trial">
                        <option>7-day free trial</option>
                        <option>Club tour</option>
                        <option>Personal training</option>
                        <option>Corporate membership</option>
                        <option>Something else</option>
                      </select>
                    </label>
                    <label>Message<textarea name="message" rows="4" placeholder="Tell us about your goals or ask us a question" /></label>
                    <button className="button button-dark booking-submit" type="submit">Send my request <ArrowUpRight size={19} /></button>
                    <p className="form-note">By submitting, you agree to be contacted about your enquiry.</p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      <section className="contact-location section-pad">
        <div className="contact-location-grid">
          <Reveal className="club-location-card">
            <div className="location-grid" aria-hidden="true" />
            <span className="location-pin"><MapPin size={30} /></span>
            <div><strong>FORGE Indiranagar</strong><span>100 Feet Road · Bengaluru</span></div>
            <a className="text-link text-link-light" href={`https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru`} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={18} /></a>
          </Reveal>
          <Reveal className="visit-notes" delay={0.1}>
            <span className="eyebrow eyebrow-light">Before you visit</span>
            <h2>FIRST TIME?<br /><span>YOU’RE IN GOOD HANDS.</span></h2>
            <ul>
              <li><Check size={17} />Bring training shoes, a water bottle, and a towel.</li>
              <li><Check size={17} />Arrive 10 minutes early for your coach-led introduction.</li>
              <li><Check size={17} />Lockers, showers, and changing rooms are available.</li>
              <li><Check size={17} />Women-only coaching windows run weekdays, 10am–12pm.</li>
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
