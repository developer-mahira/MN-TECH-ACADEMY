import { useState } from 'react'
import { courses } from '../data/courses'
import { createApplication } from '../services/enrollment'
import { navigate } from '../utils/navigation'

const initialValues = {
  track: '', course: '', batch: '', schedule: '', mode: 'Online', city: '', referral: '', fullName: '', guardianName: '', dateOfBirth: '', gender: '', email: '', phone: '', whatsapp: '', personalCity: '', address: '', qualification: '', institution: '', fieldOfStudy: '', completionYear: '', studentStatus: '', computerProficiency: '', programmingExperience: '', technologies: '', previousExperience: '', hasLaptop: '', internetAvailability: '', previousCourse: '', previousCourseDetails: '', reasonForJoining: '', expectedOutcome: '', careerGoal: '', weeklyCommitment: '', emergencyName: '', emergencyRelationship: '', emergencyPhone: '', accurate: false, policies: false, falseInfo: false, privacy: false,
}

const required = {
  track: 'Please select a learning track.', course: 'Please select a course.', batch: 'Please select a preferred batch.', schedule: 'Please select a class schedule.', city: 'Please enter your city.', referral: 'Please tell us how you heard about us.', fullName: 'Please enter your full name.', guardianName: 'Please enter a parent or guardian name.', dateOfBirth: 'Please enter your date of birth.', gender: 'Please select your gender.', email: 'Please enter a valid email address.', phone: 'Please enter a valid phone number.', whatsapp: 'Please enter a valid WhatsApp number.', personalCity: 'Please enter your city.', address: 'Please enter your complete address.', qualification: 'Please select your qualification.', studentStatus: 'Please select your current student status.', computerProficiency: 'Please select your computer proficiency.', hasLaptop: 'Please select laptop or computer access.', internetAvailability: 'Please select your internet availability.', reasonForJoining: 'Please tell us why you want to join.', expectedOutcome: 'Please select what you want to achieve.', weeklyCommitment: 'Please select your weekly commitment.', accurate: 'Please confirm your information is accurate.', policies: 'Please agree to the academy policies.', falseInfo: 'Please acknowledge the false information policy.', privacy: 'Please agree to the terms and privacy policy.',
}

function Field({ label, name, required: isRequired, error, children, full = false }) {
  return <div className={`enrollment-field ${full ? 'full' : ''}`}><label htmlFor={name}>{label}{isRequired && <span aria-hidden="true"> *</span>}</label>{children}{error && <p className="field-error" id={`${name}-error`} role="alert">{error}</p>}</div>
}
function Select({ name, value, onChange, options, placeholder, error }) {
  return <select id={name} name={name} value={value} onChange={onChange} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}><option value="">{placeholder}</option>{options.map(option => <option key={option} value={option}>{option}</option>)}</select>
}
function Section({ number, title, description, children }) {
  return <section className="form-section"><div className="form-section-heading"><span>{number}</span><div><h2>{title}</h2><p>{description}</p></div></div><div className="fields-grid">{children}</div></section>
}

export default function EnrollPage() {
  const [values, setValues] = useState(() => {
    const selectedCourse = courses.find(course => course.id === new URLSearchParams(window.location.search).get('course'))
    return { ...initialValues, track: selectedCourse?.title || '', course: selectedCourse?.title || '' }
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const update = (event) => { const { name, value, type, checked } = event.target; setValues(current => ({ ...current, [name]: type === 'checkbox' ? checked : value })); setErrors(current => ({ ...current, [name]: '' })) }
  const input = (name, label, type = 'text', full = false) => <Field name={name} label={label} required={!!required[name]} error={errors[name]} full={full}><input id={name} name={name} type={type} value={values[name]} onChange={update} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-error` : undefined} /></Field>
  const select = (name, label, options, placeholder = 'Select an option', full = false) => <Field name={name} label={label} required={!!required[name]} error={errors[name]} full={full}><Select name={name} value={values[name]} onChange={update} options={options} placeholder={placeholder} error={errors[name]} /></Field>
  function validate() {
    const next = {}
    Object.entries(required).forEach(([name, message]) => { if (!values[name]) next[name] = message })
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) next.email = 'Please enter a valid email address.'
    if (values.phone && !/^[+\d][\d\s()-]{7,}$/.test(values.phone)) next.phone = 'Please enter a valid phone number.'
    if (values.whatsapp && !/^[+\d][\d\s()-]{7,}$/.test(values.whatsapp)) next.whatsapp = 'Please enter a valid WhatsApp number.'
    setErrors(next)
    return Object.keys(next).length === 0
  }
  async function handleSubmit(event) {
    event.preventDefault()
    if (!validate() || submitting) return
    setSubmitting(true)
    setErrors({})

    try {
      await createApplication(values)
      navigate('/enroll/success')
    } catch (error) {
      console.error('Enrollment error:', { code: error?.code, message: error?.message })
      setErrors({
        submit: error?.message ? `Error saving enrollment: ${error.message}` : "We couldn't save your registration right now. Please try again.",
      })
    } finally {
      setSubmitting(false)
    }
  }
  return <main className="enrollment-page">
    <section className="enroll-hero"><div className="wrap"><p className="eyebrow">MN Tech Academy · Enrollment</p><h1>Enroll at MN Tech Academy</h1><p>Start your journey from learning to building. Complete your details below and take the next step toward becoming a practical developer.</p></div></section>
    <div className="wrap enrollment-wrap"><form className="enrollment-form" onSubmit={handleSubmit} noValidate>
      <div className="form-intro"><span>Application portal</span><p>Fields marked with <b>*</b> are required. Your application starts as <strong>Application Submitted</strong> and is reviewed by the academy.</p></div>
      <Section number="01" title="Course & Enrollment Details" description="Choose the learning path and class format that best fits your goals.">
        {select('track', 'Learning track', courses.map(course => course.title), 'Select a learning track')}
        {select('course', 'Select course', courses.map(course => course.title), 'Select a course')}
        {select('batch', 'Preferred batch', ['Next available batch', 'Night Batch' ,'Evening batch', 'Weekend batch'], 'Select a preferred batch')}
        {select('schedule', 'Preferred class schedule', ['Evening','Night', 'Weekend'], 'Select a class schedule')}
        {select('mode', 'Learning mode', ['Online'], 'Select a learning mode')}
        {input('city', 'City')}
        {select('referral', 'How did you hear about MN Tech Academy?', ['Facebook', 'Instagram', 'YouTube', 'TikTok', 'Friend / Family', 'Google', 'Website', 'Other'], 'Select an option', true)}
      </Section>
      <Section number="02" title="Personal Information" description="Tell us how to contact you and keep your enrollment record accurate.">
        {input('fullName', 'Full name')}{input('guardianName', 'Father’s / guardian’s name')}{input('dateOfBirth', 'Date of birth', 'date')}{select('gender', 'Gender', ['Female', 'Male', 'Prefer not to say', 'Other'], 'Select gender')}{input('email', 'Email address', 'email')}{input('phone', 'Primary phone number', 'tel')}{input('whatsapp', 'WhatsApp number', 'tel')}{input('personalCity', 'City')}
        <Field name="address" label="Complete address" required error={errors.address} full><textarea id="address" name="address" value={values.address} onChange={update} rows="3" aria-invalid={!!errors.address} aria-describedby={errors.address ? 'address-error' : undefined} /></Field>
      </Section>
      <Section number="03" title="Education Details" description="A little context helps us support your learning journey well.">
        {select('qualification', 'Last / current qualification', ['Matric / Secondary school', 'Intermediate / College', 'Bachelor’s degree', 'Master’s degree', 'Other'], 'Select qualification')}{input('institution', 'Institution / college / school')}{input('fieldOfStudy', 'Field of study')}{input('completionYear', 'Graduation / completion year', 'number')}{select('studentStatus', 'Current student status', ['School Student', 'College Student', 'University Student', 'Graduate', 'Working Professional', 'Other'], 'Select status', true)}
      </Section>
      <Section number="04" title="Technical & Learning Background" description="No experience is required — this helps us understand your starting point.">
        {select('computerProficiency', 'Computer proficiency', ['Beginner', 'Basic', 'Intermediate', 'Advanced'], 'Select proficiency')}{select('programmingExperience', 'Programming experience', ['None', 'Beginner', 'Some Experience', 'Intermediate', 'Advanced'], 'Select experience')}{input('technologies', 'Technologies / languages you already know', 'text', true)}
        <Field name="previousExperience" label="Previous development experience" full><textarea id="previousExperience" name="previousExperience" value={values.previousExperience} onChange={update} rows="3" /></Field>
        {select('hasLaptop', 'Do you have access to a laptop / computer?', ['Yes', 'No'], 'Select an option')}{select('internetAvailability', 'Internet availability', ['Reliable', 'Sometimes available', 'Limited'], 'Select availability')}{select('previousCourse', 'Have you taken a programming course before?', ['Yes', 'No'], 'Select an option')}
        <Field name="previousCourseDetails" label="If yes, provide details"><input id="previousCourseDetails" name="previousCourseDetails" value={values.previousCourseDetails} onChange={update} /></Field>
      </Section>
      <Section number="05" title="Learning Goals" description="Help us understand where you want your practical skills to take you.">
        <Field name="reasonForJoining" label="Why do you want to join MN Tech Academy?" required error={errors.reasonForJoining} full><textarea id="reasonForJoining" name="reasonForJoining" value={values.reasonForJoining} onChange={update} rows="4" aria-invalid={!!errors.reasonForJoining} aria-describedby={errors.reasonForJoining ? 'reasonForJoining-error' : undefined} /></Field>
        {select('expectedOutcome', 'What do you want to achieve?', ['Get a job', 'Become a freelancer', 'Start a business', 'Build products', 'Improve technical skills', 'Career transition', 'Continue higher education', 'Other'], 'Select an outcome')}
        {input('careerGoal', 'Your current career goal')}{select('weeklyCommitment', 'Time you can dedicate each week', ['Less than 5 hours', '5–10 hours', '10–20 hours', '20+ hours'], 'Select a weekly commitment')}
      </Section>
      <Section number="06" title="Emergency / Guardian Information" description="Optional, but useful if we need to reach someone about your enrollment.">
        {input('emergencyName', 'Emergency contact name')}{input('emergencyRelationship', 'Relationship')}{input('emergencyPhone', 'Emergency contact number', 'tel')}
      </Section>
      <Section number="07" title="Terms & Declaration" description="Please review and confirm the following before submitting your application.">
        <div className="terms-list full">{[['accurate', 'I confirm that the information in this enrollment form is accurate and complete.'], ['policies', 'I agree to follow MN Tech Academy’s rules, policies, attendance requirements and code of conduct.'], ['falseInfo', 'I understand that providing false information may affect my enrollment.'], ['privacy', 'I agree to the academy’s Terms & Conditions and Privacy Policy.']].map(([name, label]) => <label key={name} className={`check-row ${errors[name] ? 'has-error' : ''}`}><input type="checkbox" name={name} checked={values[name]} onChange={update} /><span>{label} <b aria-hidden="true">*</b></span>{errors[name] && <em role="alert">{errors[name]}</em>}</label>)}</div>
      </Section>
      {errors.submit && <p className="submit-error" role="alert">{errors.submit}</p>}
      <div className="form-submit"><p>After your application is saved, WhatsApp opens with your enrollment details for the academy team.</p><button className="btn-primary" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : <>Submit enrollment <span aria-hidden="true">→</span></>}</button></div>
    </form></div>
  </main>
}
