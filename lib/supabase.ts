import { createClient } from "@supabase/supabase-js"

// Use environment variables or fallback to demo values for development
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-key'

// Create a mock client if no real credentials are provided
export const supabase = supabaseUrl === 'https://demo.supabase.co' 
  ? createMockClient() 
  : createClient(supabaseUrl, supabaseAnonKey)

// Mock Supabase client for demo purposes
function createMockClient() {
  return {
    from: (table: string) => ({
      select: () => ({
        order: () => ({
          limit: () => Promise.resolve({ data: [], error: null, count: 0 })
        })
      }),
      insert: () => Promise.resolve({ data: null, error: null }),
    }),
  } as any
}

// Database types
export interface ContentGenerated {
  id: number
  topic: string
  script: string
  caption: string
  hashtags: string[]
  video_idea: string
  best_time: string
  created_at: string
  posted_at?: string
  engagement_rate?: number
  likes?: number
  comments?: number
  shares?: number
}

export interface AutomationLog {
  id: number
  workflow_name: string
  status: string
  message?: string
  created_at: string
}

export interface UserPreferences {
  id: number
  posting_schedule?: any
  content_themes?: string[]
  automation_enabled: boolean
  created_at: string
  updated_at: string
}
