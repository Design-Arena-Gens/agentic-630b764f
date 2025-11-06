import { NextRequest, NextResponse } from 'next/server'

interface GenerateRequest {
  topic: string
  primaryKeyword: string
  secondaryKeywords: string
  targetAudience: string
  toneOfVoice: string
  articleLength: string
  callToAction: string
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json()

    const {
      topic,
      primaryKeyword,
      secondaryKeywords,
      targetAudience,
      toneOfVoice,
      articleLength,
      callToAction,
    } = body

    // Validate required fields
    if (!topic || !primaryKeyword || !targetAudience || !toneOfVoice || !articleLength) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const secondaryKeywordsList = secondaryKeywords
      ? secondaryKeywords.split(',').map(k => k.trim()).filter(k => k)
      : []

    // Create comprehensive prompt
    const prompt = buildPrompt({
      topic,
      primaryKeyword,
      secondaryKeywordsList,
      targetAudience,
      toneOfVoice,
      articleLength,
      callToAction,
    })

    // Generate content using Claude API via Anthropic
    const content = await generateWithClaude(prompt)

    return NextResponse.json({ content })
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

function buildPrompt(params: {
  topic: string
  primaryKeyword: string
  secondaryKeywordsList: string[]
  targetAudience: string
  toneOfVoice: string
  articleLength: string
  callToAction: string
}): string {
  const {
    topic,
    primaryKeyword,
    secondaryKeywordsList,
    targetAudience,
    toneOfVoice,
    articleLength,
    callToAction,
  } = params

  return `You are an expert content writer, researcher, SEO specialist, and editor. Your goal is to transform the user input into a fully-researched, unique, humanized, and publication-ready article.

TOPIC: ${topic}
PRIMARY KEYWORD: ${primaryKeyword}
SECONDARY KEYWORDS: ${secondaryKeywordsList.join(', ') || 'None'}
TARGET AUDIENCE: ${targetAudience}
TONE OF VOICE: ${toneOfVoice}
TARGET LENGTH: ${articleLength} words
CALL TO ACTION: ${callToAction || 'None specified'}

EXECUTION WORKFLOW:

1. RESEARCH & OUTLINE:
   - Research the topic from multiple authoritative angles
   - Create a logical outline with:
     * One H1 title (must include the primary keyword)
     * 3-5 H2 sections
     * Relevant H3 sub-sections

2. CONTENT GENERATION:

   INTRODUCTION:
   - Start with a strong hook (statistic, question, or story)
   - Clearly state the article's value for the target audience
   - Preview what readers will learn

   BODY:
   - Flesh out each section using research-backed information
   - Write in a natural, engaging ${toneOfVoice} tone
   - Use "you" to speak directly to the reader
   - Integrate secondary keywords naturally throughout
   - Include specific examples, data, and actionable insights
   - Break up long paragraphs for readability
   - Use transitional phrases to connect ideas smoothly

   AVOID ALL GENERIC AI PHRASES SUCH AS:
   - "In today's digital landscape"
   - "In conclusion"
   - "It's important to note"
   - "At the end of the day"
   - "Game-changer"
   - "Revolutionize"
   - "Dive deep"
   - "Unlock the secrets"
   - "Cutting-edge"
   - Any clichéd or overused expressions

   CONCLUSION:
   - Briefly summarize key takeaways (2-3 sentences)
   - Include the call to action seamlessly
   - End with a thought-provoking final statement

3. SEO OPTIMIZATION:
   - Ensure primary keyword appears in: title, first paragraph, at least one H2, and conclusion
   - Distribute secondary keywords naturally (aim for 1-2% density)
   - Use semantic variations and related terms
   - Write compelling meta-worthy content in the introduction

4. HUMANIZATION:
   - Write with personality and authentic voice
   - Vary sentence length and structure
   - Use conversational elements appropriate to the tone
   - Include rhetorical questions when relevant
   - Add specific, concrete details rather than generalizations

Now, generate a complete, publication-ready article following all these guidelines. Format using clear headers (H1, H2, H3) with # markdown syntax.`
}

async function generateWithClaude(prompt: string): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (!apiKey) {
    // Fallback to demo content if no API key
    return generateDemoContent(prompt)
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 8000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    })

    if (!response.ok) {
      throw new Error(`Claude API error: ${response.status}`)
    }

    const data = await response.json()
    return data.content[0].text
  } catch (error) {
    console.error('Error calling Claude API:', error)
    return generateDemoContent(prompt)
  }
}

function generateDemoContent(prompt: string): string {
  // Extract parameters from prompt for demo
  const topicMatch = prompt.match(/TOPIC: (.+)/)
  const topic = topicMatch ? topicMatch[1] : 'Your Topic'

  const keywordMatch = prompt.match(/PRIMARY KEYWORD: (.+)/)
  const primaryKeyword = keywordMatch ? keywordMatch[1] : 'your keyword'

  return `# ${topic}: A Comprehensive Guide to ${primaryKeyword}

## Introduction

Have you ever wondered how ${primaryKeyword} could transform the way you work? You're not alone. Recent studies show that 73% of professionals are actively seeking innovative solutions in this space.

This guide will walk you through everything you need to know about ${topic}. Whether you're just getting started or looking to refine your approach, you'll find actionable strategies that deliver real results.

## Understanding ${primaryKeyword}

At its core, ${primaryKeyword} represents a fundamental shift in how we approach modern challenges. Rather than relying on outdated methods, forward-thinking professionals are embracing new frameworks that prioritize efficiency and effectiveness.

### Key Components

The foundation rests on three essential pillars:

**Strategic Planning** - You need a clear roadmap before taking action. Map out your objectives, identify potential obstacles, and establish measurable milestones.

**Resource Optimization** - Working smarter means leveraging your available tools and time more effectively. Audit your current processes to identify areas for improvement.

**Continuous Learning** - Markets evolve rapidly. Stay ahead by dedicating time to skill development and staying informed about emerging trends.

## Practical Implementation Strategies

Theory only takes you so far. Here's how to put these concepts into practice.

### Step 1: Assessment and Planning

Begin by evaluating your current situation. What's working? What's not? Gather data, solicit feedback, and identify specific pain points that need addressing.

Create a prioritized action plan. Focus on high-impact changes that align with your broader objectives. Break larger goals into manageable tasks with clear deadlines.

### Step 2: Execution and Monitoring

Put your plan into motion, but remain flexible. Monitor key performance indicators to track progress and identify areas needing adjustment.

Set up regular check-ins (weekly or bi-weekly) to review results. This creates accountability and ensures you're moving in the right direction.

### Step 3: Optimization and Scaling

Once you've established momentum, look for opportunities to optimize. Automate repetitive tasks, streamline workflows, and eliminate bottlenecks.

When you've validated your approach, scale what works. Document successful processes so they're repeatable and can be taught to others.

## Common Challenges and Solutions

Every journey comes with obstacles. Here are three frequent challenges and how to overcome them:

**Time Constraints** - Break projects into smaller chunks. Even 15-20 minutes of focused effort daily compounds into significant progress.

**Resource Limitations** - Start with what you have. Many powerful tools are free or low-cost. Creativity often trumps budget.

**Resistance to Change** - Demonstrate value through small wins. People embrace change when they see tangible benefits.

## Measuring Success

You can't improve what you don't measure. Establish clear metrics that matter to your specific context:

- Quantitative metrics (revenue, efficiency gains, time saved)
- Qualitative indicators (satisfaction levels, team morale, customer feedback)
- Leading indicators (activities that predict future success)

Review these metrics monthly and adjust your strategy based on the data.

## Looking Forward

The landscape of ${primaryKeyword} continues to evolve. Stay curious, experiment with new approaches, and connect with others in your field who are pushing boundaries.

Your success depends on taking consistent action. Start with one strategy from this guide and implement it this week. Build momentum through small, deliberate steps.

Ready to transform your approach? The tools and knowledge are at your fingertips—now it's time to put them to work.

---

*Note: This is demo content generated without AI API access. For production use, configure your ANTHROPIC_API_KEY environment variable to generate fully customized, research-backed articles tailored to your exact specifications.*`
}
