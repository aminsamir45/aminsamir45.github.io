export const RESUME = '/Samir-Amin-Resume.pdf'

export const links = [
  { label: 'GitHub', href: 'https://github.com/aminsamir45' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/samir-amin-88a24622a/' },
  { label: 'Instagram', href: 'https://www.instagram.com/samiramin_/' },
  { label: 'MIT FutureTech', href: 'https://futuretech.mit.edu/team/samir-amin' },
]

export type Job = {
  company: string
  role: string
  period: string
  location: string
  href?: string
  highlights: string[]
}

export const jobs: Job[] = [
  {
    company: 'Weave',
    role: 'Founding AI/ML Engineer',
    period: 'Aug 2025 – Present',
    location: 'San Francisco, CA',
    highlights: [
      'Architected Weave Router, an LLM router for coding agents that ranked #1 on Terminal-Bench 4.0.',
      'Built 1,000+ verifiable RL environments for coding agents, plus a distributed rollout fleet for training.',
      'Post-trained small Qwen models that agree with frontier models 92%+ of the time at about an eighth of the cost.',
    ],
  },
  {
    company: 'HomeRunns',
    role: 'Co-Founder, CTO',
    period: 'Nov 2023 – Jan 2025',
    location: 'Cambridge, MA',
    href: 'https://homerunns.com',
    highlights: [
      'Built a home repair marketplace and a fine-tuned agent that generated $195k in revenue, serving 1,000+ homeowners and contractors.',
    ],
  },
  {
    company: 'MIT CSAIL, FutureTech Lab',
    role: 'Research Intern',
    period: 'May 2023 – Nov 2023',
    location: 'Cambridge, MA',
    href: 'https://computerprogress.csail.mit.edu',
    highlights: ['Maintained benchmark datasets tracking compute and hardware performance across 100+ algorithms.'],
  },
  {
    company: 'MIT Schwarzman College of Computing',
    role: 'Machine Learning Intern',
    period: 'May 2022 – May 2023',
    location: 'Cambridge, MA',
    href: 'https://computing.mit.edu',
    highlights: ['Developed a multimodal model that predicts floods worldwide, one to five years out, from 9,924 historical disasters.'],
  },
  {
    company: 'Plots',
    role: 'Software Engineer',
    period: 'Sep 2021 – May 2022',
    location: 'Remote',
    href: 'https://plots.events',
    highlights: ['Built full-stack features and APIs for a social app that grew to 10,000+ users.'],
  },
]

export type Repo = { repo: string; note: string; description: string; href?: string; hrefLabel?: string }

export const contributions: Repo[] = [
  {
    repo: 'weave-os/router',
    note: '6,500+ stars',
    description: 'A cache-aware LLM router for coding agents. I’m the #2 contributor with 320+ commits across Go and Python routing policies and the multi-provider proxy.',
  },
  {
    repo: 'huggingface/Repo2RLEnv',
    note: '900+ stars',
    description: 'Hugging Face’s generator for verifiable RL environments. I’m the #2 contributor, helping turn repositories, PRs, and agent trajectories into isolated Harbor tasks.',
  },
  {
    repo: 'PrefectHQ/fastmcp',
    note: '29,000+ stars',
    description: 'Merged a fix that broadens the combine_lifespans type annotations so they work with Starlette lifespans.',
    href: 'https://github.com/PrefectHQ/fastmcp/pull/3005',
    hrefLabel: 'See #3005',
  },
]

export const projects: Repo[] = [
  {
    repo: 'tjeverett1/pokerbot2025',
    note: 'MIT Pokerbots',
    description: 'A poker bot that placed in the top 10% of the 2025 MIT Pokerbots competition and won a cash prize.',
  },
  {
    repo: 'aminsamir45/Transformers-vs-RNNs-LSTMS',
    note: 'PyTorch',
    description: 'A comparison of attention, feed-forward, and two-layer LSTM architectures on modular arithmetic grokking tasks.',
  },
]
