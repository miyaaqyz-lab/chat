export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  timestamp: number;
  system: boolean;
}

export interface TypingEvent {
  username: string;
  isTyping: boolean;
}

export interface JoinAck {
  ok: boolean;
  username?: string;
  error?: string;
}
