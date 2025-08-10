// Social Media Content Analyzer & Optimizer
// Provides professional performance scoring and optimization suggestions

export interface AnalysisRequest {
  originalPost: string
  platform: string
  targetAudience: string
  contentObjective: string
  toneVoice: string
  formatOptions?: string
  brandKeywords?: string
}

export interface ScoreBreakdown {
  hookStrength: number
  formattingClarity: number
  emotionalEngagement: number
  platformFit: number
  ctaEffectiveness: number
  total: number
}

export interface AnalysisResponse {
  scorecard: ScoreBreakdown
  scoreReasons: {
    hookStrength: string
    formattingClarity: string
    emotionalEngagement: string
    platformFit: string
    ctaEffectiveness: string
  }
  improvements: {
    hook: string
    formatting: string
    emotionalEngagement: string
    platformFit: string
    cta: string
  }
  optimizedPost: string
}

export class ContentAnalyzer {
  
  static analyzeContent(request: AnalysisRequest): AnalysisResponse {
    const scorecard = this.calculateScores(request)
    const scoreReasons = this.explainScores(request, scorecard)
    const improvements = this.generateImprovements(request, scorecard)
    const optimizedPost = this.createOptimizedVersion(request)
    
    return {
      scorecard,
      scoreReasons,
      improvements,
      optimizedPost
    }
  }

  private static calculateScores(request: AnalysisRequest): ScoreBreakdown {
    const { originalPost, platform, targetAudience } = request
    
    // Hook Strength Analysis (0-20)
    const hookStrength = this.analyzeHook(originalPost, platform)
    
    // Formatting Clarity (0-20)
    const formattingClarity = this.analyzeFormatting(originalPost, platform)
    
    // Emotional Engagement (0-20)
    const emotionalEngagement = this.analyzeEmotionalImpact(originalPost, targetAudience)
    
    // Platform Fit (0-20)
    const platformFit = this.analyzePlatformOptimization(originalPost, platform)
    
    // CTA Effectiveness (0-20)
    const ctaEffectiveness = this.analyzeCTA(originalPost, platform)
    
    const total = hookStrength + formattingClarity + emotionalEngagement + platformFit + ctaEffectiveness
    
    return {
      hookStrength,
      formattingClarity,
      emotionalEngagement,
      platformFit,
      ctaEffectiveness,
      total
    }
  }

  private static analyzeHook(post: string, platform: string): number {
    const firstLine = post.split('\n')[0].toLowerCase()
    let score = 8 // Base score
    
    // Strong hook patterns
    const strongHooks = [
      'unpopular opinion', 'here\'s what', 'the truth', 'stop doing', 'most people',
      'i wish', 'reality check', 'secret', 'mistake', 'wrong', 'sucks'
    ]
    
    strongHooks.forEach(pattern => {
      if (firstLine.includes(pattern)) score += 3
    })
    
    // Question hooks
    if (firstLine.includes('?')) score += 2
    
    // Platform-specific hooks
    if (platform === 'tiktok' && (firstLine.includes('pov:') || firstLine.includes('when you'))) score += 3
    if (platform === 'linkedin' && firstLine.length > 10 && firstLine.length < 80) score += 2
    if (platform === 'instagram' && (firstLine.includes('💜') || firstLine.includes('✨'))) score += 2
    
    // Length optimization
    if (firstLine.length < 100) score += 1
    if (firstLine.length < 60) score += 1
    
    return Math.min(score, 20)
  }

  private static analyzeFormatting(post: string, platform: string): number {
    let score = 5 // Base score
    
    const lines = post.split('\n')
    const hasLineBreaks = lines.length > 3
    const hasBulletPoints = post.includes('•') || post.includes('→') || post.includes('-')
    const hasEmojis = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/u.test(post)
    
    if (hasLineBreaks) score += 4
    if (hasBulletPoints) score += 3
    if (hasEmojis) score += 2
    
    // Platform-specific formatting
    if (platform === 'linkedin' && post.length > 200 && post.length < 1300) score += 3
    if (platform === 'instagram' && hasEmojis && post.includes('#')) score += 3
    if (platform === 'tiktok' && post.length < 300) score += 4
    
    // Readability
    const avgLineLength = post.length / lines.length
    if (avgLineLength < 80) score += 3
    
    return Math.min(score, 20)
  }

  private static analyzeEmotionalImpact(post: string, audience: string): number {
    let score = 6 // Base score
    
    const emotionalTriggers = [
      'excited', 'amazing', 'incredible', 'struggling', 'frustrated', 'breakthrough',
      'changed my life', 'game-changer', 'finally', 'secret', 'truth', 'reality'
    ]
    
    emotionalTriggers.forEach(trigger => {
      if (post.toLowerCase().includes(trigger)) score += 1.5
    })
    
    // Audience connection
    const audienceWords = audience.toLowerCase().split(' ')
    audienceWords.forEach(word => {
      if (post.toLowerCase().includes(word)) score += 2
    })
    
    // Personal stories/examples
    if (post.includes('i ') || post.includes('my ') || post.includes('when i')) score += 3
    
    // Questions that engage
    const questionCount = (post.match(/\?/g) || []).length
    score += Math.min(questionCount * 2, 4)
    
    return Math.min(score, 20)
  }

  private static analyzePlatformOptimization(post: string, platform: string): number {
    let score = 8 // Base score
    
    const platformPatterns = {
      linkedin: ['framework', 'professional', 'career', 'experience', 'industry', 'network'],
      instagram: ['save this', 'tag a friend', 'drop a', 'comment below', 'dm me'],
      tiktok: ['fyp', 'viral', 'trending', 'pov:', 'when you', 'tell me'],
      meta: ['community', 'share', 'thoughts', 'experience', 'anyone else']
    }
    
    const patterns = platformPatterns[platform as keyof typeof platformPatterns] || []
    patterns.forEach(pattern => {
      if (post.toLowerCase().includes(pattern)) score += 2
    })
    
    // Platform-specific style matching
    if (platform === 'linkedin' && post.includes('Here\'s what') || post.includes('framework')) score += 3
    if (platform === 'instagram' && post.includes('✨') && post.includes('#')) score += 3
    if (platform === 'tiktok' && post.toLowerCase().includes('pov:')) score += 4
    
    return Math.min(score, 20)
  }

  private static analyzeCTA(post: string, platform: string): number {
    let score = 4 // Base score
    
    const ctaPatterns = [
      'comment', 'share', 'tag', 'save', 'follow', 'dm', 'let me know',
      'what do you think', 'thoughts?', 'agree?', 'drop a', 'tell me'
    ]
    
    const hasCTA = ctaPatterns.some(pattern => post.toLowerCase().includes(pattern))
    if (hasCTA) score += 8
    
    // Question-based CTAs (more engaging)
    if (post.includes('?') && hasCTA) score += 3
    
    // Platform-specific CTAs
    if (platform === 'instagram' && (post.includes('save') || post.includes('tag'))) score += 3
    if (platform === 'linkedin' && post.includes('thoughts')) score += 2
    if (platform === 'tiktok' && post.includes('comment')) score += 3
    
    // CTA placement (ideally at the end)
    const lines = post.split('\n')
    const lastLines = lines.slice(-3).join(' ').toLowerCase()
    if (ctaPatterns.some(pattern => lastLines.includes(pattern))) score += 2
    
    return Math.min(score, 20)
  }

  private static explainScores(request: AnalysisRequest, scores: ScoreBreakdown) {
    return {
      hookStrength: this.explainHookScore(request.originalPost, scores.hookStrength),
      formattingClarity: this.explainFormattingScore(request.originalPost, scores.formattingClarity),
      emotionalEngagement: this.explainEmotionalScore(request.originalPost, scores.emotionalEngagement),
      platformFit: this.explainPlatformScore(request.originalPost, request.platform, scores.platformFit),
      ctaEffectiveness: this.explainCTAScore(request.originalPost, scores.ctaEffectiveness)
    }
  }

  private static explainHookScore(post: string, score: number): string {
    const firstLine = post.split('\n')[0]
    if (score >= 16) return "Strong attention-grabbing opener with viral potential"
    if (score >= 12) return "Good hook with room for more curiosity/controversy"
    if (score >= 8) return "Decent opener but lacks compelling hook elements"
    return "Weak hook - needs stronger attention-grabbing opening"
  }

  private static explainFormattingScore(post: string, score: number): string {
    if (score >= 16) return "Excellent formatting with great visual hierarchy"
    if (score >= 12) return "Good structure but could use more visual breaks"
    if (score >= 8) return "Basic formatting present but needs improvement"
    return "Poor formatting - hard to scan and digest quickly"
  }

  private static explainEmotionalScore(post: string, score: number): string {
    if (score >= 16) return "Strong emotional connection with clear audience relevance"
    if (score >= 12) return "Good emotional elements but could be more personal"
    if (score >= 8) return "Some emotional triggers present but needs more impact"
    return "Lacks emotional engagement and personal connection"
  }

  private static explainPlatformScore(post: string, platform: string, score: number): string {
    if (score >= 16) return `Perfectly optimized for ${platform} style and audience`
    if (score >= 12) return `Good ${platform} fit with minor style adjustments needed`
    if (score >= 8) return `Decent platform alignment but missing key ${platform} elements`
    return `Poor ${platform} optimization - doesn't match platform conventions`
  }

  private static explainCTAScore(post: string, score: number): string {
    if (score >= 16) return "Clear, engaging CTA that drives specific action"
    if (score >= 12) return "Good CTA present but could be more compelling"
    if (score >= 8) return "Basic engagement attempt but lacks clear direction"
    return "No clear CTA - missing engagement opportunity"
  }

  private static generateImprovements(request: AnalysisRequest, scores: ScoreBreakdown) {
    return {
      hook: this.suggestHookImprovement(request, scores.hookStrength),
      formatting: this.suggestFormattingImprovement(request, scores.formattingClarity),
      emotionalEngagement: this.suggestEmotionalImprovement(request, scores.emotionalEngagement),
      platformFit: this.suggestPlatformImprovement(request, scores.platformFit),
      cta: this.suggestCTAImprovement(request, scores.ctaEffectiveness)
    }
  }

  private static suggestHookImprovement(request: AnalysisRequest, score: number): string {
    if (score < 12) {
      const strongOpeners = {
        linkedin: "Start with 'Unpopular opinion:' or 'Here's what most people get wrong about...'",
        instagram: "Open with an emotional statement + emoji like 'This changed everything for me ✨'",
        tiktok: "Use 'POV:' or 'When you're a [audience] and...' format",
        meta: "Begin with a relatable problem statement your audience faces"
      }
      return strongOpeners[request.platform as keyof typeof strongOpeners] || "Start with a controversial or curiosity-driven statement"
    }
    return "Add more specificity or controversy to increase curiosity gap"
  }

  private static suggestFormattingImprovement(request: AnalysisRequest, score: number): string {
    if (score < 12) {
      return "Add line breaks every 1-2 sentences, use bullet points (•), and include relevant emojis for visual hierarchy"
    }
    return "Consider adding numbered lists or more strategic emoji placement for better scannability"
  }

  private static suggestEmotionalImprovement(request: AnalysisRequest, score: number): string {
    if (score < 12) {
      return "Include personal story elements, address specific pain points, and use more emotionally charged language"
    }
    return "Add a personal anecdote or case study to create stronger emotional resonance"
  }

  private static suggestPlatformImprovement(request: AnalysisRequest, score: number): string {
    const suggestions = {
      linkedin: "Include professional frameworks, use industry language, add 'Here's what I learned' narrative",
      instagram: "Add more emojis, use 'save this post' language, include visual description elements",
      tiktok: "Shorten text, add trending phrases, include '@' mentions and trending hashtags",
      meta: "Focus on community discussion, ask for experiences, use more conversational tone"
    }
    return suggestions[request.platform as keyof typeof suggestions] || "Adapt tone and style to match platform conventions"
  }

  private static suggestCTAImprovement(request: AnalysisRequest, score: number): string {
    if (score < 12) {
      const ctas = {
        linkedin: "End with 'What's your experience with [topic]? Share below 👇'",
        instagram: "Add 'Save this post if you found it helpful ✨' or 'Tag someone who needs this'",
        tiktok: "Include 'Comment your biggest struggle with [topic] 👇'",
        meta: "Ask 'Anyone else deal with this? What's worked for you?'"
      }
      return ctas[request.platform as keyof typeof ctas] || "Add a specific question that encourages audience response"
    }
    return "Make CTA more specific and action-oriented with clear next step"
  }

  private static createOptimizedVersion(request: AnalysisRequest): string {
    // This would integrate with the existing LocalPromptEngine to create an optimized version
    // For now, providing a template-based approach
    
    const { targetAudience, platform, contentObjective } = request
    
    // Extract topic from original post (simplified approach)
    const topic = this.extractTopic(request.originalPost)
    
    // Generate optimized components
    const optimizedHook = this.generateOptimizedHook(topic, targetAudience, platform)
    const optimizedBody = this.generateOptimizedBody(topic, targetAudience, platform, contentObjective)
    const optimizedCTA = this.generateOptimizedCTA(topic, targetAudience, platform)
    const hashtags = this.generateOptimizedHashtags(topic, targetAudience, platform)
    
    return `${optimizedHook}

${optimizedBody}

${optimizedCTA}

${hashtags}`
  }

  private static extractTopic(post: string): string {
    // Simple topic extraction - in a real system, this would be more sophisticated
    const words = post.toLowerCase().split(' ')
    const commonTopics = ['productivity', 'motivation', 'success', 'career', 'business', 'content', 'marketing', 'growth']
    
    for (const topic of commonTopics) {
      if (words.includes(topic)) return topic
    }
    
    return 'success' // fallback
  }

  private static generateOptimizedHook(topic: string, audience: string, platform: string): string {
    const hooks = {
      linkedin: `Unpopular opinion: Most ${audience} are doing ${topic} completely wrong.`,
      instagram: `${topic} tip that changed everything for me as a ${audience.slice(0, -1)} ✨`,
      tiktok: `POV: You're a ${audience.slice(0, -1)} who finally figured out ${topic} 💪`,
      meta: `Every ${audience.slice(0, -1)} needs to know this about ${topic}:`
    }
    
    return hooks[platform as keyof typeof hooks] || hooks.linkedin
  }

  private static generateOptimizedBody(topic: string, audience: string, platform: string, objective: string): string {
    // Platform-specific optimized body structure
    if (platform === 'linkedin') {
      return `Here's what I learned after helping 100+ ${audience}:

❌ Most think ${topic} is about perfection
❌ They try to copy what others do
❌ They focus on tactics, not systems

✅ What actually works:

• Start with your why (not your how)
• Build systems that compound over time  
• Focus on progress, not perfection

The breakthrough moment: When you realize ${topic} is about consistency, not intensity.`
    }
    
    if (platform === 'instagram') {
      return `Here are the 3 ${topic} mistakes I see ${audience} make:

1️⃣ Trying to do everything at once
2️⃣ Comparing their beginning to someone else's middle
3️⃣ Giving up when they don't see instant results

The reality? ${topic} is a marathon, not a sprint 🏃‍♀️

Start small, stay consistent, trust the process ✨`
    }
    
    // Default structure
    return `The 3 things that changed my ${topic} game:

• Focus on systems over goals
• Measure progress, not perfection
• Celebrate small wins daily

Game-changer: When you realize ${topic} is a skill you build, not a talent you're born with.`
  }

  private static generateOptimizedCTA(topic: string, audience: string, platform: string): string {
    const ctas = {
      linkedin: `What's been your biggest ${topic} challenge? Let's solve it together 👇`,
      instagram: `Which tip resonates most with you? Drop a 💯 below!`,
      tiktok: `What's your ${topic} struggle? Comment below 👇`,
      meta: `Anyone else relate to this? What's worked for you with ${topic}?`
    }
    
    return ctas[platform as keyof typeof ctas] || ctas.linkedin
  }

  private static generateOptimizedHashtags(topic: string, audience: string, platform: string): string {
    const platformTags = {
      linkedin: `#${topic} #${audience.replace(' ', '')} #productivity #growth #success`,
      instagram: `#${topic} #${audience.replace(' ', '')} #motivation #tips #growth #inspiration #success`,
      tiktok: `#${topic} #${audience.replace(' ', '')} #fyp #tips #viral #growth #advice`,
      meta: `#${topic} #${audience.replace(' ', '')} #community #advice #growth`
    }
    
    return platformTags[platform as keyof typeof platformTags] || platformTags.linkedin
  }
}

// Easy-to-use function
export function analyzeContent(
  originalPost: string,
  platform: string = "linkedin",
  targetAudience: string = "content creators",
  contentObjective: string = "engagement",
  toneVoice: string = "professional"
): AnalysisResponse {
  return ContentAnalyzer.analyzeContent({
    originalPost,
    platform,
    targetAudience,
    contentObjective,
    toneVoice
  })
} 