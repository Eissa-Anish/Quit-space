export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface SendChatParams {
  message: string;
  history: Pick<ChatMessage, 'role' | 'text'>[];
  userName?: string;
}

export async function sendMessageToAlya({
  message,
  history,
  userName,
}: SendChatParams): Promise<string> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      history,
      userName,
    }),
  });

  let data: { reply?: string; error?: string } = {};
  let rawText = '';
  try {
    rawText = await response.text();
    data = rawText ? (JSON.parse(rawText) as { reply?: string; error?: string }) : {};
  } catch {
    // Non-JSON response (e.g., proxy or server error)
  }

  if (!response.ok) {
    console.error('Alya /api/chat failed:', {
      status: response.status,
      body: data.error || rawText || response.statusText,
    });
    throw new Error(
      data.error ||
        `Request failed (${response.status}): ${rawText || response.statusText || 'Unknown error'}`
    );
  }

  if (!data.reply) {
    throw new Error('Received an empty response. Please try again.');
  }

  return data.reply;
}
