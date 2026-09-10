// Stats.jsx - Complete redesign
import { useInView } from '../hooks/useInView'
import { useCountUp } from '../hooks/useCountUp'

const statsData = [
  {
    id: 'courses',
    label: 'learning paths',
    value: 7,
    suffix: '',
    description: 'Frontend · Backend · Full Stack · Python & Automation · Data Science & AI · 3D Automation · Flutter Mobile'
  },
  {
    id: 'duration',
    label: 'months of structured learning',
    value: 10,
    suffix: '+',
    description: 'Comprehensive programs designed for practical skill development'
  },
  {
    id: 'projects',
    label: 'project-based learning',
    value: 100,
    suffix: '%',
    description: 'Every course focuses on building real, practical work'
  },
  {
    id: 'mentorship',
    label: 'mentor guidance',
    value: 1,
    suffix: ':1',
    description: 'Personalized feedback and support throughout your journey'
  }
]

const courseHighlights = [
  { label: 'Frontend', icon: '⌘', color: '#e9cd85' },
  { label: 'Backend', icon: '◫', color: '#c9a24a' },
  { label: 'Full Stack', icon: '◈', color: '#e9cd85' },
  { label: 'Python & Automation', icon: '↻', color: '#c9a24a' },
  { label: 'Data Science & AI', icon: '✦', color: '#e9cd85' },
  { label: '3D Automation', icon: '◇', color: '#c9a24a' },
  { label: 'Flutter Mobile', icon: '▣', color: '#e9cd85' }
]

export default function Stats() {
  const [sectionRef, inView] = useInView()
  const [coursesRef, coursesValue] = useCountUp(7)
  const [durationRef, durationValue] = useCountUp(10, '+')
  const [projectsRef, projectsValue] = useCountUp(100, '%')
  const [mentorshipRef, mentorshipValue] = useCountUp(1, ':1')

  return (
    <div className="stats">
      <div
        ref={sectionRef}
        className={`stats-container ${inView ? 'in-view' : ''}`}
      >
        {/* Main stats grid */}
        <div className="stats-grid">
          <div className="stat-item">
            <div ref={coursesRef} className="stat-number">{coursesValue}</div>
            <div className="stat-label">learning paths</div>
            <div className="stat-description">Choose the track that matches your goals</div>
          </div>
          <div className="stat-item">
            <div ref={durationRef} className="stat-number">{durationValue}</div>
            <div className="stat-label">months of structured learning</div>
            <div className="stat-description">Comprehensive programs with clear milestones</div>
          </div>
          <div className="stat-item">
            <div ref={projectsRef} className="stat-number">{projectsValue}</div>
            <div className="stat-label">project-based learning</div>
            <div className="stat-description">Every course focuses on building real work</div>
          </div>
          <div className="stat-item">
            <div ref={mentorshipRef} className="stat-number">{mentorshipValue}</div>
            <div className="stat-label">mentor guidance</div>
            <div className="stat-description">Personalized feedback and support</div>
          </div>
        </div>

        {/* Course tracks showcase */}
        <div className="stats-tracks">
          <div className="tracks-label">All learning paths</div>
          <div className="tracks-grid">
            {courseHighlights.map((track) => (
              <div key={track.label} className="track-pill">
                <span className="track-icon" style={{ color: track.color }}>{track.icon}</span>
                <span className="track-name">{track.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Academy values */}
        <div className="stats-values">
          <div className="value-item">
            {/* <span className="value-icon">🎯</span> */}
            <div>
              <strong>Practical skills</strong>
              <span>Learn tools and technologies used in real development</span>
            </div>
          </div>
          <div className="value-item">
            {/* <span className="value-icon">📋</span> */}
            <div>
              <strong>Structured curriculum</strong>
              <span>Follow a clear path from foundations to completion</span>
            </div>
          </div>
          <div className="value-item">
            {/* <span className="value-icon">👨‍🏫</span> */}
            <div>
              <strong>Mentor support</strong>
              <span>Get guidance and feedback when you need it</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}