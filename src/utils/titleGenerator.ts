export const BUILDER_TITLES = [
  "Chief Shipping Officer 🚀",
  "Zero-Knowledge Alchemist 🔮",
  "10x Caffeine Burner ☕",
  "Goa Beach Code Shipper 🌴",
  "Prompt Wizard & LLM Whisperer 🪄",
  "Chaos Engineer 💥",
  "Vibe Coding Specialist ✨",
  "Fullstack Beach Nomad 🏖️",
  "Smart Contract Magician ⛓️",
  "Bug Creator & Fixer 🐛",
  "Midnight Commit Specialist 🌙",
  "Solana Speed Demon ⚡",
  "Pixel Perfect Craftsperson 🎨",
  "Rust Safety Fanatic ⚙️",
  "Production Server Rescue Force 🚑",
];

export const STACK_OPTIONS = [
  "⚡ AI / ML & LLMs",
  "🔥 Fullstack Web",
  "⛓️ Web3 & Crypto",
  "🎨 UI/UX & Design",
  "📱 iOS / Android / Flutter",
  "⚙️ Rust / Systems / Infra",
  "🚀 Product & Growth",
  "🛡️ Security & Zero Knowledge",
];

export function getRandomTitle(): string {
  const randomIndex = Math.floor(Math.random() * BUILDER_TITLES.length);
  return BUILDER_TITLES[randomIndex];
}

export function generateBadgeId(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `HHG26-${randomNum}`;
}
