
class AIAvatar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open'
  }
  
  connectedCallback() {
    const avatar = this.shadowRoot.querySelector('.avatar');
    
    // Create interactive ripples
    avatar.addEventListener('click', (e) => {
      this.isActive = !this.isActive;
      
      // Create ripple effect
      const ripple = document.createElement('div');
      ripple.classList.add('ripple');
      const rect = avatar.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size/2}px`;
      ripple.style.top = `${e.clientY - rect.top - size/2}px`;
      avatar.appendChild(ripple);
      
      // Create sparkles
      for (let i = 0; i < 8; i++) {
        this.createSparkle(avatar, e.clientX, e.clientY, rect);
      }
      
      // Toggle chat
      const chat = document.querySelector('ai-chat');
      if (chat) {
        chat.shadowRoot.querySelector('.chat-container').classList.toggle('open');
      }
      
      // Animate avatar
      if (this.isActive) {
        avatar.style.animation = 'none';
        avatar.style.transform = 'scale(1.2) rotate(15deg)';
        setTimeout(() => {
          avatar.style.animation = 'pulse 1s infinite, float 6s ease-in-out infinite';
        }, 300);
      } else {
        avatar.style.transform = '';
      }
      
      // Start ripple animation after appending
      setTimeout(() => {
        ripple.style.animation = 'ripple 1s linear forwards';
        setTimeout(() => ripple.remove(), 1000);
      }, 10);
    });
    
    // Hover effects
    avatar.addEventListener('mouseenter', () => {
      this.createSparkle(avatar, 
        Math.random() * avatar.offsetWidth, 
        Math.random() * avatar.offsetHeight,
        avatar.getBoundingClientRect()
      );
    });
  }
  
  createSparkle(container, x, y, rect) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    sparkle.style.left = `${x - rect.left - 5}px`;
    sparkle.style.top = `${y - rect.top - 5}px`;
    sparkle.style.animationDelay = `${Math.random() * 0.5}s`;
    container.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
  }
);
    this.isActive = false;
    this.ripples = [];
    this.shadowRoot.innerHTML = `
<style>
        :host {
          --glow-color: rgba(0, 212, 255, 0.8);
          --pulse-color: rgba(212, 175, 55, 0.6);
        }
        
        .avatar-container {
          position: fixed;
          bottom: 30px;
          right: 30px;
          width: 80px;
          height: 80px;
          z-index: 1000;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          filter: drop-shadow(0 0 10px var(--glow-color));
        }
        
        @media (max-width: 480px) {
          .avatar-container {
            width: 70px;
            height: 70px;
            bottom: 20px;
            right: 20px;
          }
        }
        
        .avatar-container:hover .avatar {
          box-shadow: 0 0 50px var(--glow-color);
          transform: scale(1.15) rotate(5deg);
        }
        
        .avatar {
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(0,212,255,0.4) 0%, rgba(9,9,121,0) 70%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 40px var(--glow-color);
          animation: pulse 2s infinite, float 6s ease-in-out infinite;
          transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          position: relative;
          overflow: hidden;
        }
        
        .avatar-face {
          width: 80%;
          height: 80%;
          background: url('http://static.photos/technology/200x200/42') center/cover;
          border-radius: 50%;
          filter: sepia(1) hue-rotate(180deg) saturate(3);
          opacity: 0.9;
          transition: all 0.4s ease;
          position: relative;
          z-index: 2;
        }
        
        .ripple {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, var(--pulse-color) 0%, transparent 70%);
          transform: scale(0);
          opacity: 1;
          pointer-events: none;
          z-index: 1;
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 var(--glow-color); }
          70% { box-shadow: 0 0 0 20px rgba(0, 212, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 212, 255, 0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes ripple {
          to {
            transform: scale(4);
            opacity: 0;
          }
        }
        
        @keyframes sparkle {
          0% { transform: scale(0) rotate(0deg); opacity: 1; }
          100% { transform: scale(1) rotate(360deg); opacity: 0; }
        }
        
        .sparkle {
          position: absolute;
          width: 10px;
          height: 10px;
          background: linear-gradient(45deg, #00d4ff, #d4af37);
          border-radius: 50%;
          animation: sparkle 1s ease-out forwards;
          pointer-events: none;
          z-index: 3;
        }
      </style>
      <div class="avatar-container">
        <div class="avatar">
          <div class="avatar-face"></div>
        </div>
      </div>
`;
  }
}
customElements.define('ai-avatar', AIAvatar);