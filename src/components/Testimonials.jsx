import { useInView } from '../hooks/useInView'

const quotes = [
  "I came in knowing nothing about code. Six months later I built and deployed my own MERN app.",
  "The reviews were honest, not just encouraging. That's what actually made my code better.",
  "Every week we shipped something real. By the end I had a portfolio, not just certificates.",
]

export default function Testimonials() {
  const [headRef, headInView] = useInView()
  const [gridRef, gridInView] = useInView()

  return (
    <section id="testimonials">
      <div className="wrap">
        <div ref={headRef} className={`section-head reveal ${headInView ? 'in-view' : ''}`}>
          <div className="tag">From the cohort</div>
          <h2>What students say after they ship their first project</h2>
        </div>
        <div ref={gridRef} className={`testi-grid reveal-stagger reveal ${gridInView ? 'in-view' : ''}`}>
          {quotes.map((quote, i) => (
            <div className="testi stagger-item" key={i}>
              <p>"{quote}"</p>
              <div className="who">Cohort graduate, Web Development track</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
