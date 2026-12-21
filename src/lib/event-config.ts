/**
 * Central configuration for BEYOND CAMPUS external links and verified event data.
 * All external URLs remain intentional placeholders until official links are confirmed.
 * Do NOT fabricate URLs, dates, judges, partners, cash prizes, slide limits, or file formats.
 */

export const EXTERNAL_LINKS = {
  UNSTOP_REGISTRATION_URL: null as string | null,
  DEVFOLIO_REGISTRATION_URL: null as string | null,
  GLOBAL_STARTUP_GRIND_EVENT_URL: null as string | null,
  STARTUP_GRIND_GLOBAL_URL: null as string | null,
  DISCORD_INVITE_URL: null as string | null,
  PITCH_SUBMISSION_URL: null as string | null,
  OFFICIAL_EVENT_EMAIL: null as string | null,
  INSTAGRAM_URL: null as string | null,
  LINKEDIN_URL: null as string | null,
} as const;

export type ExternalLinkKey = keyof typeof EXTERNAL_LINKS;

export const EVENT_META = {
  name: 'BEYOND CAMPUS',
  tagline: 'Every Campus Has Problems. Every Problem Has Potential.',
  organiser: 'Startup Grind KIIT',
  location: 'KIIT Bhubaneswar, IN · 100% Online Across India',
  deadlineShort: '08 JAN 2027',
  deadlineDay: '08',
  deadlineMonth: 'JAN',
  deadlineYear: '2027',
  deadlineFull: '8 January 2027',
  shortlistCount: 15,
  maxTeamSize: 4,
  format: 'Completely Online',
  eligibility: 'College students across India',
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Challenge', href: '#challenge' },
  { label: 'Process', href: '#process' },
  { label: 'Pitch Deck', href: '#submission' },
  { label: 'Evaluation', href: '#evaluation' },
  { label: 'Rewards', href: '#rewards' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const NARRATIVE_PHASES = ['DISCOVER', 'VALIDATE', 'DEVELOP', 'PRESENT'] as const;

/* ─── 02 · THE CHALLENGE (Concrete 3D Flip Cards) ─── */
export interface ChallengeFlip {
  id: string;
  index: string;
  title: string;
  headline: string;
  shortDesc: string;
  detailDesc: string;
  listHeading: string;
  items: string[];
  expectedOutput: string;
  illustrationKey: 'identify' | 'research' | 'solution';
}

export const CHALLENGE_FLIPS: ChallengeFlip[] = [
  {
    id: 'identify',
    index: '01',
    title: 'IDENTIFY THE PROBLEM',
    headline: 'Find something that needs fixing.',
    shortDesc:
      'Look closely at your college campus. Identify an existing problem affecting students, faculty, administration or campus operations.',
    detailDesc:
      'Choose a real, observable challenge rather than an imaginary scenario. Possible areas of exploration include:',
    listHeading: 'AREAS OF EXPLORATION',
    items: [
      'Hostel facilities and student accommodation',
      'Campus transportation and mobility',
      'Food services and cafeteria management',
      'Academic processes and administration',
      'Waste management and sustainability',
      'Accessibility and student convenience',
      'Campus infrastructure and resource utilisation',
    ],
    expectedOutput: 'A clearly defined problem and an explanation of why it matters.',
    illustrationKey: 'identify',
  },
  {
    id: 'research',
    index: '02',
    title: 'RESEARCH & VALIDATE',
    headline: 'Understand the problem before solving it.',
    shortDesc:
      'Investigate the causes of the problem, identify the people affected and collect supporting evidence.',
    detailDesc:
      'Back your observation with grounded evidence instead of assumptions. Possible research methods include:',
    listHeading: 'POSSIBLE RESEARCH METHODS',
    items: [
      'Student surveys',
      'Interviews',
      'Campus observations',
      'Existing reports and data',
      'Feedback from affected individuals',
    ],
    expectedOutput: 'Evidence that the problem is genuine, relevant and worth solving.',
    illustrationKey: 'research',
  },
  {
    id: 'solution',
    index: '03',
    title: 'DEVELOP YOUR SOLUTION',
    headline: 'Turn your findings into something actionable.',
    shortDesc:
      'Propose an innovative and practical solution that directly addresses the identified problem.',
    detailDesc:
      'Explain how it would work, who would benefit, what resources it would require and how it could realistically be implemented. Possible formats:',
    listHeading: 'POSSIBLE SOLUTION FORMATS',
    items: [
      'Technology-based product',
      'New service',
      'Business model',
      'Physical innovation',
      'Improved campus process',
    ],
    expectedOutput:
      'A developed solution with an implementation approach and measurable potential impact.',
    illustrationKey: 'solution',
  },
];

/* ─── 03 · HOW IT WORKS / INTERCONNECTED 4-STAGE JOURNEY ─── */
export interface ProcessStage {
  number: string;
  key: 'discover' | 'validate' | 'develop' | 'present';
  title: string;
  headline: string;
  description: string;
  listLabel: string;
  listItems: string[];
  secondaryLabel?: string;
  secondaryItems?: string[];
  note?: string;
  expectedOutcome: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    key: 'discover',
    title: 'DISCOVER',
    headline: 'Find a problem worth solving.',
    description:
      'Explore your college environment and identify a genuine challenge affecting students, faculty or campus operations.',
    listLabel: 'POSSIBLE PROBLEM CATEGORIES',
    listItems: [
      'Hostel and accommodation',
      'Transportation and mobility',
      'Food and cafeteria services',
      'Academic administration',
      'Waste management',
      'Campus infrastructure',
      'Accessibility and student convenience',
    ],
    expectedOutcome:
      'A clearly defined campus problem, its affected stakeholders and why it deserves attention.',
  },
  {
    number: '02',
    key: 'validate',
    title: 'VALIDATE',
    headline: 'Research before you propose.',
    description:
      'Investigate the problem rather than relying on assumptions. Understand its root causes, identify the people affected and gather evidence that demonstrates its significance.',
    listLabel: 'RESEARCH METHODS',
    listItems: [
      'Student surveys',
      'Interviews',
      'Campus observations',
      'Stakeholder discussions',
      'Secondary research',
    ],
    expectedOutcome: 'A validated problem statement supported by research and evidence.',
  },
  {
    number: '03',
    key: 'develop',
    title: 'DEVELOP',
    headline: 'Build a solution that makes sense.',
    description:
      'Translate your findings into an innovative, practical and implementable solution.',
    listLabel: 'WHAT TO DEMONSTRATE',
    listItems: [
      'How the solution works',
      'Who benefits',
      'What resources are required',
      'How implementation will happen',
      'What makes it different',
      'What impact it could create',
    ],
    secondaryLabel: 'IT DOES NOT HAVE TO BE SOFTWARE',
    secondaryItems: [
      'Technology-based product',
      'Service',
      'Business model',
      'Physical innovation',
      'Process improvement',
    ],
    expectedOutcome: 'A well-developed solution with a clear implementation strategy.',
  },
  {
    number: '04',
    key: 'present',
    title: 'PRESENT',
    headline: 'Make your idea impossible to overlook.',
    description:
      'Convert your research and solution into a compelling pitch deck. Clearly communicate the problem, supporting evidence, proposed solution, feasibility and expected impact.',
    listLabel: 'KEY SUBMISSION FACTS',
    listItems: [
      'Submission deadline: 8 January 2027',
      'Shortlisting: Top 15 teams',
      'Final round: Online pitching and evaluation',
    ],
    note: 'No mandatory slide limit, file-size limit or presentation duration is imposed beyond presenting a clear, complete pitch deck.',
    expectedOutcome:
      'A complete pitch deck submitted for evaluation and an opportunity to pitch to the evaluation panel if shortlisted.',
  },
];

/* ─── 04 · PITCH DECK REQUIREMENTS (8 Recommended Slides) ─── */
export interface DeckSlide {
  number: string;
  label: string;
  title: string;
  purpose: string;
  include: string[];
}

export const DECK_SLIDES: DeckSlide[] = [
  {
    number: '01',
    label: 'SLIDE 01',
    title: 'Problem Statement',
    purpose: 'Introduce the specific campus problem clearly and concisely.',
    include: [
      'What the problem is and where on campus it occurs',
      'Why it matters right now',
      'What currently happens because the problem exists',
    ],
  },
  {
    number: '02',
    label: 'SLIDE 02',
    title: 'Background and Research',
    purpose: 'Show the evidence that proves you investigated the issue thoroughly.',
    include: [
      'Survey results, interviews or campus observations',
      'Relevant existing reports or data',
      'Key findings validating the problem',
    ],
  },
  {
    number: '03',
    label: 'SLIDE 03',
    title: 'Target Users and Affected Stakeholders',
    purpose: 'Identify every group directly or indirectly impacted by the problem.',
    include: [
      'Primary users experiencing the issue (students, faculty, staff)',
      'Secondary stakeholders involved in operations or decisions',
      'How frequently and severely they are affected',
    ],
  },
  {
    number: '04',
    label: 'SLIDE 04',
    title: 'Root Cause Analysis',
    purpose: 'Demonstrate that you understand why the problem exists—not just its symptoms.',
    include: [
      'Underlying operational, behavioural or structural causes',
      'Why existing workarounds fall short',
      'Core gap your solution needs to address',
    ],
  },
  {
    number: '05',
    label: 'SLIDE 05',
    title: 'Proposed Solution',
    purpose: 'Present your core idea and explain why it is the right response.',
    include: [
      'Type of solution (product, service, model, innovation or process)',
      'Value proposition for the campus community',
      'What makes your approach original and practical',
    ],
  },
  {
    number: '06',
    label: 'SLIDE 06',
    title: 'How Your Solution Works',
    purpose: 'Walk the panel through the user experience or operating workflow.',
    include: [
      'Step-by-step flow of how users interact with the solution',
      'Key components, tools or activities involved',
      'Optional sketches, mockups or prototype visuals',
    ],
  },
  {
    number: '07',
    label: 'SLIDE 07',
    title: 'Feasibility and Implementation',
    purpose: 'Show a realistic plan for turning the proposal into action.',
    include: [
      'Resources, approvals or partnerships realistically needed',
      'Phased rollout or pilot approach on campus',
      'Potential risks or constraints and how you address them',
    ],
  },
  {
    number: '08',
    label: 'SLIDE 08',
    title: 'Expected Impact and Scalability',
    purpose: 'Articulate what meaningfully changes if the solution is implemented.',
    include: [
      'Measurable benefits for students, faculty or campus operations',
      'How success would be tracked',
      'Whether the solution could apply to other campuses across India',
    ],
  },
];

/* ─── 05 · EVALUATION RUBRIC (Exact Weights = 100%) ─── */
export interface Criterion {
  id: string;
  name: string;
  pct: number;
  note: string;
}

export const JUDGING_CRITERIA: Criterion[] = [
  {
    id: 'problem',
    name: 'Problem identification',
    pct: 20,
    note: 'Clarity, authenticity and relevance of the campus problem.',
  },
  {
    id: 'research',
    name: 'Research and validation',
    pct: 15,
    note: 'Depth of evidence and understanding of those affected.',
  },
  {
    id: 'innovation',
    name: 'Innovation',
    pct: 20,
    note: 'Originality and creative strength of the proposed solution.',
  },
  {
    id: 'feasibility',
    name: 'Feasibility',
    pct: 20,
    note: 'Practicality of execution within realistic constraints.',
  },
  {
    id: 'impact',
    name: 'Potential impact',
    pct: 15,
    note: 'Scale and significance of the change the solution enables.',
  },
  {
    id: 'pitch',
    name: 'Pitch quality',
    pct: 10,
    note: 'Structure, clarity and storytelling of the pitch deck.',
  },
];

/* ─── 06 · REWARDS (Confirmed Only) ─── */
export interface RewardItem {
  index: string;
  title: string;
  tag: string;
  description: string;
  confirmed: boolean;
  iconKey: 'award' | 'network' | 'users' | 'sparkles';
}

export const REWARDS: RewardItem[] = [
  {
    index: '01',
    title: 'Certificates',
    tag: 'CONFIRMED',
    description:
      'Official certificates recognising participation and achievement in the Beyond Campus challenge.',
    confirmed: true,
    iconKey: 'award',
  },
  {
    index: '02',
    title: 'Startup Grind Community Access',
    tag: 'CONFIRMED',
    description:
      'Access to the Startup Grind community with opportunities to learn, share and collaborate.',
    confirmed: true,
    iconKey: 'network',
  },
  {
    index: '03',
    title: 'Networking Opportunities',
    tag: 'CONFIRMED',
    description:
      'Opportunities to connect with student builders, peers and the broader Startup Grind ecosystem.',
    confirmed: true,
    iconKey: 'users',
  },
  {
    index: '04',
    title: 'Additional Prizes & Partner Benefits',
    tag: 'TO BE ANNOUNCED',
    description:
      'Cash prizes and additional partner benefits will be announced following partnership and funding confirmations.',
    confirmed: false,
    iconKey: 'sparkles',
  },
];

/* ─── 07 · TIMELINE (Confirmed Deadline Only) ─── */
export interface TimelineMilestone {
  id: string;
  date: string;
  status: 'active' | 'upcoming';
  phase: string;
  title: string;
  description: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'deadline',
    date: '8 JANUARY 2027',
    status: 'active',
    phase: 'CONFIRMED DEADLINE',
    title: 'Pitch Deck Submission Closes',
    description:
      'Final date for individuals and teams (1–4 participants) to submit their researched pitch deck online.',
  },
  {
    id: 'evaluation',
    date: 'DATE TO BE ANNOUNCED',
    status: 'upcoming',
    phase: 'REVIEW PHASE',
    title: 'Evaluation & Shortlisting',
    description:
      'All eligible submissions are evaluated against the 100-point rubric to shortlist the top 15 teams.',
  },
  {
    id: 'shortlist',
    date: 'DATE TO BE ANNOUNCED',
    status: 'upcoming',
    phase: 'SELECTION',
    title: 'Top 15 Finalists Announced',
    description:
      'Shortlisted teams receive confirmation and instructions for the online pitching round.',
  },
  {
    id: 'finale',
    date: 'DATE TO BE ANNOUNCED',
    status: 'upcoming',
    phase: 'LIVE ONLINE ROUND',
    title: 'Online Pitching & Evaluation',
    description:
      'The 15 shortlisted teams pitch their solutions live online to the Startup Grind evaluation panel.',
  },
];

/* ─── 08 · FAQ ─── */
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'Who can participate in Beyond Campus?',
    a: 'College students across India from all disciplines are eligible to participate.',
  },
  {
    q: 'Can I participate individually or in a team?',
    a: 'Both are welcome. You can participate individually or form a team of 1 to 4 participants.',
  },
  {
    q: 'Is the challenge completely online?',
    a: 'Yes. Registration, pitch deck submissions, shortlisting communication and the final pitching and evaluation round are conducted online.',
  },
  {
    q: 'Does my solution have to be a software product or working prototype?',
    a: 'No. Solutions can be a technology-based product, service, business model, physical innovation or improved campus process. A working prototype is not required; you submit a researched pitch deck.',
  },
  {
    q: 'What should our pitch deck cover?',
    a: 'The recommended structure covers: Problem Statement, Background and Research, Target Users and Affected Stakeholders, Root Cause Analysis, Proposed Solution, How Your Solution Works, Feasibility and Implementation, and Expected Impact and Scalability.',
  },
  {
    q: 'Is there a mandatory slide limit or file format?',
    a: 'No mandatory slide count or file format has been confirmed yet. Official submission instructions will be published when registration and submission portals open.',
  },
  {
    q: 'When is the pitch deck submission deadline?',
    a: 'The confirmed submission deadline is 8 January 2027. Evaluation, shortlisting and final-round dates will be announced later.',
  },
  {
    q: 'What rewards are confirmed right now?',
    a: 'Confirmed benefits include certificates, Startup Grind community access and networking opportunities. Additional cash prizes and partner benefits will be announced following partnership and funding confirmations.',
  },
];
