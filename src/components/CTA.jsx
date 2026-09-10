import { useInView } from '../hooks/useInView'
import AppLink from './AppLink'

export default function CTA() {
  const [ref, inView] = useInView()

  return (
    <section className="cta" id="enroll">
      <div ref={ref} className={`wrap cta-inner reveal ${inView ? 'in-view' : ''}`}>
        <div>
          <h2>Ready to start building?</h2>
          <p>Take the first step toward becoming a practical developer. Complete your application and we’ll follow up with the next cohort’s details on WhatsApp.</p>
        </div>
        <div className="cta-action"><span>Detailed application</span><AppLink href="/enroll" className="btn-primary">Enroll now <span aria-hidden="true">→</span></AppLink></div>
      </div>
    </section>
  )
}
