import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { createCustomElement } from '@angular/elements';
import { ChatBubbleComponent } from './app/chat-bubble/chat-bubble.component';

bootstrapApplication(App, appConfig)
  .then(appRef => {
    const injector = appRef.injector;
    if (!customElements.get('ai-chat-bubble')) {
      const ChatElement = createCustomElement(ChatBubbleComponent, { injector });
      customElements.define('ai-chat-bubble', ChatElement);
    }
  })
  .catch((err) => console.error(err));
