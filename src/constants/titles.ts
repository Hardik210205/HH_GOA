import { CanvasTheme } from '../types';

export const BUILDER_TITLES = [
  "Prompt Whisperer ⚡",
  "Chaos Engineer 💥",
  "Full-Stack Firestarter 🔥",
  "GPU Wrangler 🚀",
  "Vibe Coder ✨",
  "LLM Architect 🧠",
  "Solidity Surgeon 🩺",
  "Zero-Knowledge Ninja 🥷",
  "Async Sorcerer 🔮",
  "Tokenomics Alchemist 🧪",
  "Frontend Picasso 🎨",
  "Bug Hunter General 🐞",
  "Latency Slayer ⚔️",
  "DeFi Maverick 📈",
  "Rust Wrangler 🦀",
  "Smart Contract Wizard 🧙‍♂️",
  "Docker Whisperer 🐋",
  "Agentic AI Engineer 🤖",
  "Context Window Master 📜",
  "Goa Beach Coder 🏖️",
  "Coffee To Code Converter ☕"
];

export const STACK_SUGGESTIONS = [
  "AI & Agentic Frameworks",
  "Full-Stack React & Node",
  "Rust & Smart Contracts",
  "Python & LLM Fine-Tuning",
  "Next.js & Tailwind CSS",
  "Solidity & Zero Knowledge",
  "Mobile & React Native",
  "DevOps & GPU Infra"
];

export const CANVAS_THEMES: { id: CanvasTheme; name: string; primary: string; accent: string; bg: string }[] = [
  { id: 'emerald', name: 'Goa Emerald 🌴', primary: '#0F3D2E', accent: '#EC1868', bg: '#F5EFE0' },
  { id: 'sunset', name: 'Goa Sunset 🌅', primary: '#7A1C4B', accent: '#F4C21A', bg: '#FFF7E6' },
  { id: 'ocean', name: 'Arabian Sea 🌊', primary: '#0A3A52', accent: '#26C6DA', bg: '#EBF8FA' }
];

export const getRandomBuilderTitle = (currentTitle?: string): string => {
  const filtered = BUILDER_TITLES.filter(t => t !== currentTitle);
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex] || BUILDER_TITLES[0];
};

export const generateCardId = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomPart = '';
  for (let i = 0; i < 4; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `HH26-${randomPart}`;
};
