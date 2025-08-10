"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Copy, ArrowRight, Linkedin, Instagram, Sparkles, Users, TrendingUp, Clock, Play, PenTool } from "lucide-react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"

// Custom Meta logo component
const MetaLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

// Custom TikTok logo component
const TikTokLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
)

export default function ArkieHomepage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<any>(null)
  const [topic, setTopic] = useState("")
  const [contentType, setContentType] = useState("viral-hook")
  const [targetAudience, setTargetAudience] = useState("content creators")
  const [platform, setPlatform] = useState("instagram")
  const [context, setContext] = useState("")
  const [notes, setNotes] = useState("")
  const [progress, setProgress] = useState(0)
  const [simulationStep, setSimulationStep] = useState(0)
  const [isSimulating, setIsSimulating] = useState(false)
  const [liveStats, setLiveStats] = useState({
    postsGenerated: 1247,
    companiesUsing: 89,
    timeSaved: 3421,
    activeNow: 23,
  })

  // Simulation sequence
  const simulationSequence = [
    { action: "typing_topic", text: "personal branding for creators", delay: 100 },
    { action: "select_content_type", value: "viral-hook", delay: 1000 },
    { action: "change_audience", value: "young professionals", delay: 800 },
    { action: "select_platform", value: "tiktok", delay: 600 },
    {
      action: "typing_context",
      text: "make it authentic and relatable. focus on practical advice. keep it conversational but professional.",
      delay: 80,
    },
    { action: "generate", delay: 500 },
    {
      action: "add_notes",
      text: "love the balance between casual and professional. maybe add more specific examples next time. overall great tone!",
      delay: 90,
    },
  ]

  // Auto-start simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      startSimulation()
    }, 3000)
    return () => clearTimeout(timer)
  }, [])

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats((prev) => ({
        postsGenerated: prev.postsGenerated + Math.floor(Math.random() * 3),
        companiesUsing: prev.companiesUsing + (Math.random() > 0.95 ? 1 : 0),
        timeSaved: prev.timeSaved + Math.floor(Math.random() * 5),
        activeNow: Math.max(15, prev.activeNow + Math.floor(Math.random() * 6) - 3),
      }))
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const startSimulation = async () => {
    setIsSimulating(true)
    setSimulationStep(0)

    // Reset all fields
    setTopic("")
    setContentType("viral-hook")
    setTargetAudience("content creators")
    setPlatform("instagram")
    setContext("")
    setNotes("")
    setGeneratedContent(null)

    for (let i = 0; i < simulationSequence.length; i++) {
      const step = simulationSequence[i]
      setSimulationStep(i)

      if (step.action === "typing_topic" && step.text) {
        await typeText(step.text, setTopic, step.delay)
      } else if (step.action === "select_content_type" && step.value) {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        setContentType(step.value)
      } else if (step.action === "change_audience" && step.value) {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        setTargetAudience(step.value)
      } else if (step.action === "select_platform" && step.value) {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        setPlatform(step.value)
      } else if (step.action === "typing_context" && step.text) {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        await typeText(step.text, setContext, step.delay)
      } else if (step.action === "generate") {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        await generateContent()
      } else if (step.action === "add_notes" && step.text) {
        await new Promise((resolve) => setTimeout(resolve, step.delay))
        await typeText(step.text, setNotes, step.delay)
      }

      await new Promise((resolve) => setTimeout(resolve, 500))
    }

    setIsSimulating(false)

    // Restart simulation after a pause
    setTimeout(() => {
      startSimulation()
    }, 10000)
  }

  const typeText = async (text: string, setter: (value: string) => void, delay: number) => {
    setter("")
    for (let i = 0; i <= text.length; i++) {
      setter(text.substring(0, i))
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }

  const generateContent = async () => {
    setIsGenerating(true)
    setProgress(0)

    // Simulate realistic AI processing with data sources
    const steps = [
      { message: "analyzing viral patterns...", progress: 20 },
      { message: "processing platform data...", progress: 40 },
      { message: "scanning trending hooks...", progress: 60 },
      { message: "optimizing for engagement...", progress: 80 },
      { message: "finalizing content...", progress: 100 },
    ]

    for (const step of steps) {
      await new Promise((resolve) => setTimeout(resolve, 600))
      setProgress(step.progress)
    }

    const content = {
      platformContent: generatePlatformContent(topic, contentType),
      confidence: Math.floor(Math.random() * 15) + 85,
      viralScore: Math.floor(Math.random() * 30) + 70,
    }

    setGeneratedContent(content)
    setIsGenerating(false)
    setProgress(0)

    // Save to Supabase
    try {
      await supabase.from("content_generated").insert([
        {
          topic,
          script: content.platformContent.linkedin.content,
          caption: content.platformContent.instagram.content,
          hashtags: ["#viral", "#content", "#creators"],
          video_idea: content.platformContent.tiktok.content,
          best_time: "6:00 PM - 8:00 PM",
        },
      ])
    } catch (error) {
      console.error("Save error:", error)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      // Show success feedback
      const button = document.activeElement as HTMLButtonElement
      if (button) {
        const originalText = button.textContent
        button.textContent = '✓ Copied!'
        button.classList.add('bg-green-600', 'border-green-500')
        setTimeout(() => {
          button.textContent = originalText
          button.classList.remove('bg-green-600', 'border-green-500')
        }, 2000)
      }
    } catch (err) {
      console.error('Failed to copy text: ', err)
      alert('Failed to copy to clipboard')
    }
  }

  const handleGenerateClick = () => {
    if (!topic.trim()) {
      alert('Please enter a content topic first!')
      return
    }
    generateContent()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent),radial-gradient(circle_at_80%_20%,rgba(255,119,95,0.3),transparent),radial-gradient(circle_at_40%_40%,rgba(120,219,255,0.3),transparent)] opacity-30" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Header */}
      <header className="relative border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <PenTool className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-semibold text-white">arkie</span>
                <div className="text-xs text-slate-400">AI Content Generator</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
              <Button 
                size="sm" 
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                onClick={() => window.open('https://github.com/your-repo', '_blank')}
              >
                View on GitHub
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Panel - Hero Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <Badge className="bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-blue-300 border-blue-500/30">
                <Sparkles className="w-3 h-3 mr-1" />
                AI-Powered Content Engine
              </Badge>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="text-white">Content creation,</span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  automated
                </span>
              </h1>

              <p className="text-xl text-slate-300 leading-relaxed max-w-lg">
                Generate viral content for all platforms in seconds. Our AI learns from millions of successful posts 
                to create platform-optimized content that performs.
              </p>
            </div>

            {/* AI Training Stats */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                <h3 className="text-white font-medium mb-4">AI trained on:</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="text-blue-400 font-bold">2.3M+</div>
                      <div className="text-slate-400 text-sm">LinkedIn posts</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Instagram className="h-5 w-5 text-pink-400" />
                    <div>
                      <div className="text-pink-400 font-bold">5.7M+</div>
                      <div className="text-slate-400 text-sm">Instagram reels</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MetaLogo className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-blue-500 font-bold">1.8M+</div>
                      <div className="text-slate-400 text-sm">Meta hooks</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <TikTokLogo className="h-5 w-5 text-red-400" />
                    <div>
                      <div className="text-red-400 font-bold">3.2M+</div>
                      <div className="text-slate-400 text-sm">TikTok videos</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Live Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-white">{liveStats.postsGenerated.toLocaleString()}</div>
                <div className="text-slate-400 text-sm">Content pieces generated</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-white">{liveStats.companiesUsing}</div>
                <div className="text-slate-400 text-sm">Creators using Arkie</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-white">{liveStats.timeSaved.toLocaleString()}h</div>
                <div className="text-slate-400 text-sm">Time saved this month</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <div className="text-3xl font-bold text-white">{liveStats.activeNow}</div>
                </div>
                <div className="text-slate-400 text-sm">Creating right now</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/generator">
                <Button 
                  size="lg" 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 cursor-pointer w-full"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  AI Generator
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/analyzer">
                <Button 
                  size="lg" 
                  className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 cursor-pointer w-full"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Content Analyzer
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="flex-1 border-white/20 text-white hover:bg-white/10 cursor-pointer"
                onClick={() => {
                  // Scroll to demo and trigger a new simulation
                  document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' })
                  
                  // Restart simulation after scroll
                  setTimeout(() => {
                    if (!isSimulating) {
                      startSimulation()
                    }
                  }, 1000)
                }}
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Right Panel - Live Demo */}
          <div className="relative" id="demo-section">
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardContent className="p-6">
                {/* Demo Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-medium">Content Generator</h3>
                    <p className="text-slate-400 text-sm">Generate viral content for all platforms</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-sm">Ready</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Topic Input */}
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Content Topic
                      {simulationStep === 0 && isSimulating && (
                        <span className="ml-2 text-blue-400 text-xs">← AI typing...</span>
                      )}
                    </label>
                    <div className={`relative transition-all duration-300 ${
                      simulationStep === 0 && isSimulating ? "ring-2 ring-blue-500/50" : ""
                    }`}>
                      <Input
                        id="topic-input"
                        placeholder="Enter your content topic..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="bg-white/5 border-white/20 text-white placeholder-slate-400"
                        disabled={isSimulating}
                      />
                      {simulationStep === 0 && isSimulating && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 w-1 h-4 bg-blue-400 animate-pulse"></div>
                      )}
                    </div>
                  </div>

                  {/* Content Type */}
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Content Type
                      {simulationStep === 1 && isSimulating && (
                        <span className="ml-2 text-blue-400 text-xs">← AI selecting...</span>
                      )}
                    </label>
                    <Select value={contentType} onValueChange={setContentType} disabled={isSimulating}>
                      <SelectTrigger className={`bg-white/5 border-white/20 text-white transition-all duration-300 ${
                        simulationStep === 1 && isSimulating ? "ring-2 ring-blue-500/50" : ""
                      }`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-700">
                        <SelectItem value="viral-hook">Viral Hook</SelectItem>
                        <SelectItem value="educational">Educational</SelectItem>
                        <SelectItem value="behind-scenes">Behind the Scenes</SelectItem>
                        <SelectItem value="trending">Trending Topic</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Platform */}
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Platform
                      {simulationStep === 3 && isSimulating && (
                        <span className="ml-2 text-blue-400 text-xs">← AI optimizing...</span>
                      )}
                    </label>
                    <Select value={platform} onValueChange={setPlatform} disabled={isSimulating}>
                      <SelectTrigger className={`bg-white/5 border-white/20 text-white transition-all duration-300 ${
                        simulationStep === 3 && isSimulating ? "ring-2 ring-blue-500/50" : ""
                      }`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-700">
                        <SelectItem value="instagram">Instagram Reels</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                        <SelectItem value="youtube">YouTube Shorts</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Context */}
                  <div>
                    <label className="block text-sm text-slate-300 mb-2">
                      Additional Context
                      {simulationStep === 4 && isSimulating && (
                        <span className="ml-2 text-blue-400 text-xs">← AI adding context...</span>
                      )}
                    </label>
                    <Textarea
                      placeholder="Any specific requirements or style preferences..."
                      className={`bg-white/5 border-white/20 text-white placeholder-slate-400 transition-all duration-300 ${
                        simulationStep === 4 && isSimulating ? "ring-2 ring-blue-500/50" : ""
                      }`}
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      disabled={isSimulating}
                      rows={3}
                    />
                  </div>

                  {/* Generate Button */}
                  <Button
                    onClick={handleGenerateClick}
                    disabled={!topic.trim() || isGenerating || isSimulating}
                    className={`w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-blue-600 disabled:hover:to-purple-600 ${
                      simulationStep === 5 && isSimulating ? "ring-2 ring-blue-500/50 scale-105" : ""
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Content
                      </>
                    )}
                  </Button>

                  {/* Progress & Results */}
                  {isGenerating && (
                    <div className="space-y-3">
                      <Progress value={progress} className="bg-white/10" />
                      <p className="text-slate-400 text-sm text-center">
                        {progress < 20 && "Analyzing viral patterns..."}
                        {progress >= 20 && progress < 40 && "Processing platform data..."}
                        {progress >= 40 && progress < 60 && "Scanning trending hooks..."}
                        {progress >= 60 && progress < 80 && "Optimizing for engagement..."}
                        {progress >= 80 && "Finalizing content..."}
                      </p>
                    </div>
                  )}

                  {generatedContent && (
                    <Card className="bg-white/5 border-white/10">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <div className="text-lg font-bold text-green-400">{generatedContent.viralScore}%</div>
                            <div className="text-xs text-slate-400">Viral Score</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="text-lg font-bold text-blue-400">{generatedContent.confidence}%</div>
                            <div className="text-xs text-slate-400">Confidence</div>
                          </div>
                        </div>
                        
                        <div className="text-slate-300 text-sm leading-relaxed mb-3">
                          {generatedContent.platformContent.instagram.content.substring(0, 120)}...
                        </div>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyToClipboard(generatedContent.platformContent.instagram.content)}
                          className="border-white/20 text-white hover:bg-white/10 cursor-pointer active:scale-95 transition-transform"
                        >
                          <Copy className="h-3 w-3 mr-2" />
                          Copy Content
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

// Platform-specific content generation functions (same as before)
function generatePlatformContent(topic: string, contentType: string) {
  return {
    linkedin: {
      platform: "LinkedIn",
      content: generateLinkedInContent(topic, contentType),
      icon: "linkedin",
    },
    instagram: {
      platform: "Instagram",
      content: generateInstagramContent(topic, contentType),
      icon: "instagram",
    },
    meta: {
      platform: "Meta",
      content: generateMetaContent(topic, contentType),
      icon: "meta",
    },
    tiktok: {
      platform: "TikTok",
      content: generateTikTokContent(topic, contentType),
      icon: "tiktok",
    },
  }
}

function generateLinkedInContent(topic: string, contentType: string): string {
  const linkedinHooks = [
    `After 5 years in the industry, here's what I learned about ${topic}:`,
    `Unpopular opinion: Most people are approaching ${topic} completely wrong.`,
    `3 lessons about ${topic} that changed my perspective:`,
    `The ${topic} advice that actually works (from someone who's been there):`,
  ]

  const hook = linkedinHooks[Math.floor(Math.random() * linkedinHooks.length)]

  return `${hook}

→ The conventional wisdom is outdated
→ Most "experts" haven't actually done it
→ The real strategy is simpler than you think

Here's what actually works:

1. Focus on fundamentals, not trends
2. Consistency beats perfection every time
3. Authentic experience trumps theory

The bottom line: ${topic} isn't about following a formula. It's about understanding the principles and adapting them to your unique situation.

What's your experience with ${topic}? Drop your thoughts below. 👇

#${topic.replace(/\s+/g, "")} #ProfessionalDevelopment #CareerAdvice #Leadership`
}

function generateInstagramContent(topic: string, contentType: string): string {
  const instagramHooks = [
    `let's talk about ${topic} for a second 💭`,
    `${topic} but make it simple ✨`,
    `the ${topic} reality check we all need:`,
    `here's what I wish someone told me about ${topic}`,
  ]

  const hook = instagramHooks[Math.floor(Math.random() * instagramHooks.length)]

  return `${hook}

swipe for the real talk ☕

here's what actually matters:
✨ start before you're ready
✨ progress over perfection
✨ consistency is everything
✨ your journey is unique

real talk: ${topic} doesn't have to be complicated. focus on the basics and build from there.

save this if you needed the reminder 🫶

what's your biggest challenge with ${topic}? let me know below!

#${topic.replace(/\s+/g, "").toLowerCase()} #realtalk #growth #mindset #motivation #tips #authentic #creator #viral #fyp`
}

function generateMetaContent(topic: string, contentType: string): string {
  const metaHooks = [
    `Can we talk about ${topic} for a second? 🗣️`,
    `${topic} is more important than you think, here's why:`,
    `The ${topic} conversation we need to have:`,
    `Real talk about ${topic} that nobody mentions:`,
  ]

  const hook = metaHooks[Math.floor(Math.random() * metaHooks.length)]

  return `${hook}

I've been seeing so much confusion about this lately, so let me break it down:

🔥 What most people get wrong
🔥 Why it actually matters
🔥 How to get started today

The truth is, ${topic} doesn't have to be overwhelming. Start small, stay consistent, and watch what happens.

Who else is working on their ${topic} journey? Let's support each other! 💪

Share this with someone who needs to see it 👇

#${topic.replace(/\s+/g, "")} #Community #Support #Growth #Motivation #RealTalk #Tips`
}

function generateTikTokContent(topic: string, contentType: string): string {
  const tiktokHooks = [
    `me explaining ${topic} to my friends:`,
    `${topic} tips that actually work:`,
    `things about ${topic} that make sense:`,
    `the ${topic} advice nobody talks about:`,
  ]

  const hook = tiktokHooks[Math.floor(Math.random() * tiktokHooks.length)]

  return `${hook}

okay but seriously:
- most people overcomplicate it
- start with the basics
- consistency beats perfection
- your pace is your pace

the secret? stop overthinking and just start.

follow for more ${topic} content that's actually helpful ✨

#${topic.replace(/\s+/g, "").toLowerCase()} #fyp #viral #realtalk #tips #advice #motivation #trending #foryou #authentic #helpful`
}
