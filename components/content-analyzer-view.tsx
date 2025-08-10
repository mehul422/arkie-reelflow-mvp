'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Sparkles, Loader2, CheckCircle, Copy } from 'lucide-react'
import { analyzeContent, type AnalysisResponse } from "@/lib/content-analyzer"

interface ContentAnalyzerViewProps {
  onBack?: () => void
}

export default function ContentAnalyzerView({ onBack }: ContentAnalyzerViewProps) {
  const [analysisText, setAnalysisText] = useState('')
  const [targetAudience, setTargetAudience] = useState('')
  const [platform, setPlatform] = useState('')
  const [analysisResults, setAnalysisResults] = useState<AnalysisResponse | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [copiedStates, setCopiedStates] = useState<{[key: string]: boolean}>({})

  const handleAnalyzeContent = async () => {
    if (!analysisText.trim()) {
      alert("Please enter content to analyze!")
      return
    }

    setIsAnalyzing(true)
    setProgress(0)

    try {
      // Simulate progress
      for (let i = 0; i <= 100; i += 20) {
        setProgress(i)
        await new Promise(resolve => setTimeout(resolve, 200))
      }

      const results = analyzeContent(
        analysisText,
        platform || 'linkedin',
        targetAudience || 'content creators',
        'engagement',
        'professional'
      )

      setAnalysisResults(results)
    } catch (error) {
      console.error('Analysis error:', error)
      alert('Analysis failed. Please try again.')
    } finally {
      setIsAnalyzing(false)
      setProgress(0)
    }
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

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Left sidebar - Analysis form */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Sparkles className="h-5 w-5 text-purple-400" />
              Content Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Content to Analyze *</label>
              <Textarea
                value={analysisText}
                onChange={(e) => setAnalysisText(e.target.value)}
                placeholder="Paste your social media post here for professional analysis and optimization suggestions..."
                className="bg-white/5 border-white/20 text-white placeholder-slate-400 min-h-[200px] focus:ring-2 focus:ring-purple-500/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Target Audience</label>
                <Select value={targetAudience} onValueChange={setTargetAudience}>
                  <SelectTrigger className="bg-white/5 border-white/20 text-white">
                    <SelectValue placeholder="Select audience" />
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
                <label className="text-sm font-medium text-slate-300">Platform</label>
                <Select value={platform} onValueChange={setPlatform}>
                  <SelectTrigger className="bg-white/5 border-white/20 text-white">
                    <SelectValue placeholder="Choose platform" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="tiktok">TikTok</SelectItem>
                    <SelectItem value="meta">Meta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              onClick={handleAnalyzeContent}
              disabled={isAnalyzing || !analysisText.trim() || !targetAudience || !platform}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analyze Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Right side - Analysis results */}
      <div className="lg:col-span-3 space-y-6">
        {isAnalyzing ? (
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardContent className="p-8">
              <div className="space-y-6 text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                  <Loader2 className="h-8 w-8 text-white animate-spin" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">Analyzing Content</h3>
                  <p className="text-slate-400 mb-4">Evaluating engagement potential and optimization opportunities...</p>
                  <Progress value={progress} className="w-full" />
                  <p className="text-sm text-slate-500 mt-2">{progress}% complete</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : analysisResults ? (
          <div className="space-y-6">
            {/* Performance Scorecard */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  📊 Performance Scorecard
                  <Badge className={`ml-auto ${
                    analysisResults.scorecard.total >= 80 ? 'bg-green-500/20 text-green-300' :
                    analysisResults.scorecard.total >= 60 ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-red-500/20 text-red-300'
                  }`}>
                    {analysisResults.scorecard.total}/100
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-slate-300">Hook Strength</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{analysisResults.scorecard.hookStrength}/20</span>
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div className="bg-blue-500 h-2 rounded-full" style={{width: `${(analysisResults.scorecard.hookStrength/20)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-slate-300">Formatting Clarity</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{analysisResults.scorecard.formattingClarity}/20</span>
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: `${(analysisResults.scorecard.formattingClarity/20)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-slate-300">Emotional Engagement</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{analysisResults.scorecard.emotionalEngagement}/20</span>
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div className="bg-purple-500 h-2 rounded-full" style={{width: `${(analysisResults.scorecard.emotionalEngagement/20)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-slate-300">Platform Fit</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{analysisResults.scorecard.platformFit}/20</span>
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div className="bg-orange-500 h-2 rounded-full" style={{width: `${(analysisResults.scorecard.platformFit/20)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                    <span className="text-slate-300">CTA Effectiveness</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-medium">{analysisResults.scorecard.ctaEffectiveness}/20</span>
                      <div className="w-16 bg-slate-700 rounded-full h-2">
                        <div className="bg-pink-500 h-2 rounded-full" style={{width: `${(analysisResults.scorecard.ctaEffectiveness/20)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Improvement Suggestions */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  💡 Key Improvement Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <span className="text-blue-300 font-medium">Hook:</span>
                    <p className="text-slate-300 mt-1">{analysisResults.improvements.hook}</p>
                  </div>
                  <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <span className="text-green-300 font-medium">Formatting:</span>
                    <p className="text-slate-300 mt-1">{analysisResults.improvements.formatting}</p>
                  </div>
                  <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                    <span className="text-purple-300 font-medium">Emotional Engagement:</span>
                    <p className="text-slate-300 mt-1">{analysisResults.improvements.emotionalEngagement}</p>
                  </div>
                  <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                    <span className="text-orange-300 font-medium">Platform Fit:</span>
                    <p className="text-slate-300 mt-1">{analysisResults.improvements.platformFit}</p>
                  </div>
                  <div className="p-3 bg-pink-500/10 border border-pink-500/20 rounded-lg">
                    <span className="text-pink-300 font-medium">CTA:</span>
                    <p className="text-slate-300 mt-1">{analysisResults.improvements.cta}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Optimized Version */}
            <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  ✨ Optimized High-Score Version
                  <Badge className="bg-green-500/20 text-green-300 ml-auto">
                    90+ Score Target
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                    <pre className="text-slate-200 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                      {analysisResults.optimizedPost}
                    </pre>
                  </div>
                  <Button
                    onClick={() => copyToClipboard(analysisResults.optimizedPost, 'optimized')}
                    className="w-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all duration-200"
                  >
                    {copiedStates['optimized'] ? (
                      <>
                        <CheckCircle className="mr-2 h-4 w-4 text-green-400" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Optimized Version
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-white/5 border-white/10 backdrop-blur-xl">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto bg-gradient-to-r from-purple-500/20 to-pink-600/20 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="h-8 w-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Ready to Analyze</h3>
              <p className="text-slate-400">
                Paste your content and get professional performance analysis with optimization suggestions
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
} 