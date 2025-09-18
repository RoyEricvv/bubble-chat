import { Injectable } from '@angular/core';

export interface ChatMessage {
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
}

@Injectable({ providedIn: 'root' })
export class ChatBubbleBotService {
  getReply(userMessage: string): string {
    const text = userMessage.toLowerCase().trim();
    if (!text) return '¿En qué puedo ayudarte?';
    if (/(hola|buenas|hey)/.test(text)) return '¡Hola! ¿Cómo estás? 🙂';
    if (/(como\s+estas|cómo\s+estás|que\s+tal)/.test(text)) return '¡Muy bien! ¿Y tú?';
    if (/(adios|gracias|chau)/.test(text)) return '¡Gracias a ti! Aquí estaré si me necesitas.';
    return 'Siempre aquí para ayudarte. Puedes preguntarme: "¿Cómo estás?"';
  }
}


