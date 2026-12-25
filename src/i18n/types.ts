export interface Link {
  label: string;
  href: string;
}

export interface Source {
  label: string;
  url: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface LabeledValue {
  label: string;
  value: string;
}

export interface SectionHeading {
  /** Short section name shown above the title. */
  eyebrow?: string;
  title: string;
  /** Second line of the title, set in the italic accent face. */
  accent?: string;
  lead?: string;
}

export interface Stat {
  value: string;
  text: string;
  note?: string;
}

export interface Role {
  title: string;
  text: string;
}

export interface Flow {
  label: string;
  tech: string;
}

export interface ComparisonRow {
  feature: string;
  cells: [string, string, string, string];
}

export interface Analogue {
  name: string;
  region: string;
  status: string;
  source: Source;
}

export type TeamMemberId = 'kalnazar' | 'zhukabayeva' | 'khan';

export interface TeamMember {
  id: TeamMemberId;
  name: string;
  role: string;
  details: string;
}

export interface RedactedDocumentContent {
  title: string;
  hiddenFields: string[];
  revealed: LabeledValue[];
  note: string;
}

export interface Dictionary {
  common: {
    sourcesLabel: string;
    externalLink: string;
    hiddenValue: string;
  };
  meta: {
    title: string;
    description: string;
  };
  nav: {
    label: string;
    links: Link[];
    cta: string;
    skipToContent: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
    darkTheme: string;
  };
  hero: {
    title: string;
    accent: string;
    lead: string;
    affiliation: string;
    primaryCta: string;
    secondaryCta: string;
    document: RedactedDocumentContent;
  };
  problem: SectionHeading & {
    stats: Stat[];
    sources: Source[];
  };
  europe: SectionHeading & {
    highlight: TitledText & {
      date: string;
      source: Source;
    };
    analogues: Analogue[];
    note: string;
  };
  solution: SectionHeading & {
    points: TitledText[];
  };
  architecture: SectionHeading & {
    roles: [Role, Role, Role];
    flows: [Flow, Flow];
    registry: TitledText;
    principles: TitledText[];
  };
  demo: SectionHeading & {
    steps: string[];
    screenAlts: string[];
    disclaimer: string;
  };
  diploma: SectionHeading & {
    document: RedactedDocumentContent;
  };
  comparison: SectionHeading & {
    caption: string;
    columns: [string, string, string, string];
    rows: ComparisonRow[];
    note: string;
  };
  mission: SectionHeading & {
    points: TitledText[];
    sources: Source[];
  };
  team: SectionHeading & {
    members: TeamMember[];
    status: string;
  };
  pilot: SectionHeading & {
    items: TitledText[];
    contactLabel: string;
    mailSubject: string;
    closing: string;
    closingAccent: string;
  };
  footer: {
    affiliation: string;
    mockupNote: string;
  };
}
