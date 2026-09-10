import { useRef, useState } from 'react'
import { courses } from '../data/courses'
import AppLink from './AppLink'

function CourseCard({ course }) {
  return (
    <article className="course-card">
      <div className="course-visual" aria-hidden="true">
        <span>{course.visual}</span>
        <small>{course.shortTitle}</small>
      </div>
      <div className="course-card-body">
        <div className="course-meta">
          <span>{course.status}</span>
          <strong>{course.duration}</strong>
        </div>
        <h3 className="course-title">{course.title}</h3>
        <p className="course-desc">{course.shortDescription}</p>
        <div className="course-tech">{course.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <AppLink href={`/courses/${course.id}`} className="course-link">
          Explore course <span aria-hidden="true">→</span>
        </AppLink>
      </div>
    </article>
  )
}
export default function Courses() {
  const [category, setCategory] = useState('All Courses')
  const rail = useRef(null)
  const categories = ['All Courses', 'Development', 'AI & Data', 'Automation', 'Mobile', '3D', 'Design']
  const visible = category === 'All Courses' ? courses : courses.filter(course => course.category === category)
  const scroll = (direction) => rail.current?.scrollBy({ left: direction * 370, behavior: 'smooth' })
  return (
    <section className="courses" id="courses">
      <div className="wrap">
        <div className="courses-top">
          <div className="courses-header-row">
            <div className="courses-title-group">
              <div className="tag">Our courses</div>
              <h2>Choose your learning path</h2>
            </div>
            <div className="course-controls">
              <button type="button" onClick={() => scroll(-1)} aria-label="Previous courses">←</button>
              <button type="button" onClick={() => scroll(1)} aria-label="Next courses">→</button>
            </div>
          </div>
          <p className="courses-subhead">
            Pick the course that matches what you want to build. Every option includes practical learning and real projects.
          </p>
        </div>
        <div className="course-filters" aria-label="Course categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? 'active' : ''}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="courses-rail" ref={rail}>
          {visible.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  )
}