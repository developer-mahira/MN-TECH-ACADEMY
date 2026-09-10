import { getCurrentApplication } from '../services/enrollment'
import AppLink from '../components/AppLink'

const groups = [
  ['Student profile', [['Full name', 'fullName'], ['Father’s / guardian’s name', 'guardianName'], ['Date of birth', 'dateOfBirth'], ['Gender', 'gender'], ['Email', 'email'], ['Phone', 'phone'], ['WhatsApp', 'whatsapp'], ['City', 'personalCity'], ['Address', 'address']]],
  ['Enrollment', [['Application ID', 'id'], ['Status', 'status'], ['Track', 'track'], ['Course', 'course'], ['Batch', 'batch'], ['Schedule', 'schedule'], ['Learning mode', 'mode']]],
  ['Education', [['Qualification', 'qualification'], ['Institution', 'institution'], ['Field of study', 'fieldOfStudy'], ['Completion year', 'completionYear'], ['Student status', 'studentStatus']]],
  ['Technical background', [['Computer proficiency', 'computerProficiency'], ['Programming experience', 'programmingExperience'], ['Technologies', 'technologies'], ['Laptop / computer', 'hasLaptop'], ['Internet availability', 'internetAvailability']]],
  ['Learning goals', [['Reason for joining', 'reasonForJoining'], ['Expected outcome', 'expectedOutcome'], ['Career goal', 'careerGoal'], ['Weekly commitment', 'weeklyCommitment']]],
]
export default function StudentInfo() {
  const app = getCurrentApplication()
  if (!app) return <main className="private-page"><div className="wrap private-card"><p className="eyebrow">Private student record</p><h1>No student information is available.</h1><p>Student details are never placed in a public URL. Return to the enrollment portal to begin a new private session.</p><AppLink href="/enroll" className="btn-primary">Go to enrollment</AppLink></div></main>
  return <main className="student-page"><div className="wrap"><div className="student-head"><div><p className="eyebrow">Private student record</p><h1>{app.fullName}</h1><p>{app.id} · Submitted {new Date(app.submittedAt).toLocaleDateString()}</p></div><span className="status-pill">{app.status}</span></div><p className="privacy-note">This record is kept in this browser session and is not exposed through a public link.</p><div className="student-groups">{groups.map(([title, fields]) => <section key={title} className="student-group"><h2>{title}</h2><dl>{fields.map(([label, key]) => <div key={key}><dt>{label}</dt><dd>{app[key] || 'Not provided'}</dd></div>)}</dl></section>)}</div><AppLink href="/" className="btn-ghost">← Return home</AppLink></div></main>
}
