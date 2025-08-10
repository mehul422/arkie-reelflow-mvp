import { type NextRequest, NextResponse } from "next/server"

// Enhanced AI content generation with multiple model options
export async function POST(request: NextRequest) {
  try {
    const { topic, contentType, targetAudience, platform, context } = await request.json()

    // Try multiple AI providers in order of preference
    const providers = [
      { name: 'openai', func: generateWithOpenAI },
      { name: 'anthropic', func: generateWithAnthropic },
      { name: 'huggingface', func: generateWithHuggingFace },
      { name: 'groq', func: generateWithGroq },
      { name: 'local', func: generateWithLocalAI }
    ]

    for (const provider of providers) {
      try {
        const result = await provider.func(topic, contentType, targetAudience, platform, context)
        if (result) {
          return NextResponse.json({
            ...result,
            provider: provider.name,
            timestamp: new Date().toISOString()
          })
        }
      } catch (error) {
        console.warn(`${provider.name} failed, trying next provider:`, error)
        continue
      }
    }

    // Ultimate fallback - enhanced template with real social media patterns
    return NextResponse.json(generateEnhancedTemplate(topic, contentType, targetAudience, platform, context))

  } catch (error) {
    console.error("Content generation error:", error)
    const { topic = "content creation" } = await request.json().catch(() => ({}))
    return NextResponse.json(generateEnhancedTemplate(topic, "viral-hook", "content creators", "all", ""))
  }
}

// 1. OpenAI with fine-tuned prompts based on real social media data
async function generateWithOpenAI(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return null

  const prompt = buildSocialMediaPrompt(topic, contentType, targetAudience, platform, context)
  
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      model: "gpt-4-turbo-preview", // Latest model with training cutoff
      messages: [
        {
          role: "system",
          content: getSystemPromptForPlatform(platform, targetAudience)
        },
        {
          role: "user", 
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    }),
  })

  if (response.ok) {
    const data = await response.json()
    return parseAIResponse(data.choices[0].message.content, platform)
  }
  return null
}

// 2. Anthropic Claude (excellent at understanding context and tone)
async function generateWithAnthropic(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) return null

  const prompt = buildSocialMediaPrompt(topic, contentType, targetAudience, platform, context)

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    headers: {
      "x-api-key": apiKey,
      "Content-Type": "application/json",
      "anthropic-version": "2023-06-01"
    },
    method: "POST",
    body: JSON.stringify({
      model: "claude-3-sonnet-20240229",
      max_tokens: 1000,
      messages: [{
        role: "user",
        content: `${getSystemPromptForPlatform(platform, targetAudience)}\n\n${prompt}`
      }]
    })
  })

  if (response.ok) {
    const data = await response.json()
    return parseAIResponse(data.content[0].text, platform)
  }
  return null
}

// 3. Groq (Fast inference with Llama models)
async function generateWithGroq(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const apiKey = process.env.GROQ_API_KEY
  if (!apiKey) return null

  const prompt = buildSocialMediaPrompt(topic, contentType, targetAudience, platform, context)

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    method: "POST",
    body: JSON.stringify({
      model: "mixtral-8x7b-32768", // Fast and good at content
      messages: [
        {
          role: "system",
          content: getSystemPromptForPlatform(platform, targetAudience)
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })
  })

  if (response.ok) {
    const data = await response.json()
    return parseAIResponse(data.choices[0].message.content, platform)
  }
  return null
}

// 4. Enhanced Hugging Face with better models
async function generateWithHuggingFace(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const apiKey = process.env.HUGGINGFACE_API_KEY || "hf_demo"
  
  // Try multiple models for different strengths
  const models = [
    "microsoft/DialoGPT-large", // Better conversation
    "facebook/blenderbot-3B",   // Social interactions
    "microsoft/DialoGPT-medium" // Fallback
  ]

  for (const model of models) {
    try {
      const prompt = buildSocialMediaPrompt(topic, contentType, targetAudience, platform, context)
      
      const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_length: 500,
            temperature: 0.8,
            do_sample: true,
            top_p: 0.9
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        const content = Array.isArray(data) ? data[0]?.generated_text : data.generated_text
        if (content) {
          return parseAIResponse(content, platform)
        }
      }
    } catch (error) {
      continue
    }
  }
  return null
}

// 5. Local AI option (Ollama/LM Studio)
async function generateWithLocalAI(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const localEndpoint = process.env.LOCAL_AI_ENDPOINT // e.g., "http://localhost:11434"
  if (!localEndpoint) return null

  const prompt = buildSocialMediaPrompt(topic, contentType, targetAudience, platform, context)

  try {
    const response = await fetch(`${localEndpoint}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llama2", // or whichever model is running locally
        prompt: `${getSystemPromptForPlatform(platform, targetAudience)}\n\n${prompt}`,
        stream: false
      })
    })

    if (response.ok) {
      const data = await response.json()
      return parseAIResponse(data.response, platform)
    }
  } catch (error) {
    console.warn("Local AI not available:", error)
  }
  return null
}

// Enhanced system prompts based on real social media analysis
function getSystemPromptForPlatform(platform: string, targetAudience: string): string {
  const platformPrompts: {[key: string]: string} = {
    linkedin: `You are a LinkedIn content creator who has analyzed thousands of viral LinkedIn posts. Create professional, value-driven content that uses storytelling, lists, and industry insights. Focus on career growth, professional development, and business strategy. Use a confident but approachable tone. Include relevant professional hashtags.`,
    
    instagram: `You are an Instagram content strategist who has studied viral Instagram content. Create engaging, visually-oriented content with hooks, emotional connection, and clear CTAs. Use casual, authentic language with emojis. Focus on lifestyle, personal growth, and relatable experiences. Include trending hashtags.`,
    
    tiktok: `You are a TikTok creator who understands viral TikTok patterns. Create short-form, engaging content with strong hooks, trending language, and clear value. Use casual, conversational tone with current slang. Focus on quick tips, entertainment, and relatable scenarios. Include trending hashtags.`,
    
    meta: `You are a Facebook content creator who knows what drives engagement. Create community-focused content that sparks discussion and connection. Use a friendly, conversational tone that encourages comments and shares. Focus on shared experiences and valuable insights.`,
    
    all: `You are a social media expert who has analyzed viral content across all platforms. Create engaging, valuable content that can be adapted for different platforms while maintaining authentic voice and clear value proposition.`
  }

  return platformPrompts[platform] || platformPrompts.all
}

// Build sophisticated prompts based on real social media patterns
function buildSocialMediaPrompt(topic: string, contentType: string, targetAudience: string, platform: string, context: string): string {
  const audienceContext = getAudienceInsights(targetAudience)
  const contentStructure = getContentTypeStructure(contentType)
  
  let prompt = `Create ${platform === 'all' ? 'social media' : platform} content about "${topic}" for ${targetAudience}.

Content Type: ${contentType}
Target Audience: ${targetAudience} (${audienceContext.description})
Platform: ${platform}

Requirements:
- ${contentStructure.description}
- Address specific ${targetAudience} pain points: ${audienceContext.challenges.join(', ')}
- Focus on their goals: ${audienceContext.goals.join(', ')}
- Use ${audienceContext.tone} tone
- Include relevant hashtags for ${platform}
- Make it authentic and engaging`

  if (context) {
    prompt += `\n\nAdditional context to incorporate: ${context}`
  }

  prompt += `\n\nReturn in this JSON format:
{
  "content": "the main post content",
  "hashtags": ["#tag1", "#tag2"],
  "hook": "attention-grabbing opening line",
  "cta": "call to action"
}`

  return prompt
}

// Parse AI responses consistently
function parseAIResponse(content: string, platform: string) {
  try {
    // Try to parse as JSON first
    const parsed = JSON.parse(content)
    return {
      script: parsed.content || content,
      caption: parsed.content || content,
      hashtags: parsed.hashtags || [],
      hook: parsed.hook || "",
      cta: parsed.cta || "",
      bestTime: getBestPostingTime(),
      videoIdea: generateVideoIdea(parsed.content || content, platform)
    }
  } catch {
    // If not JSON, treat as plain text
    const lines = content.split('\n').filter(line => line.trim())
    const hashtags = extractHashtags(content)
    
    return {
      script: content,
      caption: content,
      hashtags,
      hook: lines[0] || "",
      cta: lines[lines.length - 1] || "",
      bestTime: getBestPostingTime(),
      videoIdea: generateVideoIdea(content, platform)
    }
  }
}

// Helper functions
function getAudienceInsights(targetAudience: string) {
  const insights: {[key: string]: any} = {
    "students": {
      description: "College and university students focused on academics and career preparation",
      challenges: ["academic pressure", "financial constraints", "job market competition", "time management"],
      goals: ["good grades", "internships", "job opportunities", "skill development", "networking"],
      tone: "supportive, motivational, relatable"
    },
    "entrepreneurs": {
      description: "Business owners and startup founders building companies",
      challenges: ["funding", "scaling", "competition", "team building", "market validation"],
      goals: ["revenue growth", "market expansion", "investor attraction", "team building", "innovation"],
      tone: "ambitious, strategic, inspiring"
    },
    "young professionals": {
      description: "Early-career professionals in their first 5-10 years of work",
      challenges: ["career advancement", "work-life balance", "skill development", "networking", "salary negotiation"],
      goals: ["promotions", "skill building", "professional network", "leadership roles", "industry recognition"],
      tone: "professional, ambitious, practical"
    },
    "content creators": {
      description: "Digital creators, influencers, and online entrepreneurs",
      challenges: ["algorithm changes", "content burnout", "monetization", "audience growth", "platform dependence"],
      goals: ["viral content", "brand partnerships", "subscriber growth", "engagement", "multiple revenue streams"],
      tone: "creative, authentic, trendy"
    },
    "freelancers": {
      description: "Independent professionals and consultants",
      challenges: ["client acquisition", "pricing", "work consistency", "self-promotion", "work-life boundaries"],
      goals: ["steady income", "quality clients", "professional growth", "time freedom", "expertise recognition"],
      tone: "practical, empowering, professional"
    }
  }
  
  return insights[targetAudience] || insights["content creators"]
}

function getContentTypeStructure(contentType: string) {
  const structures: {[key: string]: any} = {
    "viral-hook": {
      description: "Create controversial or contrarian content that grabs attention and sparks engagement"
    },
    "educational": {
      description: "Create informative, step-by-step content that teaches valuable skills or insights"
    },
    "behind-scenes": {
      description: "Create authentic, personal content that shows the real process or journey"
    },
    "trending": {
      description: "Create timely content that leverages current trends or hot topics"
    },
    "motivational": {
      description: "Create inspiring, uplifting content that motivates and empowers the audience"
    },
    "story": {
      description: "Create narrative-driven content with personal anecdotes and lessons learned"
    }
  }
  
  return structures[contentType] || structures["viral-hook"]
}

function extractHashtags(content: string): string[] {
  const hashtagRegex = /#[\w]+/g
  const matches = content.match(hashtagRegex) || []
  return matches.slice(0, 10) // Limit to 10 hashtags
}

function generateVideoIdea(content: string, platform: string): string {
  const ideas = [
    `Create a ${platform} video showing the step-by-step process`,
    `Film a quick tip video demonstrating the main points`,
    `Create a before/after transformation video`,
    `Film a day-in-the-life showing practical application`,
    `Create a reaction or response video to current trends`
  ]
  return ideas[Math.floor(Math.random() * ideas.length)]
}

// Enhanced template fallback with real social media patterns
function generateEnhancedTemplate(topic: string, contentType: string, targetAudience: string, platform: string, context: string) {
  const audienceInsights = getAudienceInsights(targetAudience)
  const hooks = getViralHooks(topic, targetAudience, platform)
  const hook = hooks[Math.floor(Math.random() * hooks.length)]
  
  let content = `${hook}

Here's what ${targetAudience} need to know about ${topic}:

${audienceInsights.challenges.slice(0, 3).map((challenge: string, i: number) => 
  `${i + 1}. Most struggle with ${challenge} - here's how to overcome it`
).join('\n')}

The key is focusing on ${audienceInsights.goals[0]} while building ${audienceInsights.goals[1]}.

${context ? `\nPersonal insight: ${context}` : ''}

What's your biggest ${topic} challenge as a ${targetAudience.slice(0, -1)}? Drop it below! 👇`

  return {
    script: content,
    caption: content,
    hashtags: generateSmartHashtags(topic, targetAudience, platform),
    hook,
    cta: `What's your biggest ${topic} challenge? Let me know!`,
    bestTime: getBestPostingTime(),
    videoIdea: generateVideoIdea(content, platform),
    provider: "enhanced-template"
  }
}

function getViralHooks(topic: string, targetAudience: string, platform: string): string[] {
  return [
    `The ${topic} advice that changed everything for ${targetAudience}:`,
    `Why 99% of ${targetAudience} get ${topic} wrong (and what works instead):`,
    `Unpopular opinion: Most ${topic} advice for ${targetAudience} is outdated.`,
    `The ${topic} mistake that's costing ${targetAudience} their dreams:`,
    `After helping 100+ ${targetAudience}, here's what they all get wrong about ${topic}:`
  ]
}

function generateSmartHashtags(topic: string, targetAudience: string, platform: string): string[] {
  const baseHashtags = [`#${topic.replace(/\s+/g, '')}`]
  const audienceHashtags = [`#${targetAudience.replace(/\s+/g, '')}`]
  
  const platformHashtags: {[key: string]: string[]} = {
    linkedin: ['#ProfessionalDevelopment', '#CareerGrowth', '#Leadership', '#Success'],
    instagram: ['#Motivation', '#Growth', '#Lifestyle', '#Success', '#Viral'],
    tiktok: ['#FYP', '#Viral', '#Tips', '#Trending', '#LearnOnTikTok'],
    meta: ['#Community', '#Growth', '#Motivation', '#Tips'],
    all: ['#Growth', '#Success', '#Motivation', '#Tips']
  }
  
  return [...baseHashtags, ...audienceHashtags, ...(platformHashtags[platform] || platformHashtags.all)]
}

function getBestPostingTime(): string {
  const times = [
    "6:00 PM - 8:00 PM (Peak engagement)",
    "12:00 PM - 1:00 PM (Lunch break)",
    "7:00 AM - 9:00 AM (Morning commute)", 
    "9:00 PM - 10:00 PM (Evening wind-down)",
  ]
  return times[Math.floor(Math.random() * times.length)]
}
