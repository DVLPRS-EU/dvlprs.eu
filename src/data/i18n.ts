// Languages and the shape of the translated copy. English is the default and lives at the
// site root; every other language lives under /<lang>/.
import en from './content/en';
import lv from './content/lv';

export const languages = {
  en: { label: 'English', short: 'EN', ogLocale: 'en_US' },
  lv: { label: 'Latviešu', short: 'LV', ogLocale: 'lv_LV' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const langs = Object.keys(languages) as Lang[];

export type Service = {
  id: string;
  name: string;
  summary: string;
  includes: string[];
};

export type Content = {
  title: string;
  tagline: string;
  description: string;
  location: string;
  ogImageAlt: string;
  ui: {
    skip: string;
    home: string;
    mainNav: string;
    nav: { services: string; process: string; founder: string; faq: string; contact: string };
    switchLang: string;
    themeToDark: string;
    themeToLight: string;
    sitemap: string;
  };
  hero: { lede: string; start: string; see: string };
  schematic: {
    title: string;
    labels: { web: string; mobile: string; ai: string; chain: string; home: string; light: string };
  };
  services: {
    title: string;
    intro: string;
    software: { name: string; text: string };
    physical: { name: string; text: string };
    includes: (service: string) => string;
  };
  software: Service[];
  physical: Service[];
  process: { title: string; intro: string; steps: { name: string; text: string }[] };
  founder: { role: string; roleLine: string; photoAlt: string; bio: string[] };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  contact: { title: string; text: string };
  markdown: {
    website: string;
    contact: string;
    location: string;
    updated: string;
    founder: string;
    faq: string;
  };
};

const content: Record<Lang, Content> = { en, lv };

export const t = (lang: Lang): Content => content[lang];

/** Path for `path` (written for the default language, e.g. "/#faq") in `lang`. */
export const localePath = (lang: Lang, path = '/'): string =>
  lang === defaultLang ? path : `/${lang}${path}`;

/** The page's language from `Astro.currentLocale`, falling back to the default. */
export const getLang = (locale: string | undefined): Lang =>
  locale && locale in languages ? (locale as Lang) : defaultLang;
