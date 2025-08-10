import { ArrowLeft, PenTool } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import ContentAnalyzerView from '@/components/content-analyzer-view'

export default function AnalyzerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.3),transparent),radial-gradient(circle_at_80%_20%,rgba(255,119,95,0.3),transparent),radial-gradient(circle_at_40%_40%,rgba(120,219,255,0.3),transparent)] opacity-20" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      {/* Header */}
      <header className="relative border-b border-white/10 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <PenTool className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="text-xl font-semibold text-white">arkie</span>
                  <div className="text-xs text-slate-400">Content Analyzer</div>
                </div>
                <Badge className="bg-gradient-to-r from-purple-500/20 to-pink-600/20 text-purple-300 border-purple-500/30">
                  ⚡ Professional Analysis
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="relative max-w-7xl mx-auto px-6 py-12">
        <div className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl font-bold text-white mb-4">
              Content Performance Analyzer
            </h1>
            <p className="text-xl text-slate-400">
              Get professional analysis and optimization suggestions for your social media content
            </p>
          </div>
          
          <ContentAnalyzerView />
        </div>
      </div>
    </div>
  )
} 