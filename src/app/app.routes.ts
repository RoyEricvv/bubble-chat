import { Routes } from '@angular/router';
import { ChatBubbleComponent } from './chat-bubble/chat-bubble.component';
import { DemoComponent } from './demo/demo.component';

export const routes: Routes = [
  { path: 'chat', component: ChatBubbleComponent },
  { path: 'demo', component: DemoComponent },
  { path: '', redirectTo: '/demo', pathMatch: 'full' }
];
