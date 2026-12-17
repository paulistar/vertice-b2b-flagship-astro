export interface PracticePillar {
  code: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface EngagementCase {
  id: string;
  sector: string;
  clientLabel: string;
  challenge: string;
  outcomeMetric: string;
  architectureNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteMeta = {
  brand: 'Vertice Strategy & Systems',
  shortName: 'Vertice',
  tagline: 'Decision architecture and resilient systems engineering for B2B leaders.',
  description:
    'Vertice Strategy & Systems aligns capital allocation, operational telemetry, and production software delivery for mid-market and enterprise organizations.',
  domain: 'https://verticestrategy.example',
  email: 'advisory@verticestrategy.example',
  location: 'Zurich & Sao Paulo',
};

export const practicePillars: PracticePillar[] = [
  {
    code: '01',
    title: 'Decision Architecture',
    summary:
      'Executive operating cadences, portfolio prioritization, and unit-economics models that replace intuition with verifiable thresholds.',
    deliverables: ['Capital allocation matrix', 'Board-ready KPI tree', '90-day operating cadence'],
  },
  {
    code: '02',
    title: 'Systems Engineering',
    summary:
      'High-reliability web platforms, deterministic data pipelines, and security-hardened infrastructure built for multi-year maintainability.',
    deliverables: ['Static-first edge architecture', 'Zero-trust Nginx & CSP profiles', 'Automated CI/CD gates'],
  },
  {
    code: '03',
    title: 'Revenue Telemetry',
    summary:
      'First-party attribution and LGPD/GDPR-compliant Consent Mode v2 instrumentation that preserve measurement accuracy without dark patterns.',
    deliverables: ['Server-side event schema', 'Consent Mode v2 gating', 'Pipeline velocity audit'],
  },
  {
    code: '04',
    title: 'Capability Transfer',
    summary:
      'Structured documentation, architecture decision records, and engineering enablement so internal teams own every line in production.',
    deliverables: ['ADR & runbook suite', 'Team pairing sprints', 'Quarterly architecture review'],
  },
];

export const engagements: EngagementCase[] = [
  {
    id: 'nordic-logistics',
    sector: 'Industrial Distribution',
    clientLabel: 'Continental Freight Group',
    challenge: 'Fragmented quoting across 14 regional hubs with 4-day SLA delays.',
    outcomeMetric: '-62% quote cycle time in 16 weeks',
    architectureNote: 'Unified pricing engine + edge-cached catalog with strict schema validation.',
  },
  {
    id: 'alpine-medtech',
    sector: 'B2B MedTech',
    clientLabel: 'Helvetia Diagnostics AG',
    challenge: 'Non-compliant tracking stack blocking enterprise hospital procurement.',
    outcomeMetric: '100% Consent Mode v2 & CSP compliance',
    architectureNote: 'Zero-hardcoded-GTM static core + deterministic consent state machine.',
  },
  {
    id: 'meridian-fin',
    sector: 'Treasury SaaS',
    clientLabel: 'Meridian Ledger Systems',
    challenge: 'Rising cloud spend and slow release cadence due to monolithic coupling.',
    outcomeMetric: '3.4x deployment frequency, -41% infra cost',
    architectureNote: 'Strangler-fig extraction into typed domain modules and automated smoke gates.',
  },
];

export const methodologySteps = [
  {
    step: 'Phase 01',
    title: 'Diagnostic Baseline',
    detail: 'Two-week forensic audit of commercial bottlenecks, telemetry gaps, and technical debt.',
  },
  {
    step: 'Phase 02',
    title: 'Blueprint & Guardrails',
    detail: 'Target system architecture, security posture, and measurable KPI contracts.',
  },
  {
    step: 'Phase 03',
    title: 'Iterative Delivery',
    detail: 'Bi-weekly production releases behind automated type-checks, CSP checks, and accessibility gates.',
  },
  {
    step: 'Phase 04',
    title: 'Handover & Autonomy',
    detail: 'Full ownership transfer with runbooks, ADRs, and zero vendor lock-in.',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'How does Vertice structure an initial engagement?',
    answer:
      'Every engagement begins with a fixed-scope 14-day Diagnostic Baseline. Leadership receives a quantified bottleneck map, target architecture, and prioritized 90-day execution roadmap before committing to delivery.',
  },
  {
    question: 'Why does the reference architecture favor static-first Astro builds?',
    answer:
      'Static-first output eliminates runtime database attack surfaces, delivers sub-100ms Time to First Byte at the edge, and simplifies strict Content-Security-Policy enforcement.',
  },
  {
    question: 'How is Consent Mode v2 handled without third-party bloat?',
    answer:
      'Consent defaults to denied on initial load. Tracking scripts are never hardcoded; they only initialize when environment variables are configured and explicit user consent is recorded.',
  },
  {
    question: 'Do client teams retain full intellectual property?',
    answer:
      'Yes. All source code, infrastructure-as-code templates, and architectural documentation are authored directly in client repositories under full ownership.',
  },
];
