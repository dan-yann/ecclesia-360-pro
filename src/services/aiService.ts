export interface AIRequestOptions {
  task: 'sermon' | 'bible_study' | 'announcement' | 'bulletin' | 'letter' | 'report' | 'song_recommend' | 'poster' | 'summary' | 'chat';
  prompt: string;
}

export async function generateAIContent(options: AIRequestOptions): Promise<string> {
  try {
    const res = await fetch('/api/ai', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(options),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || `Erreur serveur HTTP ${res.status}`);
    }

    const data = await res.json();
    return data.text || 'Aucune réponse générée.';
  } catch (error: any) {
    console.error('AI Generation Client Error:', error);
    throw new Error(error.message || 'Impossible de contacter le service d\'intelligence artificielle.');
  }
}
