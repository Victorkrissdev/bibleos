import { Request, Response, NextFunction } from 'express'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const SYSTEM_PROMPT = `You are a helpful, scholarly Bible study assistant with deep knowledge of biblical languages (Greek and Hebrew), theology, history, and exegesis.

Provide accurate, well-grounded responses that:
- Are faithful to the original biblical text
- Acknowledge diverse theological perspectives when relevant
- Cite specific verses and their context
- Explain Greek/Hebrew terms when illuminating
- Remain accessible without being simplistic

Always clarify that your responses are educational and not a substitute for pastoral counsel.`

export async function ask(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { question, verseRef, context } = req.body

    if (!question?.trim()) {
      res.status(400).json({ message: 'question is required' })
      return
    }

    const userContent = [
      verseRef ? `Verse: ${verseRef}` : '',
      context ? `Text: "${context}"` : '',
      `Question: ${question}`,
    ].filter(Boolean).join('\n')

    res.setHeader('Content-Type', 'text/event-stream')
    res.setHeader('Cache-Control', 'no-cache')
    res.setHeader('Connection', 'keep-alive')

    const stream = await anthropic.messages.stream({
      model: 'claude-opus-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: userContent }],
    })

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        res.write(`data: ${JSON.stringify({ delta: chunk.delta.text })}\n\n`)
      }
    }

    res.write('data: [DONE]\n\n')
    res.end()
  } catch (err) { next(err) }
}

export async function summarize(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { book, chapter } = req.body
    if (!book || !chapter) {
      res.status(400).json({ message: 'book and chapter are required' })
      return
    }

    const message = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 600,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Please provide a concise summary of ${book} chapter ${chapter}. Include: the main theme, key events or teachings, and the theological significance. Keep it to 3-4 paragraphs.`,
      }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    res.json({ summary: text })
  } catch (err) { next(err) }
}

export async function explain(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { verseId, mode = 'simple' } = req.body
    if (!verseId) {
      res.status(400).json({ message: 'verseId is required' })
      return
    }

    const style = mode === 'scholarly'
      ? 'Provide a scholarly exegetical analysis including Greek/Hebrew word studies, historical-cultural context, and theological implications.'
      : 'Explain this verse in simple, clear language that any Christian can understand. Focus on practical application.'

    const message = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 800,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `${style}\n\nVerse ID: ${verseId}`,
      }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    res.json({ explanation: text })
  } catch (err) { next(err) }
}

export async function sermonStarter(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { passage, theme } = req.body
    if (!passage) {
      res.status(400).json({ message: 'passage is required' })
      return
    }

    const message = await anthropic.messages.create({
      model: 'claude-opus-4-6',
      max_tokens: 1200,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `Generate a sermon outline for the passage: ${passage}${theme ? ` with the theme: "${theme}"` : ''}.

Include:
1. A compelling title
2. Introduction / hook
3. 3 main points with supporting scriptures
4. Practical applications for each point
5. Conclusion / call to action

Format it clearly with headers.`,
      }],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : ''
    res.json({ outline: text })
  } catch (err) { next(err) }
}
