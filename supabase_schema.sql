-- ==============================================================================
-- MN TECH ACADEMY - SUPABASE DATABASE SCHEMA
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard/project/ipyylvancmmjvobccmcv/sql/new
-- ==============================================================================

-- 1. Create the enrollments table if it does not already exist
CREATE TABLE IF NOT EXISTS public.enrollments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    application_id TEXT UNIQUE NOT NULL,
    status TEXT DEFAULT 'Application Submitted',
    submitted_at TIMESTAMPTZ DEFAULT now(),
    source TEXT,
    track TEXT,
    course TEXT,
    batch TEXT,
    schedule TEXT,
    mode TEXT DEFAULT 'Online',
    city TEXT,
    referral TEXT,
    full_name TEXT,
    guardian_name TEXT,
    date_of_birth TEXT,
    gender TEXT,
    email TEXT,
    phone TEXT,
    whatsapp TEXT,
    personal_city TEXT,
    address TEXT,
    qualification TEXT,
    institution TEXT,
    field_of_study TEXT,
    completion_year TEXT,
    student_status TEXT,
    computer_proficiency TEXT,
    programming_experience TEXT,
    technologies TEXT,
    previous_experience TEXT,
    has_laptop TEXT,
    internet_availability TEXT,
    previous_course TEXT,
    previous_course_details TEXT,
    reason_for_joining TEXT,
    expected_outcome TEXT,
    career_goal TEXT,
    weekly_commitment TEXT,
    emergency_name TEXT,
    emergency_relationship TEXT,
    emergency_phone TEXT,
    accurate BOOLEAN DEFAULT TRUE,
    policies BOOLEAN DEFAULT TRUE,
    false_info BOOLEAN DEFAULT TRUE,
    privacy BOOLEAN DEFAULT TRUE
);

-- 2. In case the table was created with only a few columns, add all missing columns safely
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS source TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS track TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS course TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS batch TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS schedule TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS mode TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS city TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS referral TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS full_name TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS guardian_name TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS date_of_birth TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS gender TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS email TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS whatsapp TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS personal_city TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS qualification TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS institution TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS field_of_study TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS completion_year TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS student_status TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS computer_proficiency TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS programming_experience TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS technologies TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS previous_experience TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS has_laptop TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS internet_availability TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS previous_course TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS previous_course_details TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS reason_for_joining TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS expected_outcome TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS career_goal TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS weekly_commitment TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS emergency_name TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS emergency_relationship TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS emergency_phone TEXT;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS accurate BOOLEAN DEFAULT TRUE;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS policies BOOLEAN DEFAULT TRUE;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS false_info BOOLEAN DEFAULT TRUE;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS privacy BOOLEAN DEFAULT TRUE;
ALTER TABLE public.enrollments ADD COLUMN IF NOT EXISTS portal_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- 4. Allow public anonymous users to insert new enrollment applications
DROP POLICY IF EXISTS "Enable insert for all users" ON public.enrollments;
CREATE POLICY "Enable insert for all users" ON public.enrollments
    FOR INSERT
    TO anon
    WITH CHECK (true);

-- 5. Enrollment details are private. Students can read only the row linked to
--    their authenticated portal account; server-side admins use the service role.
DROP POLICY IF EXISTS "Enable select for all users" ON public.enrollments;
DROP POLICY IF EXISTS "enrollments_owner_read" ON public.enrollments;
CREATE POLICY "enrollments_owner_read" ON public.enrollments
    FOR SELECT
    TO authenticated
    USING (portal_user_id = auth.uid());
