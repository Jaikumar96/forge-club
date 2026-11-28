import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react'
import { facilities, stats } from '../data'
import { Counter, PageHero, Reveal } from '../components/SiteChrome'

export default function ClubPage({ onBook }) {
  return (
    <>
      <PageHero
        eyebrow="The FORGE club"
        title="MORE THAN"
        accent="A GYM."
        description="A Bengaluru training home built around expert coaching, intentional spaces, and people who show up for each other."
        image={`${import.meta.env.BASE_URL}images/club-hero.jpg`}
      />

      <section className="club section-pad">
        <div className="club-grid">
          <Reveal className="club-image-wrap">
            <img className="club-image" src={`${import.meta.env.BASE_URL}images/club-interior.jpg`} alt="Conditioning zone at FORGE Bengaluru" />
            <div className="club-image-shade" />
            <div className="access-card">
              <span className="access-dot" />
              <div><strong>24/7</strong><span>Member access</span></div>
              <ArrowUpRight size={22} />
            </div>
            <span className="club-image-label">The floor is yours.</span>
          </Reveal>

          <Reveal className="club-copy" delay={0.12}>
            <span className="eyebrow eyebrow-light">Our story</span>
            <h2>BUILT IN INDIA.<br /><span>BUILT FOR YOU.</span></h2>
            <p className="club-lead">FORGE started with a simple idea: world-class training should feel personal, practical, and built for real life.</p>
            <p>Since 2018, our Indiranagar club has grown into a community of students, professionals, parents, athletes, and first-time lifters. Different goals. Same standard.</p>
            <div className="club-benefits">
              <div><span><Check size={17} /></span><p><strong>Expert-led coaching</strong>Certified coaches on the floor throughout staffed hours.</p></div>
              <div><span><Check size={17} /></span><p><strong>Inclusive by design</strong>Women-only coaching windows and scalable programming.</p></div>
              <div><span><Check size={17} /></span><p><strong>Clean and considered</strong>Well-maintained equipment, changing rooms, and recovery spaces.</p></div>
              <div><span><Check size={17} /></span><p><strong>Easy to reach</strong>Central Bengaluru location with UPI, card, and cash-free payments.</p></div>
            </div>
            <Link className="button button-outline-light" to="/contact">Visit the club <ArrowRight size={18} /></Link>
          </Reveal>
        </div>
      </section>

      <section className="stats-strip" aria-label="Club statistics">
        {stats.map((stat, index) => (
          <Reveal className="stat-item" key={stat.label} delay={index * 0.08}>
            <strong><Counter value={stat.value} suffix={stat.suffix} /></strong>
            <span>{stat.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="facilities section-pad">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">The space</span>
            <h2>EVERY DETAIL.<br /><span>ON PURPOSE.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>From the platform under your feet to the coach in your corner, every part of the club is designed to help you do better work.</p>
          </Reveal>
        </div>

        <div className="facility-grid">
          {facilities.map((facility, index) => {
            const Icon = facility.icon
            return (
              <Reveal className="facility-card" key={facility.title} delay={index * 0.06}>
                <span><Icon size={25} /></span>
                <h3>{facility.title}</h3>
                <p>{facility.text}</p>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="club-values section-pad">
        <div className="club-values-grid">
          <Reveal>
            <span className="eyebrow eyebrow-light">Find us in Bengaluru</span>
            <h2>YOUR NEW<br /><span>TRAINING GROUND.</span></h2>
            <p>100 Feet Road, Indiranagar<br />Bengaluru, Karnataka 560038</p>
            <div className="club-values-hours"><strong>Member access</strong><span>24 hours, every day</span><strong>Staffed hours</strong><span>5:30am–10:30pm</span></div>
            <Link className="button button-primary" to="/contact">Plan your visit <ArrowRight size={18} /></Link>
          </Reveal>
          <Reveal className="club-location-card" delay={0.1}>
            <div className="location-grid" aria-hidden="true" />
            <span className="location-pin"><MapPin size={30} /></span>
            <div><strong>FORGE Indiranagar</strong><span>100 Feet Road · Bengaluru</span></div>
            <button className="text-link text-link-light" type="button" onClick={() => onBook()}>Book a free tour <ArrowUpRight size={18} /></button>
          </Reveal>
        </div>
      </section>
    </>
  )
}
