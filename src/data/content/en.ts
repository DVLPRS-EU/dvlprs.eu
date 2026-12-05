import type { Content } from '../i18n';
import { site } from '../site';

const en: Content = {
  title: 'DVLPRS: websites, apps, AI agents, blockchain and smart homes in Riga',
  tagline: 'From the first line of code to the last light switch.',
  description:
    'DVLPRS builds websites, mobile apps, AI and blockchain products, and sets up Home Assistant smart homes and electrical lighting. One team from code to cable, based in Riga, Latvia.',
  location: 'Riga, Latvia',
  ogImageAlt: 'dvlprs: websites, apps, AI agents, blockchain, Home Assistant and lighting. Riga, Latvia.',
  ui: {
    skip: 'Skip to content',
    home: 'dvlprs home',
    mainNav: 'Main',
    nav: { services: 'Services', process: 'Process', founder: 'Founder', faq: 'FAQ', contact: 'Contact' },
    switchLang: 'Lasīt latviski',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    sitemap: 'Sitemap',
  },
  hero: {
    lede: 'DVLPRS is a studio in Riga that builds websites, mobile apps, AI and blockchain products, and sets up the Home Assistant smart homes and lighting that run on them.',
    start: 'Start a project',
    see: 'See services',
  },
  schematic: {
    title: 'A circuit connecting websites, mobile apps, AI agents, blockchain and Home Assistant to a lamp',
    labels: {
      web: 'Websites',
      mobile: 'Mobile apps',
      ai: 'AI agents',
      chain: 'Blockchain',
      home: 'Home Assistant',
      light: 'Lighting',
    },
  },
  services: {
    title: 'What we do',
    intro:
      'Software and work on site, from one team. Hire us for one service or several: the people who write your app can also install the light switch it controls.',
    software: { name: 'Software', text: 'Products people use on a screen.' },
    physical: { name: 'On site', text: 'Work done in your home or office, with tools and cable.' },
    includes: (s) => `${s} includes`,
  },
  software: [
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
        'Practical AI inside your product or daily work: assistants that answer from your own documents, agents that take actions in your systems, n8n workflows that move data between the tools you already use, and MCP servers that let Claude, ChatGPT and other AI tools work with your service.',
      includes: ['Assistants on your own data', 'Agents and n8n workflow automations', 'MCP servers and agent skills', 'Pay-per-call APIs for AI agents'],
    },
    {
      id: 'chain',
      name: 'Blockchain products',
      summary:
        'Smart contracts, wallets and dApps that hold up under audit. Experience with EVM chains, oracles, account abstraction and on-chain payments.',
      includes: ['Solidity smart contracts', 'Token and NFT standards', 'Wallet and dApp front ends', 'AI agents with on-chain payments'],
    },
  ],
  physical: [
    {
      id: 'home',
      name: 'Home Assistant and automation',
      summary:
        'Smart homes built on Home Assistant, so lights, heating, blinds, sensors and energy meters work together and run locally, without depending on a vendor cloud, and still show up in Apple Home and Google Home. From a first install to custom integrations for devices nothing else supports.',
      includes: [
        'Home Assistant installation and setup',
        'Custom integrations and dashboards',
        'Zigbee, Thread and Matter devices',
        'ESPHome sensors and local voice control',
        'Apple Home and Google Home integration',
      ],
    },
    {
      id: 'light',
      name: 'Electrical and lighting',
      summary:
        'Planning and installing wiring, fixtures and lighting scenes for homes and offices, ready to connect to automation from day one.',
      includes: ['Lighting design and layout', 'Fixture and LED strip installation', 'Smart switches and dimmers', 'Distribution board upgrades'],
    },
  ],
  process: {
    title: 'How a project runs',
    intro: 'The same four steps whether we are shipping an app or wiring a living room.',
    steps: [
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
    ],
  },
  founder: {
    role: 'Founder',
    roleLine: 'Founder, based in Riga',
    photoAlt: 'Portrait of Kristaps Grinbergs',
    // Bio paragraphs use Markdown-style [label](url) links: rendered as HTML on the page, kept as-is in index.md.
    bio: [
      'Kristaps started DVLPRS after more than a decade of building software. For ten years he was technical co-founder of [Qminder](https://www.qminder.com), queue management software used by companies such as [Bolt](https://bolt.eu) and [Uber](https://www.uber.com), where he built the iOS apps and the Apple TV queue displays.',
      'He went on to write smart contracts at [Salto X](https://saltox.co) and now leads developer relations at [Flare Network](https://flare.network), working on AI agents, MCP servers, on-chain payments and developer tools. He speaks at conferences including EthCC and DappCon.',
      'Away from the keyboard he runs his own home on Home Assistant and writes custom integrations for it, which is how smart homes, lighting and wiring became part of the studio. When you work with DVLPRS, you talk to him directly.',
    ],
  },
  // Questions people (and AI assistants) ask before hiring us. Shown on the page and in structured data,
  // so every answer must stay true and match the visible text.
  faq: {
    title: 'Questions we hear often',
    intro: 'Short answers before you write. If yours is not here, ask it by email.',
    items: [
      {
        q: 'What does DVLPRS do?',
        a: 'DVLPRS is a studio in Riga, Latvia that builds websites, native iOS and Android apps, AI agents and integrations, and blockchain products. It also installs Home Assistant smart homes, electrical wiring and lighting, so one team covers both the software and the physical setup.',
      },
      {
        q: 'Can DVLPRS build an MCP server or AI agent for my product?',
        a: 'Yes. DVLPRS builds MCP servers and agent skills that let Claude, ChatGPT and other AI tools work with your service, assistants that answer from your own documents, agents that take actions in your systems, and pay-per-call APIs for AI agents.',
      },
      {
        q: 'Do you set up Home Assistant smart homes?',
        a: 'Yes. DVLPRS installs and configures Home Assistant so lights, heating, blinds, sensors and energy meters work together and run locally, without depending on a vendor cloud. Work includes Zigbee, Thread and Matter devices, ESPHome sensors, local voice control and custom integrations for unsupported devices.',
      },
      {
        q: 'How is a project priced?',
        a: 'Every project starts with a short call. After it you get a written scope and a fixed estimate before any work begins, for software and for on-site installations alike.',
      },
      {
        q: 'Who owns the code and documentation after the project?',
        a: 'You do. At handover you receive the source code, credentials, wiring diagrams and documentation, and nothing depends on DVLPRS to keep running. Ongoing maintenance is optional.',
      },
      {
        q: 'How do I start a project with DVLPRS?',
        a: `Email ${site.email} with a few lines about the project, a rough timeline and where you are. You will get a reply within two working days.`,
      },
    ],
  },
  contact: {
    title: 'Tell us what you want to build or wire up.',
    text: 'Send a few lines about the project, a rough timeline and where you are. You will get a reply within two working days.',
  },
  markdown: {
    website: 'Website',
    contact: 'Contact',
    location: 'Location',
    updated: 'Last updated',
    founder: 'Founder',
    faq: 'Frequently asked questions',
  },
};

export default en;
