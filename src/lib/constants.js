export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const TRUSTED_LOGOS = [
  'Stripe',
  'Vercel',
  'Notion',
  'Linear',
  'Figma',
  'Shopify',
]

export const FEATURES = [
  {
    icon: 'Bot',
    title: 'AI Automation',
    description:
      'Deploy intelligent agents that handle repetitive tasks, emails, and data entry—freeing your team for high-impact work.',
    gradient: 'from-violet-500/20 to-purple-600/5',
    iconColor: 'text-violet-400',
  },
  {
    icon: 'BarChart3',
    title: 'Smart Analytics',
    description:
      'Turn raw data into actionable insights with predictive models and natural-language queries across your entire stack.',
    gradient: 'from-blue-500/20 to-cyan-600/5',
    iconColor: 'text-blue-400',
  },
  {
    icon: 'Workflow',
    title: 'Workflow Optimization',
    description:
      'Map, analyze, and optimize every process. AI suggests bottlenecks and auto-generates improved workflows.',
    gradient: 'from-fuchsia-500/20 to-pink-600/5',
    iconColor: 'text-fuchsia-400',
  },
  {
    icon: 'Zap',
    title: 'Real-time Insights',
    description:
      'Live dashboards and alerts powered by streaming analytics—know what matters the moment it happens.',
    gradient: 'from-indigo-500/20 to-violet-600/5',
    iconColor: 'text-indigo-400',
  },
]

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individuals exploring AI-powered productivity.',
    features: [
      '5 AI automations / month',
      'Basic analytics dashboard',
      '1 team member',
      'Community support',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For growing teams that need power, speed, and scale.',
    features: [
      'Unlimited AI automations',
      'Advanced analytics & exports',
      'Up to 25 team members',
      'Priority support',
      'Custom integrations',
      'API access',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Security, compliance, and dedicated infrastructure at scale.',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'SSO & SAML',
      'Dedicated success manager',
      'SLA & custom contracts',
      'On-premise deployment',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'NovaMind cut our ops overhead by 40%. The workflow optimizer alone paid for itself in the first week.',
    author: 'Sarah Chen',
    role: 'VP Operations',
    company: 'Scaleflow',
    avatar: 'SC',
  },
  {
    quote:
      'Finally, an AI platform that feels enterprise-ready but ships like a startup tool. Our team adopted it in days.',
    author: 'Marcus Webb',
    role: 'CTO',
    company: 'Arcline',
    avatar: 'MW',
  },
  {
    quote:
      'The real-time insights dashboard changed how we run standups. Decisions are data-driven, not gut-driven.',
    author: 'Elena Rodriguez',
    role: 'Head of Product',
    company: 'Pulse Labs',
    avatar: 'ER',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'How does NovaMind integrate with my existing tools?',
    answer:
      'NovaMind connects with 200+ apps via native integrations and Zapier. Our API lets you build custom connectors in minutes. OAuth setup takes under 5 minutes for most platforms.',
  },
  {
    question: 'Is my data secure and private?',
    answer:
      'Yes. We use AES-256 encryption at rest, TLS 1.3 in transit, and are SOC 2 Type II certified. Enterprise plans include data residency options and zero-retention modes for sensitive workloads.',
  },
  {
    question: 'Can I try Pro before committing?',
    answer:
      'Absolutely. Pro includes a 14-day free trial with full access—no credit card required. You can downgrade to Free anytime during or after the trial.',
  },
  {
    question: 'What kind of support do you offer?',
    answer:
      'Free users get community support and docs. Pro includes priority email and chat. Enterprise customers receive a dedicated success manager, SLA guarantees, and optional onboarding workshops.',
  },
  {
    question: 'How is usage billed on the Pro plan?',
    answer:
      'Pro is a flat monthly fee per workspace—no surprise overage charges for standard AI automations. Heavy API usage may have fair-use limits documented in our pricing page.',
  },
]

export const FOOTER_LINKS = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Changelog', href: '#' },
    { label: 'Roadmap', href: '#' },
  ],
  company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Security', href: '#' },
  ],
}
