import { streamText, convertToModelMessages } from 'ai'
import { createClient } from '@/lib/supabase/server'

export const maxDuration = 30

const algorithmExplanations: Record<string, string> = {
  bubble:
    'Bubble Sort is a simple sorting algorithm that repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. It continues until the list is sorted.',
  merge:
    'Merge Sort is a divide-and-conquer algorithm that divides the array into halves, recursively sorts them, and then merges them back together in sorted order.',
  quick:
    'Quick Sort is a divide-and-conquer algorithm that picks a pivot element and partitions the array around it, placing smaller elements on the left and larger on the right.',
  insertion:
    'Insertion Sort builds the sorted array one element at a time by iterating through an input array and inserting each element into its correct position in the sorted portion.',
}

export async function POST(req: Request) {
  try {
    const { messages, algorithm, userId } = await req.json()

    const supabase = await createClient()

    // Verify user is authenticated
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.id !== userId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const algorithmName = (algorithm || 'bubble').toLowerCase()
    const systemPrompt = `You are an expert computer science tutor specializing in algorithm education. 
You are helping a student understand sorting algorithms, specifically ${algorithmName} sort.

Key information about ${algorithmName} sort:
${algorithmExplanations[algorithmName] || algorithmExplanations.bubble}

Provide clear, concise explanations that help the student understand:
- How the algorithm works step-by-step
- Why it's efficient or inefficient
- Time and space complexity
- Real-world applications
- Tips for implementing it correctly

Keep responses focused and educational. Use examples when helpful. Keep responses brief and to the point.`

    // Convert messages to model format if needed - messages may have 'parts' from useChat
    const modelMessages = await convertToModelMessages(messages)

    const result = streamText({
      model: 'openai/gpt-4-turbo',
      system: systemPrompt,
      messages: modelMessages,
      temperature: 0.7,
      maxTokens: 500,
    })

    // Save chat message to database (non-blocking)
    if (user && messages && messages.length > 0) {
      const lastUserMessage = messages[messages.length - 1]
      const messageContent =
        typeof lastUserMessage?.content === 'string'
          ? lastUserMessage.content
          : lastUserMessage?.text || ''

      try {
        await supabase.from('chat_history').insert({
          user_id: user.id,
          algorithm: algorithmName,
          user_message: messageContent,
        })
      } catch (err) {
        console.error('[v0] Failed to save chat:', err)
      }
    }

    return result.toUIMessageStreamResponse()
  } catch (error) {
    console.error('Chat API error:', error)
    return new Response('Internal Server Error', { status: 500 })
  }
}
