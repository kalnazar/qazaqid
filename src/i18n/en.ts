import type { Dictionary } from './types';

export const en: Dictionary = {
  common: {
    sourcesLabel: 'Sources',
    externalLink: 'opens in a new tab',
    hiddenValue: 'hidden',
  },
  meta: {
    title: 'QazaqID — post-quantum privacy-preserving digital credentials',
    description:
      'A digital wallet for Kazakhstan’s documents: prove one fact instead of handing over the whole document. No central database, with the ML‑DSA post-quantum signature.',
  },
  nav: {
    label: 'Main navigation',
    links: [
      { label: 'How it works', href: '#solution' },
      { label: 'Architecture', href: '#architecture' },
      { label: 'Mockup', href: '#demo' },
      { label: 'Team', href: '#team' },
    ],
    cta: 'Discuss a pilot',
    skipToContent: 'Skip to content',
    languageLabel: 'Site language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    darkTheme: 'Dark theme',
  },
  hero: {
    title: 'Prove a fact',
    accent: 'without showing the document.',
    lead: 'QazaqID: post-quantum privacy-preserving digital credentials. Documents stay only on the owner’s phone, and the verifier gets the answer to its question and nothing more.',
    affiliation: 'Research project at L. N. Gumilyov Eurasian National University',
    primaryCta: 'Discuss a pilot',
    secondaryCta: 'How it works',
    document: {
      title: 'Identity card',
      hiddenFields: ['Full name', 'IIN', 'Date of birth', 'Document number', 'Photo'],
      revealed: [{ label: 'Age', value: '18 or older' }],
      note: 'This is what a shop that asked “Are you 18?” sees',
    },
  },
  problem: {
    eyebrow: 'The problem',
    title: 'Leaked or forged:',
    accent: 'today there is no third option.',
    lead: 'To prove “I am 18”, people show their entire ID card. Data once handed over cannot be taken back, and we hand it over all the time.',
    stats: [
      {
        value: '16 M',
        text: 'records with the names, IINs, addresses and phone numbers of Kazakhstan residents appeared in the open in June 2025.',
        note: 'According to TSARKA, it is a compilation of older leaks.',
      },
      {
        value: '70 K',
        text: 'photos of Discord users’ ID cards leaked in October 2025. They had been sent to verify age.',
      },
      {
        value: '46',
        text: 'forged diplomas and 20 websites that made them were found by Kazakhstan’s Ministry of Science and Higher Education.',
      },
    ],
    sources: [
      {
        label: 'Tengrinews, 17.06.2025',
        url: 'https://tengrinews.kz/kazakhstan_news/utechka-dannyih-16-millionov-kazahstantsev-mintsifryi-573113/',
      },
      {
        label: 'Bizmedia, 17.06.2025',
        url: 'https://bizmedia.kz/2025-06-17-slili-ili-sobrali-staroe-v-tsarka-sdelali-zayavlenie-ob-utechke-dannyh-o-16-mln-kazahstanczev/',
      },
      {
        label: 'TechCrunch, 09.10.2025',
        url: 'https://techcrunch.com/2025/10/09/discord-suffers-data-breach-impacting-at-least-70000-users/',
      },
      {
        label: 'gov.kz, 04.08.2026',
        url: 'https://www.gov.kz/memleket/entities/sci/press/news/details/1268339?lang=ru',
      },
    ],
  },
  europe: {
    eyebrow: 'Europe',
    title: 'Europe is already',
    accent: 'on this path.',
    lead: 'In the EU, digital wallets with selective disclosure are running or launching, and Germany is testing a post-quantum ID card.',
    highlight: {
      date: 'November 2025',
      title: 'Germany presented a post-quantum ID card prototype',
      text: 'Bundesdruckerei, G+D and BSI built in hybrid ECDSA + ML‑DSA signatures and ECDH + ML‑KEM key exchange. For now it is a proof of concept.',
      source: {
        label: 'Biometric Update, 13.11.2025',
        url: 'https://www.biometricupdate.com/202511/germany-presents-proof-of-concept-for-quantum-secure-id-card',
      },
    },
    analogues: [
      {
        name: 'EUDI Wallet',
        region: 'European Union',
        status:
          'The regulation requires every EU country to offer such a wallet to its citizens by the end of 2026.',
        source: {
          label: 'EU Regulation 2024/1183',
          url: 'https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation',
        },
      },
      {
        name: 'IT-Wallet',
        region: 'Italy',
        status: 'Open to everyone since 23 November 2026: driving licence, health card, diplomas.',
        source: { label: 'AgID, 23.11.2026', url: 'https://www.agid.gov.it/en/node/473' },
      },
      {
        name: 'Age verification',
        region: 'European Union',
        status:
          'The app confirms that a person is 18 without revealing who they are. The European Commission has urged EU countries to roll it out.',
        source: {
          label: 'European Commission, 29.04.2026',
          url: 'https://digital-strategy.ec.europa.eu/en/news/commission-urges-member-states-rollout-eu-age-verification-app',
        },
      },
      {
        name: 'Yivi',
        region: 'Netherlands',
        status: 'A working wallet with selective disclosure based on the Idemix proof scheme.',
        source: { label: 'yivi.app', url: 'https://yivi.app/en/' },
      },
    ],
    note: 'None of these wallets has a post-quantum signature yet. Kazakhstan can build it in from the start.',
  },
  solution: {
    eyebrow: 'The solution',
    title: 'Not a document,',
    accent: 'but proof of one fact.',
    lead: 'An ID card, driving licence or diploma is issued digitally with the issuer’s signature. A check receives proof of one fact instead of the document: “I am 18”, “I hold a master’s degree”, “I have a category B licence” or “I am a student”.',
    points: [
      {
        title: 'Stored only on the phone',
        text: 'The document is signed by the issuer and stays with its owner.',
      },
      {
        title: 'One fact is disclosed',
        text: 'The verifier sees the answer, the document’s authenticity and status, but not the data itself.',
      },
      {
        title: 'No single database to breach',
        text: 'Stealing the data of 16 million people would mean breaking into 16 million phones.',
      },
    ],
  },
  architecture: {
    eyebrow: 'How it is built',
    title: 'Architecture',
    accent: 'without a central database.',
    lead: 'Three parties exchange only signatures and proofs. Personal data stays with its owner.',
    roles: [
      {
        title: 'Issuer',
        text: 'A university, public service centre, bank or government body. Issues the document and signs it.',
      },
      {
        title: 'Holder',
        text: 'The QazaqID wallet on the citizen’s phone. Documents are stored only here.',
      },
      {
        title: 'Verifier',
        text: 'An employer, bank or online service. Receives only the fact it needs.',
      },
    ],
    flows: [
      { label: 'Issuance', tech: 'ML‑DSA' },
      { label: 'Presentation', tech: 'ZKP' },
    ],
    registry: {
      title: 'Trust registry',
      text: 'The issuer publishes its public key here and revokes documents. The verifier checks the signature and status itself, without asking the issuer. The registry holds no personal data.',
    },
    principles: [
      {
        title: 'No one is watching',
        text: 'Verification happens without the issuer, so no one knows where or to whom a document was shown.',
      },
      {
        title: 'Post-quantum security',
        text: 'NIST standards: ML‑DSA (FIPS 204) and ML‑KEM (FIPS 203). What is intercepted today cannot be decrypted or forged with a quantum computer.',
      },
    ],
  },
  demo: {
    eyebrow: 'Mockup',
    title: 'Age 18+',
    accent: 'without IIN or photo.',
    lead: 'Dias proves to an online shop that he is 18 without showing his ID card.',
    steps: [
      'The Ministry of Internal Affairs issues a digital ID card with a post-quantum signature',
      'The ID card is stored only in the wallet on the phone',
      'The shop asks: “Are you 18?”',
      'The shop receives one fact, eight fields stay hidden',
      'The shop sees the age is confirmed, without asking the Ministry',
    ],
    screenAlts: [
      'Issuance screen: the Ministry issued a digital ID card',
      'Wallet screen: the ID card is stored on the phone',
      'Request screen: the shop will see only the age, other fields are hidden',
      'Sending screen: the proof was sent to the shop',
      'Shop result screen: age confirmed without asking the Ministry',
    ],
    disclaimer: 'This is an interface mockup.',
  },
  diploma: {
    eyebrow: 'Second example',
    title: 'A diploma',
    accent: 'works the same way.',
    lead: 'ENU issues a master’s diploma to the wallet. An employer asks to confirm the degree and receives three facts, without contacting the university.',
    document: {
      title: 'Master’s diploma',
      hiddenFields: ['IIN', 'Date of birth', 'Grades and GPA', 'Diploma number'],
      revealed: [
        { label: 'Degree', value: 'Master' },
        { label: 'Field', value: 'ICT' },
        { label: 'Issued by', value: 'ENU, 2026' },
      ],
      note: 'This is what the employer sees',
    },
  },
  comparison: {
    eyebrow: 'Comparison',
    title: 'How QazaqID differs',
    accent: 'from what exists today.',
    caption: 'Comparison of ways to verify documents',
    columns: ['Paper copy', 'eGov and epvo.kz', 'EUDI Wallet, EU', 'QazaqID'],
    rows: [
      {
        feature: 'Protection against forgery',
        cells: ['No', 'Yes', 'Yes', 'Yes, issuer’s signature'],
      },
      {
        feature: 'Shows only the needed fact',
        cells: ['No', 'No, the whole document', 'Yes, selectively', 'Yes, zero-knowledge proof'],
      },
      {
        feature: 'Verification without a central system',
        cells: ['Not applicable', 'No', 'Yes, via trust lists', 'Yes, via the trust registry'],
      },
      {
        feature: 'Post-quantum signature',
        cells: ['Not applicable', 'Not stated', 'No, ECDSA', 'Yes, ML‑DSA'],
      },
    ],
    note: 'The European EUDI Wallet is close to us in spirit. We build in the post-quantum signature from day one and design for Kazakhstan’s infrastructure.',
  },
  mission: {
    eyebrow: 'Benefits',
    title: 'Who it is for',
    lead: 'The project aims to protect personal data and develop the digital state.',
    points: [
      {
        title: 'For citizens',
        text: 'Documents, and the decision what to disclose, stay with the owner.',
      },
      {
        title: 'For the state',
        text: 'Open W3C and NIST standards, integration with eGov and the NCA RK digital signature.',
      },
      {
        title: 'Where to start',
        text: 'ID cards and diplomas. Universities alone graduate almost 178 thousand people a year.',
      },
    ],
    sources: [
      {
        label: 'Kazinform, 15.05.2025',
        url: 'https://www.inform.kz/ru/pochti-178-tisyach-molodih-spetsialistov-vipustyatsya-iz-vuzov-kazahstana-v-etom-godu-d595fd',
      },
    ],
  },
  team: {
    eyebrow: 'About us',
    title: 'Team',
    members: [
      {
        id: 'kalnazar',
        name: 'Sayat Kalnazar',
        role: 'Author and developer',
        details: 'PhD candidate in Cryptology, L. N. Gumilyov Eurasian National University',
      },
      {
        id: 'zhukabayeva',
        name: 'Tamara Zhukabayeva',
        role: 'Research supervisor',
        details:
          'PhD, Professor at ENU, IEEE Senior Member, Chair of IEEE Women in Engineering Kazakhstan',
      },
      {
        id: 'khan',
        name: 'Dr Muhammad Shahbaz Khan',
        role: 'International supervisor',
        details: 'Aston University, United Kingdom. IEEE Senior Member, post-quantum cryptography',
      },
    ],
    status: 'The project is at TRL 1–2: the architecture and mockup are ready.',
  },
  pilot: {
    eyebrow: 'Pilot',
    title: 'We propose a pilot',
    lead: 'Digital diplomas for graduates of one university faculty, verified by employers with the participation of the State Technical Service or the Digital Government Support Centre.',
    items: [
      {
        title: 'Pilot',
        text: 'University diplomas first, then driving licences and other documents',
      },
      { title: 'Security review', text: 'Security requirements and an architecture audit' },
      { title: 'Integration', text: 'Connection to the NCA RK digital signature and eGov' },
    ],
    contactLabel: 'Write to us:',
    mailSubject: 'QazaqID pilot',
    closing: 'Trust',
    closingAccent: 'without extra data.',
  },
  footer: {
    affiliation: 'PhD research, L. N. Gumilyov Eurasian National University',
    mockupNote: 'Screens on this site are an interface mockup.',
  },
};
