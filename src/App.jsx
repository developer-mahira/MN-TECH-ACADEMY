// App.jsx
import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Curriculum from './components/Curriculum'
import Courses from './components/Courses'
import WhyUs from './components/WhyUs'
import Founder from './components/Founder'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import GlowCursor from './components/GlowCursor'
import EnrollPage from './pages/EnrollPage'
import EnrollmentSuccess from './pages/EnrollmentSuccess'
import StudentInfo from './pages/StudentInfo'
import CourseDetail from './pages/CourseDetail'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Contact from './pages/Contact'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  
  useEffect(() => { 
    const update = () => setPath(window.location.pathname)
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update) 
  }, [])
  
  const courseId = path.startsWith('/courses/') ? path.split('/')[2] : null
  
  const content = path === '/enroll' ? <EnrollPage /> : 
                  path === '/enroll/success' ? <EnrollmentSuccess /> : 
                  path === '/student-info' ? <StudentInfo /> : 
                  path === '/privacy-policy' ? <PrivacyPolicy /> :
                  path === '/contact' ? <Contact /> :
                  courseId ? <CourseDetail id={courseId} /> : 
                  <><Hero /><Stats /><Curriculum /><Courses /><WhyUs /><Founder /><Testimonials /></>
  
  return (
    <>
      <Header />
      {content}
      <Footer />
      <GlowCursor />
    </>
  )
}