# Blue Aura (Aura Azul) - Visual Feedback Skill for Autonomous Browser Agents

What Google nerfed for Antigravity, we rebuilt. A premium, high-fidelity visual overlay and real-time execution feedback system for autonomous AI browser agents (specifically tailored for Google DeepMind's Antigravity platform).

## Why It Exists

Autonomous web agents often work in "ghost" or headless modes, leaving human supervisors (such as CEOs, CTOs, and developers) in the dark about what the agent is currently targeting, filling, or clicking in real-time. 

\`blue-aura\` solves this by introducing **Behavioral Patching**. Instead of modifying complex compiled application binaries (which risk breaking the runtime environments), it wraps browser automation steps with dynamic CDP injections (\`evaluate_script\`). It provides crystal-clear, non-blocking real-time visual signals so you can see exactly what the agent is targeting and doing, with built-in hot-abort safety mechanics.

---

## Key Features

1.  **🤖 Interactive "STOP AGENT" Button**: Adds a fixed, high-contrast button (\`⛔ STOP AGENT\`) in the top-right corner with the highest possible \`z-index\`. Clicking it immediately sets \`window.__auraStop = true\`, locks execution, and safely halts the agent on the next action.
2.  **🌀 Pulsing Cyan Aura (\`#00d4ff\`)**: Dynamically resolves the target element's CSS selector and wraps it with a gorgeous, smooth breathing aura before any action is executed.
3.  **🔒 Scroll & Interaction Protection**: Automatically disables page scrolling (\`overflow = 'hidden'\`) and locks other pointer interactions (\`pointer-events: auto\` on the overlay) to prevent human users from accidentally disrupting the agent's form states or navigation coordinates mid-flight.
4.  **🟢 Success Flash**: Once an action is successfully executed, the overlay transitions cleanly, flashing a vibrant green outline (\`#00ff88\`) on the targeted element to confirm success before self-cleaning.
5.  **💎 Ultra-Sharp Viewport**: Completely free from performance-heavy and blurry \`backdrop-filter\` effects. Uses a subtle dark tint (\`rgba(10, 10, 15, 0.15)\`) to preserve pristine sharpness of the underlying page.

---

## Security, Privacy & HIPAA Compliance

The \`blue-aura\` protocol is designed with enterprise-grade security and compliance as a core directive:

-   **Zero Data Exfiltration**: All visual overlays are rendered locally within the browser's DOM. No page content, screenshots, or sensitive data are transmitted to external servers by this skill.
-   **Local Truth**: The overlay only reflects what the agent is already doing. It does not introduce new data processing layers.
-   **Non-Persistent**: All DOM modifications (banners, buttons, styles) are transient and destroyed immediately after the action completes or the session ends.
-   **HIPAA Friendly**: Since the system does not store or transmit Protected Health Information (PHI), it remains compliant with HIPAA privacy and security rules when used in healthcare environments.
-   **Safe Abort**: The physical STOP button provides an immediate human-in-the-loop safety valve, satisfying critical safety requirements for autonomous systems.

---

## How It Works (Protocol Wrapping)

### 1. Pre-Action Injection
The agent resolves the selector of the next element it wants to target, interpolates it into the \`PRE-ACTION\` script, and executes it:
- Sets \`document.body.style.overflow = 'hidden'\`.
- Injects the light tint overlay and fixed red \`STOP AGENT\` button.
- Adds \`.singularity-target-active\` to the target element with a looping keyframe pulse animation.

### 2. Post-Action Cleanup
Once the click, scroll, type, or fill action finishes:
- Removes the pulsing class.
- Transitions and flashes success outline (\`#00ff88\`).
- Restores page scrolling (\`overflow = ''\`).
- Smoothly fades out and destroys the overlay wrapper.

---

## Core Specification

The full specifications, script payloads, and design systems are implemented in [SKILL.md](./SKILL.md) for dynamic ingestion by agent frameworks.

Developed with absolute stability and performance in mind. For premium dark themes, state-of-the-art UI architectures, and real-time supervisory environments.
