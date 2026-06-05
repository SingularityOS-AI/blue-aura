const fs = require('fs');

// Mock browser environment
const mockElements = {};

global.window = { __auraStop: false };
global.document = {
  body: {
    style: {},
    appendChild: (el) => { console.log(`Appended element to body`); }
  },
  head: {
    appendChild: (el) => { console.log(`Appended element to head`); }
  },
  createElement: (tag) => {
    const el = {
      tag,
      id: '',
      innerHTML: '',
      style: {},
      classList: {
        add: (cls) => { console.log(`Added class: ${cls}`); },
        remove: (cls) => { console.log(`Removed class: ${cls}`); }
      },
      addEventListener: (event, cb) => { console.log(`Added event listener: ${event}`); },
      remove: () => { console.log('Element removed'); },
      appendChild: (el) => { console.log(`Appended child to ${tag}`); }
    };
    return el;
  },
  getElementById: (id) => {
    return mockElements[id] || null;
  },
  querySelector: (sel) => {
    return {
      style: {},
      classList: {
        add: (cls) => { console.log(`Added class ${cls} to ${sel}`); },
        remove: (cls) => { console.log(`Removed class ${cls} from ${sel}`); }
      }
    };
  }
};

// Setup initial state for PRE-ACTION
const container = global.document.createElement('div');
container.id = 'singularity-aura-system';
mockElements['singularity-aura-system'] = container;

Object.defineProperty(container, 'innerHTML', {
  set: (val) => {
    console.log('Container innerHTML set');
    mockElements['singularity-stop-btn'] = {
        style: {},
        addEventListener: (event, cb) => { console.log(`Added event listener: ${event} to stop-btn`); }
    };
    mockElements['singularity-overlay'] = { style: {} };
    mockElements['singularity-banner'] = { style: {} };
  }
});

global.console.error = (msg, e) => {
  console.log(`Log: ${msg}`, e);
};

// Extract scripts from SKILL.md
const skillContent = fs.readFileSync('SKILL.md', 'utf8');
const marker = '```javascript';
let parts = skillContent.split(marker);

if (parts.length < 3) {
    parts = skillContent.split('\\`\\`\\`javascript');
}

if (parts.length < 3) {
    console.log('Failed to find enough javascript blocks in SKILL.md');
    process.exit(1);
}

const preActionScript = parts[1].split('```')[0].split('\\`\\`\\`')[0].trim();
const postActionScript = parts[2].split('```')[0].split('\\`\\`\\`')[0].trim();

console.log('--- Testing PRE-ACTION ---');
const elementSelector = '#test-button';
try {
  let script = preActionScript.replace(/\\`/g, '`').replace(/\\\$/g, '$');
  const interpolatedPreAction = script.replace(/\${JSON\.stringify\(elementSelector\)}/g, JSON.stringify(elementSelector));
  eval(interpolatedPreAction);
  console.log('PRE-ACTION executed successfully');
} catch (e) {
  console.error('PRE-ACTION failed:', e);
  process.exit(1);
}

console.log('\n--- Testing POST-ACTION ---');
try {
  let script = postActionScript.replace(/\\`/g, '`').replace(/\\\$/g, '$');
  eval(script);
  console.log('POST-ACTION executed successfully');
} catch (e) {
  console.error('POST-ACTION failed:', e);
  process.exit(1);
}

console.log('\nVerification complete!');
