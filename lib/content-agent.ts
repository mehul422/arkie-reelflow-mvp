// Advanced Agentic Content Creation System
// Multiple specialized agents work together to create optimal content

export interface ContentRequest {
  topic: string
  contentType: string
  targetAudience: string
  platform: string
  context?: string
  goals?: string[]
  constraints?: string[]
}

export interface AgentResponse {
  content: string
  reasoning: string
  confidence: number
  suggestions: string[]
  viralScore: number
}

export interface ContentAnalysis {
  audienceAlignment: number
  platformOptimization: number
  viralPotential: number
  emotionalImpact: number
  callToActionStrength: number
  improvements: string[]
}

// Main Content Agent Orchestrator
export class ContentCreationAgent {
  private analysisAgent: AudienceAnalysisAgent
  private creativeAgent: CreativeWritingAgent
  private optimizationAgent: OptimizationAgent
  private validationAgent: ValidationAgent

  constructor() {
    this.analysisAgent = new AudienceAnalysisAgent()
    this.creativeAgent = new CreativeWritingAgent()
    this.optimizationAgent = new OptimizationAgent()
    this.validationAgent = new ValidationAgent()
  }

  async generateContent(request: ContentRequest): Promise<AgentResponse> {
    // Step 1: Analyze audience and context
    const audienceInsights = await this.analysisAgent.analyzeAudience(request)
    console.log(`🧠 Analysis Agent: ${audienceInsights.reasoning}`)

    // Step 2: Generate initial content
    const initialContent = await this.creativeAgent.createContent(request, audienceInsights)
    console.log(`✍️ Creative Agent: ${initialContent.reasoning}`)

    // Step 3: Optimize for platform and virality
    const optimizedContent = await this.optimizationAgent.optimize(initialContent, request)
    console.log(`🚀 Optimization Agent: ${optimizedContent.reasoning}`)

    // Step 4: Validate and refine
    const finalContent = await this.validationAgent.validate(optimizedContent, request)
    console.log(`✅ Validation Agent: ${finalContent.reasoning}`)

    return finalContent
  }

  async iterativeImprovement(
    request: ContentRequest, 
    previousContent: string, 
    feedback: string
  ): Promise<AgentResponse> {
    // Analyze what went wrong with previous content
    const analysis = await this.validationAgent.analyzeContent(previousContent, request)
    
    // Create improved version based on analysis and feedback
    const improvedRequest = {
      ...request,
      context: `${request.context || ''}\n\nPrevious attempt feedback: ${feedback}\nAreas to improve: ${analysis.improvements.join(', ')}`
    }

    return this.generateContent(improvedRequest)
  }
}

// Specialized Agents

class AudienceAnalysisAgent {
  async analyzeAudience(request: ContentRequest) {
    const audienceData = this.getAudienceProfile(request.targetAudience)
    const platformData = this.getPlatformContext(request.platform)
    
    const reasoning = `Analyzing ${request.targetAudience} on ${request.platform}: 
    Primary challenges: ${audienceData.challenges.join(', ')}
    Key motivations: ${audienceData.motivations.join(', ')}
    Platform behavior: ${platformData.behavior}
    Optimal tone: ${audienceData.preferredTone}`

    return {
      audience: audienceData,
      platform: platformData,
      reasoning,
      confidence: 0.9,
      recommendations: this.generateRecommendations(audienceData, platformData, request)
    }
  }

  private getAudienceProfile(audience: string) {
    const profiles: {[key: string]: any} = {
      "students": {
        challenges: ["academic pressure", "financial stress", "time management", "career uncertainty"],
        motivations: ["academic success", "future career", "social connection", "personal growth"],
        preferredTone: "supportive, relatable, encouraging",
        painPoints: ["overwhelm", "imposter syndrome", "comparison with peers"],
        aspirations: ["good grades", "internships", "job offers", "work-life balance"],
        language: ["stressed", "overwhelmed", "grinind", "study life", "college vibes"],
        contentPreferences: ["practical tips", "motivation", "study hacks", "career advice"]
      },
      "entrepreneurs": {
        challenges: ["scaling", "funding", "team building", "market competition", "burnout"],
        motivations: ["business growth", "financial freedom", "impact", "innovation"],
        preferredTone: "ambitious, strategic, inspiring, direct",
        painPoints: ["cash flow", "decision fatigue", "isolation", "market uncertainty"],
        aspirations: ["unicorn status", "exit", "market leadership", "legacy building"],
        language: ["scaling", "growth hacking", "MVP", "product-market fit", "runway"],
        contentPreferences: ["case studies", "strategies", "founder stories", "industry insights"]
      },
      "content creators": {
        challenges: ["algorithm changes", "content burnout", "monetization", "audience growth"],
        motivations: ["viral content", "brand partnerships", "creative expression", "community building"],
        preferredTone: "authentic, creative, trendy, relatable",
        painPoints: ["creative block", "algorithm dependency", "income instability"],
        aspirations: ["viral fame", "brand deals", "creative freedom", "influence"],
        language: ["viral", "algorithm", "engagement", "content game", "creator life"],
        contentPreferences: ["trends", "behind-the-scenes", "tutorials", "authentic stories"]
      }
    }
    return profiles[audience] || profiles["students"]
  }

  private getPlatformContext(platform: string) {
    const contexts: {[key: string]: any} = {
      "linkedin": {
        behavior: "Professional networking, career-focused, value-driven engagement",
        optimalLength: "150-300 words",
        bestPractices: ["storytelling", "professional insights", "industry commentary"],
        viralElements: ["contrarian takes", "personal vulnerability", "actionable advice"]
      },
      "instagram": {
        behavior: "Visual-first, lifestyle-focused, authentic connection",
        optimalLength: "100-150 words",
        bestPractices: ["visual storytelling", "relatable content", "lifestyle integration"],
        viralElements: ["aesthetic appeal", "relatability", "save-worthy content"]
      },
      "tiktok": {
        behavior: "Entertainment-first, trend-driven, quick consumption",
        optimalLength: "50-100 words",
        bestPractices: ["trending formats", "quick value", "entertainment factor"],
        viralElements: ["trending audio", "quick hooks", "shareable moments"]
      }
    }
    return contexts[platform] || contexts["instagram"]
  }

  private generateRecommendations(audienceData: any, platformData: any, request: ContentRequest) {
    return [
      `Address ${audienceData.painPoints[0]} directly in the hook`,
      `Use ${audienceData.preferredTone} tone throughout`,
      `Include ${platformData.viralElements[0]} for platform optimization`,
      `Focus on ${audienceData.aspirations[0]} as the main benefit`
    ]
  }
}

class CreativeWritingAgent {
  async createContent(request: ContentRequest, insights: any) {
    const hook = this.generateHook(request, insights)
    const body = this.generateBody(request, insights)
    const cta = this.generateCTA(request, insights)
    const hashtags = this.generateHashtags(request, insights)

    const content = `${hook}

${body}

${cta}

${hashtags}`

    const reasoning = `Created content using ${insights.audience.preferredTone} tone, 
    addressing ${insights.audience.painPoints[0]} with focus on ${insights.audience.aspirations[0]}.
    Applied ${request.platform} best practices: ${insights.platform.bestPractices.join(', ')}`

    return {
      content,
      reasoning,
      confidence: 0.85,
      elements: { hook, body, cta, hashtags }
    }
  }

  private generateHook(request: ContentRequest, insights: any) {
    const audienceData = insights.audience
    const platform = request.platform

    const hookTemplates = {
      "linkedin": [
        `The ${request.topic} advice that transformed my ${audienceData.aspirations[0]}:`,
        `After 3 years of ${request.topic} mistakes, here's what ${request.targetAudience} need to know:`,
        `Unpopular opinion: Most ${request.topic} advice for ${request.targetAudience} is wrong.`
      ],
      "instagram": [
        `${request.targetAudience}, let's talk about ${request.topic} for a sec ✨`,
        `the ${request.topic} reality check we all need:`,
        `POV: you're a ${request.targetAudience.slice(0, -1)} trying to figure out ${request.topic}`
      ],
      "tiktok": [
        `${request.topic} tips for ${request.targetAudience} that actually work:`,
        `things about ${request.topic} that make sense as a ${request.targetAudience.slice(0, -1)}:`,
        `${request.targetAudience} explaining ${request.topic}:`
      ]
    }

    const templates = hookTemplates[platform as keyof typeof hookTemplates] || hookTemplates.instagram
    return templates[Math.floor(Math.random() * templates.length)]
  }

  private generateBody(request: ContentRequest, insights: any) {
    const audienceData = insights.audience
    const challenges = audienceData.challenges.slice(0, 3)
    const solutions = audienceData.aspirations.slice(0, 3)

    return `here's what ${request.targetAudience} need to know about ${request.topic}:

${challenges.map((challenge: string, i: number) => 
  `${i + 1}. most struggle with ${challenge} - here's how ${request.topic} helps`
).join('\n')}

the key is focusing on ${solutions[0]} while building ${solutions[1]}.

${request.context ? `\npersonal insight: ${request.context}` : ''}

the truth is, ${request.topic} doesn't have to be overwhelming for ${request.targetAudience}.`
  }

  private generateCTA(request: ContentRequest, insights: any) {
    const audienceData = insights.audience
    
    const ctas = [
      `what's your biggest ${request.topic} challenge as a ${request.targetAudience.slice(0, -1)}?`,
      `which of these ${request.topic} tips resonates most with you?`,
      `how has ${request.topic} impacted your ${audienceData.aspirations[0]}?`,
      `what ${request.topic} advice would you add to this list?`
    ]

    return ctas[Math.floor(Math.random() * ctas.length)]
  }

  private generateHashtags(request: ContentRequest, insights: any) {
    const topicTag = `#${request.topic.replace(/\s+/g, "").toLowerCase()}`
    const audienceTag = `#${request.targetAudience.replace(/\s+/g, "").toLowerCase()}`
    
    const platformTags: {[key: string]: string[]} = {
      "linkedin": ["#professional", "#career", "#growth", "#leadership", "#success"],
      "instagram": ["#motivation", "#lifestyle", "#tips", "#growth", "#viral", "#authentic"],
      "tiktok": ["#fyp", "#viral", "#tips", "#trending", "#learnontiktok", "#advice"],
      "meta": ["#community", "#advice", "#support", "#growth", "#tips"]
    }

    const tags = [
      topicTag,
      audienceTag,
      ...(platformTags[request.platform] || platformTags.instagram)
    ].slice(0, 8)

    return tags.join(" ")
  }
}

class OptimizationAgent {
  async optimize(content: any, request: ContentRequest) {
    const analysis = this.analyzeContent(content.content, request)
    const optimizations = this.generateOptimizations(analysis, request)
    
    let optimizedContent = content.content

    // Apply optimizations
    for (const optimization of optimizations) {
      optimizedContent = this.applyOptimization(optimizedContent, optimization)
    }

    const reasoning = `Applied ${optimizations.length} optimizations:
    ${optimizations.map(opt => `- ${opt.type}: ${opt.description}`).join('\n')}`

    return {
      ...content,
      content: optimizedContent,
      reasoning: content.reasoning + '\n\n' + reasoning,
      confidence: Math.min(content.confidence + 0.1, 0.95),
      optimizations
    }
  }

  private analyzeContent(content: string, request: ContentRequest) {
    return {
      viralElements: this.detectViralElements(content, request.platform),
      emotionalTriggers: this.detectEmotionalTriggers(content),
      callToActionStrength: this.analyzeCallToAction(content),
      platformAlignment: this.analyzePlatformAlignment(content, request.platform),
      audienceRelevance: this.analyzeAudienceRelevance(content, request.targetAudience)
    }
  }

  private generateOptimizations(analysis: any, request: ContentRequest) {
    const optimizations = []

    if (analysis.viralElements.score < 0.7) {
      optimizations.push({
        type: "viral",
        description: "Added contrarian element to hook",
        priority: "high"
      })
    }

    if (analysis.emotionalTriggers.score < 0.6) {
      optimizations.push({
        type: "emotional",
        description: "Enhanced emotional connection",
        priority: "medium"
      })
    }

    if (analysis.callToActionStrength < 0.8) {
      optimizations.push({
        type: "cta",
        description: "Strengthened call-to-action",
        priority: "high"
      })
    }

    return optimizations
  }

  private applyOptimization(content: string, optimization: any) {
    // Apply specific optimizations based on type
    switch (optimization.type) {
      case "viral":
        return content.replace(/^([^:]+):/, "Unpopular opinion: $1 (and why it matters):")
      case "emotional":
        return content.replace(/the truth is,/, "here's the real talk:")
      case "cta":
        return content.replace(/\?$/, "? drop your thoughts below! 👇")
      default:
        return content
    }
  }

  private detectViralElements(content: string, platform: string) {
    const viralKeywords = ["unpopular opinion", "nobody talks about", "changed my life", "game changer"]
    const score = viralKeywords.filter(keyword => 
      content.toLowerCase().includes(keyword)
    ).length / viralKeywords.length

    return { score, elements: viralKeywords }
  }

  private detectEmotionalTriggers(content: string) {
    const emotions = ["struggle", "overwhelmed", "excited", "frustrated", "proud", "grateful"]
    const score = emotions.filter(emotion => 
      content.toLowerCase().includes(emotion)
    ).length / emotions.length

    return { score, triggers: emotions }
  }

  private analyzeCallToAction(content: string) {
    const ctaStrength = content.includes("?") ? 0.8 : 0.4
    return ctaStrength
  }

  private analyzePlatformAlignment(content: string, platform: string) {
    // Platform-specific analysis
    return 0.8 // Simplified for now
  }

  private analyzeAudienceRelevance(content: string, audience: string) {
    // Check if content addresses audience-specific needs
    return 0.9 // Simplified for now
  }
}

class ValidationAgent {
  async validate(content: any, request: ContentRequest) {
    const analysis = await this.analyzeContent(content.content, request)
    const finalScore = this.calculateFinalScore(analysis)
    
    const suggestions = this.generateSuggestions(analysis, request)

    const reasoning = `Final validation complete:
    Audience Alignment: ${(analysis.audienceAlignment * 100).toFixed(0)}%
    Platform Optimization: ${(analysis.platformOptimization * 100).toFixed(0)}%
    Viral Potential: ${(analysis.viralPotential * 100).toFixed(0)}%
    Overall Score: ${(finalScore * 100).toFixed(0)}%`

    return {
      ...content,
      reasoning: content.reasoning + '\n\n' + reasoning,
      confidence: finalScore,
      viralScore: Math.round(analysis.viralPotential * 100),
      analysis,
      suggestions
    }
  }

  async analyzeContent(content: string, request: ContentRequest): Promise<ContentAnalysis> {
    return {
      audienceAlignment: this.calculateAudienceAlignment(content, request.targetAudience),
      platformOptimization: this.calculatePlatformOptimization(content, request.platform),
      viralPotential: this.calculateViralPotential(content, request.platform),
      emotionalImpact: this.calculateEmotionalImpact(content),
      callToActionStrength: this.calculateCTAStrength(content),
      improvements: this.identifyImprovements(content, request)
    }
  }

  private calculateFinalScore(analysis: ContentAnalysis): number {
    return (
      analysis.audienceAlignment * 0.25 +
      analysis.platformOptimization * 0.25 +
      analysis.viralPotential * 0.3 +
      analysis.emotionalImpact * 0.1 +
      analysis.callToActionStrength * 0.1
    )
  }

  private calculateAudienceAlignment(content: string, audience: string): number {
    // Analyze how well content addresses audience needs
    const audienceKeywords = {
      "students": ["study", "academic", "college", "grade", "exam", "stress"],
      "entrepreneurs": ["business", "scale", "growth", "revenue", "startup", "market"],
      "content creators": ["viral", "content", "algorithm", "engagement", "creator", "audience"]
    }

    const keywords = audienceKeywords[audience as keyof typeof audienceKeywords] || []
    const matches = keywords.filter(keyword => 
      content.toLowerCase().includes(keyword)
    ).length

    return Math.min(matches / keywords.length + 0.3, 1.0)
  }

  private calculatePlatformOptimization(content: string, platform: string): number {
    const platformChecks = {
      "linkedin": () => {
        let score = 0.5
        if (content.includes("professional") || content.includes("career")) score += 0.2
        if (content.length > 150 && content.length < 400) score += 0.2
        if (content.includes("#")) score += 0.1
        return Math.min(score, 1.0)
      },
      "instagram": () => {
        let score = 0.5
        if (content.includes("✨") || content.includes("💫")) score += 0.1
        if (content.includes("save this") || content.includes("tag")) score += 0.2
        if (content.length < 200) score += 0.2
        return Math.min(score, 1.0)
      },
      "tiktok": () => {
        let score = 0.5
        if (content.includes("POV") || content.includes("tips")) score += 0.2
        if (content.length < 150) score += 0.2
        if (content.includes("#fyp")) score += 0.1
        return Math.min(score, 1.0)
      }
    }

    return platformChecks[platform as keyof typeof platformChecks]?.() || 0.7
  }

  private calculateViralPotential(content: string, platform: string): number {
    let score = 0.4
    
    const viralTriggers = [
      "unpopular opinion", "nobody talks about", "changed my life", 
      "game changer", "mind blown", "secret", "hack"
    ]
    
    viralTriggers.forEach(trigger => {
      if (content.toLowerCase().includes(trigger)) score += 0.1
    })

    if (content.includes("?")) score += 0.1 // Engagement trigger
    if (content.split('\n').length > 3) score += 0.1 // Good structure

    return Math.min(score, 1.0)
  }

  private calculateEmotionalImpact(content: string): number {
    const emotionalWords = [
      "struggle", "overwhelmed", "excited", "frustrated", "proud", 
      "grateful", "anxious", "confident", "motivated", "inspired"
    ]
    
    const matches = emotionalWords.filter(word => 
      content.toLowerCase().includes(word)
    ).length

    return Math.min(matches / 3, 1.0)
  }

  private calculateCTAStrength(content: string): number {
    let score = 0.3
    
    if (content.includes("?")) score += 0.3
    if (content.includes("comment") || content.includes("thoughts")) score += 0.2
    if (content.includes("share") || content.includes("tag")) score += 0.2
    
    return Math.min(score, 1.0)
  }

  private identifyImprovements(content: string, request: ContentRequest): string[] {
    const improvements = []
    
    if (!content.includes("?")) {
      improvements.push("Add engagement question")
    }
    
    if (content.length > 300 && request.platform === "tiktok") {
      improvements.push("Shorten for TikTok format")
    }
    
    if (!content.includes("#")) {
      improvements.push("Add relevant hashtags")
    }
    
    return improvements
  }

  private generateSuggestions(analysis: ContentAnalysis, request: ContentRequest): string[] {
    const suggestions = []
    
    if (analysis.viralPotential < 0.7) {
      suggestions.push("Consider adding a contrarian hook for more viral potential")
    }
    
    if (analysis.emotionalImpact < 0.6) {
      suggestions.push("Include more emotional language to connect with audience")
    }
    
    if (analysis.callToActionStrength < 0.8) {
      suggestions.push("Strengthen call-to-action with specific engagement request")
    }
    
    return suggestions
  }
}

// Main export function for easy integration
export async function generateAgenticContent(request: ContentRequest): Promise<AgentResponse> {
  const agent = new ContentCreationAgent()
  return await agent.generateContent(request)
}

export async function improveContent(
  request: ContentRequest,
  previousContent: string,
  feedback: string
): Promise<AgentResponse> {
  const agent = new ContentCreationAgent()
  return await agent.iterativeImprovement(request, previousContent, feedback)
} 