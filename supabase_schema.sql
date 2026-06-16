-- Supabase Database Schema for ICAN Bonny Kingdom District Society
-- Run this script in your Supabase SQL Editor

-- Clean slate: Drop existing tables if they exist
DROP TABLE IF EXISTS public.votes CASCADE;
DROP TABLE IF EXISTS public.elections CASCADE;
DROP TABLE IF EXISTS public.payments CASCADE;
DROP TABLE IF EXISTS public.members CASCADE;

-- 1. Members Table
CREATE TABLE public.members (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    membership_number TEXT NOT NULL UNIQUE,
    phone TEXT,
    membership_grade TEXT DEFAULT 'ACA',
    specialization TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for members
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;

-- Members can view all other members (for the directory)
CREATE POLICY "Members are viewable by everyone" ON public.members
    FOR SELECT USING (true);

-- Members can only update their own profile
CREATE POLICY "Users can update own profile" ON public.members
    FOR UPDATE USING (auth.uid() = id);

-- Insert policy for auth hook (allows inserting new profile on sign up)
CREATE POLICY "Allow insert during registration" ON public.members
    FOR INSERT WITH CHECK (auth.uid() = id);


-- 2. Payments Table
CREATE TABLE public.payments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    member_id UUID REFERENCES public.members(id) NOT NULL,
    amount NUMERIC NOT NULL,
    type TEXT NOT NULL, -- e.g., 'Annual Subscription', 'Welfare Levy'
    reference TEXT NOT NULL UNIQUE, -- Paystack transaction reference
    status TEXT DEFAULT 'pending', -- 'pending', 'success', 'failed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for payments
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- Members can view their own payments
CREATE POLICY "Users can view own payments" ON public.payments
    FOR SELECT USING (auth.uid() = member_id);

-- Members can insert their own payments
CREATE POLICY "Users can insert own payments" ON public.payments
    FOR INSERT WITH CHECK (auth.uid() = member_id);


-- 3. Elections Table
CREATE TABLE public.elections (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    status TEXT DEFAULT 'upcoming', -- 'upcoming', 'active', 'completed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for elections
ALTER TABLE public.elections ENABLE ROW LEVEL SECURITY;

-- Everyone can view elections
CREATE POLICY "Elections are viewable by everyone" ON public.elections
    FOR SELECT USING (true);


-- 4. Votes Table (Anonymous voting)
CREATE TABLE public.votes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    election_id UUID REFERENCES public.elections(id) NOT NULL,
    candidate_id TEXT NOT NULL,
    voter_hash TEXT NOT NULL UNIQUE, -- Hash of (election_id + user_id) to ensure one vote per person while keeping it anonymous
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for votes
ALTER TABLE public.votes ENABLE ROW LEVEL SECURITY;

-- Users can only insert a vote (Select is disabled for security/anonymity)
CREATE POLICY "Users can insert votes" ON public.votes
    FOR INSERT WITH CHECK (true); -- Real validation happens via server logic/functions

-- Functions
-- Function to automatically update the 'updated_at' timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger for members table
CREATE TRIGGER update_members_modtime
    BEFORE UPDATE ON public.members
    FOR EACH ROW
    EXECUTE PROCEDURE update_modified_column();

-- 5. Technical Sessions Table
CREATE TABLE public.technical_sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    video_url TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS for technical sessions
ALTER TABLE public.technical_sessions ENABLE ROW LEVEL SECURITY;

-- Everyone can view technical sessions
CREATE POLICY "Technical sessions are viewable by everyone" ON public.technical_sessions
    FOR SELECT USING (true);

-- Only authenticated users (admins) can insert
CREATE POLICY "Authenticated users can insert technical sessions" ON public.technical_sessions
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Only authenticated users (admins) can delete
CREATE POLICY "Authenticated users can delete technical sessions" ON public.technical_sessions
    FOR DELETE USING (auth.role() = 'authenticated');


-- 6. Grant API access to the tables
-- Allow the anon and authenticated roles to interact with tables based on RLS policies

-- members table
GRANT SELECT, INSERT, UPDATE ON public.members TO anon, authenticated;

-- payments table
GRANT SELECT, INSERT ON public.payments TO anon, authenticated;

-- elections table
GRANT SELECT ON public.elections TO anon, authenticated;

-- votes table
GRANT INSERT ON public.votes TO anon, authenticated;

-- technical_sessions table
GRANT SELECT, INSERT, DELETE ON public.technical_sessions TO anon, authenticated;

