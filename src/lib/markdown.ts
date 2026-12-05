// Plain-text versions of the page for AI agents: /llms.txt, /llms-full.txt and /<lang>/index.md.
// Built from the same data as the HTML, so the two never drift apart.
import { site, founder } from '../data/site';
import { t, langs, languages, localePath, type Lang, type Service } from '../data/i18n';

const abs = (lang: Lang, path: string) => `${site.url}${localePath(lang, path)}`;

const service = (s: Service) =>
  [`### ${s.name}`, '', s.summary, '', ...s.includes.map((i) => `- ${i}`)].join('\n');

/** Short overview in the llms.txt format (https://llmstxt.org). Written in English. */
export function llmsTxt(): string {
  const c = t('en');
  const all = [...c.software, ...c.physical];
  return `# ${site.name}

> ${c.description}

${site.name} (also written "dvlprs") is a studio in Riga founded by ${founder.name}. It covers software (websites, mobile apps, AI agents and integrations, blockchain products) and on-site work (Home Assistant smart homes, electrical wiring and lighting). Every project gets a written scope and a fixed estimate, and the client owns all code and documentation at handover.

- Location: ${c.location}
- Contact: ${site.email} (reply within two working days)
- Languages: ${langs.map((l) => languages[l].label).join(', ')}
- Last updated: ${site.updated}

## Services

${all.map((s) => `- [${s.name}](${abs('en', `/#${s.id}`)}): ${s.summary}`).join('\n')}

## Pages

${langs.map((l) => `- [Home page (Markdown, ${languages[l].label})](${abs(l, '/index.md')}): the full site content as Markdown`).join('\n')}
- [Full content for LLMs](${site.url}/llms-full.txt): services, process, founder and FAQ in one file
- [Founder](${abs('en', '/#founder')}): ${founder.name}, ${founder.url}

## Optional

- [How a project runs](${abs('en', '/#process')})
- [FAQ](${abs('en', '/#faq')})
`;
}

/** The whole page as Markdown, in one language. */
export function fullMarkdown(lang: Lang): string {
  const c = t(lang);
  const m = c.markdown;
  return `# ${site.name}: ${c.tagline}

> ${c.description}

${m.website}: ${abs(lang, '/')}
${m.contact}: ${site.email}
${m.location}: ${c.location}
${m.updated}: ${site.updated}

## ${c.services.title}

${c.services.intro}

## ${c.services.software.name}

${c.services.software.text}

${c.software.map(service).join('\n\n')}

## ${c.services.physical.name}

${c.services.physical.text}

${c.physical.map(service).join('\n\n')}

## ${c.process.title}

${c.process.intro}

${c.process.steps.map((s, i) => `${i + 1}. **${s.name}.** ${s.text}`).join('\n')}

## ${m.founder}: ${founder.name}

${c.founder.bio.join('\n\n')}

${founder.links.map((l) => `- [${l.label}](${l.href})`).join('\n')}

## ${m.faq}

${c.faq.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## ${m.contact}

${c.contact.text}

${site.email}
`;
}
