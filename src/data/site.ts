// Central place for personal info, skills, experience and certifications.
// Anything starting with "TODO" is treated as missing and is NOT rendered on the site.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const isFilled = (v?: string) => !!v && !v.trim().startsWith('TODO');

export const site = {
  name: 'Albert Jannsen Ramos',
  shortName: 'Albert Ramos',
  role: 'AI Engineer & Forward Deployed Engineer',
  headline: 'I take messy data-science problems into the field and ship AI that holds up.',
  pitch:
    'Calibrated risk models, retrieval agents grounded in real law and real code, and the tests that keep them honest.',
  proof: ['4 end-to-end AI builds', '1 live hackathon demo', 'Model quality gated in CI'],
  description:
    'Albert Jannsen Ramos, AI Engineer and Forward Deployed Engineer. Case studies in credit risk, fraud, legal RAG and code-grounded agents.',
  location: 'Philippines',
  email: 'ramosalbertjannsen88@gmail.com',
  resumeUrl: '/resume.pdf',
  links: {
    github: 'https://github.com/JannsenRamos',
    linkedin: 'https://www.linkedin.com/in/jannsenramos',
  },
};

/** True when public/resume.pdf exists, so we never link to a 404. */
export const hasResume = existsSync(join(process.cwd(), 'public', 'resume.pdf'));

export const skills: { group: string; items: string[] }[] = [
  { group: 'LLMs, RAG & agents', items: ['Hybrid retrieval (FAISS + BM25)', 'Multi-agent orchestration', 'Guardrails & output audits', 'watsonx · Azure OpenAI · Gemini'] },
  { group: 'Machine learning', items: ['LightGBM · scikit-learn', 'Probability calibration', 'SHAP explanations', 'Fraud & credit risk'] },
  { group: 'Data & MLOps', items: ['Python · pandas · SQL', 'Databricks · MLflow', 'pytest model-quality gates'] },
  { group: 'Shipping', items: ['FastAPI · Flask · Streamlit', 'Docker · Cloud Run', 'Vercel'] },
];

export type Experience = { role: string; org: string; period: string; summary: string; highlights: string[] };

// Replace with your real roles (most recent first). Entries whose role starts with "TODO" are hidden.
export const experience: Experience[] = [
  {
    role: 'TODO: Role title',
    org: 'TODO: Company / Organization',
    period: 'TODO: Mon YYYY – Present',
    summary: 'TODO: One sentence on the problem space you worked in.',
    highlights: ['TODO: Impact-focused bullet (what you built → measurable result).'],
  },
].filter((x) => isFilled(x.role));

export type Certification = { name: string; issuer: string; year: string; verifyUrl?: string };

// Replace with your real certifications. Entries whose name starts with "TODO" are hidden.
export const certifications: Certification[] = [
  { name: 'TODO: Certification name', issuer: 'TODO: Issuer', year: 'YYYY' },
].filter((c) => isFilled(c.name));
