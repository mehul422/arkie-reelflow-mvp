"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, ExternalLink, Copy } from "lucide-react"

export function DeploymentGuide() {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Deploy Your Free MVP</h2>
        <p className="text-lg text-gray-600">Get your Instagram automation running in 15 minutes</p>
        <Badge className="bg-green-100 text-green-800 mt-2">100% Free • No Credit Card</Badge>
      </div>

      {/* Step 1: Vercel Deployment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-black text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">1</span>
            Deploy to Vercel (Free Hosting)
          </CardTitle>
          <CardDescription>One-click deployment to get your app live instantly</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-3">Click this button to deploy:</p>
            <Button className="bg-black text-white hover:bg-gray-800">
              <ExternalLink className="mr-2 h-4 w-4" />
              Deploy to Vercel
            </Button>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>Free forever • Custom domain included • Automatic HTTPS</span>
          </div>
        </CardContent>
      </Card>

      {/* Step 2: Supabase Database */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              2
            </span>
            Setup Free Database (Supabase)
          </CardTitle>
          <CardDescription>Free PostgreSQL database with 500MB storage</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">1. Go to</span>
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-1 h-3 w-3" />
                supabase.com
              </Button>
            </div>
            <div className="text-sm">2. Create free account</div>
            <div className="text-sm">3. Create new project</div>
            <div className="text-sm">4. Copy these values to Vercel environment variables:</div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <code className="text-sm">SUPABASE_URL</code>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard("SUPABASE_URL")}>
                <Copy className="h-3 w-3" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <code className="text-sm">SUPABASE_ANON_KEY</code>
              <Button variant="ghost" size="sm" onClick={() => copyToClipboard("SUPABASE_ANON_KEY")}>
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>50,000 rows • 500MB storage • 2GB bandwidth/month</span>
          </div>
        </CardContent>
      </Card>

      {/* Step 3: Instagram API */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              3
            </span>
            Connect Instagram API (Free)
          </CardTitle>
          <CardDescription>Use Instagram Basic Display API for posting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">1. Go to</span>
              <Button variant="outline" size="sm">
                <ExternalLink className="mr-1 h-3 w-3" />
                developers.facebook.com
              </Button>
            </div>
            <div className="text-sm">2. Create app → Instagram Basic Display</div>
            <div className="text-sm">3. Get your App ID and App Secret</div>
            <div className="text-sm">4. Add to Vercel environment variables</div>
          </div>

          <div className="bg-yellow-50 p-4 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Instagram API has posting limitations. For full automation, consider using a
              scheduling tool like Buffer's free tier.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Step 4: GitHub Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="bg-gray-800 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm">
              4
            </span>
            Setup Automation (GitHub Actions)
          </CardTitle>
          <CardDescription>Free workflow automation with 2000 minutes/month</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="text-sm">1. Fork the repository to your GitHub</div>
            <div className="text-sm">2. Add secrets in Settings → Secrets and variables → Actions</div>
            <div className="text-sm">3. The workflow will run automatically every day at 9 AM</div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm font-medium mb-2">Required GitHub Secrets:</p>
            <div className="space-y-1 text-sm font-mono">
              <div>SUPABASE_URL</div>
              <div>SUPABASE_ANON_KEY</div>
              <div>HUGGINGFACE_API_KEY (optional - has free tier)</div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="h-4 w-4" />
            <span>2000 minutes/month free • Runs daily automatically</span>
          </div>
        </CardContent>
      </Card>

      {/* Success */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-6 text-center">
          <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-green-900 mb-2">You're All Set! 🎉</h3>
          <p className="text-green-700 mb-4">
            Your free Instagram Reels automation is now running. It will generate content daily and help you save hours
            of manual work.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-green-600 hover:bg-green-700">View Dashboard</Button>
            <Button variant="outline">Generate First Reel</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
