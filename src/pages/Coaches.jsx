import { ArrowRight, ArrowUpRight, Check, Target } from 'lucide-react'
import { coaches } from '../data'
import { PageHero, Reveal } from '../components/SiteChrome'

export default function CoachesPage({ onBook }) {
  return (
    <>
      <PageHero
        eyebrow="Meet the team"
        title="REAL COACHES."
        accent="REAL SUPPORT."
        description="Certified experts, thoughtful programming, and coaches who learn your name before they learn your numbers."
        image={`${import.meta.env.BASE_URL}images/coaches-hero.jpg`}
      />

      <section className="coaches-page section-pad">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Your corner, covered</span>
            <h2>COACHES WHO<br /><span>SEE THE WHOLE YOU.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>Technique, confidence, consistency, and recovery. Our team brings the right expertise to every stage of your training.</p>
          </Reveal>
        </div>

        <div className="coach-page-grid">
          {coaches.map((coach, index) => (
            <Reveal className="coach-page-card" key={coach.name} delay={index * 0.08}>
              <div className="coach-page-image">
                <img src={coach.image} alt={coach.alt} />
                <div className="coach-shade" />
                <span className="coach-index">0{index + 1}</span>
                <div className="coach-page-image-copy"><span>{coach.role}</span><h3>{coach.name}</h3></div>
              </div>
              <div className="coach-page-copy">
                <p className="coach-quote">“{coach.quote}”</p>
                <span className="coach-credential">{coach.credential}</span>
                <p>{coach.specialty}</p>
                <button className="text-link" type="button" onClick={() => onBook('Performance')}>Train with {coach.name.split(' ')[0]} <ArrowUpRight size={18} /></button>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="coaching-standard section-pad">
        <div className="coaching-standard-grid">
          <Reveal>
            <span className="eyebrow eyebrow-light">The FORGE coaching standard</span>
            <h2>NO EGOS.<br /><span>JUST EXPERTISE.</span></h2>
            <p>Good coaching is not about shouting the loudest. It is about noticing the small things, explaining the why, and giving you a plan you can actually follow.</p>
          </Reveal>
          <div className="coaching-points">
            {[
              'Every coach holds a recognised strength or conditioning certification.',
              'New members receive a movement screen and a personalised starting point.',
              'Coaches continue their education every quarter and share it across the team.',
              'Feedback is specific, respectful, and focused on long-term progress.',
            ].map((point, index) => (
              <Reveal className="coaching-point" key={point} delay={index * 0.06}><span><Check size={17} /></span><p>{point}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="personal-training section-pad">
        <Reveal className="personal-training-card">
          <span className="personal-icon"><Target size={32} /></span>
          <div><span className="eyebrow">One-to-one coaching</span><h2>YOUR GOAL.<br />A PLAN BUILT AROUND IT.</h2></div>
          <p>Personal training is available with every membership. Performance includes two sessions each month.</p>
          <button className="button button-dark" type="button" onClick={() => onBook('Performance')}>Ask about personal training <ArrowRight size={18} /></button>
        </Reveal>
      </section>
    </>
  )
}
