import { supabase, supabaseConfigured } from '../lib/supabase'

const WHATSAPP_NUMBERS = ['923156864598']
const LAST_APPLICATION_KEY = 'mn-tech-last-application'

const display = (value) => value?.trim?.() || value || 'Not provided'

function emptyToNull(value) {
  if (value === undefined || value === null) return null
  if (typeof value === 'string' && value.trim() === '') return null
  return value
}

function buildSessionRecord(values, applicationId, submittedAt) {
  return {
    ...values,
    id: applicationId,
    application_id: applicationId,
    status: 'Application Submitted',
    submittedAt,
    submitted_at: submittedAt,
    source: 'MN Tech Academy enrollment portal',
  }
}

function buildInsertPayload(record) {
  return {
    application_id: record.application_id,
    status: record.status,
    submitted_at: record.submitted_at,
    source: record.source,
    track: emptyToNull(record.track),
    course: emptyToNull(record.course),
    batch: emptyToNull(record.batch),
    schedule: emptyToNull(record.schedule),
    mode: emptyToNull(record.mode) || 'Online',
    city: emptyToNull(record.city),
    referral: emptyToNull(record.referral),
    full_name: emptyToNull(record.fullName),
    guardian_name: emptyToNull(record.guardianName),
    date_of_birth: emptyToNull(record.dateOfBirth),
    gender: emptyToNull(record.gender),
    email: emptyToNull(record.email),
    phone: emptyToNull(record.phone),
    whatsapp: emptyToNull(record.whatsapp),
    personal_city: emptyToNull(record.personalCity),
    address: emptyToNull(record.address),
    qualification: emptyToNull(record.qualification),
    institution: emptyToNull(record.institution),
    field_of_study: emptyToNull(record.fieldOfStudy),
    completion_year: emptyToNull(record.completionYear),
    student_status: emptyToNull(record.studentStatus),
    computer_proficiency: emptyToNull(record.computerProficiency),
    programming_experience: emptyToNull(record.programmingExperience),
    technologies: emptyToNull(record.technologies),
    previous_experience: emptyToNull(record.previousExperience),
    has_laptop: emptyToNull(record.hasLaptop),
    internet_availability: emptyToNull(record.internetAvailability),
    previous_course: emptyToNull(record.previousCourse),
    previous_course_details: emptyToNull(record.previousCourseDetails),
    reason_for_joining: emptyToNull(record.reasonForJoining),
    expected_outcome: emptyToNull(record.expectedOutcome),
    career_goal: emptyToNull(record.careerGoal),
    weekly_commitment: emptyToNull(record.weeklyCommitment),
    emergency_name: emptyToNull(record.emergencyName),
    emergency_relationship: emptyToNull(record.emergencyRelationship),
    emergency_phone: emptyToNull(record.emergencyPhone),
    accurate: Boolean(record.accurate),
    policies: Boolean(record.policies),
    false_info: Boolean(record.falseInfo),
    privacy: Boolean(record.privacy),
  }
}

function logSupabaseFailure(error, operation) {
  console.error('Supabase operation failed', {
    operation,
    code: error?.code,
    message: error?.message,
    details: error?.details,
    hint: error?.hint,
  })
}

export async function createApplication(values) {
  if (!supabaseConfigured || !supabase) {
    const error = new Error('Enrollment storage is not configured.')
    error.code = 'SUPABASE_NOT_CONFIGURED'
    throw error
  }

  const submittedAt = new Date().toISOString()
  const record = buildSessionRecord(values, '', submittedAt)
  const payload = buildInsertPayload(record)
  const { data: generatedId, error } = await supabase.rpc('submit_public_enrollment', { p_payload: payload })
  let applicationId = generatedId

  if (error?.code === 'PGRST202') {
    // Transitional fallback while the shared-project migration is pending.
    applicationId = `MNT-${new Date().getFullYear()}-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().slice(-6)}`
    record.id = applicationId
    record.application_id = applicationId
    const { error: legacyInsertError } = await supabase.from('enrollments').insert([buildInsertPayload(record)])
    if (legacyInsertError) {
      logSupabaseFailure(legacyInsertError, 'enrollments.insert.legacy_fallback')
      const wrapped = new Error(legacyInsertError.message || 'Enrollment could not be saved.')
      wrapped.code = legacyInsertError.code
      throw wrapped
    }
  } else if (error || typeof applicationId !== 'string') {
    if (error) logSupabaseFailure(error, 'submit_public_enrollment')
    const wrapped = new Error(error?.message || 'Enrollment could not be saved.')
    wrapped.code = error?.code
    throw wrapped
  }

  record.id = applicationId
  record.application_id = applicationId

  const accessToken = crypto.randomUUID()
  sessionStorage.setItem(`mn-tech-application-${accessToken}`, JSON.stringify(record))
  sessionStorage.setItem(LAST_APPLICATION_KEY, accessToken)

  sendEnrollmentToWhatsApp(record)

  return record
}

export function getCurrentApplication() {
  const token = sessionStorage.getItem(LAST_APPLICATION_KEY)
  if (!token) return null
  try {
    return JSON.parse(sessionStorage.getItem(`mn-tech-application-${token}`))
  } catch {
    return null
  }
}

export function sendEnrollmentToWhatsApp(application) {
  const message = `MN TECH ACADEMY\nNEW ENROLLMENT\n\nAPPLICATION ID: ${application.application_id}\nSTATUS: ${application.status}\n\nCOURSE & ENROLLMENT\nTrack: ${display(application.track)}\nCourse: ${display(application.course)}\nBatch: ${display(application.batch)}\nSchedule: ${display(application.schedule)}\nLearning mode: ${display(application.mode)}\nCity: ${display(application.city)}\nReferral: ${display(application.referral)}\n\nSTUDENT DETAILS\nName: ${display(application.full_name)}\nGuardian: ${display(application.guardian_name)}\nDate of birth: ${display(application.date_of_birth)}\nGender: ${display(application.gender)}\nEmail: ${display(application.email)}\nPhone: ${display(application.phone)}\nWhatsApp: ${display(application.whatsapp)}\nCity: ${display(application.personal_city)}\nAddress: ${display(application.address)}\n\nEDUCATION\nQualification: ${display(application.qualification)}\nInstitution: ${display(application.institution)}\nField of study: ${display(application.field_of_study)}\nCompletion year: ${display(application.completion_year)}\nStatus: ${display(application.student_status)}\n\nTECHNICAL BACKGROUND\nComputer proficiency: ${display(application.computer_proficiency)}\nProgramming experience: ${display(application.programming_experience)}\nTechnologies: ${display(application.technologies)}\nPrevious development: ${display(application.previous_experience)}\nLaptop/computer: ${display(application.has_laptop)}\nInternet: ${display(application.internet_availability)}\nPrevious course: ${display(application.previous_course)}\nPrevious course details: ${display(application.previous_course_details)}\n\nLEARNING GOALS\nReason: ${display(application.reason_for_joining)}\nExpected outcome: ${display(application.expected_outcome)}\nCareer goal: ${display(application.career_goal)}\nWeekly commitment: ${display(application.weekly_commitment)}\n\nEMERGENCY CONTACT\nName: ${display(application.emergency_name)}\nRelationship: ${display(application.emergency_relationship)}\nPhone: ${display(application.emergency_phone)}\n\nSUBMITTED AT: ${new Date(application.submitted_at).toLocaleString()}`

  const encodedMessage = encodeURIComponent(message)
  WHATSAPP_NUMBERS.forEach((number, index) => {
    window.setTimeout(() => {
      window.open(`https://wa.me/${number}?text=${encodedMessage}`, '_blank', 'noopener')
    }, index * 450)
  })
}
