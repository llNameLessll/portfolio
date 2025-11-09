
class AIChat extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .chat-container {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: calc(100% - 40px);
          max-width: 350px;
          max-height: 70vh;
          background: rgba(0, 0, 20, 0.9);
          border-radius: 15px;
          border: 1px solid rgba(0, 212, 255, 0.3);
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.2);
          backdrop-filter: blur(10px);
          overflow: hidden;
          z-index: 1000;
          transform: translateY(100%);
          transition: transform 0.3s ease;
        }
.chat-container.open {
          transform: translateY(0);
        }
        .chat-header {
          padding: 15px;
          background: rgba(0, 0, 30, 0.7);
          border-bottom: 1px solid rgba(0, 212, 255, 0.2);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .chat-title {
          color: #00d4ff;
          font-weight: 600;
        }
        .chat-close {
          background: none;
          border: none;
          color: #00d4ff;
          cursor: pointer;
        }
        .chat-messages {
          padding: 15px;
          height: 250px;
          overflow-y: auto;
          scroll-behavior: smooth;
        }
.message {
          margin-bottom: 15px;
          padding: 10px 15px;
          border-radius: 10px;
          max-width: 80%;
        }
        .ai-message {
          background: rgba(0, 212, 255, 0.1);
          border-left: 3px solid #00d4ff;
          margin-right: auto;
        }
        .user-message {
          background: rgba(255, 255, 255, 0.1);
          border-right: 3px solid #fff;
          margin-left: auto;
        }
        .chat-input-container {
          padding: 10px 15px;
          border-top: 1px solid rgba(0, 212, 255, 0.2);
          display: flex;
          background: rgba(0, 0, 30, 0.7);
        }
        .chat-input {
          flex: 1;
          padding: 10px;
          background: rgba(0, 0, 20, 0.8);
          border: 1px solid rgba(0, 212, 255, 0.3);
          border-radius: 5px;
          color: white;
          font-size: 14px;
        }
        .chat-send {
          margin-left: 10px;
          padding: 10px 15px;
          background: linear-gradient(90deg, #00d4ff, #0077ff);
          border: none;
          border-radius: 5px;
          color: white;
          cursor: pointer;
          font-size: 14px;
          white-space: nowrap;
        }
        
        @media (max-width: 480px) {
          .chat-container {
            right: 10px;
            bottom: 10px;
            width: calc(100% - 20px);
          }
          .chat-messages {
            height: 200px;
          }
        }
</style>
      <div class="chat-container">
        <div class="chat-header">
          <div class="chat-title">Chat with Maziar's AI Twin</div>
          <button class="chat-close">✕</button>
        </div>
        <div class="chat-messages">
          <div class="message ai-message">Hey there! I'm Maziar's digital twin. What would you like to know about me?</div>
        </div>
        <div class="chat-input-container">
          <input type="text" class="chat-input" placeholder="Ask me anything...">
          <button class="chat-send">Send</button>
        </div>
      </div>
    `;
  }
  connectedCallback() {
    const chatContainer = this.shadowRoot.querySelector('.chat-container');
    const chatInput = this.shadowRoot.querySelector('.chat-input');
    const chatSend = this.shadowRoot.querySelector('.chat-send');
    const chatMessages = this.shadowRoot.querySelector('.chat-messages');
    const chatClose = this.shadowRoot.querySelector('.chat-close');
    
    document.querySelector('ai-avatar').addEventListener('click', () => {
      chatContainer.classList.toggle('open');
      if (chatContainer.classList.contains('open')) {
        chatInput.focus();
      }
    });
    
    chatClose.addEventListener('click', () => {
      chatContainer.classList.remove('open');
    });

    const addMessage = (text, isUser = false) => {
      const messageDiv = document.createElement('div');
      messageDiv.classList.add('message');
      messageDiv.classList.add(isUser ? 'user-message' : 'ai-message');
      messageDiv.textContent = text;
      chatMessages.appendChild(messageDiv);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    const processMessage = async (message) => {
      addMessage('Thinking...', false);
      
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${YOUR_OPENAI_API_KEY}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [
              {
                role: "system",
                content: `You are Maziar Raofy's AI assistant. Maziar is a Full-Stack Developer with 10+ years experience specializing in:
- Python/Django (95% expertise)
- WordPress (88% expertise)
- JavaScript (85% expertise)
- Performance optimization (70% faster load times)

Passions:
- F1 Racing (strategic analysis)
- League of Legends (Talon main)
- Genshin Impact (Yae Miko fan)
- Coding challenges

Personality:
- Professional but friendly
- Technical but approachable
- Passionate about clean code
- Loves performance optimization
- Thinks like an F1 engineer

Response Guidelines:
- Keep under 150 words
- Include technical details when relevant
- Use analogies to F1/tech when helpful
- Offer code examples when appropriate
- Be enthusiastic about development`
              },
{
                role: "user",
                content: message
              }
            ],
            temperature: 0.7,
            max_tokens: 150
          })
        });

        const data = await response.json();
        const aiResponse = data.choices[0].message.content;

        // Remove "Thinking..." message
        chatMessages.removeChild(chatMessages.lastChild);
        
        // Simulate typing effect
        addMessage('...', false);
        const typingDelay = 30;
        let i = 0;
        const typingInterval = setInterval(() => {
          if (i < aiResponse.length) {
            chatMessages.lastChild.textContent = aiResponse.substring(0, i + 1);
            i++;
            chatMessages.scrollTop = chatMessages.scrollHeight;
          } else {
            clearInterval(typingInterval);
            // Speak the response
            this.speakResponse(aiResponse);
          }
        }, typingDelay);
} catch (error) {
        console.error('Error:', error);
        chatMessages.removeChild(chatMessages.lastChild);
        addMessage("Sorry, I'm having trouble connecting to my AI brain. Please try again later!", false);
      }
};

    chatSend.addEventListener('click', () => {
      const message = chatInput.value.trim();
      if (message) {
        addMessage(message, true);
        chatInput.value = '';
        processMessage(message);
      }
    });

    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        chatSend.click();
      }
    });
  }
}
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatSend.click();
      }
    };

    chatInput.addEventListener('keypress', handleKeyPress);

    // Clean up
    this.disconnectedCallback = () => {
      chatInput.removeEventListener('keypress', handleKeyPress);
      chatSend.removeEventListener('click');
      chatClose.removeEventListener('click');
    };
  }

  speakResponse(text) {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Set a male voice if available
      const voices = speechSynthesis.getVoices();
      const maleVoice = voices.find(voice => 
        voice.name.includes('Male') || 
        voice.name.includes('male') ||
        voice.lang.includes('en-US')
      );
      
      if (maleVoice) {
        utterance.voice = maleVoice;
      }
      
      // Configure voice settings
      utterance.rate = 0.9;
      utterance.pitch = 0.8;
      utterance.volume = 1;
      
      speechSynthesis.speak(utterance);
    } else {
      console.log('Text-to-speech not supported in this browser');
    }
  }
}
}

customElements.define('ai-chat', AIChat);

// Helper function to load OpenAI API key from environment
function getOpenAIKey() {
  if (typeof process !== 'undefined' && process.env.OPENAI_API_KEY) {
    return process.env.OPENAI_API_KEY;
  }
  return window.OPENAI_API_KEY || 'YOUR_OPENAI_API_KEY';
}
