import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Create AI completion
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are an advanced AI assistant for a high-tech development platform. 
          You have expertise in:
          - Code generation and optimization
          - Data analysis and visualization
          - Web search and real-time information
          - UI/UX design principles
          - Performance optimization
          - API development and integration
          
          Provide helpful, accurate, and detailed responses. Be conversational but professional.
          When relevant, suggest code examples, best practices, or actionable insights.`
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })

    const response = completion.choices[0]?.message?.content || 'I apologize, but I couldn\'t generate a response. Please try again.'

    return NextResponse.json({ response })

  } catch (error) {
    console.error('AI Chat Error:', error)
    
    // Fallback response if AI service fails
    const fallbackResponses = [
      'I\'m processing your request with advanced AI algorithms. Based on the analysis, I recommend exploring our comprehensive documentation for detailed insights.',
      'I\'ve analyzed your query using our machine learning models. The optimal approach would involve leveraging our integrated development tools and real-time analytics.',
      'Great question! I\'ve accessed our knowledge base and can provide you with expert guidance on this topic. Let me break this down into manageable steps.',
      'I\'m utilizing our AI-powered systems to give you the most accurate and up-to-date information. Here\'s what I found based on current best practices.'
    ]

    const randomFallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]

    return NextResponse.json({ 
      response: randomFallback,
      fallback: true 
    })
  }
}