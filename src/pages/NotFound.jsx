import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="eyebrow eyebrow-light">404 · Wrong turn</span>
      <h1>THIS PAGE<br /><span>DIDN’T SHOW UP.</span></h1>
      <p>Let’s get you back to the training floor.</p>
      <Link className="button button-primary" to="/"><ArrowLeft size={18} />Back to home</Link>
    </section>
  )
}
