import { Component } from '@angular/core';

@Component({
  selector: 'app-demo',
  standalone: true,
  template: `
    <div class="demo-content">
      <h1>AI Chat Bubble - Demo</h1>
      <p>Esta es la página de demo del chat. El chat está disponible en <code>/chat</code></p>
      <p>Para integrar en otro proyecto, usa:</p>
      <pre><code>&lt;iframe src="http://localhost:4200/chat"&gt;&lt;/iframe&gt;</code></pre>
    </div>
  `,
  styles: [`
    .demo-content {
      padding: 40px;
      max-width: 800px;
      margin: 0 auto;
      font-family: Arial, sans-serif;
    }
    h1 { color: #333; }
    pre {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 5px;
      overflow-x: auto;
    }
  `]
})
export class DemoComponent {}
