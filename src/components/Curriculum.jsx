import { useInView } from '../hooks/useInView'

const tracks = [
  {
    num: '01',
    title: 'Start with the basics',
    tag: 'Clear lessons · guided practice',
    desc: 'Begin with the core ideas you need for your chosen course.',
  },
  {
    num: '02',
    title: 'Build real skills',
    tag: 'Practical exercises',
    desc: 'Practice each new skill through focused tasks and examples.',
  },
  {
    num: '03',
    title: 'Use modern tools',
    tag: 'Current technology',
    desc: 'Learn the tools used in today’s development and creative work.',
  },
  {
    num: '04',
    title: 'Build projects',
    tag: 'Learn by doing',
    desc: 'Turn your lessons into projects that prove what you can do.',
  },
  {
    num: '05',
    title: 'Get useful feedback',
    tag: 'Guidance when it matters',
    desc: 'Improve your work with clear feedback and practical support.',
  },
  {
    num: '06',
    title: 'Share your work',
    tag: 'Portfolio · next steps',
    desc: 'Finish with work you can show and skills you can keep building on.',
  },
]

function Track({ track }) {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`track reveal ${inView ? 'in-view' : ''}`}>
      <div className="track-num">{track.num}</div>
      <div className="track-title">
        {track.title}
        <span>{track.tag}</span>
      </div>
      <div className="track-desc">{track.desc}</div>
    </div>
  )
}

export default function Curriculum() {
  const [headRef, headInView] = useInView()

  return (
    <section className="path" id="curriculum">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headInView ? 'in-view' : ''}`}>
          <div className="tag">How you’ll learn</div>
          <h2>A clear path from first lesson to finished project</h2>
          <p>
            Each course has its own learning plan, but every student learns by
            practicing, building, and improving real work.
          </p>
        </div>

        {tracks.map((track) => (
          <Track key={track.num} track={track} />
        ))}
      </div>
    </section>
  )
}
