export interface ISkillItem {
  readonly name: string;
  readonly icon?: string;
}

export const TECHNICAL_TOOLKIT = {
  'Backend & Databases': [
    { name: 'Node.js', icon: 'nodedotjs' },
    { name: 'Express.js', icon: 'express' },
    { name: 'NestJS', icon: 'nestjs' },
    { name: 'PostgreSQL', icon: 'postgresql' },
    { name: 'MongoDB', icon: 'mongodb' },
    { name: 'MySQL', icon: 'mysql' },
  ],
  'Frontend Architecture': [
    { name: 'TypeScript', icon: 'typescript' },
    { name: 'React', icon: 'react' },
    { name: 'Next.js', icon: 'nextdotjs' },
    { name: 'Tailwind CSS', icon: 'tailwindcss' },
    { name: 'Redux Toolkit', icon: 'redux' },
  ],
  'Cloud, DevOps & Automation': [
    { name: 'Linux', icon: 'linux' },
    { name: 'Docker', icon: 'docker' },
    { name: 'Docker Compose', icon: 'docker' },
    { name: 'GitHub Actions', icon: 'githubactions' },
    { name: 'Kubernetes', icon: 'kubernetes' },
    { name: 'Helm', icon: 'helm' },
    { name: 'ArgoCD', icon: 'argo' },
    { name: 'Terraform', icon: 'terraform' },
  ],
} as const;

export type TExpertiseCategory = keyof typeof TECHNICAL_TOOLKIT;
export type TExpertiseName = (typeof TECHNICAL_TOOLKIT)[TExpertiseCategory][number]['name'];
export type TExpertiseIcon = Extract<(typeof TECHNICAL_TOOLKIT)[TExpertiseCategory][number], { icon: string }>['icon'];
