/**
 * Script de integración para el chat AI con iframe
 * Incluye este script en tu página host para manejar automáticamente el redimensionamiento
 */
class AIChatIframe {
    constructor(options = {}) {
        this.options = {
            src: 'http://localhost:54328/chat', // URL del chat
            position: 'bottom-right', // 'bottom-right', 'bottom-left', 'top-right', 'top-left'
            zIndex: 2147483000,
            ...options
        };
        
        this.iframe = null;
        this.state = { open: false, closed: false };
        this.init();
    }

    init() {
        this.createIframe();
        this.setupMessageListener();
    }

    createIframe() {
        this.iframe = document.createElement('iframe');
        this.iframe.id = 'ai-chat-iframe';
        this.iframe.src = this.options.src;
        this.iframe.title = 'AI Chat';
        this.iframe.style.cssText = this.getIframeStyles();
        
        document.body.appendChild(this.iframe);
    }

    getIframeStyles() {
        const positions = {
            'bottom-right': 'bottom: 20px; right: 20px;',
            'bottom-left': 'bottom: 20px; left: 20px;',
            'top-right': 'top: 20px; right: 20px;',
            'top-left': 'top: 20px; left: 20px;'
        };

        return `
            position: fixed;
            ${positions[this.options.position]}
            width: 64px;
            height: 64px;
            border: 0;
            border-radius: 50%;
            box-shadow: 0 8px 24px rgba(0,0,0,0.2);
            z-index: ${this.options.zIndex};
            overflow: hidden;
            transition: all 0.3s ease;
        `;
    }

    setupMessageListener() {
        window.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'ai-chat-bubble-state') {
                this.handleStateChange(event.data.payload);
            }
        });
    }

    handleStateChange(newState) {
        this.state = newState;
        this.updateIframeSize();
    }

    updateIframeSize() {
        if (!this.iframe) return;

        // Remover todas las clases de estado
        this.iframe.classList.remove('minimized', 'open', 'closed');
        
        if (this.state.closed) {
            this.iframe.classList.add('closed');
            this.iframe.style.display = 'none';
        } else if (this.state.open) {
            this.iframe.classList.add('open');
            this.iframe.style.display = 'block';
            this.iframe.style.width = '360px';
            this.iframe.style.height = '420px';
            this.iframe.style.borderRadius = '16px';
        } else {
            this.iframe.classList.add('minimized');
            this.iframe.style.display = 'block';
            this.iframe.style.width = '64px';
            this.iframe.style.height = '64px';
            this.iframe.style.borderRadius = '50%';
        }
    }

    // Método para destruir el chat
    destroy() {
        if (this.iframe && this.iframe.parentNode) {
            this.iframe.parentNode.removeChild(this.iframe);
        }
    }
}

// Auto-inicialización si se incluye el script
if (typeof window !== 'undefined') {
    window.AIChatIframe = AIChatIframe;
    
    // Auto-inicializar si hay un elemento con data-ai-chat
    document.addEventListener('DOMContentLoaded', () => {
        const chatElement = document.querySelector('[data-ai-chat]');
        if (chatElement) {
            const options = {
                src: chatElement.dataset.src || 'http://localhost:54328/chat',
                position: chatElement.dataset.position || 'bottom-right'
            };
            new AIChatIframe(options);
        }
    });
}
