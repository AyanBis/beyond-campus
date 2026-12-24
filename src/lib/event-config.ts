/**
 * Central configuration for HACK YOUR CAMPUS external links and verified event data.
 * Organiser: Startup Grind KIIT (official chapter initiative).
 * All external URLs remain intentional placeholders until officially confirmed.
 * Do NOT fabricate URLs, sponsors, judges, cash prizes, criteria weights, or file formats.
 */

export const EXTERNAL_LINKS = {
  UNSTOP_REGISTRATION_URL: null as string | null,
  DEVFOLIO_REGISTRATION_URL: null as string | null,
  GLOBAL_STARTUP_GRIND_EVENT_URL: null as string | null,
  STARTUP_GRIND_GLOBAL_URL: null as string | null,
  DISCORD_INVITE_URL: null as string | null,
  PITCH_SUBMISSION_URL: null as string | null,
  PROTOTYPE_SUBMISSION_URL: null as string | null,
  OFFICIAL_EVENT_EMAIL: null as string | null,
  INSTAGRAM_URL: null as string | null,
  LINKEDIN_URL: null as string | null,
} as const;

export type ExternalLinkKey = keyof typeof EXTERNAL_LINKS;

export const EVENT_META = {
  name: 'HACK YOUR CAMPUS',
  statement: 'YOUR CAMPUS • YOUR PROBLEM • YOUR SOLUTION',
  heroDescription:
    "The best ideas don't come from classrooms. They come from the everyday struggles we walk past.",
  organiser: 'STARTUP GRIND KIIT',
  organiserLabel: 'Startup Grind KIIT',
  location: 'KIIT Bhubaneswar, IN · 100% Online Across India',
  eventDatesShort: '16–17 JAN 2027',
  eventDatesFull: '16–17 January 2027',
  deadlineShort: '10 JAN 2027',
  deadlineDay: '10',
  deadlineMonth: 'JAN',
  deadlineYear: '2027',
  deadlineFull: '10 January 2027',
  shortlistDate: '12 January 2027',
  semiFinalDate: '16 January 2027',
  finalDate: '17 January 2027',
  finalistCount: 10,
  maxTeamSize: 4,
  format: 'Completely Online',
  eligibility: 'College students across India',
  pitchDeckSlides: '8–10 Slides',
  supportingDocLimit: 'Less than 10 MB',
} as const;

export const NAV_LINKS = [
  { label: 'Challenge', href: '#challenge' },
  { label: 'How It Works', href: '#process' },
  { label: 'Submissions', href: '#submission' },
  { label: 'Evaluation', href: '#evaluation' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Rewards', href: '#rewards' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const NARRATIVE_PHASES = ['IDENTIFY', 'RESEARCH', 'DEVELOP', 'SUBMIT & PRESENT'] as const;

/* ─── 01 · MERGED ABOUT & CHALLENGE (8 Participant Expectations + 3 Interactive Cards) ─── */
export const CHALLENGE_EXPECTATIONS = [
  'Observe your own college campus closely.',
  'Identify a genuine problem faced by students, faculty or the campus community.',
  'Research the root cause and understand its real-world impact.',
  'Validate that the problem actually exists with grounded evidence.',
  'Develop a practical and innovative solution.',
  'Create an 8–10 slide pitch deck explaining the problem and solution.',
  'Submit required materials before 10 January 2027.',
  'Present your solution live online if shortlisted.',
] as const;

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
    headline: 'Find something real inside your campus.',
    shortDesc:
      'Not a generic startup pitch. Observe your own college and pinpoint a genuine issue affecting students, faculty or campus operations.',
    detailDesc:
      'Choose a real, observable challenge rather than an imaginary scenario. Areas to explore:',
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
    expectedOutput: 'A clearly defined campus problem and why it matters.',
    illustrationKey: 'identify',
  },
  {
    id: 'research',
    index: '02',
    title: 'RESEARCH & VALIDATE',
    headline: 'Prove the problem before pitching.',
    shortDesc:
      'Investigate the root cause, identify who is affected and gather evidence confirming the problem is real and worth solving.',
    detailDesc:
      'Support your problem statement with grounded evidence rather than assumptions:',
    listHeading: 'POSSIBLE RESEARCH METHODS',
    items: [
      'Student surveys',
      'Interviews',
      'Campus observations',
      'Existing reports and data',
      'Feedback from affected individuals',
    ],
    expectedOutput: 'Evidence that the problem exists and affects your campus community.',
    illustrationKey: 'research',
  },
  {
    id: 'solution',
    index: '03',
    title: 'DEVELOP YOUR SOLUTION',
    headline: 'Turn findings into practical action.',
    shortDesc:
      'Design a practical, innovative solution that directly tackles the root cause and clearly demonstrates how it could work.',
    detailDesc:
      'Your solution does not have to be software. Possible formats include:',
    listHeading: 'POSSIBLE SOLUTION FORMATS',
    items: [
      'Technology-based product',
      'New service',
      'Business model',
      'Physical innovation',
      'Improved campus process',
    ],
    expectedOutput: 'A clear solution with an implementation plan and potential impact.',
    illustrationKey: 'solution',
  },
];

/* ─── 02 · HOW IT WORKS (4 Clear Stages: Submission vs Semi-Final vs Final) ─── */
export interface ProcessStage {
  number: string;
  key: 'identify' | 'research' | 'develop' | 'present';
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
    key: 'identify',
    title: 'IDENTIFY',
    headline: 'Explore your college campus.',
    description:
      'Identify a genuine problem affecting students, faculty or the campus community.',
    listLabel: 'WHERE TO LOOK',
    listItems: [
      'Hostel and accommodation',
      'Transportation and mobility',
      'Food and cafeteria services',
      'Academic administration',
      'Waste management',
      'Campus infrastructure',
      'Accessibility and student convenience',
    ],
    expectedOutcome: 'A real, specific campus problem grounded in everyday experience.',
  },
  {
    number: '02',
    key: 'research',
    title: 'RESEARCH',
    headline: 'Investigate the root cause.',
    description:
      'Understand the problem’s impact and validate it through research and observations.',
    listLabel: 'VALIDATION METHODS',
    listItems: [
      'Student surveys',
      'Interviews',
      'Campus observations',
      'Stakeholder discussions',
      'Existing reports and data',
    ],
    expectedOutcome: 'A validated problem statement backed by real campus evidence.',
  },
  {
    number: '03',
    key: 'develop',
    title: 'DEVELOP',
    headline: 'Develop a practical solution.',
    description:
      'Build your solution around what you discovered. Create your pitch deck, supporting document and optional prototype.',
    listLabel: 'REQUIRED & OPTIONAL MATERIALS',
    listItems: [
      'Pitch deck (8–10 slides)',
      'Supporting document (less than 10 MB)',
      'Optional prototype or demonstration',
    ],
    secondaryLabel: 'POSSIBLE SOLUTION FORMATS',
    secondaryItems: ['Product', 'Service', 'Business Model', 'Physical', 'Process'],
    expectedOutcome: 'Complete submission package ready before 10 January 2027.',
  },
  {
    number: '04',
    key: 'present',
    title: 'SUBMIT & PRESENT',
    headline: 'Submit, shortlist, semi-final, final.',
    description:
      'Submit your materials by 10 January 2027. Submitted ideas undergo evaluation and shortlisting (12 Jan). Shortlisted teams progress through live online rounds on 16 and 17 January.',
    listLabel: 'PROGRESSION GATES',
    listItems: [
      '10 Jan 2027 — Submission closes',
      '12 Jan 2027 — Semi-final shortlist announced',
      '16 Jan 2027 — Semi-Final online round (organising panel)',
      '17 Jan 2027 — Final Online Pitch (Top 10 teams to external judges)',
    ],
    note: 'Not all submissions advance to live pitching. Only the Top 10 teams from the semi-final qualify for the final round on 17 January.',
    expectedOutcome: 'Top 10 teams pitch live to external judges on 17 January 2027.',
  },
];

/* ─── 03 · SUBMISSION REQUIREMENTS (Pitch Deck + Supporting Doc + Optional Prototype) ─── */
export interface SubmissionDeliverable {
  index: string;
  tag: 'REQUIRED' | 'OPTIONAL';
  title: string;
  spec: string;
  description: string;
  note: string;
  iconKey: 'deck' | 'doc' | 'proto';
}

export const SUBMISSION_DELIVERABLES: SubmissionDeliverable[] = [
  {
    index: '01',
    tag: 'REQUIRED',
    title: 'Pitch Deck',
    spec: '8–10 SLIDES',
    description:
      'Minimum 8 slides, maximum 10 slides. Clearly explain the campus problem, supporting research, affected stakeholders, proposed solution, feasibility and potential impact.',
    note: 'File format & upload link will be confirmed when the submission portal opens.',
    iconKey: 'deck',
  },
  {
    index: '02',
    tag: 'REQUIRED',
    title: 'Supporting Document',
    spec: '< 10 MB',
    description:
      'Attach your research backing, survey insights, observations or supplementary notes to strengthen your submission. File size must be strictly less than 10 MB.',
    note: 'No additional file format restrictions are confirmed yet.',
    iconKey: 'doc',
  },
  {
    index: '03',
    tag: 'OPTIONAL',
    title: 'Prototype / Demo',
    spec: 'OPTIONAL',
    description:
      'Participants may additionally submit a prototype or demonstration of their proposed solution. A dedicated prototype submission area will be provided once the portal launches.',
    note: 'Optional unless organisers subsequently announce otherwise.',
    iconKey: 'proto',
  },
];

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
    purpose: 'Show the evidence proving you investigated the issue thoroughly.',
    include: [
      'Survey results, interviews or campus observations',
      'Relevant existing reports or data',
      'Key findings validating the problem',
    ],
  },
  {
    number: '03',
    label: 'SLIDE 03',
    title: 'Target Users & Stakeholders',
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
    purpose: 'Demonstrate why the problem exists—not just its visible symptoms.',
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
    purpose: 'Walk evaluators through the user experience or operating workflow.',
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
      'Risks or constraints and how you address them',
    ],
  },
  {
    number: '08',
    label: 'SLIDE 08',
    title: 'Expected Impact & Scalability',
    purpose: 'Articulate what meaningfully changes if the solution succeeds.',
    include: [
      'Measurable benefits for students, faculty or operations',
      'How success would be tracked',
      'Potential to apply beyond one campus across India',
    ],
  },
];

/* ─── 04 · EVALUATION ROUNDS (No Invented Scoring Weights) ─── */
export interface EvaluationStage {
  round: string;
  title: string;
  date: string;
  panel: string;
  summary: string;
  outcome: string;
  highlight?: boolean;
}

export const EVALUATION_STAGES: EvaluationStage[] = [
  {
    round: 'ROUND 01',
    title: 'Initial Submission Review',
    date: '10–12 JAN 2027',
    panel: 'Organising Evaluation Panel',
    summary:
      'Submitted pitch decks (8–10 slides), supporting documents (less than 10 MB) and optional prototypes are reviewed for problem clarity, validation and solution practicality.',
    outcome: 'Semi-final shortlist announced on 12 January 2027.',
  },
  {
    round: 'ROUND 02',
    title: 'Semi-Final Evaluation',
    date: '16 JAN 2027',
    panel: 'Organising Evaluation Panel',
    summary:
      'Shortlisted teams present their solutions in a live online evaluation session. The organising panel assesses presentations to narrow the field.',
    outcome: 'Top 10 finalist teams selected for the Final Round.',
  },
  {
    round: 'FINAL ROUND',
    title: 'Final Online Pitch',
    date: '17 JAN 2027',
    panel: 'External Judging Panel',
    summary:
      'The Top 10 qualifying teams pitch their solutions live online to external judges. The event concludes following external evaluation.',
    outcome: 'Top 10 teams evaluated independently by external judges.',
    highlight: true,
  },
];

/* ─── 05 · COMPLETE EVENT TIMELINE (Exact Dates: 10, 12, 16, 17 Jan 2027) ─── */
export interface TimelineMilestone {
  id: string;
  stage: string;
  date: string;
  status: 'active' | 'upcoming' | 'finale';
  title: string;
  description: string;
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'submission',
    stage: 'STAGE 01',
    date: '10 JANUARY 2027',
    status: 'active',
    title: 'Pitch Deck Submission Closes',
    description:
      'All required submission materials (8–10 slide pitch deck, supporting document strictly less than 10 MB, plus optional prototype) must be submitted before the deadline.',
  },
  {
    id: 'shortlist',
    stage: 'STAGE 02',
    date: '12 JANUARY 2027',
    status: 'upcoming',
    title: 'Semi-Final Shortlist Announced',
    description:
      'The submitted pitch decks are evaluated and teams shortlisted for the semi-final round are announced.',
  },
  {
    id: 'semifinal',
    stage: 'STAGE 03',
    date: '16 JANUARY 2027',
    status: 'upcoming',
    title: 'Semi-Final Round',
    description:
      'Shortlisted teams present their solutions in an online evaluation session. The organising evaluation panel selects the final 10 teams.',
  },
  {
    id: 'final',
    stage: 'STAGE 04',
    date: '17 JANUARY 2027',
    status: 'finale',
    title: 'Final Online Pitch',
    description:
      'The final 10 teams present their solutions to external judges. The event concludes after the external evaluation.',
  },
];

/* ─── 06 · REWARDS (Confirmed Only + Future Sponsor Slots) ─── */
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
    title: 'Participation Certificates',
    tag: 'CONFIRMED',
    description:
      'Official participation certificates from Startup Grind KIIT recognising your work in Hack Your Campus.',
    confirmed: true,
    iconKey: 'award',
  },
  {
    index: '02',
    title: 'Startup Grind Community Access',
    tag: 'CONFIRMED',
    description:
      'Access to the Startup Grind community to continue learning, collaborating and sharing ideas.',
    confirmed: true,
    iconKey: 'network',
  },
  {
    index: '03',
    title: 'Networking Opportunities',
    tag: 'CONFIRMED',
    description:
      'Connect with fellow student builders and access the broader Startup Grind network.',
    confirmed: true,
    iconKey: 'users',
  },
  {
    index: '04',
    title: 'Additional Rewards & Cash Prizes',
    tag: 'TO BE ANNOUNCED',
    description:
      'Additional rewards and cash prizes will be revealed following partnership and sponsorship confirmations.',
    confirmed: false,
    iconKey: 'sparkles',
  },
];

/* ─── 07 · COMPLETE 17-ITEM FAQ ─── */
export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: 'What is HACK YOUR CAMPUS?',
    a: 'HACK YOUR CAMPUS is an online campus innovation challenge organised by Startup Grind KIIT. Participants identify a real problem inside their own college, research and validate it, develop a practical solution and pitch it online.',
  },
  {
    q: 'Who can participate?',
    a: 'College students across India from all disciplines are eligible to participate.',
  },
  {
    q: 'Is this an individual or team event?',
    a: 'Both. You may participate individually or as part of a team.',
  },
  {
    q: 'What is the permitted team size?',
    a: 'Teams can have 1 to 4 participants.',
  },
  {
    q: 'What kind of problem should participants identify?',
    a: 'A genuine, observable problem within your own college campus affecting students, faculty, administration or everyday campus operations—not a generic or imaginary startup idea.',
  },
  {
    q: 'Is the event completely online?',
    a: 'Yes. Registration, submission, evaluation, shortlisting, the semi-final round (16 January 2027) and the final online pitch (17 January 2027) are all conducted online.',
  },
  {
    q: 'What is the submission deadline?',
    a: 'All required submission materials must be submitted by 10 January 2027.',
  },
  {
    q: 'What must be submitted?',
    a: 'A pitch deck (8–10 slides) and a supporting document strictly less than 10 MB. A prototype or demonstration may also be submitted optionally.',
  },
  {
    q: 'What is the pitch deck slide limit?',
    a: 'Minimum 8 slides and maximum 10 slides.',
  },
  {
    q: 'What is the supporting document file-size limit?',
    a: 'The supporting document must be strictly less than 10 MB.',
  },
  {
    q: 'Is a prototype mandatory?',
    a: 'No. Submitting a prototype or demonstration is optional unless the organisers announce otherwise.',
  },
  {
    q: 'When will shortlisted teams be announced?',
    a: 'The semi-final shortlist will be announced on 12 January 2027.',
  },
  {
    q: 'What happens on 16 January?',
    a: 'Shortlisted teams present their solutions online in the Semi-Final Round. The organising evaluation panel assesses presentations and selects the final 10 teams.',
  },
  {
    q: 'What happens on 17 January?',
    a: 'The final 10 teams present their solutions live online to external judges in the Final Online Pitch. The event concludes after external evaluation.',
  },
  {
    q: 'How many teams will reach the final?',
    a: 'Only the Top 10 teams qualify from the semi-final round for the Final Online Pitch on 17 January 2027.',
  },
  {
    q: 'What rewards are currently confirmed?',
    a: 'Confirmed rewards include participation certificates, access to the Startup Grind community, and networking opportunities with access to the Startup Grind network.',
  },
  {
    q: 'Will additional prizes be announced?',
    a: 'Additional rewards and cash prizes are to be announced following partnership and sponsorship confirmations.',
  },
];
