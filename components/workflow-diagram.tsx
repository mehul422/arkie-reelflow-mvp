import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Zap, Instagram, TrendingUp, Calendar } from "lucide-react"

export function WorkflowDiagram() {
  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-8">ReelFlow Automation Pipeline</h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
        {/* Step 1 */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <TrendingUp className="h-8 w-8 text-blue-500 mx-auto" />
            <CardTitle className="text-sm">Trend Analysis</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-gray-600">AI scans trending topics, hashtags, and competitor content</p>
          </CardContent>
        </Card>

        <ArrowRight className="h-6 w-6 text-gray-400 mx-auto hidden md:block" />

        {/* Step 2 */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <Zap className="h-8 w-8 text-green-500 mx-auto" />
            <CardTitle className="text-sm">Content Creation</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-gray-600">GPT-4 generates scripts, captions, and video concepts</p>
          </CardContent>
        </Card>

        <ArrowRight className="h-6 w-6 text-gray-400 mx-auto hidden md:block" />

        {/* Step 3 */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <div className="h-8 w-8 bg-purple-500 rounded mx-auto flex items-center justify-center">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <CardTitle className="text-sm">Video Production</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-gray-600">Automated editing, text overlays, and music selection</p>
          </CardContent>
        </Card>

        <ArrowRight className="h-6 w-6 text-gray-400 mx-auto hidden md:block" />

        {/* Step 4 */}
        <Card className="text-center">
          <CardHeader className="pb-2">
            <Calendar className="h-8 w-8 text-orange-500 mx-auto" />
            <CardTitle className="text-sm">Smart Posting</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-xs text-gray-600">Optimal timing based on audience analytics</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <Card className="inline-block">
          <CardContent className="p-4">
            <Instagram className="h-6 w-6 text-pink-500 inline mr-2" />
            <span className="font-semibold">Result: 50+ Reels/day, Zero Manual Work</span>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
