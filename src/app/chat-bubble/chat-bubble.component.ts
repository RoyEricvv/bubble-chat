import { Component, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { ChatBubbleBotService, ChatMessage } from './chat-bubble.service';

@Component({
  selector: 'app-chat-bubble',
  standalone: true,
  imports: [NgIf, NgFor, FormsModule],
  templateUrl: './chat-bubble.component.html',
  styleUrl: './chat-bubble.component.scss'
})
export class ChatBubbleComponent {
  protected isOpen = signal(false);
  protected isClosed = signal(false);
  protected messages = signal<ChatMessage[]>([
    { role: 'bot', content: '¡Hola! Soy tu asistente. Pregunta: "¿Cómo estás?"', timestamp: Date.now() }
  ]);
  protected inputText = signal('');

  constructor(private readonly bot: ChatBubbleBotService) {
    effect(() => {
      const open = this.isOpen();
      const closed = this.isClosed();
      document.body.classList.toggle('ai-chat-bubble-open', open && !closed);
      
      // Notificar al host sobre cambios de estado
      this.notifyHost({ open, closed });
    });
  }

  private notifyHost(state: { open: boolean; closed: boolean }): void {
    if (window.parent !== window) {
      window.parent.postMessage({
        type: 'ai-chat-bubble-state',
        payload: state
      }, '*');
    }
  }

  protected toggleOpen(): void {
    if (this.isClosed()) return;
    this.isOpen.update(v => !v);
  }

  protected minimize(): void {
    this.isOpen.set(false);
  }

  protected close(): void {
    this.isOpen.set(false);
    this.isClosed.set(true);
  }

  protected send(): void {
    const text = this.inputText().trim();
    if (!text) return;
    const now = Date.now();
    this.messages.update(list => [...list, { role: 'user', content: text, timestamp: now }]);
    this.inputText.set('');
    const reply = this.bot.getReply(text);
    setTimeout(() => {
      this.messages.update(list => [...list, { role: 'bot', content: reply, timestamp: Date.now() }]);
    }, 400);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.send();
    }
  }
}


