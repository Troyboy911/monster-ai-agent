interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface PerplexityMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export class AIService {
  private openaiApiKey: string;
  private perplexityApiKey: string;

  constructor(openaiKey: string, perplexityKey: string) {
    this.openaiApiKey = openaiKey;
    this.perplexityApiKey = perplexityKey;
  }

  async sendToOpenAI(messages: OpenAIMessage[]): Promise<string> {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.openaiApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages,
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from OpenAI';
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw new Error('Failed to get response from OpenAI');
    }
  }

  async sendToPerplexity(messages: PerplexityMessage[]): Promise<string> {
    try {
      const response = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.perplexityApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-sonar-small-128k-online',
          messages,
          temperature: 0.2,
          top_p: 0.9,
          max_tokens: 1000,
          return_images: false,
          return_related_questions: false,
          search_recency_filter: 'month',
          frequency_penalty: 1,
          presence_penalty: 0,
        }),
      });

      if (!response.ok) {
        throw new Error(`Perplexity API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from Perplexity';
    } catch (error) {
      console.error('Perplexity API Error:', error);
      throw new Error('Failed to get response from Perplexity');
    }
  }

  async getResponse(message: string, provider: 'openai' | 'perplexity' = 'openai'): Promise<string> {
    const systemPrompt = `You are a helpful AI assistant integrated into an admin panel. 
    Help users manage their application, answer questions, and provide guidance on administrative tasks.
    Keep responses concise and actionable.`;

    const messages = [
      { role: 'system' as const, content: systemPrompt },
      { role: 'user' as const, content: message }
    ];

    if (provider === 'openai') {
      return await this.sendToOpenAI(messages);
    } else {
      return await this.sendToPerplexity(messages);
    }
  }
}