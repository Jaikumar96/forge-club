import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Check, ChevronDown, CreditCard, ShieldCheck, Smartphone } from 'lucide-react'
import { faqs, formatINR, plans } from '../data'
import { PageHero, Reveal } from '../components/SiteChrome'

export default function MembershipPage({ onBook }) {
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <>
      <PageHero
        eyebrow="Membership"
        title="INVEST IN"
        accent="YOURSELF."
        description="Flexible plans, transparent pricing, and a 7-day free trial on every membership. No enrollment fee. No hidden costs."
        image={`${import.meta.env.BASE_URL}images/membership-hero.jpg`}
      />

      <section className="membership section-pad membership-page">
        <div className="membership-heading">
          <Reveal>
            <span className="eyebrow eyebrow-light">Choose your plan</span>
            <h2>YOUR GOALS.<br /><span>YOUR MEMBERSHIP.</span></h2>
          </Reveal>
          <Reveal className="membership-heading-right" delay={0.1}>
            <p>All prices include GST.<br />Pay through UPI, card, or net banking.</p>
            <div className="billing-toggle" aria-label="Billing period">
              {!annual && <motion.span className="billing-active" layoutId="billing-highlight" />}
              <button type="button" className={!annual ? 'active' : ''} aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
              <button type="button" className={annual ? 'active' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>Annual <small>Save up to 20%</small></button>
            </div>
          </Reveal>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <Reveal className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name} delay={index * 0.08}>
              {plan.featured && <span className="popular-tag">Most popular</span>}
              <span className="plan-name">{plan.name}</span>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-price">
                <span className="currency">₹</span>
                <AnimatePresence mode="popLayout">
                  <motion.strong
                    key={annual ? 'annual' : 'monthly'}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >{formatINR(annual ? plan.annual : plan.monthly)}</motion.strong>
                </AnimatePresence>
                <span className="price-period">/ month</span>
              </div>
              <span className="billing-note">{annual ? `Billed annually at ₹${formatINR(plan.annual * 12)}` : 'Billed monthly. Cancel anytime.'}</span>
              <div className="plan-divider" />
              <ul>
                {plan.features.map((feature) => <li key={feature}><Check size={17} />{feature}</li>)}
              </ul>
              <button className={`button ${plan.featured ? 'button-dark' : 'button-outline-light'}`} type="button" onClick={() => onBook(plan.name)}>
                Choose {plan.name} <ArrowUpRight size={18} />
              </button>
            </Reveal>
          ))}
        </div>
        <p className="membership-footnote">Every plan includes a 7-day free trial. Because the first step should be on us.</p>
      </section>

      <section className="membership-includes section-pad">
        <div className="section-heading">
          <Reveal><span className="eyebrow">Always included</span><h2>NO SURPRISES.<br /><span>JUST GOOD TRAINING.</span></h2></Reveal>
        </div>
        <div className="includes-grid">
          {[
            { icon: ShieldCheck, title: 'Certified coaching', text: 'Qualified coaches on the floor and a movement screen before you begin.' },
            { icon: Smartphone, title: 'Easy booking', text: 'Book classes, track visits, and manage your membership through the member app.' },
            { icon: CreditCard, title: 'India-friendly payments', text: 'UPI, cards, net banking, and bank transfer for annual plans.' },
          ].map((item, index) => {
            const Icon = item.icon
            return <Reveal className="include-card" key={item.title} delay={index * 0.08}><span><Icon size={25} /></span><h3>{item.title}</h3><p>{item.text}</p></Reveal>
          })}
        </div>
      </section>

      <section className="faq-section section-pad">
        <div className="faq-grid">
          <Reveal>
            <span className="eyebrow eyebrow-light">Good to know</span>
            <h2>QUESTIONS?<br /><span>WE’VE GOT YOU.</span></h2>
            <p>Still unsure? Call our Bengaluru team on +91 80 4718 2200.</p>
          </Reveal>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <Reveal className={`faq-item ${openFaq === index ? 'open' : ''}`} key={faq.question} delay={index * 0.04}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{faq.question}</span><ChevronDown size={20} />
                </button>
                <AnimatePresence initial={false}>
                  {openFaq === index && (
                    <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <p>{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
