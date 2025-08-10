'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  PenTool, 
  Sparkles, 
  Copy, 
  CheckCircle, 
  ArrowLeft,
  Linkedin,
  Instagram,
  Loader2
} from 'lucide-react'
import Link from 'next/link'
import { supabase } from "@/lib/supabase"
import { generateLocalContent } from "@/lib/local-prompt-engine"

// Custom Meta logo component
const MetaIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

// TikTok logo component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
)

// Platform-specific typing cursor with colors
const TypingCursor = ({ platform }: { platform: string }) => {
  const getCursorColor = () => {
    switch (platform.toLowerCase()) {
      case 'linkedin': return 'bg-blue-400'
      case 'instagram': return 'bg-pink-400'
      case 'meta': return 'bg-blue-500'
      case 'tiktok': return 'bg-red-400'
      default: return 'bg-white'
    }
  }
  
  return (
    <span className={`inline-block w-2 h-5 ${getCursorColor()} animate-pulse ml-1 rounded-sm`} />
  )
}

export default function GeneratorPage() {
  const [topic, setTopic] = useState('')
  const [contentType, setContentType] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [platform, setPlatform] = useState('')
  const [context, setContext] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [generatedContent, setGeneratedContent] = useState<any>({})
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({})
  
  // Real-time typing states
  const [typingStates, setTypingStates] = useState<{[key: string]: {
    currentText: string
    isTyping: boolean
    charIndex: number
  }}>({})

  const generateContent = async () => {
    if (!topic.trim() || !contentType || !targetAudience || !platform) {
      alert('Please fill in all required fields!')
      return
    }

    setIsGenerating(true)
    setGeneratedContent({})
    setTypingStates({})
    setCopiedStates({})
    setProgress(0)

    try {
      // Progress simulation
      for (let i = 0; i <= 100; i += 20) {
        setProgress(i)
        await new Promise(resolve => setTimeout(resolve, 400))
      }

      // Generate content for selected platform(s)
      const platformContent: any = {}
      
      if (platform === 'all') {
        const platforms = ['linkedin', 'instagram', 'tiktok', 'meta']
        for (const plt of platforms) {
          const result = generateLocalContent(topic, contentType, targetAudience, plt, context)
          platformContent[plt] = {
            platform: plt.charAt(0).toUpperCase() + plt.slice(1),
            content: result.content,
            viralScore: result.viralScore,
            reasoning: result.reasoning
          }
        }
      } else {
        const result = generateLocalContent(topic, contentType, targetAudience, platform, context)
        platformContent[platform] = {
          platform: platform.charAt(0).toUpperCase() + platform.slice(1),
          content: result.content,
          viralScore: result.viralScore,
          reasoning: result.reasoning
        }
      }

      setGeneratedContent(platformContent)

      // Start real-time typing animation for each platform
      const platforms = Object.keys(platformContent)
      for (let i = 0; i < platforms.length; i++) {
        const platformKey = platforms[i]
        setTimeout(() => {
          startTypingAnimation(platformKey, platformContent[platformKey].content)
        }, i * 800) // Stagger the start times
      }

      // Save to Supabase (if available)
      try {
        await supabase.from('content_generated').insert({
          topic,
          content_type: contentType,
          target_audience: targetAudience,
          platform,
          context,
          generated_content: platformContent,
          created_at: new Date().toISOString()
        })
      } catch (error) {
        console.log('Supabase not available, content generated locally')
      }

    } catch (error) {
      console.error('Generation error:', error)
      alert('Generation failed. Please try again.')
    } finally {
      setIsGenerating(false)
      setProgress(0)
    }
  }

  const startTypingAnimation = async (platformKey: string, fullText: string) => {
    // Initialize typing state
    setTypingStates(prev => ({
      ...prev,
      [platformKey]: {
        currentText: '',
        isTyping: true,
        charIndex: 0
      }
    }))

    // Type character by character with realistic delays
    let currentIndex = 0
    const typeNextChar = () => {
      if (currentIndex < fullText.length) {
        const currentChar = fullText[currentIndex]
        const nextText = fullText.substring(0, currentIndex + 1)
        
        setTypingStates(prev => ({
          ...prev,
          [platformKey]: {
            ...prev[platformKey],
            currentText: nextText,
            charIndex: currentIndex + 1
          }
        }))

        currentIndex++
        
        // Variable typing speed - faster for spaces, slower for punctuation
        let delay = 30
        if (currentChar === ' ') delay = 15
        else if (currentChar === '.' || currentChar === '!' || currentChar === '?') delay = 200
        else if (currentChar === ',') delay = 100
        else if (currentChar === '\n') delay = 150
        else delay = Math.random() * 40 + 20
        
        setTimeout(typeNextChar, delay)
      } else {
        // Typing complete
        setTypingStates(prev => ({
          ...prev,
          [platformKey]: {
            ...prev[platformKey],
            isTyping: false
          }
        }))
      }
    }

    typeNextChar()
  }

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedStates(prev => ({ ...prev, [key]: true }))
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }))
      }, 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linkedin': return <Linkedin className="h-5 w-5" />
      case 'instagram': return <Instagram className="h-5 w-5" />
      case 'meta': return <MetaIcon className="h-5 w-5" />
      case 'tiktok': return <TikTokIcon className="h-5 w-5" />
      default: return <PenTool className="h-5 w-5" />
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'linkedin': return 'text-blue-400'
      case 'instagram': return 'text-pink-400'
      case 'meta': return 'text-blue-500'
      case 'tiktok': return 'text-red-400'
      default: return 'text-slate-400'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent),radial-gradient(circle_at_80%_20%,rgba(255,119,95,0.3),transparent),radial-gradient(circle_at_40%_40%,rgba(120,219,255,0.3),transparent)] opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-3 text-white hover:text-slate-300 transition-colors">
                <ArrowLeft className="h-5 w-5" />
                <span className="font-medium">Back to Home</span>
              </Link>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <PenTool className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-white">AI Content Generator</h1>
                  <p className="text-sm text-slate-400">Create viral content for any platform</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left side - Input Form */}
            <div className="space-y-6">
              <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-white">
                    <PenTool className="h-5 w-5 text-blue-400" />
                    Content Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Content Topic *</label>
                    <Input
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      placeholder="e.g., morning motivation, productivity tips..."
                      className="bg-white/5 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Content Type *</label>
                    <Select value={contentType} onValueChange={setContentType}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Select content type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="viral-hook">Viral Hook</SelectItem>
                        <SelectItem value="educational">Educational</SelectItem>
                        <SelectItem value="motivational">Motivational</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Target Audience *</label>
                    <Select value={targetAudience} onValueChange={setTargetAudience}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Choose audience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="students">Students</SelectItem>
                        <SelectItem value="entrepreneurs">Entrepreneurs</SelectItem>
                        <SelectItem value="content creators">Content Creators</SelectItem>
                        <SelectItem value="young professionals">Young Professionals</SelectItem>
                        <SelectItem value="freelancers">Freelancers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Platform Focus *</label>
                    <Select value={platform} onValueChange={setPlatform}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Choose platform" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Platforms</SelectItem>
                        <SelectItem value="linkedin">LinkedIn</SelectItem>
                        <SelectItem value="instagram">Instagram</SelectItem>
                        <SelectItem value="tiktok">TikTok</SelectItem>
                        <SelectItem value="meta">Meta (Facebook)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">Additional Context</label>
                    <Textarea
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Any specific details, tone, or requirements..."
                      className="bg-white/5 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500/50 resize-none"
                      rows={3}
                    />
                  </div>

                  {isGenerating && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-300">Generating content...</span>
                        <span className="text-blue-400">{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-2" />
                    </div>
                  )}

                  <Button
                    onClick={generateContent}
                    disabled={isGenerating || !topic.trim() || !contentType || !targetAudience || !platform}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Content
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right side - Generated Content */}
            <div className="space-y-6">
              {Object.keys(generatedContent).length > 0 ? (
                Object.entries(generatedContent).map(([platformKey, content]: [string, any]) => (
                  <Card 
                    key={platformKey} 
                    className={`bg-white/5 border-white/10 backdrop-blur-xl transition-all duration-500 ${
                      typingStates[platformKey]?.isTyping ? 'ring-2 ring-blue-500/30 shadow-lg shadow-blue-500/10' : ''
                    }`}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between text-white">
                        <div className="flex items-center gap-3">
                          <span className={getPlatformColor(platformKey)}>
                            {getPlatformIcon(platformKey)}
                          </span>
                          {content.platform}
                          {typingStates[platformKey]?.isTyping && (
                            <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30 animate-pulse">
                              Typing...
                            </Badge>
                          )}
                        </div>
                        <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                          {content.viralScore}/100 Viral Score
                        </Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                        <div className="text-slate-200 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                          {typingStates[platformKey]?.isTyping ? (
                            <>
                              {typingStates[platformKey].currentText}
                              <TypingCursor platform={platformKey} />
                            </>
                          ) : (
                            content.content
                          )}
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => copyToClipboard(content.content, platformKey)}
                        disabled={typingStates[platformKey]?.isTyping}
                        className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200 cursor-pointer active:scale-95"
                      >
                        {copiedStates[platformKey] ? (
                          <>
                            <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="mr-2 h-4 w-4" />
                            Copy Content
                          </>
                        )}
                      </Button>
                      
                      <div className="text-xs text-slate-400 bg-slate-800/30 p-3 rounded border border-slate-700">
                        <strong>Strategy:</strong> {content.reasoning}
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
                  <CardContent className="p-12 text-center">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full flex items-center justify-center mb-6">
                      <Sparkles className="h-8 w-8 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Ready to Generate</h3>
                    <p className="text-slate-400">
                      Fill in your content requirements and watch AI create viral content optimized for your chosen platforms
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 