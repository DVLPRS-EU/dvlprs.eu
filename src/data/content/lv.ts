import type { Content } from '../i18n';
import { site } from '../site';

const lv: Content = {
  title: 'DVLPRS: mājaslapas, lietotnes, AI aģenti, blokķēde un viedās mājas Rīgā',
  tagline: 'No pirmās koda rindiņas līdz pēdējam gaismas slēdzim.',
  description:
    'DVLPRS izstrādā mājaslapas, mobilās lietotnes, AI un blokķēdes produktus, kā arī ierīko Home Assistant viedās mājas, elektroinstalāciju un apgaismojumu. Viena komanda no koda līdz kabelim, Rīgā.',
  location: 'Rīga, Latvija',
  ogImageAlt: 'dvlprs: mājaslapas, lietotnes, AI aģenti, blokķēde, Home Assistant un apgaismojums. Rīga, Latvija.',
  ui: {
    skip: 'Pāriet uz saturu',
    home: 'dvlprs sākumlapa',
    mainNav: 'Galvenā navigācija',
    nav: { services: 'Pakalpojumi', process: 'Process', founder: 'Dibinātājs', faq: 'BUJ', contact: 'Kontakti' },
    switchLang: 'Read in English',
    themeToDark: 'Pārslēgt uz tumšo motīvu',
    themeToLight: 'Pārslēgt uz gaišo motīvu',
    sitemap: 'Lapas karte',
  },
  hero: {
    lede: 'DVLPRS ir studija Rīgā, kas izstrādā mājaslapas, mobilās lietotnes, AI un blokķēdes produktus, kā arī ierīko Home Assistant viedās mājas un apgaismojumu, kas ar tiem darbojas.',
    start: 'Sākt projektu',
    see: 'Skatīt pakalpojumus',
  },
  schematic: {
    title: 'Elektriskā shēma, kas savieno mājaslapas, mobilās lietotnes, AI aģentus, blokķēdi un Home Assistant ar lampu',
    labels: {
      web: 'Mājaslapas',
      mobile: 'Lietotnes',
      ai: 'AI aģenti',
      chain: 'Blokķēde',
      home: 'Home Assistant',
      light: 'Apgaismojums',
    },
  },
  services: {
    title: 'Ko mēs darām',
    intro:
      'Programmatūra un darbi uz vietas no vienas komandas. Piesaistiet mūs vienam pakalpojumam vai vairākiem: tie paši cilvēki, kas raksta jūsu lietotni, var uzstādīt arī gaismas slēdzi, ko tā vada.',
    software: { name: 'Programmatūra', text: 'Produkti, ko cilvēki lieto ekrānā.' },
    physical: { name: 'Uz vietas', text: 'Darbs jūsu mājā vai birojā, ar instrumentiem un kabeļiem.' },
    includes: (s) => `${s}: ietver`,
  },
  software: [
    {
      id: 'web',
      name: 'Mājaslapas',
      summary:
        'Ātras, pieejamas mājaslapas, kuras ir viegli uzturēt aktuālas. No vienas lapas uzņēmuma vietnes līdz apjomīgai satura platformai ar CMS.',
      includes: ['Uzņēmumu un produktu vietnes', 'Headless CMS ieviešana', 'Ātrdarbības un SEO audits', 'Hostings un uzturēšana'],
    },
    {
      id: 'mobile',
      name: 'Mobilās lietotnes',
      summary:
        'Natīvas iOS un Android lietotnes, arī logrīki un papildlietotnes Apple TV un viedpulksteņiem. Tās veido cilvēki, kuru lietotnes izmanto miljoniem lietotāju.',
      includes: ['Swift un SwiftUI', 'Kotlin un Jetpack Compose', 'Publicēšana App Store un Google Play', 'Backend un API integrācija'],
    },
    {
      id: 'ai',
      name: 'AI aģenti un integrācijas',
      summary:
        'Praktisks AI jūsu produktā vai ikdienas darbā: asistenti, kas atbild, balstoties uz jūsu dokumentiem, aģenti, kas veic darbības jūsu sistēmās, n8n darbplūsmas, kas pārvieto datus starp jau lietotajiem rīkiem, un MCP serveri, ar kuriem Claude, ChatGPT un citi AI rīki var strādāt ar jūsu servisu.',
      includes: [
        'Asistenti, kas strādā ar jūsu datiem',
        'Aģenti un n8n darbplūsmu automatizācijas',
        'MCP serveri un aģentu prasmes',
        'API ar samaksu par katru izsaukumu AI aģentiem',
      ],
    },
    {
      id: 'chain',
      name: 'Blokķēdes produkti',
      summary:
        'Viedlīgumi, maki un dApps, kas iztur auditu. Pieredze ar EVM blokķēdēm, orākuliem, kontu abstrakciju un maksājumiem blokķēdē.',
      includes: ['Solidity viedlīgumi', 'Tokenu un NFT standarti', 'Maku un dApp saskarnes', 'AI aģenti ar maksājumiem blokķēdē'],
    },
  ],
  physical: [
    {
      id: 'home',
      name: 'Home Assistant un automatizācija',
      summary:
        'Viedās mājas uz Home Assistant bāzes, lai gaismas, apkure, žalūzijas, sensori un enerģijas skaitītāji strādātu kopā un darbotos lokāli, neatkarīgi no ražotāja mākoņa, un vienlaikus ir pieejamas Apple Home un Google Home. No pirmās uzstādīšanas līdz pielāgotām integrācijām ierīcēm, kuras nekas cits neatbalsta.',
      includes: [
        'Home Assistant uzstādīšana un konfigurēšana',
        'Pielāgotas integrācijas un paneļi',
        'Zigbee, Thread un Matter ierīces',
        'ESPHome sensori un lokāla balss vadība',
        'Apple Home un Google Home integrācija',
      ],
    },
    {
      id: 'light',
      name: 'Elektroinstalācija un apgaismojums',
      summary:
        'Elektroinstalācijas, gaismekļu un apgaismojuma ainu plānošana un ierīkošana mājām un birojiem, gatava savienošanai ar automatizāciju jau no pirmās dienas.',
      includes: [
        'Apgaismojuma projektēšana un izvietojums',
        'Gaismekļu un LED lentu uzstādīšana',
        'Viedie slēdži un gaismas regulatori',
        'Sadales skapju modernizācija',
      ],
    },
  ],
  process: {
    title: 'Kā notiek projekts',
    intro: 'Tie paši četri soļi, vai mēs publicējam lietotni vai velkam vadus dzīvojamā istabā.',
    steps: [
      {
        name: 'Pārrunājam',
        text: 'Īsa saruna, lai saprastu, kas jums vajadzīgs, kas jums jau ir un kāds ir veiksmīgs rezultāts. Jūs saņemat rakstisku darba apjomu un fiksētu tāmi.',
      },
      {
        name: 'Veidojam mazos soļos',
        text: 'Darbs tiek piegādāts īsās iterācijās, kuras varat redzēt un izmēģināt. Uzstādīšanas darbos vispirms plānojam elektroinstalāciju un saskaņojam katru gaismekli, pirms sākam urbt.',
      },
      {
        name: 'Nododam',
        text: 'Pirmkods, piekļuves dati, elektroinstalācijas shēmas un dokumentācija pieder jums. Lai viss turpinātu darboties, nekas nav atkarīgs no mums.',
      },
      {
        name: 'Paliekam pieejami',
        text: 'Uzturēšana pēc izvēles: atjauninājumi, drošības labojumi un jaunas funkcijas, vai zvans, kad kādu gaismas slēdzi vajag pārdomāt.',
      },
    ],
  },
  founder: {
    role: 'Dibinātājs',
    roleLine: 'Dibinātājs, Rīgā',
    photoAlt: 'Kristapa Grinberga portrets',
    bio: [
      'Kristaps dibināja DVLPRS pēc vairāk nekā desmit gadiem programmatūras izstrādē. Desmit gadus viņš bija tehniskais līdzdibinātājs uzņēmumā [Qminder](https://www.qminder.com), kura rindu vadības programmatūru izmanto tādi uzņēmumi kā [Bolt](https://bolt.eu) un [Uber](https://www.uber.com). Tur viņš veidoja iOS lietotnes un Apple TV rindu ekrānus.',
      'Pēc tam viņš rakstīja viedlīgumus uzņēmumā [Salto X](https://saltox.co), bet tagad vada izstrādātāju attiecības (developer relations) [Flare Network](https://flare.network), strādājot ar AI aģentiem, MCP serveriem, maksājumiem blokķēdē un izstrādātāju rīkiem. Viņš uzstājas konferencēs, tostarp EthCC un DappCon.',
      'Ārpus darba viņš savu māju vada ar Home Assistant un raksta tai pielāgotas integrācijas. Tā viedās mājas, apgaismojums un elektroinstalācija kļuva par studijas daļu. Strādājot ar DVLPRS, jūs sazināties tieši ar viņu.',
    ],
  },
  faq: {
    title: 'Biežāk uzdotie jautājumi',
    intro: 'Īsas atbildes, pirms rakstāt. Ja jūsu jautājuma šeit nav, uzdodiet to e-pastā.',
    items: [
      {
        q: 'Ar ko nodarbojas DVLPRS?',
        a: 'DVLPRS ir studija Rīgā, kas izstrādā mājaslapas, natīvas iOS un Android lietotnes, AI aģentus un integrācijas, kā arī blokķēdes produktus. Tā arī ierīko Home Assistant viedās mājas, elektroinstalāciju un apgaismojumu, tāpēc viena komanda aptver gan programmatūru, gan fizisko uzstādīšanu.',
      },
      {
        q: 'Vai DVLPRS var izveidot MCP serveri vai AI aģentu manam produktam?',
        a: 'Jā. DVLPRS veido MCP serverus un aģentu prasmes, ar kurām Claude, ChatGPT un citi AI rīki var strādāt ar jūsu servisu, asistentus, kas atbild, balstoties uz jūsu dokumentiem, aģentus, kas veic darbības jūsu sistēmās, un API ar samaksu par katru izsaukumu AI aģentiem.',
      },
      {
        q: 'Vai jūs ierīkojat Home Assistant viedās mājas?',
        a: 'Jā. DVLPRS uzstāda un konfigurē Home Assistant, lai gaismas, apkure, žalūzijas, sensori un enerģijas skaitītāji strādātu kopā un darbotos lokāli, neatkarīgi no ražotāja mākoņa. Darbs ietver Zigbee, Thread un Matter ierīces, ESPHome sensorus, lokālu balss vadību un pielāgotas integrācijas neatbalstītām ierīcēm.',
      },
      {
        q: 'Kā tiek noteikta projekta cena?',
        a: 'Katrs projekts sākas ar īsu sarunu. Pēc tās, pirms tiek sākts jebkāds darbs, jūs saņemat rakstisku darba apjomu un fiksētu tāmi. Tas attiecas gan uz programmatūru, gan uz uzstādīšanas darbiem uz vietas.',
      },
      {
        q: 'Kam pēc projekta pieder kods un dokumentācija?',
        a: 'Jums. Nododot darbu, jūs saņemat pirmkodu, piekļuves datus, elektroinstalācijas shēmas un dokumentāciju, un nekas nav atkarīgs no DVLPRS, lai viss turpinātu darboties. Turpmāka uzturēšana ir pēc izvēles.',
      },
      {
        q: 'Kā sākt projektu ar DVLPRS?',
        a: `Uzrakstiet uz ${site.email} dažas rindiņas par projektu, aptuveno termiņu un to, kur atrodaties. Atbildi saņemsiet divu darba dienu laikā.`,
      },
    ],
  },
  contact: {
    title: 'Pastāstiet, ko vēlaties izveidot vai pieslēgt.',
    text: 'Uzrakstiet dažas rindiņas par projektu, aptuveno termiņu un to, kur atrodaties. Atbildi saņemsiet divu darba dienu laikā.',
  },
  markdown: {
    website: 'Vietne',
    contact: 'Kontakti',
    location: 'Atrašanās vieta',
    updated: 'Pēdējoreiz atjaunināts',
    founder: 'Dibinātājs',
    faq: 'Biežāk uzdotie jautājumi',
  },
};

export default lv;
