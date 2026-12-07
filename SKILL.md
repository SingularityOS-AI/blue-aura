---
name: blue-aura
description: "Visual overlay and high-fidelity interaction feedback system for browser tools using blue aura glow and state-banners with interactive STOP control."
---

# Visual Feedback Protocol (Aura Azul)

This skill dictates a mandatory execution wrapping protocol for all browser-based tasks. To guarantee that the CEO can witness real-time agent execution without interference, every action (click, fill, type, scroll, navigate) MUST be wrapped with visual indicators.

## Core Directives

1. **Abort Flag Verification**: 
   Before EVERY action, the agent MUST check \`window.__auraStop\` flag via script evaluation. If \`window.__auraStop === true\`, the agent MUST abort immediately and report \`"Stopped by user"\`.
2. **Before any interaction**: 
   - Dynamically resolve the CSS selector (or unique attribute/id path) for the target element.
   - Interpolate this selector into the template string of the \`PRE-ACTION\` payload. **Crucial**: Use \`JSON.stringify(elementSelector)\` or similar to ensure the selector string is safely escaped.
   - Evaluate the interpolated payload on the active page via \`evaluate_script\` to render the blocking overlay, status banner, red \`⛔ STOP AGENT\` button, and the pulsing cyan (\`#00d4ff\`) glow on the resolved element.
3. **After the interaction completes**: 
   Evaluate the \`POST-ACTION\` cleanup payload to clear the overlay instantly, restore page scrolling, and flash a vibrant green (\`#00ff88\`) success state on the element.
4. **Robustness**: 
   - No \`backdrop-filter: blur\` is allowed; the viewport must remain 100% sharp and visible.
   - The overlay MUST block user interactions (\`pointer-events: auto\`) to protect the page state.
   - The STOP button MUST explicitly override this to permit clicks (\`pointer-events: all\`).
   - All scripts must be wrapped in \`try-catch\` to prevent side-effect failures from crashing the agent.

---

## 1. PRE-ACTION: Injection Script

Before executing a \`click\`, \`fill\`, \`type_text\`, \`scroll\`, or other action, resolve the CSS selector of the target element, interpolate it into the variable \`elementSelector\`, and run the following payload using \`evaluate_script\`:

\`\`\`javascript
(function() {
  try {
    // Check abort state
    if (window.__auraStop) {
      return;
    }

    if (!document.body) return;

    // Lock scrolling
    document.body.style.overflow = 'hidden';

    // Ensure style is injected only once
    if (!document.getElementById('singularity-aura-styles')) {
      const style = document.createElement('style');
      style.id = 'singularity-aura-styles';
      style.innerHTML = \`
        #singularity-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(10, 10, 15, 0.15);
          z-index: 2147483645;
          pointer-events: auto;
        }
        #singularity-banner {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          background: linear-gradient(90deg, #0a0a0f 0%, #00d4ff 50%, #0a0a0f 100%);
          color: #ffffff;
          text-align: center;
          padding: 10px 0;
          font-family: 'Inter', 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 14px;
          letter-spacing: 1px;
          z-index: 2147483646;
          pointer-events: none;
          box-shadow: 0 4px 20px rgba(0, 212, 255, 0.4);
          text-transform: uppercase;
          border-bottom: 2px solid #00d4ff;
        }
        #singularity-stop-btn {
          position: fixed;
          top: 8px;
          right: 20px;
          background: #ff0055;
          color: #ffffff;
          border: none;
          border-radius: 4px;
          padding: 6px 14px;
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 11px;
          cursor: pointer;
          z-index: 2147483647;
          pointer-events: all !important;
          box-shadow: 0 0 10px rgba(255, 0, 85, 0.5);
          transition: background 0.2s, transform 0.1s;
        }
        #singularity-stop-btn:hover {
          background: #ff3377;
          box-shadow: 0 0 15px rgba(255, 0, 85, 0.8);
        }
        #singularity-stop-btn:active {
          transform: scale(0.95);
        }
        @keyframes auraPulse {
          0% { box-shadow: 0 0 5px #00d4ff, inset 0 0 5px #00d4ff; outline-color: rgba(0, 212, 255, 0.4); }
          50% { box-shadow: 0 0 25px #00d4ff, inset 0 0 10px #00d4ff; outline-color: rgba(0, 212, 255, 1); }
          100% { box-shadow: 0 0 5px #00d4ff, inset 0 0 5px #00d4ff; outline-color: rgba(0, 212, 255, 0.4); }
        }
        .singularity-target-active {
          outline: 3px solid #00d4ff !important;
          outline-offset: 2px !important;
          animation: auraPulse 1.2s infinite ease-in-out !important;
          transition: all 0.2s ease !important;
        }
      \`;
      document.head.appendChild(style);
    }

    // Prevent duplicate containers
    let container = document.getElementById('singularity-aura-system');
    if (!container) {
      container = document.createElement('div');
      container.id = 'singularity-aura-system';
      document.body.appendChild(container);
    }

    // Inject components
    container.innerHTML = \`
      <div id="singularity-overlay"></div>
      <div id="singularity-banner">🤖 Agent working — do not interact</div>
      <button id="singularity-stop-btn">⛔ STOP AGENT</button>
    \`;

    // Bind stop button listener
    document.getElementById('singularity-stop-btn').addEventListener('click', function() {
      window.__auraStop = true;
      document.body.style.overflow = '';
      const system = document.getElementById('singularity-aura-system');
      if (system) {
        system.remove();
      }
    });

    // Highlight active element dynamically
    const selector = \${JSON.stringify(elementSelector)};
    const target = document.querySelector(selector);
    if (target) {
      target.classList.add('singularity-target-active');
    }
  } catch (e) {
    console.error('Singularity Aura Error (PRE-ACTION):', e);
  }
})();
\`\`\`

---

## 2. POST-ACTION: Confirmation & Cleanup Script

After the browser action completes, execute this script via \`evaluate_script\`:

\`\`\`javascript
(function() {
  try {
    // Restore scroll
    if (document.body) {
      document.body.style.overflow = '';
    }

    const target = document.querySelector('.singularity-target-active');
    if (target) {
      target.classList.remove('singularity-target-active');

      // Add success flash style
      target.style.transition = 'all 0.3s ease';
      target.style.outline = '4px solid #00ff88';
      target.style.boxShadow = '0 0 30px #00ff88';

      // Smooth transition back to normal
      setTimeout(() => {
        target.style.outline = '';
        target.style.boxShadow = '';
      }, 1000);
    }

    // Fade out overlay & banner
    const overlay = document.getElementById('singularity-overlay');
    const banner = document.getElementById('singularity-banner');
    const stopBtn = document.getElementById('singularity-stop-btn');
    if (overlay) overlay.style.opacity = '0';
    if (stopBtn) stopBtn.style.opacity = '0';
    if (banner) banner.style.opacity = '0';
    
    setTimeout(() => {
      const container = document.getElementById('singularity-aura-system');
      if (container) {
        container.remove();
      }
    }, 300);
  } catch (e) {
    console.error('Singularity Aura Error (POST-ACTION):', e);
  }
})();
\`\`\`

---

## 3. Workflow Adaptation

Before each browser action, the agent must evaluate \`window.__auraStop\`. If it is true, stop execution instantly and report \`Stopped by user\`. Otherwise, proceed with resolving the dynamic selector, interpolating it into the \`PRE-ACTION\` script template, executing the action, and then running \`POST-ACTION\`.
