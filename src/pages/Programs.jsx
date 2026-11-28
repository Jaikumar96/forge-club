import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Clock3, Play } from 'lucide-react'
import { programs, schedule } from '../data'
import { PageHero, Reveal } from '../components/SiteChrome'

export default function ProgramsPage({ onBook }) {
  return (
    <>
      <PageHero
        eyebrow="Training programs"
        title="BUILT TO MOVE"
        accent="YOU FORWARD."
        description="Strength, conditioning, and recovery—coached with intention and scaled to meet you where you are."
        image={`${import.meta.env.BASE_URL}images/programs-hero.jpg`}
      />

      <section className="section-pad programs-page">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">Choose your focus</span>
            <h2>THREE WAYS<br /><span>TO GET STRONGER.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>Every program includes a coach-led warm-up, clear progressions, and a cool-down that prepares you for the next session.</p>
          </Reveal>
        </div>

        <div className="program-detail-grid">
          {programs.map((program, index) => {
            const Icon = program.icon
            return (
              <Reveal className="program-detail-card" key={program.id} delay={index * 0.08}>
                <div className="program-detail-image" id={program.id}>
                  <img src={program.image} alt={program.alt} />
                  <div className="program-detail-shade" />
                  <span className="program-detail-number">{program.number}</span>
                  <button className="round-play" type="button" onClick={() => onBook()} aria-label={`Try ${program.name}`}>
                    <Play size={20} fill="currentColor" />
                  </button>
                  <div className="program-detail-title">
                    <span><Icon size={17} /> {program.category}</span>
                    <h3>{program.name}</h3>
                  </div>
                </div>
                <div className="program-detail-copy">
                  <div className="program-meta"><span><Clock3 size={15} /> {program.duration}</span><span>{program.level}</span></div>
                  <p>{program.longDescription}</p>
                  <ul>
                    {program.highlights.map((highlight) => <li key={highlight}><Check size={16} />{highlight}</li>)}
                  </ul>
                  <button className="text-link" type="button" onClick={() => onBook()}>Try this program <ArrowUpRight size={18} /></button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      <section className="schedule-section section-pad">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow eyebrow-light">Weekly class schedule</span>
            <h2>MAKE TIME.<br /><span>MAKE PROGRESS.</span></h2>
          </Reveal>
          <Reveal className="section-heading-copy" delay={0.1}>
            <p>Morning, evening, and weekend sessions. Book through the FORGE member app or at the front desk.</p>
          </Reveal>
        </div>

        <Reveal className="schedule-table-wrap">
          <table className="schedule-table">
            <thead>
              <tr><th>Time</th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thu</th><th>Fri</th><th>Sat</th></tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.time}>
                  <th>{row.time}</th>
                  <td>{row.monday}</td><td>{row.tuesday}</td><td>{row.wednesday}</td><td>{row.thursday}</td><td>{row.friday}</td><td>{row.saturday}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
        <p className="schedule-note">Sunday: open gym 7am–2pm · Recovery Studio 9am · Schedule may change on public holidays.</p>
      </section>

      <section className="program-approach section-pad">
        <div className="section-heading">
          <Reveal>
            <span className="eyebrow">The FORGE method</span>
            <h2>SIMPLE.<br /><span>NOT EASY.</span></h2>
          </Reveal>
        </div>
        <div className="approach-grid">
          {[
            ['01', 'Assess', 'Start with a movement screen and an honest conversation about your goals, schedule, and training history.'],
            ['02', 'Build', 'Follow a progressive plan with clear benchmarks, coach feedback, and adjustments that fit your life.'],
            ['03', 'Progress', 'Review the data, celebrate the wins, and set the next target. Then do the work again.'],
          ].map(([number, title, text], index) => (
            <Reveal className="approach-card" key={title} delay={index * 0.1}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </Reveal>
          ))}
        </div>
        <Link className="button button-dark" to="/membership">Find your membership <ArrowRight size={18} /></Link>
      </section>
    </>
  )
}
