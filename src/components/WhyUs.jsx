// WhyUs.jsx - Complete redesign
import { useInView } from '../hooks/useInView'
import AppLink from './AppLink'

const trustPoints = [
  {
    id: 'mentorship',
    title: 'Personal mentorship',
    desc: 'Get guidance when you need it. Learn from mentors who can help you understand concepts, improve your work and stay on track.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="12" r="6" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M6 30c0-6.6 5.4-12 12-12s12 5.4 12 12" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M24 6l3 3-3 3" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 6L9 9l3 3" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 8v8" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'projects',
    title: 'Real-world projects',
    desc: 'Learn by building. Work on practical projects that help you turn lessons into real skills and portfolio work.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="6" y="6" width="24" height="24" rx="2" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M12 12h12M12 18h10M12 24h8" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    large: true,
  },
  {
    id: 'live-sessions',
    title: 'Live learning sessions',
    desc: 'Join live sessions where concepts are explained, questions are answered and difficult topics are discussed.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="4" y="12" width="20" height="14" rx="2" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M24 18l8-4v10l-8-4z" stroke="#e9cd85" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'recorded',
    title: 'Recorded lectures',
    desc: 'Missed a lesson or need to revise? Access recorded learning material and learn at your own pace.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="6" y="8" width="24" height="20" rx="2" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M15 14l6 4-6 4V14z" stroke="#e9cd85" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'support',
    title: 'Doubt & learning support',
    desc: 'Get help when you are stuck instead of spending hours trying to solve every problem alone.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="14" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M18 13v5M18 23v1" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'curriculum',
    title: 'Step-by-step curriculum',
    desc: 'Follow a clear learning path instead of jumping between random tutorials. Each stage builds on what you learned before.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <path d="M6 8h24M6 16h24M6 24h16" stroke="#c9a24a" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M28 20l4 4-4 4" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'portfolio',
    title: 'Portfolio-ready projects',
    desc: 'Build projects that demonstrate what you can actually do and give you work to showcase as you grow.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="6" y="10" width="24" height="18" rx="2" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M12 6h12v4H12V6z" stroke="#e9cd85" strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'certificate',
    title: 'Certificate of completion',
    desc: 'Complete the required learning and project work and receive an MN Tech Academy certificate according to the academy\'s certification requirements.',
    icon: (
      <svg viewBox="0 0 36 36" fill="none">
        <rect x="8" y="6" width="20" height="24" rx="2" stroke="#c9a24a" strokeWidth="1.3" />
        <path d="M14 14l3 3 5-5" stroke="#e9cd85" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="22" r="4" stroke="#c9a24a" strokeWidth="1.3" />
      </svg>
    ),
  },
]

const journeySteps = [
  { label: 'Learn' },
  { label: 'Practice' },
  { label: 'Build' },
  { label: 'Get feedback' },
  { label: 'Improve' },
  { label: 'Showcase' },
]

function TrustCard({ point, index }) {
  const [ref, inView] = useInView()
  const isLarge = point.large

  return (
    <div
      ref={ref}
      className={`trust-card ${isLarge ? 'trust-card-large' : ''} reveal ${inView ? 'in-view' : ''}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <div className="trust-card-icon">{point.icon}</div>
      <div>
        <h3>{point.title}</h3>
        <p>{point.desc}</p>
      </div>
    </div>
  )
}

export default function WhyUs() {
  const [headRef, headInView] = useInView()
  const [gridRef, gridInView] = useInView()
  const [journeyRef, journeyInView] = useInView()

  return (
    <section id="why">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headInView ? 'in-view' : ''}`}>
          <div className="tag">Why choose MN Tech Academy</div>
          <h2>Learn with guidance. Build with confidence.</h2>
          <p>
            At MN Tech Academy, learning goes beyond watching lessons. 
            Students learn step by step, work on practical projects, 
            get guidance, and build skills they can actually use.
          </p>
        </div>

        {/* Main trust cards */}
        <div ref={gridRef} className="trust-grid">
          {trustPoints.map((point, index) => (
            <TrustCard key={point.id} point={point} index={index} />
          ))}
        </div>

        {/* Journey visual */}
        <div ref={journeyRef} className={`journey-section reveal ${journeyInView ? 'in-view' : ''}`}>
          <div className="journey-label">How learning works at MN Tech Academy</div>
          <div className="journey-steps">
            {journeySteps.map((step, i) => (
              <div key={step.label} className="journey-step">
                <span className="journey-label-text">{step.label}</span>
                {i < journeySteps.length - 1 && (
                  <span className="journey-arrow" aria-hidden="true">→</span>
                )}
              </div>
            ))}
          </div>
          <p className="journey-description">
            MN Tech Academy is designed to help you move from learning to building, 
            with guidance and support at every stage.
          </p>
        </div>

        {/* Supporting trust footer */}
        <div className={`why-footer reveal ${headInView ? 'in-view' : ''}`}>
          <div className="why-footer-inner">
            <div className="why-footer-feature">
              <span className="why-footer-check">✓</span>
              <div>
                <strong>Practical skills</strong>
                <span>Learn tools and workflows used in real development.</span>
              </div>
            </div>
            <div className="why-footer-feature">
              <span className="why-footer-check">✓</span>
              <div>
                <strong>Structured learning</strong>
                <span>Follow a clear path from foundations to completed projects.</span>
              </div>
            </div>
            <div className="why-footer-feature">
              <span className="why-footer-check">✓</span>
              <div>
                <strong>Mentor guidance</strong>
                <span>Get feedback and help when you need it.</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={`why-cta reveal ${headInView ? 'in-view' : ''}`}>
          <p>Ready to start building your skills?</p>
          <div className="why-cta-actions">
            <a href="#courses" className="btn-ghost">Explore courses</a>
            <AppLink href="/enroll" className="btn-primary">Enroll now <span aria-hidden="true">→</span></AppLink>
          </div>
        </div>
      </div>
    </section>
  )
}