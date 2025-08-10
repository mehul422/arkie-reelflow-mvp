"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ExternalLink, Copy, Database, Zap } from "lucide-react"
import { useState } from "react"

export function SupabaseSetupGuide() {
  const [step, setStep] = useState(1)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Setup Your Free Supabase Database</h2>
        <p className="text-lg text-gray-600">Complete Postgres setup in 5 minutes</p>
        <Badge className="bg-green-100 text-green-800 mt-2">500MB Free • 50K Rows • Real-time</Badge>
      </div>

      {/* Step 1: Create Supabase Account */}
      <Card className={step >= 1 ? "border-green-200 bg-green-50" : ""}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              1
            </span>
            Create Free Supabase Account
          </CardTitle>
          <CardDescription>Sign up for Supabase and create your first project</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">1. Go to</span>
              <Button variant="outline" size="sm" onClick={() => window.open("https://supabase.com", "_blank")}>
                <ExternalLink className="mr-1 h-3 w-3" />
                supabase.com
              </Button>
            </div>
            <div className="text-sm">2. Click "Start your project" → Sign up with GitHub</div>
            <div className="text-sm">3. Create new project:</div>
            <div className="bg-gray-50 p-3 rounded text-sm space-y-1">
              <div>
                • <strong>Name:</strong> reelflow-automation
              </div>
              <div>
                • <strong>Database Password:</strong> (generate strong password)
              </div>
              <div>
                • <strong>Region:</strong> Choose closest to you
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>Free tier: 500MB database, 50K rows, 2GB bandwidth</span>
          </div>

          <Button onClick={() => setStep(2)} className="bg-green-600 hover:bg-green-700">
            <Database className="mr-2 h-4 w-4" />
            Project Created - Next Step
          </Button>
        </CardContent>
      </Card>

      {/* Step 2: Get API Keys */}
      <Card className={step >= 2 ? "border-green-200 bg-green-50" : "opacity-50"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              2
            </span>
            Get Your API Keys
          </CardTitle>
          <CardDescription>Copy your project URL and API keys</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="text-sm">
              1. In your Supabase dashboard, go to <strong>Settings → API</strong>
            </div>
            <div className="text-sm">2. Copy these values:</div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <code className="text-sm font-mono">Project URL</code>
                <p className="text-xs text-gray-600">https://your-project.supabase.co</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard("NEXT_PUBLIC_SUPABASE_URL")}>
                <Copy className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <code className="text-sm font-mono">anon public key</code>
                <p className="text-xs text-gray-600">eyJhbGciOiJIUzI1NiIsInR5cCI6...</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard("NEXT_PUBLIC_SUPABASE_ANON_KEY")}>
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <Button onClick={() => setStep(3)} disabled={step < 2} className="bg-blue-600 hover:bg-blue-700">
            <Zap className="mr-2 h-4 w-4" />
            Keys Copied - Next Step
          </Button>
        </CardContent>
      </Card>

      {/* Step 3: Setup Database Schema */}
      <Card className={step >= 3 ? "border-green-200 bg-green-50" : "opacity-50"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              3
            </span>
            Setup Database Tables
          </CardTitle>
          <CardDescription>Run SQL script to create your tables</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="text-sm">
              1. In Supabase dashboard, go to <strong>SQL Editor</strong>
            </div>
            <div className="text-sm">
              2. Click <strong>"New query"</strong>
            </div>
            <div className="text-sm">3. Copy and paste this SQL script:</div>
          </div>

          <div className="bg-gray-900 text-green-400 p-4 rounded-lg text-sm font-mono max-h-40 overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <span>supabase-setup.sql</span>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard("-- SQL script content")}>
                <Copy className="h-3 w-3 text-green-400" />
              </Button>
            </div>
            <pre className="text-xs">
              {`-- Create content_generated table
CREATE TABLE content_generated (
  id BIGSERIAL PRIMARY KEY,
  topic VARCHAR(255) NOT NULL,
  script TEXT NOT NULL,
  caption TEXT NOT NULL,
  hashtags TEXT[] DEFAULT '{}',
  video_idea TEXT NOT NULL,
  best_time VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE content_generated ENABLE ROW LEVEL SECURITY;`}
            </pre>
          </div>

          <div className="text-sm">
            4. Click <strong>"Run"</strong> to execute the script
          </div>

          <Button onClick={() => setStep(4)} disabled={step < 3} className="bg-purple-600 hover:bg-purple-700">
            <CheckCircle className="mr-2 h-4 w-4" />
            Database Setup Complete
          </Button>
        </CardContent>
      </Card>

      {/* Step 4: Connect to App */}
      <Card className={step >= 4 ? "border-green-200 bg-green-50" : "opacity-50"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              4
            </span>
            Connect to Your App
          </CardTitle>
          <CardDescription>Add environment variables to your Vercel deployment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="text-sm">1. In your Vercel dashboard, go to your project</div>
            <div className="text-sm">
              2. Go to <strong>Settings → Environment Variables</strong>
            </div>
            <div className="text-sm">3. Add these variables:</div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <code className="text-sm">NEXT_PUBLIC_SUPABASE_URL</code>
              <span className="text-xs text-gray-600">Your project URL</span>
            </div>
            <div className="flex items-center justify-between">
              <code className="text-sm">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
              <span className="text-xs text-gray-600">Your anon public key</span>
            </div>
          </div>

          <div className="text-sm">4. Redeploy your app to apply changes</div>

          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>Your app is now connected to Supabase!</span>
          </div>
        </CardContent>
      </Card>

      {/* Success */}
      {step >= 4 && (
        <Card className="border-green-200 bg-green-50">
          <CardContent className="p-6 text-center">
            <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-green-900 mb-2">Supabase Setup Complete! 🎉</h3>
            <p className="text-green-700 mb-4">
              Your free PostgreSQL database is ready. All generated content will be automatically saved and you can view
              analytics in real-time.
            </p>
            <div className="flex justify-center gap-4">
              <Button className="bg-green-600 hover:bg-green-700">
                <Database className="mr-2 h-4 w-4" />
                View Dashboard
              </Button>
              <Button variant="outline">Generate First Content</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
