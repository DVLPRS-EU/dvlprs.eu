export const site = {
  name: 'DVLPRS',
  url: 'https://dvlprs.eu',
  // TODO: confirm the public contact address before launch.
  email: 'hello@dvlprs.eu',
  location: 'Riga, Latvia',
  description:
    'DVLPRS builds websites, mobile apps, AI and blockchain products, and sets up Home Assistant smart homes and electrical lighting. One team from code to cable, based in Riga, Latvia.',
};

export type Service = {
  id: string;
  name: string;
  summary: string;
  includes: string[];
};

export const software: Service[] = [
  {
    id: 'web',
    name: 'Websites',
    summary:
      'Fast, accessible sites that are easy to keep up to date. From a one-page company site to a content-heavy platform with a CMS.',
    includes: ['Company and product sites', 'Headless CMS setup', 'Performance and SEO audits', 'Hosting and maintenance'],
  },
  {
    id: 'mobile',
    name: 'Mobile apps',
    summary:
      'Native iOS and Android apps, including widgets, Apple TV and watch companions. Built by people who have shipped apps used by millions.',
    includes: ['Swift and SwiftUI', 'Kotlin and Jetpack Compose', 'App Store and Google Play release', 'Backend and API integration'],
  },
  {
    id: 'ai',
    name: 'AI agents and integrations',
    summary:
      'Practical AI inside your product or daily work: assistants that answer from your own documents, agents that take actions in your systems, and MCP servers that let Claude, ChatGPT and other AI tools work with your service.',
    includes: ['Assistants on your own data', 'Agents and workflow automation', 'MCP servers and agent skills', 'Pay-per-call APIs for AI agents'],
  },
  {
    id: 'chain',
    name: 'Blockchain products',
    summary:
      'Smart contracts, wallets and dApps that hold up under audit. Experience with EVM chains, oracles, account abstraction and on-chain payments.',
    includes: ['Solidity smart contracts', 'Token and NFT standards', 'Wallet and dApp front ends', 'AI agents with on-chain payments'],
  },
];

export const physical: Service[] = [
  {
    id: 'home',
    name: 'Home Assistant and automation',
    summary:
      'Smart homes built on Home Assistant, so lights, heating, blinds, sensors and energy meters work together and run locally, without depending on a vendor cloud. From a first install to custom integrations for devices nothing else supports.',
    includes: [
      'Home Assistant installation and setup',
      'Custom integrations and dashboards',
      'Zigbee, Thread and Matter devices',
      'ESPHome sensors and local voice control',
    ],
  },
  {
    id: 'light',
    name: 'Electrical and lighting',
    summary:
      'Planning and installing wiring, fixtures and lighting scenes for homes and offices, ready to connect to automation from day one.',
    includes: ['Lighting design and layout', 'Fixture and LED strip installation', 'Smart switches and dimmers', 'Distribution board upgrades'],
  },
];

export const steps = [
  {
    name: 'Talk it through',
    text: 'A short call to understand what you need, what you already have and what success looks like. You get a written scope and a fixed estimate.',
  },
  {
    name: 'Build in small steps',
    text: 'Work ships in short iterations you can see and try. For installations, we plan the wiring first and agree on every fixture before drilling.',
  },
  {
    name: 'Hand over',
    text: 'Source code, credentials, wiring diagrams and documentation are yours. Nothing depends on us to keep running.',
  },
  {
    name: 'Stay available',
    text: 'Optional maintenance for updates, security patches and new features, or a call when a light switch needs rethinking.',
  },
];

export const founder = {
  name: 'Kristaps Grinbergs',
  role: 'Founder',
  links: [
    { label: 'kristaps.me', href: 'https://kristaps.me' },
    { label: 'GitHub', href: 'https://github.com/fassko' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kristapsgrinbergs/' },
    { label: 'X', href: 'https://x.com/fassko' },
  ],
};
