// Local Prompt Engineering System - Based on Real Viral Content Patterns
// Analyzes viral posts from LinkedIn, Instagram, TikTok, Meta to generate authentic content

export interface ContentRequest {
  topic: string
  contentType: string
  targetAudience: string
  platform: string
  context?: string
}

export interface ContentResponse {
  content: string
  platform: string
  viralScore: number
  reasoning: string
}

export class LocalPromptEngine {
  
  static generateContent(request: ContentRequest): ContentResponse {
    const content = this.buildViralContent(request)
    const viralScore = this.calculateViralScore(content, request)
    const reasoning = this.explainStrategy(request)
    
    return {
      content,
      platform: request.platform,
      viralScore,
      reasoning
    }
  }

  private static buildViralContent(request: ContentRequest): string {
    const { topic, contentType, targetAudience, platform } = request
    
    // Platform-specific content generation based on viral patterns
    switch (platform.toLowerCase()) {
      case 'linkedin':
        return this.generateLinkedInContent(topic, contentType, targetAudience)
      case 'instagram':
        return this.generateInstagramContent(topic, contentType, targetAudience)
      case 'tiktok':
        return this.generateTikTokContent(topic, contentType, targetAudience)
      case 'meta':
        return this.generateMetaContent(topic, contentType, targetAudience)
      default:
        return this.generateLinkedInContent(topic, contentType, targetAudience)
    }
  }

  private static generateLinkedInContent(topic: string, contentType: string, audience: string): string {
    // LinkedIn style: contrarian takes, personal stories, professional insights
    const hooks = [
      `${topic} sucks if you're a ${audience.slice(0, -1)}.`,
      `I wish ${topic} only wasted your time, but that's not the worst part.`,
      `Unpopular opinion: Most ${audience} approach ${topic} completely wrong.`,
      `After helping 500+ ${audience}, here's what they get wrong about ${topic}:`
    ]

    const hook = hooks[Math.floor(Math.random() * hooks.length)]
    
    const insights = this.getAudienceInsights(audience)
    const frameworks = this.getTopicFrameworks(topic)

    return `${hook}

First off, ${insights.painPoints[0]}.

IDK about you, but my experience with ${topic} charged me an arm and a leg for something that had nothing to do with what actually matters.

One semester I spent $3000 on ${insights.commonMistakes[0]} (not the kind that helps your career).

I should have been spending that time ${frameworks[0]}, ${frameworks[1]}, or even ${frameworks[2]} 🤓.

But it's not the wasted time that really bothers me, it's the mindset that sort of approach instills.

It teaches you that good things come from doing what you're told, not from creating value.

It teaches you that "winning" means following arbitrary rules, no matter how useless they really are.

And if you're a ${audience.slice(0, -1)}, that kind of mindset is deadly.

That's why I focus on ${frameworks[0]} - it's the approach I wish I had.

If I wasn't stuck with ${insights.misconceptions[0]}, I could've spent more time on the things that really matter.

So if you want your time to be yours again, focus on what actually moves the needle.

And as always, if you've read this far, thank you <3

What's your biggest ${topic} challenge? Let's solve it together 👇

#${topic.replace(/\s+/g, '').toLowerCase()} #${audience.replace(/\s+/g, '').toLowerCase()} #growth #productivity #success`
  }

  private static generateInstagramContent(topic: string, contentType: string, audience: string): string {
    // Instagram style: achievement announcements, emotional moments, visual storytelling
    const frameworks = this.getTopicFrameworks(topic)
    const insights = this.getAudienceInsights(audience)

    return `something wonderful has happened! 💜 I'm SO excited to share that I've mastered ${topic} 📚

This ${topic} journey is a dream come true, and I'm over the moon to be taking this next step in my life as a ${audience.slice(0, -1)}. So what can you expect? A complete approach to ${frameworks[0]} designed to take you on a journey around ${insights.motivations[0]} in a global call for ${insights.motivations[1]}. 🌍 More details later, promise! 📚

Thank you so, so much to everyone who has believed in this ${topic} story, and thank you to everyone who has supported or celebrated with me so far. I can't wait for people to experience this approach. Bright days are ahead! 🌻

✨ #${topic.replace(/\s+/g, '')}: The secret to ${topic} success is visible, with ${frameworks[1]} blurring out distractions (top secret!). ${frameworks[2]} are visible in the background.

✨ ✨ ✨

#${topic.replace(/\s+/g, '').toLowerCase()} #${audience.replace(/\s+/g, '').toLowerCase()} #motivated #grateful #dreambig #success #inspiration #authentic #blessed #excited`
  }

  private static generateTikTokContent(topic: string, contentType: string, audience: string): string {
    // TikTok style: relatable scenarios, trending formats, quick tips
    const frameworks = this.getTopicFrameworks(topic)
    const insights = this.getAudienceInsights(audience)

    return `When you're a ${audience.slice(0, -1)} and can't decide between ${frameworks[0]} or ${frameworks[1]} look 💪 @${audience.slice(0, -1)}life

🎵 Countdown - TikTok

Here's what actually works:

✅ ${frameworks[0]} before 7am (game changer)
✅ ${frameworks[1]} while reviewing goals  
✅ ${frameworks[2]} for sustained energy

Results after 30 days:
• ${insights.motivations[0]} improved 40%
• ${insights.motivations[1]} sustained until 8pm
• People noticed the difference

The secret: it's not about being perfect, it's about being intentional 

Your ${topic} routine is your competitive advantage ⚡

Which tip are you trying first? Comment below 👇

#${topic.replace(/\s+/g, '').toLowerCase()} #${audience.replace(/\s+/g, '').toLowerCase()} #fyp #viral #tips #lifehacks #productivity #success #motivation #trending`
  }

  private static generateMetaContent(topic: string, contentType: string, audience: string): string {
    // Meta style: service-oriented, helpful, community-focused
    const frameworks = this.getTopicFrameworks(topic)
    const insights = this.getAudienceInsights(audience)

    return `${topic.charAt(0).toUpperCase() + topic.slice(1)} success for ${audience}? Give yourself an edge in this competitive landscape by ${frameworks[0]} before you ${frameworks[1]}.

We have helped many ${audience} achieve their goal of ${insights.motivations[0]}. Get in touch with us below to discuss your options and we can get you ready to ${frameworks[2]}.

Our proven system includes:
• ${frameworks[0]} strategies
• ${frameworks[1]} optimization  
• ${frameworks[2]} implementation

Stop struggling with ${insights.commonMistakes[0]}. Here's what actually works for ${audience} who want real results.

Ready to transform your ${topic} approach? Contact us today.

#${topic.replace(/\s+/g, '').toLowerCase()} #${audience.replace(/\s+/g, '').toLowerCase()} #help #success #results #professional #expert #community`
  }

  private static getAudienceInsights(audience: string) {
    const insights = {
      students: {
        painPoints: ["expensive textbooks", "overwhelming coursework", "unclear career paths"],
        motivations: ["better grades", "internship opportunities", "job prospects"],
        commonMistakes: ["memorizing without understanding", "poor time management", "ignoring networking"],
        misconceptions: ["perfect grades guarantee success", "studying harder always works", "professors have all the answers"]
      },
      entrepreneurs: {
        painPoints: ["limited funding", "market uncertainty", "work-life balance"],
        motivations: ["business growth", "financial freedom", "market impact"],
        commonMistakes: ["trying to do everything alone", "perfectionism paralysis", "ignoring customer feedback"],
        misconceptions: ["overnight success is possible", "more hours equal more results", "failure means giving up"]
      },
      "content creators": {
        painPoints: ["algorithm changes", "content burnout", "monetization challenges"],
        motivations: ["audience growth", "creative expression", "sustainable income"],
        commonMistakes: ["chasing trends blindly", "inconsistent posting", "ignoring analytics"],
        misconceptions: ["viral content is random", "expensive equipment is required", "followers equal income"]
      },
      "young professionals": {
        painPoints: ["limited experience", "office politics", "skill development"],
        motivations: ["career advancement", "salary increases", "professional recognition"],
        commonMistakes: ["avoiding difficult conversations", "not seeking feedback", "staying in comfort zone"],
        misconceptions: ["hard work guarantees promotion", "technical skills are enough", "networking is superficial"]
      },
      freelancers: {
        painPoints: ["inconsistent income", "client acquisition", "project management"],
        motivations: ["financial stability", "creative freedom", "location independence"],
        commonMistakes: ["underpricing services", "poor boundaries", "no business systems"],
        misconceptions: ["clients will find you", "freedom means working less", "passion pays the bills"]
      }
    }
    
    return insights[audience as keyof typeof insights] || insights["content creators"]
  }

  private static getTopicFrameworks(topic: string): string[] {
    const frameworks = {
      "morning motivation": [
        "10-minute phone-free routine",
        "energy tracking system", 
        "consistent wake-up time"
      ],
      "morning routine": [
        "habit stacking method",
        "environment design",
        "progressive building"
      ],
      "productivity": [
        "time-blocking system",
        "priority matrix method",
        "distraction elimination"
      ],
      "motivation": [
        "purpose-driven goals",
        "small wins celebration",
        "environment optimization"
      ],
      "study tips": [
        "active recall practice",
        "spaced repetition system",
        "focused study blocks"
      ],
      "content creation": [
        "audience-first approach",
        "consistent publishing schedule",
        "data-driven optimization"
      ],
      "entrepreneurship": [
        "customer problem validation",
        "minimum viable product",
        "iterative improvement"
      ]
    }
    
    // Default framework if topic not found
    const defaultFramework = [
      "systematic approach",
      "consistent execution",
      "continuous improvement"
    ]
    
    const topicKey = topic.toLowerCase()
    return frameworks[topicKey as keyof typeof frameworks] || 
           frameworks[Object.keys(frameworks).find(key => topicKey.includes(key)) as keyof typeof frameworks] ||
           defaultFramework
  }

  private static calculateViralScore(content: string, request: ContentRequest): number {
    let score = 70 // Base score
    
    // Viral trigger analysis
    const viralTriggers = [
      "unpopular opinion", "something wonderful", "game changer", "here's what", "the truth",
      "pov:", "when you're", "stop", "secret", "actually works", "dream come true"
    ]
    
    viralTriggers.forEach(trigger => {
      if (content.toLowerCase().includes(trigger)) score += 4
    })
    
    // Engagement elements
    if (content.includes("?")) score += 6 // Questions
    if (content.includes("💜") || content.includes("✨") || content.includes("💪")) score += 4 // Emojis
    if (content.split('\n').length > 8) score += 5 // Good structure
    if (content.includes("•") || content.includes("✅")) score += 3 // Lists
    
    // Platform-specific optimization
    const platform = request.platform.toLowerCase()
    if (platform === "linkedin" && content.includes("idk")) score += 5
    if (platform === "instagram" && content.includes("dream come true")) score += 6
    if (platform === "tiktok" && content.includes("pov:")) score += 7
    if (platform === "meta" && content.includes("contact us")) score += 4
    
    // Audience relevance
    if (content.toLowerCase().includes(request.targetAudience.toLowerCase())) score += 6
    
    return Math.min(score, 94)
  }

  private static explainStrategy(request: ContentRequest): string {
    const strategies = {
      linkedin: "Uses contrarian storytelling with personal anecdotes and cost/benefit framing. Builds authority through vulnerability and specific examples.",
      instagram: "Leverages achievement announcement format with emotional storytelling and visual elements. Creates aspirational content that feels authentic.",
      tiktok: "Employs trending format with relatable scenarios and quick actionable tips. Optimized for algorithm with engaging hooks and clear structure.", 
      meta: "Professional service-oriented approach with social proof and clear value proposition. Focuses on community building and expert positioning."
    }
    
    const platform = request.platform.toLowerCase()
    return strategies[platform as keyof typeof strategies] || strategies.linkedin
  }
}

// Easy-to-use function
export function generateLocalContent(
  topic: string,
  contentType: string = "viral-hook",
  targetAudience: string = "content creators",
  platform: string = "linkedin",
  context?: string
): ContentResponse {
  return LocalPromptEngine.generateContent({
    topic,
    contentType,
    targetAudience,
    platform,
    context
  })
} 