export interface Project {
  /** The project's anchor on /work: /work/#<slug> */
  slug: string;
  /** What it does, in a line, where there's more to say than its type */
  description?: string;
  name: string;
  type: string;
  company?: string;  // Company name (shown as "@ Company")
  role?: string;     // Role/context when not a company (shown without @)
  /** The project's poster in data/posters.ts, by slug; on /work it takes the card's place,
   *  drawn live and following the cursor */
  poster?: string;
  year?: string;
  url?: string;
  sunset?: boolean;
  /** Where it runs, shown as a tag on /work */
  platform?: Platform;
  /** More about it, a paragraph each: shown on its own page, under its facts */
  story?: string[];
}

export type Platform = 'web' | 'mobile' | 'windows';

/** "live" with a link, "private" without one, or "sunset" */
export function projectStatus(project: Project): 'live' | 'private' | 'sunset' {
  return project.sunset ? 'sunset' : project.url ? 'live' : 'private';
}

export const projects: Project[] = [
  {
    slug: "security-harness",
    platform: "web",
    description: "A self-hosted bug-hunting harness that never reports a bug it hasn't reproduced: LLM agents only propose attacks, and a deterministic engine replays each one.",
    name: "Security Harness",
    type: "Bug-Hunting Harness",
    role: "Personal Project",
    poster: "security-harness",
    year: "2026",
    url: "https://github.com/HarshdeepAthawale/security-harness",
    story: [
      "LLM agents are good at guessing attacks and bad at being trusted. So here they only propose. A deterministic verification engine replays every proposed attack against the target, and anything it can't reproduce is dropped before it ever becomes a finding.",
      "Everything the agents want to send goes through one request broker. It enforces scope allow-lists, blocks SSRF and cloud-metadata addresses with DNS pinning, injects auth tokens by reference so secrets never reach the LLM, redacts responses, and writes a signed, tamper-proof log of every request.",
      "Tested on OWASP crAPI: it parsed the OpenAPI spec to find all 44 endpoints, then confirmed real BOLA and IDOR bugs with replay-backed evidence. It ships with 400+ tests.",
    ],
  },
  {
    slug: "behavior-dna",
    platform: "web",
    description: "Continuous behavioral authentication for digital banking: it decides APPROVE, STEP_UP or HARD_BLOCK for every login in under 80 ms, with SHAP explanations.",
    name: "Behavior DNA",
    type: "Behavioral Authentication",
    role: "Hackathon Project",
    poster: "behavior-dna",
    year: "2026",
    url: "https://frontend-one-xi-76.vercel.app/",
    story: [
      "Built for the CBI Hackathon. Passwords prove what you know and OTPs prove what you have. Behavior DNA proves who you are, by watching how a user types and touches from the first keypress, so an attacker holding the right password still looks wrong.",
      "An on-device SDK captures 40+ keystroke, touch and session signals. A FastAPI decision engine weighs behavioral ML, blockchain-anchored device trust on Hyperledger Fabric, and coercion signals like screen sharing, hesitation and pasting.",
      "It also has a silent duress PIN that opens a decoy session, post-quantum crypto (ML-KEM-768 and ML-DSA-65), and honeypot fields that fingerprint intruders.",
    ],
  },
  {
    slug: "deepfake-detection",
    platform: "web",
    description: "A full-stack platform for deepfake media analysis: four agents (Perception, Detection, Compression, Cognitive) and ResNet50 and EfficientNet models trained on FaceForensics++.",
    name: "Deepfake Detection",
    type: "Media Authenticity Platform",
    role: "Personal Project",
    poster: "deepfake-detection",
    year: "2026",
    url: "https://github.com/HarshdeepAthawale/Deepfake-Detection-Authenticity-Verification-System",
    story: [
      "A platform that detects AI-generated and manipulated media, built around a pipeline of four agents: Perception ingests and normalizes frames and audio with FFmpeg, Detection runs the classifiers, Compression stores and streams what was analyzed, and Cognitive turns the signals into one explainable verdict.",
      "The ResNet50 and EfficientNet classifiers were trained on FaceForensics++, 16GB and 7,000+ samples.",
    ],
  },
  {
    slug: "ai-waf-pipeline",
    platform: "web",
    description: "A reverse-proxy WAF with a fine-tuned DistilBERT inspecting every request: 96% detection on 675 real-world payloads, against 46% for ModSecurity with OWASP CRS v4.",
    name: "Transformer WAF",
    type: "AI Web Application Firewall",
    role: "Personal Project",
    poster: "ai-waf-pipeline",
    year: "2026",
    url: "https://github.com/HarshdeepAthawale/Transformer-based-end-to-end-Web-Application-Firewall-WAF-pipeline",
    story: [
      "Traditional WAFs match requests against a ruleset, which works until an attacker sends something the ruleset has never seen. This one learns what normal traffic looks like and flags what deviates.",
      "A DistilBERT model, fine-tuned to tell 10 web attack classes apart (SQLi, XSS, path traversal, SSRF, IDOR and more) at 97.5% accuracy, scores every request in a FastAPI service at the gateway.",
      "Around it: sliding-window, per-IP rate limiting, monitor, block and challenge modes, and a dashboard for metrics and alerts. OWASP Juice Shop, WebGoat and DVWA run behind the Docker Compose gateway for testing.",
    ],
  },
];


/**
 * The tags on /work, each with what it means: shown as the tag's tooltip, and listed in
 * the page's key. A tag not listed here is a plain fact (a year) and has no explanation.
 */
export const TAGS: Record<string, string> = {
  live: 'Running now. The link opens it.',
  'open source': 'The code is public on GitHub.',
  'client work': 'Built for a client. Not public.',
  sunset: 'No longer running.',
  confidential: 'Disclosed privately to the program, so named here but not detailed.',
  web: 'Runs in the browser.',
  mobile: 'Made for the phone.',
  windows: 'A desktop app for Windows.',
  wip: 'Being built.',
  idea: 'Not started yet.',
};


/**
 * The companies on /work, newest first: what I did there, in a few lines, and the
 * projects from projects.ts to show (by slug). Applied Blockchain's work is confidential:
 * its projects are named, not shown.
 */
export interface Company {
  slug: string;
  name: string;
  role: string;
  years: string;
  url?: string;
  about: string;
  /** Projects in projects.ts, shown as cards */
  projects?: string[];
  /** Confidential work, named only */
  named?: { label: string; items: string[] }[];
}

export const companies: Company[] = [
  {
    slug: 'hackerone',
    name: 'HackerOne',
    role: 'Security Researcher, part-time',
    years: 'Dec 2025 – now',
    url: 'https://hackerone.com/',
    about:
      '35+ vulnerability reports, from recon to a working exploit chain: a critical (CVSS 9.1) unauthenticated GraphQL flaw at Red Bull, an auth bypass (CVSS 8.6) on Netflix\'s Law Enforcement Portal, an unauthenticated Coca-Cola API exposing 892 staff records with write access to production, subdomain takeovers at NVIDIA and Anduril, a build-pipeline RCE, and a Goldman Sachs WAF bypass reaching admin routes.',
    named: [
      { label: 'Programs reported to', items: ['Red Bull', 'Netflix', 'Goldman Sachs', 'Adobe', 'NVIDIA', 'Anduril', 'Flipkart', 'Coca-Cola', 'Cloudflare', 'OPPO'] },
    ],
  },
  {
    slug: 'iris-intelligence',
    name: 'Iris Intelligence',
    role: 'Security Engineer intern',
    years: 'Apr – Jun 2026',
    about:
      'Found and fixed IDOR, SQL injection, authentication bypass and RCE across REST APIs and auth flows, for a platform serving 5K+ users. Tested agentic AI workflows for prompt injection, tool misuse and insecure function calling, and put API fuzzing and authorization checks in CI on every change.',
  },
  {
    slug: 'gdg-tiet',
    name: 'Google Developer Groups TIET',
    role: 'Head of Cyber Security',
    years: 'Jul 2025 – now',
    about:
      'Leading the club\'s security work: building security projects with the core members, alongside bug bounty and research. As a core member, I ran a 2-hour cybersecurity workshop at DevFest 2025 for 160+ attendees.',
  },
];
