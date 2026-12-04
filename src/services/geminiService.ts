export async function getAssistantResponse(
  prompt: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []
): Promise<string> {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt, history }),
    });

    const data = (await response.json().catch(() => ({}))) as { text?: string; error?: string };

    if (!response.ok) {
      return (
        data.error ||
        'Lo siento, ha ocurrido un error al procesar tu solicitud. Por favor intenta de nuevo más tarde.'
      );
    }

    return data.text || 'Lo siento, no pude generar una respuesta en este momento.';
  } catch (error) {
    console.error('Chat API Error:', error);
    return 'Lo siento, ha ocurrido un error al procesar tu solicitud. Por favor intenta de nuevo más tarde.';
  }
}
