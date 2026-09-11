// Founder.jsx
import { useInView } from '../hooks/useInView'
import mahnoorPhoto from '../assets/mahnoor-javed-new.jpg'
import mahiraPhoto from '../assets/mahira-noor-new.jpg'

const founders = [
  {
    name: 'Mahira Noor',
    photo: mahiraPhoto,
    role: 'Co-Founder — Full Stack Web & Mobile Application Developer',
    bio: 'Frontend-focused Full Stack Developer building fast, scalable web and mobile applications with React, Next.js, Firebase, Node.js, Flutter, and React Native. 40+ projects delivered across startups and agencies, from pixel-perfect UIs to full-stack production systems and cross-platform mobile apps.',
    stack: ['React.js', 'Next.js', 'Firebase', 'Node.js', 'TypeScript', 'Flutter', 'React Native', 'Git & GitHub'],
    experience: [
      'Co-Founder & Full Stack Web & Mobile Application Trainer ( MN Tech Academy )',
      'Mobile Application Developer ( Freelance & Agency Projects )',
      'Backend Developer Intern ( Madsgency )',
      'Frontend Developer (Internships) at ( DevelopersHub Corporation & Apexcify Technologies )',
    ],
    education: [
      'Web & App Development  ( Saylani Mass I.T Training )',
      'Data Science & Artificial Intelligence ( Saylani Mass I.T Training )',
    ],
  },
  {
    name: 'Mahnoor Javed',
    photo: mahnoorPhoto,
    role: 'Co-Founder — MERN Stack Developer & AI Agentic Engineer',
    bio: 'MERN Stack Developer and Frontend Engineer with a growing focus on AI Agentic engineering. Builds responsive, production-ready web apps with HTML5, CSS3, Tailwind CSS, Bootstrap 5, React.js, Next.js, Node.js, Express.js, and MongoDB.',
    stack: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    experience: [
      'Co-Founder & Full-Stack Development Trainer ( MN Tech Academy )',
      'Full-Stack Development Trainer ( Auj Computer Institute )',
      'Frontend Developer (Internships) at (DevelopersHub Corporation & Apexcify Technologies)',
    ],
    education: [
      'Web & App Development ( AUJ Computer Institute )',
      'Data Science & Artificial Intelligence ( Saylani Mass I.T Training )',
    ],
  },
]

function FounderCard({ founder }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`founder-card reveal ${inView ? 'in-view' : ''}`}>
      <div className="founder-portrait">
        <div className="ring"></div>
        <img src={founder.photo} alt={founder.name} />
      </div>
      <div>
        <h2>{founder.name}</h2>
        <div className="role">{founder.role}</div>
        <p>{founder.bio}</p>

        <div className="founder-list">
          <div className="founder-list-label">Experience</div>
          <ul>
            {founder.experience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="stack">
          {founder.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Founder() {
  const [headRef, headInView] = useInView()

  return (
    <section className="founder" id="founder">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headInView ? 'in-view' : ''}`}>
          <div className="tag">The founders</div>
          <h2>Built and taught by working developers</h2>
        </div>

        <div className="founders-grid">
          {founders.map((founder) => (
            <FounderCard key={founder.name} founder={founder} />
          ))}
        </div>
      </div>
    </section>
  )
}