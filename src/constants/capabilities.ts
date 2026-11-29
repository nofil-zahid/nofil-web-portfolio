export type TCapabilityIcon = 'layers' | 'workflow' | 'gitBranch' | 'appWindow' | 'activity';

export interface IProofPoint {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ICapabilityTech {
  readonly name: string;
  readonly icon?: string;
}

export interface ICapability {
  id: string;
  title: string;
  icon?: TCapabilityIcon;
  description: string;
  details: readonly string[];
  techStack: readonly {
    name: string;
    icon: string;
  }[];
  learningNote?: string;
}

export const CAPABILITIES: readonly ICapability[] = [
  {
    id: '01',
    title: 'SaaS Architecture',
    icon: 'layers',
    description: 'Designing scalable, multi-tenant and distributed applications.',
    details: [
      'Multi-tenant and microservices architecture',
      'Tenant isolation and tenant-aware routing',
      'Database architecture and data separation',
      'Subscription billing and payment integrations',
      'Scalable application design',
    ],
    techStack: [
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'PayPal API', icon: 'paypal' },
    ],
  },
  {
    id: '02',
    title: 'Backend & Automation',
    icon: 'workflow',
    description: 'Building backend services, APIs and automated workflows.',
    details: [
      'REST API design and backend architecture',
      'Microservice communication and service integration',
      'Business logic and workflow automation',
      'Third-party integrations and webhooks',
      'Data validation and transactional operations',
    ],
    techStack: [
      { name: 'Node.js', icon: 'nodedotjs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
    ],
  },
  {
    id: '03',
    title: 'DevOps & CI/CD',
    icon: 'gitBranch',
    description: 'Automating software delivery and deployment workflows.',
    details: [
      'Containerized development and deployment',
      'CI/CD pipelines and automated builds',
      'Branch-based deployment workflows',
      'Linux server configuration and management',
    ],
    techStack: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Docker Compose', icon: 'docker' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Linux', icon: 'linux' },
      { name: 'Vercel', icon: 'vercel' },
    ],
  },
  {
    id: '04',
    title: 'Full-Stack Engineering',
    icon: 'appWindow',
    description: 'Developing products from interface to backend.',
    details: [
      'Responsive and accessible user interfaces',
      'Frontend state and data management',
      'API integration and asynchronous workflows',
      'Reusable components and maintainable code',
    ],
    techStack: [
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' },
      { name: 'Redux Toolkit', icon: 'redux' },
    ],
  },
  {
    id: '05',
    title: 'Infrastructure & Observability',
    icon: 'activity',
    description: 'Managing infrastructure, reliability, and system visibility.',
    details: [
      'Infrastructure as Code',
      'Container orchestration',
      'Monitoring and logging',
      'GitOps and infrastructure management',
    ],
    techStack: [
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Helm', icon: 'helm' },
      { name: 'ArgoCD', icon: 'argo' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Grafana', icon: 'grafana' },
    ],
  },
] as const;
