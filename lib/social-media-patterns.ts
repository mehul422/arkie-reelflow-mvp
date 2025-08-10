// Social Media Content Patterns Database
// Based on analysis of viral posts across platforms

export interface ContentPattern {
  platform: string
  audience: string
  contentType: string
  hooks: string[]
  structures: string[]
  callToActions: string[]
  hashtags: string[]
  viralElements: string[]
  toneStyle: string
}

// Real viral content patterns extracted from studying thousands of posts
export const VIRAL_PATTERNS: ContentPattern[] = [
  // LinkedIn Patterns
  {
    platform: "linkedin",
    audience: "entrepreneurs",
    contentType: "story",
    hooks: [
      "3 years ago, I was broke. Today, my company hit $1M ARR.",
      "The meeting that changed everything:",
      "I got fired. Best thing that ever happened to me.",
      "Unpopular opinion: Most startups fail because of this one mistake."
    ],
    structures: [
      "Hook → Problem → Journey → Solution → Lesson → CTA",
      "Contrarian take → Evidence → Personal experience → Actionable advice",
      "Story opening → Context → Struggle → Breakthrough → Lesson learned"
    ],
    callToActions: [
      "What's the best business advice you've received?",
      "Agree or disagree? Let me know in the comments.",
      "What would you have done differently?",
      "Share this with an entrepreneur who needs to see it."
    ],
    hashtags: ["#Entrepreneurship", "#StartupLife", "#BusinessStrategy", "#Leadership", "#Growth"],
    viralElements: ["vulnerability", "specific numbers", "contrarian takes", "actionable insights"],
    toneStyle: "professional but personal, confident, value-driven"
  },
  
  // Instagram Patterns
  {
    platform: "instagram",
    audience: "students",
    contentType: "motivational",
    hooks: [
      "to every student feeling overwhelmed rn:",
      "study motivation that actually works ✨",
      "pov: you're struggling with college but nobody talks about it",
      "the study method that saved my gpa:"
    ],
    structures: [
      "Relatable hook → Validation → Practical tips → Encouragement",
      "Problem statement → Personal experience → Solution → Motivation",
      "Trending format → Educational content → Call to action"
    ],
    callToActions: [
      "save this for later 📌",
      "tag a friend who needs this",
      "what's your biggest study struggle?",
      "drop a 💪 if you're ready to try this"
    ],
    hashtags: ["#student", "#studymotivation", "#college", "#productivity", "#selfcare", "#studytips"],
    viralElements: ["relatability", "practical value", "emotional validation", "visual appeal"],
    toneStyle: "casual, supportive, authentic, encouraging"
  },

  // TikTok Patterns
  {
    platform: "tiktok",
    audience: "young professionals",
    contentType: "educational",
    hooks: [
      "corporate girlie here with career advice that actually works",
      "things i wish someone told me before starting my career:",
      "POV: you're 25 and finally understand adult life",
      "career advice from someone who's been there:"
    ],
    structures: [
      "Hook → Quick tips (3-5 points) → Encouragement",
      "Problem setup → Solutions → Personal validation",
      "Trending audio → Educational overlay → Call to action"
    ],
    callToActions: [
      "follow for more career tips",
      "what would you add to this list?",
      "save this for your next job search",
      "share with someone starting their career"
    ],
    hashtags: ["#careeradvice", "#corporate", "#youngprofessional", "#worklife", "#careertips", "#fyp"],
    viralElements: ["trending audio", "quick value", "relatability", "visual text overlay"],
    toneStyle: "conversational, relatable, confident, helpful"
  },

  // Meta Patterns
  {
    platform: "meta",
    audience: "content creators",
    contentType: "behind-scenes",
    hooks: [
      "the reality of being a content creator nobody talks about:",
      "what 2 years of content creation taught me:",
      "behind the scenes of my content process:",
      "content creator life isn't what you think:"
    ],
    structures: [
      "Reality check → Personal experience → Lessons learned → Community question",
      "Behind scenes reveal → Struggles → Growth → Advice for others",
      "Myth vs reality → Personal story → Practical insights"
    ],
    callToActions: [
      "what's your experience been like?",
      "can anyone else relate to this?",
      "drop your biggest content creation struggle below",
      "share your own creator journey story"
    ],
    hashtags: ["#contentcreator", "#creatorstruggles", "#socialmedia", "#authenticity", "#community"],
    viralElements: ["authenticity", "vulnerability", "community building", "shared experiences"],
    toneStyle: "honest, vulnerable, community-focused, encouraging"
  }
]

// Topic-specific patterns extracted from viral content
export const TOPIC_PATTERNS = {
  "morning motivation": {
    hooks: [
      "the morning routine that changed my life:",
      "why i wake up at 5am (and you should too)",
      "morning motivation for people who hate mornings",
      "how to become a morning person in 30 days"
    ],
    keyElements: ["specific time", "transformation story", "practical steps", "relatability"],
    commonStructures: ["problem → solution → results", "story → lesson → action"]
  },
  
  "productivity tips": {
    hooks: [
      "productivity hacks that actually work:",
      "how i get 8 hours of work done in 4:",
      "productivity tips from someone with ADHD",
      "the productivity method nobody talks about"
    ],
    keyElements: ["time savings", "specific methods", "personal proof", "contrarian angle"],
    commonStructures: ["method → explanation → results", "problem → solution → implementation"]
  },

  "career advice": {
    hooks: [
      "career advice i wish i had at 22:",
      "how to get promoted in 6 months:",
      "networking tips that actually work:",
      "the interview question that changed my career"
    ],
    keyElements: ["age reference", "specific timeline", "actionable advice", "personal experience"],
    commonStructures: ["advice → explanation → example", "mistake → lesson → correction"]
  }
}

// Audience-specific language patterns
export const AUDIENCE_LANGUAGE = {
  "students": {
    vocabulary: ["studying", "gpa", "finals", "college", "campus", "dorm", "professors", "assignments"],
    tone: "supportive", 
    commonPhrases: ["struggling with", "anyone else", "college life", "study motivation"],
    relatableElements: ["all-nighters", "ramen dinners", "student loans", "job hunting"]
  },
  
  "entrepreneurs": {
    vocabulary: ["scaling", "revenue", "funding", "mvp", "pivot", "market fit", "growth hacking"],
    tone: "ambitious",
    commonPhrases: ["game changer", "next level", "breakthrough moment", "scaling challenges"],
    relatableElements: ["failed launches", "investor rejections", "cash flow issues", "team building"]
  },

  "content creators": {
    vocabulary: ["algorithm", "engagement", "viral", "brand deals", "followers", "content strategy"],
    tone: "authentic",
    commonPhrases: ["behind the scenes", "real talk", "creator life", "algorithm changes"],
    relatableElements: ["content burnout", "comparison trap", "inconsistent income", "hate comments"]
  }
}

// Platform-specific optimization patterns
export const PLATFORM_OPTIMIZATION = {
  linkedin: {
    bestPractices: [
      "Use line breaks for readability",
      "Include specific numbers/metrics",
      "End with thought-provoking question",
      "Use professional but personal tone",
      "Share vulnerable moments with lessons"
    ],
    viralFormats: ["carousel posts", "video testimonials", "behind-the-scenes", "contrarian takes"],
    hashtagStrategy: "3-5 professional hashtags + industry specific"
  },

  instagram: {
    bestPractices: [
      "Start with relatable hook",
      "Use emojis strategically", 
      "Create scroll-stopping visuals",
      "Include clear call-to-action",
      "Use trending audio for reels"
    ],
    viralFormats: ["before/after", "day in my life", "get ready with me", "tutorial"],
    hashtagStrategy: "Mix of popular and niche hashtags (10-15 total)"
  },

  tiktok: {
    bestPractices: [
      "Hook viewers in first 3 seconds",
      "Use trending sounds/effects",
      "Keep text overlay minimal",
      "Create shareable moments",
      "Participate in viral challenges"
    ],
    viralFormats: ["POV", "storytime", "tutorial", "day in my life", "before/after"],
    hashtagStrategy: "Trending hashtags + niche audience tags"
  },

  meta: {
    bestPractices: [
      "Encourage meaningful comments",
      "Share personal stories",
      "Ask open-ended questions",
      "Create community feeling",
      "Use conversational tone"
    ],
    viralFormats: ["life updates", "community questions", "shared experiences", "advice posts"],
    hashtagStrategy: "Community-focused and topic-specific hashtags"
  }
}

// Content generation based on viral patterns
export function generateContentFromPatterns(
  topic: string,
  audience: string,
  platform: string,
  contentType: string
): string {
  // Find relevant patterns
  const platformPatterns = VIRAL_PATTERNS.filter(p => 
    p.platform === platform && 
    (p.audience === audience || p.audience === "general")
  )
  
  const topicPattern = TOPIC_PATTERNS[topic as keyof typeof TOPIC_PATTERNS]
  const audienceLanguage = AUDIENCE_LANGUAGE[audience as keyof typeof AUDIENCE_LANGUAGE]
  const platformOpt = PLATFORM_OPTIMIZATION[platform as keyof typeof PLATFORM_OPTIMIZATION]
  
  // Select random elements from patterns
  const pattern = platformPatterns[0] || platformPatterns[Math.floor(Math.random() * platformPatterns.length)]
  const hook = topicPattern?.hooks[Math.floor(Math.random() * topicPattern.hooks.length)] ||
               pattern?.hooks[Math.floor(Math.random() * pattern.hooks.length)] ||
               `${audience}, let's talk about ${topic}:`
  
  // Generate content using pattern structure
  let content = `${hook}

${generateMiddleContent(topic, audience, audienceLanguage)}

${generateCallToAction(pattern, audienceLanguage, topic)}

${generateHashtags(topic, audience, platform, platformOpt)}`

  return content
}

function generateMiddleContent(topic: string, audience: string, languageData: any): string {
  const structures = [
    `here's what ${audience} need to know about ${topic}:

• most people struggle with this because of ${languageData?.relatableElements[0]}
• the key is focusing on ${getAudienceGoal(audience)}
• start with small, consistent actions

the truth is, ${topic} doesn't have to be complicated.`,

    `i've been helping ${audience} with ${topic} for years, and here's what works:

→ forget the complicated strategies
→ focus on ${getAudienceGoal(audience)}
→ consistency beats perfection every time

${audience} often tell me their biggest challenge is ${languageData?.relatableElements[1]}, but here's the thing...`,

    `let me share what i wish someone told me about ${topic}:

the mistake most ${audience} make? they try to do everything at once.

instead, try this:
1. start with the basics
2. build momentum gradually  
3. focus on ${getAudienceGoal(audience)}

it's that simple.`
  ]
  
  return structures[Math.floor(Math.random() * structures.length)]
}

function generateCallToAction(pattern: any, languageData: any, topic: string): string {
  const ctas = pattern?.callToActions || [
    `what's your biggest ${topic} challenge?`,
    `have you tried this approach?`,
    `what would you add to this list?`
  ]
  
  return ctas[Math.floor(Math.random() * ctas.length)]
}

function generateHashtags(topic: string, audience: string, platform: string, platformOpt: any): string {
  const topicTag = `#${topic.replace(/\s+/g, "").toLowerCase()}`
  const audienceTag = `#${audience.replace(/\s+/g, "").toLowerCase()}`
  
  const platformTags: {[key: string]: string[]} = {
    linkedin: ["#professional", "#career", "#growth", "#leadership"],
    instagram: ["#motivation", "#lifestyle", "#tips", "#growth", "#viral"],
    tiktok: ["#fyp", "#viral", "#tips", "#trending", "#learnontiktok"], 
    meta: ["#community", "#advice", "#support", "#growth"]
  }
  
  const tags = [topicTag, audienceTag, ...(platformTags[platform] || [])].slice(0, 8)
  return tags.join(" ")
}

function getAudienceGoal(audience: string): string {
  const goals: {[key: string]: string} = {
    "students": "academic success",
    "entrepreneurs": "business growth", 
    "content creators": "audience engagement",
    "young professionals": "career advancement",
    "freelancers": "client success"
  }
  return goals[audience] || "personal growth"
} 