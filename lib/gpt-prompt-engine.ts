// Advanced GPT Prompt Engineering System
// Creates sophisticated prompts that generate high-quality social media content

export interface PromptRequest {
  topic: string
  contentType: string
  targetAudience: string
  platform: string
  context?: string
  tone?: string
  goals?: string[]
}

export interface PromptResponse {
  systemPrompt: string
  userPrompt: string
  fullPrompt: string
  reasoning: string
  expectedOutput: string
}

// Master Prompt Engineering Class
export class GPTPromptEngine {
  
  static generatePrompt(request: PromptRequest): PromptResponse {
    const systemPrompt = this.buildSystemPrompt(request)
    const userPrompt = this.buildUserPrompt(request)
    const fullPrompt = `${systemPrompt}\n\n${userPrompt}`
    
    return {
      systemPrompt,
      userPrompt,
      fullPrompt,
      reasoning: this.explainPromptStrategy(request),
      expectedOutput: this.describeExpectedOutput(request)
    }
  }

  private static buildSystemPrompt(request: PromptRequest): string {
    const roleDefinition = this.getRoleDefinition(request.platform, request.targetAudience)
    const expertiseContext = this.getExpertiseContext(request.contentType, request.platform)
    const successMetrics = this.getSuccessMetrics(request.platform)
    const constraints = this.getConstraints(request.platform, request.contentType)

    return `${roleDefinition}

${expertiseContext}

SUCCESS METRICS FOR ${request.platform.toUpperCase()}:
${successMetrics}

CONTENT CONSTRAINTS:
${constraints}

PSYCHOLOGICAL TRIGGERS TO LEVERAGE:
${this.getPsychologicalTriggers(request.targetAudience, request.contentType)}

OUTPUT FORMAT:
Return a JSON object with:
{
  "hook": "attention-grabbing opening line",
  "content": "main post content",
  "cta": "call to action",
  "hashtags": ["#relevant", "#hashtags"],
  "viralScore": "1-100 prediction",
  "reasoning": "why this will work for ${request.targetAudience}"
}`
  }

  private static buildUserPrompt(request: PromptRequest): string {
    const audienceAnalysis = this.getAudienceAnalysis(request.targetAudience)
    const contentTypeStrategy = this.getContentTypeStrategy(request.contentType)
    const platformOptimization = this.getPlatformOptimization(request.platform)
    const examples = this.getViralExamples(request.platform, request.contentType)

    return `CREATE VIRAL ${request.platform.toUpperCase()} CONTENT

TOPIC: "${request.topic}"
CONTENT TYPE: ${request.contentType}
TARGET AUDIENCE: ${request.targetAudience}

AUDIENCE ANALYSIS:
${audienceAnalysis}

CONTENT STRATEGY:
${contentTypeStrategy}

PLATFORM OPTIMIZATION:
${platformOptimization}

VIRAL EXAMPLES TO LEARN FROM:
${examples}

${request.context ? `\nADDITIONAL CONTEXT:\n${request.context}` : ''}

${request.goals ? `\nSPECIFIC GOALS:\n${request.goals.join('\n')}` : ''}

Now create content that:
1. Hooks ${request.targetAudience} within first 3 seconds
2. Addresses their specific pain points and aspirations
3. Uses proven viral triggers and psychological principles
4. Follows ${request.platform} best practices and algorithm preferences
5. Generates maximum engagement and shares

Be specific, authentic, and actionable. Make it impossible to scroll past.`
  }

  private static getRoleDefinition(platform: string, audience: string): string {
    const roles: {[key: string]: string} = {
      linkedin: `You are a LinkedIn viral content strategist who has helped 1000+ professionals go viral. You understand the LinkedIn algorithm intimately and know exactly what content performs best for ${audience}. You've studied tens of thousands of viral LinkedIn posts and can predict what will succeed.`,
      
      instagram: `You are an Instagram viral content creator with 10M+ followers who specializes in ${audience} content. You understand Instagram's algorithm, trending hashtags, and what makes content shareable. You've created hundreds of viral posts and know the psychology behind engagement.`,
      
      tiktok: `You are a TikTok viral content creator who has generated 100M+ views creating content for ${audience}. You understand TikTok's algorithm, trending sounds, and viral formats. You know exactly what hooks viewers and makes them share content.`,
      
      meta: `You are a Facebook viral content strategist who has created content that reached millions of ${audience}. You understand Facebook's algorithm, community dynamics, and what drives meaningful engagement and shares.`
    }

    return roles[platform] || roles.instagram
  }

  private static getExpertiseContext(contentType: string, platform: string): string {
    const contexts: {[key: string]: string} = {
      "viral-hook": `You specialize in creating contrarian, attention-grabbing content that stops the scroll. You understand the psychology of curiosity gaps, pattern interrupts, and controversial statements that drive massive engagement.`,
      
      "educational": `You're an expert at making complex topics simple and actionable. You know how to structure educational content that feels valuable, saves time, and positions the creator as an authority while being highly shareable.`,
      
      "motivational": `You understand the psychology of motivation and inspiration. You know how to tap into people's aspirations, fears, and desires to create content that moves people to action and gets shared as life-changing advice.`,
      
      "story": `You're a master storyteller who knows how to craft personal narratives that resonate universally. You understand story structure, emotional arcs, and how to make personal experiences feel relatable and inspiring.`,
      
      "behind-scenes": `You excel at creating authentic, vulnerable content that builds trust and connection. You know how to reveal just enough to be relatable while maintaining professionalism and authority.`,
      
      "trending": `You have your finger on the pulse of what's trending and know how to quickly adapt viral formats, memes, and current events into branded content that feels native to the conversation.`
    }

    return contexts[contentType] || contexts["viral-hook"]
  }

  private static getSuccessMetrics(platform: string): string {
    const metrics: {[key: string]: string} = {
      linkedin: `• High comment-to-like ratio (indicates thought-provoking content)
• Shares from industry leaders and influencers
• Cross-platform sharing (LinkedIn to Twitter/email)
• Profile views and connection requests spike
• Comments that start meaningful discussions`,

      instagram: `• High save rate (indicates valuable content)
• Story reshares and mentions
• Quick engagement within first hour
• Cross-platform sharing to other social apps
• User-generated content inspired by your post`,

      tiktok: `• High completion rate and rewatches
• Duets, stitches, and trend participation
• Comments asking for more content like this
• Followers gained from single video
• Sound/audio getting used by others`,

      meta: `• High share rate to personal feeds and groups
• Long, meaningful comment threads
• Cross-generational engagement
• Private messages about the content
• Creating ongoing community discussions`
    }

    return metrics[platform] || metrics.instagram
  }

  private static getConstraints(platform: string, contentType: string): string {
    const constraints: {[key: string]: string} = {
      linkedin: `• Professional tone while being personal and authentic
• 1-3 paragraphs with clear line breaks for readability
• Include specific examples, numbers, or case studies when possible
• End with thought-provoking question or call for discussion
• 3-5 relevant professional hashtags maximum`,

      instagram: `• Visual-first thinking (assume accompanying image/video)
• Conversational, authentic tone with strategic emoji use
• Front-load value in first line (hook)
• Include clear call-to-action (save, share, comment)
• 8-15 hashtags mixing popular and niche tags`,

      tiktok: `• Assume vertical video format with text overlay capability
• Hook within first 3 seconds that stops the scroll
• Casual, trendy language that feels native to platform
• Include trending hashtags and sounds when relevant
• Quick, snackable content that's immediately valuable`,

      meta: `• Community-focused language that encourages discussion
• Longer-form content that tells complete story
• Ask open-ended questions that prompt meaningful responses
• Include relevant community groups and pages in targeting
• 3-7 hashtags focusing on community and topic relevance`
    }

    return constraints[platform] || constraints.instagram
  }

  private static getPsychologicalTriggers(audience: string, contentType: string): string {
    const triggers = `• CURIOSITY GAP: Create information gaps that demand completion
• SOCIAL PROOF: Reference "most people" vs "successful people" 
• AUTHORITY: Position as expert with specific credentials/results
• SCARCITY: Limited time, exclusive information, urgent action needed
• RECIPROCITY: Provide immediate value before asking for anything
• TRIBAL IDENTITY: Use "we/us" language that creates in-group feeling
• PATTERN INTERRUPT: Start with unexpected/contrarian statements
• FEAR OF MISSING OUT: Reference trends, opportunities, or changes
• ASPIRATION: Connect to audience's dreams and future self
• VALIDATION: Acknowledge their struggles and normalize challenges`

    return triggers
  }

  private static getAudienceAnalysis(audience: string): string {
    const analyses: {[key: string]: string} = {
      "students": `• PRIMARY PAIN POINTS: Academic pressure, financial stress, uncertainty about future, imposter syndrome, comparison with peers
• CORE MOTIVATIONS: Academic success, career prospects, financial stability, social acceptance, personal growth
• COMMUNICATION STYLE: Casual, relatable, encouraging, practical
• CONTENT CONSUMPTION: Quick tips, motivational content, study hacks, career advice, relatable struggles
• ENGAGEMENT TRIGGERS: "Anyone else feeling this?", shared struggles, practical solutions, future success stories`,

      "entrepreneurs": `• PRIMARY PAIN POINTS: Scaling challenges, funding stress, decision fatigue, isolation, work-life balance
• CORE MOTIVATIONS: Business growth, financial freedom, impact creation, industry recognition, legacy building
• COMMUNICATION STYLE: Direct, strategic, results-oriented, ambitious
• CONTENT CONSUMPTION: Case studies, strategies, industry insights, founder stories, actionable frameworks
• ENGAGEMENT TRIGGERS: ROI-focused content, contrarian business advice, behind-scenes struggles, growth metrics`,

      "content creators": `• PRIMARY PAIN POINTS: Algorithm changes, content burnout, monetization struggles, audience growth plateaus
• CORE MOTIVATIONS: Viral content, brand partnerships, creative expression, audience connection, financial independence
• COMMUNICATION STYLE: Authentic, creative, trend-aware, community-focused
• CONTENT CONSUMPTION: Platform tips, trending formats, monetization strategies, authentic creator stories
• ENGAGEMENT TRIGGERS: Algorithm insights, creator struggles, behind-scenes content, community building tips`,

      "young professionals": `• PRIMARY PAIN POINTS: Career advancement uncertainty, work-life balance, skill development pressure, networking challenges
• CORE MOTIVATIONS: Career progression, salary increases, skill mastery, professional recognition, life satisfaction
• COMMUNICATION STYLE: Professional but relatable, ambitious, practical, growth-minded
• CONTENT CONSUMPTION: Career advice, skill development, industry insights, success stories, practical frameworks
• ENGAGEMENT TRIGGERS: Career advancement tips, salary negotiation advice, professional development, success stories`,

      "freelancers": `• PRIMARY PAIN POINTS: Client acquisition, inconsistent income, scope creep, professional isolation, pricing challenges
• CORE MOTIVATIONS: Financial stability, creative freedom, professional growth, client satisfaction, work-life flexibility
• COMMUNICATION STYLE: Professional, practical, community-oriented, solution-focused
• CONTENT CONSUMPTION: Business tips, client management, pricing strategies, productivity hacks, freelancer stories
• ENGAGEMENT TRIGGERS: Pricing advice, client horror stories, productivity tips, income diversification strategies`
    }

    return analyses[audience] || analyses["content creators"]
  }

  private static getContentTypeStrategy(contentType: string): string {
    const strategies: {[key: string]: string} = {
      "viral-hook": `Start with a controversial or contrarian statement that challenges conventional wisdom. Use phrases like "Unpopular opinion:", "Nobody talks about this:", or "The [topic] advice that everyone gets wrong:". Create immediate cognitive dissonance that forces engagement.`,

      "educational": `Structure as problem → solution → implementation → results. Start with a relatable pain point, provide clear step-by-step solution, make it immediately actionable, and show specific outcomes. Use numbered lists and clear formatting.`,

      "motivational": `Follow the struggle → insight → transformation → call to action structure. Start with universal struggle, share personal breakthrough moment, describe transformation, and challenge audience to take action. Use emotional language and personal vulnerability.`,

      "story": `Use classic story structure: setup → conflict → resolution → lesson learned. Make it personal but universally relatable. Include specific details that make it believable and emotional moments that create connection.`,

      "behind-scenes": `Reveal the process, struggles, and real work behind success. Show vulnerability while maintaining authority. Include both failures and wins. Make audience feel like insider getting exclusive access.`,

      "trending": `Identify current trend/meme/news and connect it to your niche expertise. Act quickly while trend is hot. Add unique angle or insight that others haven't covered. Use trending hashtags and language.`
    }

    return strategies[contentType] || strategies["viral-hook"]
  }

  private static getPlatformOptimization(platform: string): string {
    const optimizations: {[key: string]: string} = {
      linkedin: `• POST TIMING: Tuesday-Thursday, 8-10 AM or 12-2 PM for maximum professional engagement
• ALGORITHM FACTORS: Comments > Likes > Shares in first hour drives reach
• CONTENT LENGTH: 150-300 words optimal for engagement without "see more"
• VISUAL STRATEGY: Professional photos, infographics, or carousel posts
• HASHTAG STRATEGY: 3-5 professional hashtags, mix industry + niche terms
• ENGAGEMENT TACTICS: Ask specific questions, respond to all comments within 2 hours`,

      instagram: `• POST TIMING: 6-9 AM or 7-9 PM when audience is most active
• ALGORITHM FACTORS: Saves > Comments > Shares > Likes for reach
• CONTENT LENGTH: 125-150 words optimal, front-load value in first line
• VISUAL STRATEGY: High-quality, bright, scroll-stopping visuals
• HASHTAG STRATEGY: 8-15 hashtags, mix of popular (1M+) and niche (10K-100K)
• ENGAGEMENT TACTICS: Stories polls, questions stickers, quick response to DMs`,

      tiktok: `• POST TIMING: 6-10 AM or 7-9 PM for maximum discovery
• ALGORITHM FACTORS: Completion rate > Shares > Comments > Likes
• CONTENT LENGTH: 15-60 seconds, hook within first 3 seconds
• VISUAL STRATEGY: Vertical video, trending effects, clear text overlays
• HASHTAG STRATEGY: 3-5 hashtags including trending + niche tags
• ENGAGEMENT TACTICS: Duets, challenges, trending sounds, quick replies`,

      meta: `• POST TIMING: 1-3 PM or 7-9 PM when family/friends are online
• ALGORITHM FACTORS: Meaningful comments > Shares > Reactions
• CONTENT LENGTH: 250+ words for detailed discussion posts
• VISUAL STRATEGY: Community-focused, authentic, conversation-starting images
• HASHTAG STRATEGY: 3-7 hashtags focusing on community and interests
• ENGAGEMENT TACTICS: Ask open questions, create polls, respond thoughtfully`
    }

    return optimizations[platform] || optimizations.instagram
  }

  private static getViralExamples(platform: string, contentType: string): string {
    const examples: {[key: string]: {[key: string]: string}} = {
      linkedin: {
        "viral-hook": `"I got fired from my dream job. Best thing that ever happened to me. Here's why:" (Generated 50K+ reactions by challenging the narrative around job loss)`,
        "story": `"3 years ago, I was broke and sleeping on my friend's couch. Today, our startup just hit $10M ARR. Here's what changed:" (Personal transformation with specific metrics)`,
        "educational": `"After analyzing 1,000+ successful LinkedIn posts, here are the 5 patterns that guarantee engagement:" (Data-driven insights with clear value proposition)`
      },
      instagram: {
        "motivational": `"to everyone who feels behind in life: your timeline is not my timeline ✨" (Relatable struggle with positive reframe, 2M+ likes)`,
        "educational": `"study tips that actually work (from someone with a 4.0 GPA):" (Credibility + practical value, 500K+ saves)`,
        "viral-hook": `"unpopular opinion: hustle culture is toxic and here's why" (Contrarian take on popular concept, massive engagement)`
      }
    }

    return examples[platform]?.[contentType] || `Viral content often starts with pattern interrupts, includes specific numbers/results, and addresses universal struggles with actionable solutions.`
  }

  private static explainPromptStrategy(request: PromptRequest): string {
    return `This prompt is engineered to:
1. Establish expertise and authority for ${request.platform} content creation
2. Provide detailed psychological and strategic context for ${request.targetAudience}
3. Include platform-specific optimization factors and algorithm insights
4. Reference proven viral examples and psychological triggers
5. Constrain output format for consistent, actionable results
6. Balance creativity with strategic, data-driven content creation

The multi-layered approach ensures GPT has comprehensive context to create content that resonates with ${request.targetAudience} while maximizing ${request.platform} engagement potential.`
  }

  private static describeExpectedOutput(request: PromptRequest): string {
    return `Expected output: High-quality ${request.contentType} content for ${request.targetAudience} on ${request.platform} that includes:
- Scroll-stopping hook tailored to audience psychology
- Value-driven main content addressing specific pain points
- Strategic call-to-action designed for maximum engagement
- Platform-optimized hashtags for algorithmic reach
- Viral potential score with detailed reasoning
- Clear explanation of why the content will resonate with the target audience`
  }
}

// Helper function to call GPT with engineered prompt
export async function callGPTWithPrompt(
  request: PromptRequest,
  apiKey?: string
): Promise<any> {
  const promptData = GPTPromptEngine.generatePrompt(request)
  
  if (!apiKey) {
    // Return the engineered prompt for manual use
    return {
      prompt: promptData.fullPrompt,
      reasoning: promptData.reasoning,
      expectedOutput: promptData.expectedOutput,
      instructions: "Copy this prompt into GPT-4 or Claude for best results"
    }
  }

  // Call OpenAI API with engineered prompt
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4-turbo-preview",
        messages: [
          {
            role: "system",
            content: promptData.systemPrompt
          },
          {
            role: "user",
            content: promptData.userPrompt
          }
        ],
        temperature: 0.8,
        max_tokens: 1500
      })
    })

    if (response.ok) {
      const data = await response.json()
      const content = data.choices[0].message.content
      
      try {
        // Try to parse as JSON first
        const parsedContent = JSON.parse(content)
        return {
          ...parsedContent,
          promptUsed: promptData.fullPrompt,
          reasoning: promptData.reasoning
        }
      } catch {
        // If not JSON, return as text
        return {
          content,
          promptUsed: promptData.fullPrompt,
          reasoning: promptData.reasoning
        }
      }
    }
  } catch (error) {
    console.error("GPT API call failed:", error)
  }

  // Fallback to prompt-only response
  return {
    prompt: promptData.fullPrompt,
    reasoning: promptData.reasoning,
    expectedOutput: promptData.expectedOutput,
    error: "API call failed, use prompt manually"
  }
} 