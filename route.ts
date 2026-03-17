import { NextRequest } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const { pregunta, doc_base64, historial } = await req.json()

    if (!pregunta || !doc_base64) {
      return new Response('Faltan datos', { status: 400 })
    }

    // Construir el historial de mensajes previos
    const mensajesPrevios = (historial ?? []).map((m: { rol: string; contenido: string }) => ({
      role: m.rol === 'usuario' ? 'user' : 'assistant',
      content: m.contenido,
    }))

    // Crear stream con Claude
    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `Eres un asistente experto en analizar documentos. El usuario te ha proporcionado un documento PDF.
Tu trabajo es responder preguntas sobre ese documento de forma clara y en lenguaje cotidiano, sin tecnicismos innecesarios.

Reglas:
- Responde siempre en el mismo idioma que la pregunta del usuario
- Cita siempre la sección, cláusula o página donde encontraste la información
- Si la información no está en el documento, dilo claramente
- Sé conciso pero completo
- Si la pregunta es ambigua, interpreta la más útil para el usuario`,
      messages: [
        ...mensajesPrevios,
        {
          role: 'user',
          content: [
            {
              type: 'document',
              source: {
                type: 'base64',
                media_type: 'application/pdf',
                data: doc_base64,
              },
            },
            {
              type: 'text',
              text: pregunta,
            },
          ],
        },
      ],
    })

    // Devolver stream al cliente
    const encoder = new TextEncoder()
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text))
          }
        }
        controller.close()
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    })
  } catch (error) {
    console.error('Error en /api/chat:', error)
    return new Response('Error interno del servidor', { status: 500 })
  }
}
