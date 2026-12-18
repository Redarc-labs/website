// Research content shared by the homepage, /papers, /research and /team.
// Edit here; every page that shows it updates.

// 2026 papers: three at NeurIPS 2026 workshops, one under review, one preprint.
// `short` is the name other pages use to link to a paper (/papers#slug).
// `href` is added when a preprint exists; a card without one renders no link.
// `cohort: true` marks papers that came out of cohort 01.
export const pubs = [
  {
    year: '2026',
    venue: 'New in ML · NeurIPS 2026',
    short: 'Known by Construction',
    title: 'Known by Construction: Calibrating Model-State Instruments Against Models Whose State Was Installed, Hidden, or Never Present',
    authors: 'Manan Wadhwa*, Shivam Dubey*',
    href: 'https://arxiv.org/abs/2612.01670',
    finding: 'Seven instruments that claim to read a model\'s internal state were tested on models where the state was installed, hidden, or absent by construction. Every one read the prompt or the training history instead.',
    tags: ['Model organisms', 'Instrument calibration', 'Hidden objectives'],
  },
  {
    year: '2026',
    venue: 'Interpreting Agent Behavior · NeurIPS 2026',
    short: 'Steered Affect',
    title: 'Steered Affect Moves a Partner Agent\'s Activations, and the Logistic Probe That Reads It Returns a Tie-Break, Not an Estimate',
    authors: 'Manan Wadhwa*, Shivam Dubey*, Debojeet Ghosh, Shreyansh Kumar, Ayushman Garg',
    finding: 'One agent\'s steered emotional state shows up in a second agent\'s activations. The standard probe used to read it is a tie-break, not a measurement, and the standard ablation control is too weak to notice.',
    tags: ['Multi-agent', 'Probe reliability', 'Steering'],
    cohort: true,
  },
  {
    year: '2026',
    venue: 'Interpretability as a Science · NeurIPS 2026',
    short: 'Dead Salmons',
    title: 'Dead Salmons Have a False-Positive Rate: A Calibrated Null-Model Test for Interpretability',
    authors: 'Manan Wadhwa*, Shivam Dubey*',
    finding: 'Probes, concept directions, and SAE feature selection report confident findings on networks that learned nothing. The shuffled-label control everyone runs does not catch it.',
    tags: ['Null models', 'False positives', 'SAEs'],
  },
  {
    year: '2026',
    venue: 'UniReps · Under review',
    short: 'Distance to the Boundary',
    title: 'Distance to the Boundary Is Not Steering Resistance',
    authors: 'Manan Wadhwa*, Shivam Dubey*',
    finding: 'Fixed-dose steering audits rank aligned models as least controllable because the model\'s margin grew, not because the steering direction weakened.',
    tags: ['Steering audits', 'Post-training', 'Refusal'],
  },
  {
    year: '2026',
    venue: 'arXiv · Preprint',
    short: 'I Don\'t Know',
    title: 'Does a Language Model Say "I Don\'t Know" Because It Lacks the Fact, or Because the Entity Is Obscure?',
    href: 'https://arxiv.org/abs/2612.26014',
    authors: 'Sheryl Mehta*, Shagun Chadha*, Shivam Dubey, Manan Wadhwa',
    finding: 'A model\'s "I don\'t know" tracks how obscure the entity is, not only whether it knows the fact. On facts Llama-3.1-8B answers correctly, it still abstains in 61% of replies about obscure entities and 0.3% about popular ones.',
    tags: ['Abstention', 'Evaluation', 'Entity popularity'],
    cohort: true,
  },
];

export const earlier = [
  {
    year: '2026',
    venue: 'GenBio Workshop · ICML 2026',
    title: 'Toxin Feature Hierarchy in ESM-2',
    authors: 'Shivam Dubey*, Manan Wadhwa*',
    href: 'https://openreview.net/pdf?id=Nb3y9BzCOi',
    tags: ['Protein LM', 'Biosecurity'],
  },
  {
    year: '2026',
    venue: 'TAIS 2026',
    title: 'Loss Landscape Response to Adversarial Perturbation Is Architecture-Dependent',
    authors: 'Shivam Dubey, Jason Hoelscher-Obermaier',
    href: 'https://tais2026.cc/proceedings/dubey-landscape-response',
    tags: ['Adversarial robustness'],
  },
  {
    year: '2025',
    venue: 'Reliable ML from Unreliable Data · NeurIPS 2025',
    title: 'Fourier Gradient Regularisation for Adversarial Robustness',
    authors: 'Shivam Dubey',
    href: 'https://neurips.cc/virtual/2025/loc/san-diego/125208',
    tags: ['Adversarial robustness'],
  },
];

// Thesis claims. Claims 01 to 03 rest on papers; claim 04 is a direction, not a finding.
// Claim `basis` titles link to the paper of the same short name on /papers.
export const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const claims = [
  {
    n: '01',
    claim: 'Capabilities get added after release, and can be hidden.',
    evidence: 'An adapter installed a habit the checkpoint never had, a second adapter hid it behind baseline behaviour, and seven state-reading instruments could not tell the two apart.',
    basis: 'Known by Construction',
  },
  {
    n: '02',
    claim: 'Some capabilities exist only between components, not inside any one model.',
    evidence: 'Steer one agent\'s affect and a second agent\'s activations move with the dose. Neither model has that behaviour alone.',
    basis: 'Steered Affect',
  },
  {
    n: '03',
    claim: 'The instruments meant to read model internals have an unmeasured false-positive rate.',
    evidence: 'Probes, concept directions, and SAE features report confident findings on untrained networks, and fixed-dose steering audits mis-rank models for a reason unrelated to steering.',
    basis: 'Dead Salmons; Distance to the Boundary',
  },
  {
    n: '04',
    claim: 'How a model behaves inside a harness is decided by the harness as much as by the model.',
    evidence: 'Model organisms with objectives inserted at different training stages, run inside monitored and tool-restricted environments, to see what the overseer can and cannot detect.',
    basis: 'Direction',
    direction: true,
  },
];

// The three research areas, shown as stops on the arc on the homepage.
export const focus = [
  {
    id: 'calibration',
    name: 'Calibration',
    question: 'Do the instruments read what they claim to?',
    body: 'The tools used to read a model\'s internals report confident findings even on networks that learned nothing. We test probes, concept directions, SAE features and steering audits on models where the answer is known by construction, so each can ship with its own false-positive rate.',
    papers: [['Known by Construction', '/papers#known-by-construction'], ['Dead Salmons', '/papers#dead-salmons'], ['Distance to the Boundary', '/papers#distance-to-the-boundary']],
  },
  {
    id: 'harness',
    name: 'Harness',
    question: 'What does the software around a model add that the model itself lacks?',
    body: 'Adapters, attached data and other agents add capabilities no model card lists. We install them on purpose, then check whether anyone can find them.',
    papers: [['Known by Construction', '/papers#known-by-construction'], ['Steered Affect', '/papers#steered-affect']],
  },
  {
    id: 'control',
    name: 'Control',
    question: 'Can an overseer tell when a model is hiding something?',
    body: 'Model organisms with objectives inserted at different training stages, run inside monitored and tool-restricted environments, to see what an overseer can and cannot detect.',
    status: ['A direction, not yet a finding', '/research#questions'],
  },
];

export const directions = [
  {
    id: 'Q1',
    title: 'Behaviour inside control environments',
    body: 'Does a model with an installed habit behave differently under monitoring and restricted tools than outside them, and can the overseer tell? A control environment makes the answer known by design, which is what the lab\'s method needs.',
  },
  {
    id: 'Q2',
    title: 'Persistence of hidden objectives',
    body: 'Which training stage makes an inserted objective survive retraining, distillation, and prompt variation? The model organisms come from the founders\' MARS fellowship work at the Cambridge AI Safety Hub.',
  },
  {
    id: 'Q3',
    title: 'Capabilities between agents',
    body: 'Affect transfers between agents. What else does, and at what dose?',
  },
  {
    id: 'Q4',
    title: 'A calibrated instrument suite',
    body: 'Every instrument the lab has tested fails on a null it did not run. The long-term goal is a set of state-reading tools that ship with their own false-positive rate.',
  },
];

export const people = [
  {
    name: 'Shivam Dubey',
    role: 'Co-Founder',
    detail: 'BS Data Science, IIT Madras, 2023 to 2027',
    socials: [
      { label: 'shivam@redarclabs.com', href: 'mailto:shivam@redarclabs.com' },
      { label: 'GitHub', href: 'https://github.com/punctualprocrastinator/' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/syntaxsavant/' },
    ],
    items: [
      { label: 'Fairness-Aware Speculative Decoding (FASD)', meta: 'MIT Technology Review cited · 77% bias reduction at 6% latency overhead' },
      { label: 'Fourier Gradient Regularisation (FGR)', meta: 'NeurIPS 2025 · 2× adversarial robustness on ResNet-18' },
      { label: 'Apart Research fellow', meta: 'Under Jason Hoelscher-Obermaier · accepted TAIS Oxford' },
      { label: 'MARS V Research Fellow', meta: 'Cambridge AI Safety Hub' },
    ],
  },
  {
    name: 'Manan Wadhwa',
    role: 'Co-Founder',
    detail: 'B.Tech Computer Science, MAIT (GGSIPU), expected 2027',
    socials: [
      { label: 'manan@redarclabs.com', href: 'mailto:manan@redarclabs.com' },
      { label: 'GitHub', href: 'https://github.com/Manan-Wadhwa/' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/manan-wadhwa' },
    ],
    items: [
      { label: 'MARS Research Fellow', meta: 'Cambridge AI Safety Hub' },
      { label: 'Google Summer of Code 2026', meta: 'HumanAI organisation' },
      { label: 'Technical AI Safety Fellow', meta: 'AI Safety Initiative, Georgia Tech' },
      { label: 'BlueDot Impact', meta: 'Technical AI Safety and Biosecurity certifications' },
    ],
  },
];

export const collaborators = [
  'Sheryl Mehta',
  'Shagun Chadha',
  'Debojeet Ghosh',
  'Shreyansh Kumar',
  'Ayushman Garg',
];
