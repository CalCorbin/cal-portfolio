export type ChatAuthor = 'You' | 'Cat';

export interface ChatMessage {
  id: number;
  author: ChatAuthor;
  message: string;
  timestamp: string;
}
