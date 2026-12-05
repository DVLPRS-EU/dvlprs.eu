// Plain-text versions of the page for AI agents: /llms.txt, /llms-full.txt and /index.md.
// Built from the same data as the HTML, so the two never drift apart.
import { site, software, physical, steps, founder, faq, type Service } from '../data/site';

const service = (s: Service) =>
  [`### ${s.name}`, '', s.summary, '', ...s.includes.map((i) => `- ${i}`)].join('\n');

/** Short overview in the llms.txt format (https://llmstxt.org). */
export function llmsTxt(): string {
  const all = [...software, ...physical];
  return `# ${site.name}

> ${site.description}

${site.name} (also written "dvlprs") is a studio in Riga founded by ${founder.name}. It covers software (websites, mobile apps, AI agents and integrations, blockchain products) and on-site work (Home Assistant smart homes, electrical wiring and lighting). Every project gets a written scope and a fixed estimate, and the client owns all code and documentation at handover.

- Location: ${site.location}
- Contact: ${site.email} (reply within two working days)
- Last updated: ${site.updated}

## Services

${all.map((s) => `- [${s.name}](${site.url}/#${s.id}): ${s.summary}`).join('\n')}

## Pages

- [Home page (Markdown)](${site.url}/index.md): the full site content as Markdown
- [Full content for LLMs](${site.url}/llms-full.txt): services, process, founder and FAQ in one file
- [Founder](${site.url}/#founder): ${founder.name}, ${founder.url}

## Optional

- [How a project runs](${site.url}/#process)
- [FAQ](${site.url}/#faq)
`;
}

/** The whole page as Markdown. */
export function fullMarkdown(): string {
  return `# ${site.name}: ${site.tagline}

> ${site.description}

Website: ${site.url}
Contact: ${site.email}
Location: ${site.location}
Last updated: ${site.updated}

## What we do

Six services that usually need several different contractors. Pick one, or let us connect them so your app, your house and your lights talk to each other.

## Software

Products people use on a screen.

${software.map(service).join('\n\n')}

## On site

Work done in your home or office, with tools and cable.

${physical.map(service).join('\n\n')}

## How a project runs

The same four steps whether we are shipping an app or wiring a living room.

${steps.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`).join('\n')}

## Founder: ${founder.name}

${founder.bio.join('\n\n')}

${founder.links.map((l) => `- [${l.label}](${l.href})`).join('\n')}

## Frequently asked questions

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Contact

Send a few lines about the project, a rough timeline and where you are to ${site.email}. You will get a reply within two working days.
`;
}
