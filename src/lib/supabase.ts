import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'demo-anon-key'

// Create Supabase client with demo fallback
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Disable session persistence for demo
  },
})

// Database types
export interface User {
  id: string
  email: string
  role: 'organizer' | 'attendee' | 'vendor' | 'sponsor'
  full_name: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  title: string
  description: string
  start_date: string
  end_date: string
  location: string
  organizer_id: string
  status: 'draft' | 'published' | 'ongoing' | 'completed'
  max_attendees?: number
  created_at: string
  updated_at: string
}

export interface Session {
  id: string
  event_id: string
  title: string
  description: string
  start_time: string
  end_time: string
  location: string
  speaker?: string
  max_attendees?: number
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  event_id: string
  vendor_id: string
  title: string
  description: string
  status: 'pending' | 'in_progress' | 'completed'
  due_date: string
  created_at: string
  updated_at: string
}

export interface Sponsor {
  id: string
  event_id: string
  user_id: string
  company_name: string
  logo_url?: string
  description?: string
  website_url?: string
  tier: 'bronze' | 'silver' | 'gold' | 'platinum'
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  updated_at: string
}

export interface CheckIn {
  id: string
  event_id: string
  session_id?: string
  attendee_id: string
  checked_in_at: string
  qr_code: string
}

export interface Feedback {
  id: string
  event_id: string
  session_id?: string
  attendee_id: string
  rating: number
  comment?: string
  created_at: string
}

export interface SOSAlert {
  id: string
  event_id: string
  user_id: string
  message: string
  status: 'active' | 'resolved'
  priority: 'low' | 'medium' | 'high' | 'critical'
  created_at: string
  resolved_at?: string
}

export interface Announcement {
  id: string
  event_id: string
  organizer_id: string
  title: string
  message: string
  target_audience: 'all' | 'attendees' | 'vendors' | 'sponsors'
  created_at: string
}

export interface Gamification {
  id: string
  user_id: string
  event_id: string
  points: number
  badges: string[]
  level: number
  achievements: string[]
  created_at: string
  updated_at: string
}
