'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Layers,
  Workflow,
  GitBranch,
  AppWindow,
  Activity,
  CheckCircle2,
  ShieldAlert,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import type { ICapability, TCapabilityIcon } from '@/constants/capabilities';
import { TechBadge } from '../../element/TechBadge';

const ICON_MAP: Record<TCapabilityIcon, LucideIcon> = {
  layers: Layers,
  workflow: Workflow,
  gitBranch: GitBranch,
  appWindow: AppWindow,
  activity: Activity,
};

interface ExpertiseCardProps {
  readonly expertise: ICapability;
  readonly index: number;
}

export const ExpertiseCard: React.FC<ExpertiseCardProps> = ({ expertise, index }) => {
  const prefersReducedMotion = useReducedMotion();

  const TitleIcon = expertise.icon ? ICON_MAP[expertise.icon] : null;
  const revealDelay = prefersReducedMotion ? 0 : index * 0.08;
  const revealDuration = prefersReducedMotion ? 0 : 0.4;

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: revealDuration, delay: revealDelay }}
      className="group bg-background-secondary/60 hover:border-accent/50 relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_25px_rgba(13,242,89,0.12)]"
    >
      <div className="px-6 pt-6 pb-4 md:px-8">
        <div className="text-accent mb-4 flex items-center gap-2 border-b border-white/5 pb-3 font-mono text-xs">
          <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{expertise.id}</span>
        </div>

        <div className="mb-2 flex items-center gap-2.5">
          {TitleIcon && (
            <TitleIcon
              className="text-accent h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110 md:h-6 md:w-6"
              aria-hidden="true"
            />
          )}
          <h3 className="group-hover:text-accent text-lg font-bold tracking-tight text-white transition-colors md:text-xl">
            {expertise.title}
          </h3>
        </div>

        <p className="font-sans text-sm leading-relaxed text-gray-300">{expertise.description}</p>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 md:px-8 md:pb-8">
        <div className="mb-6">
          <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-gray-400 uppercase">
            Areas of Focus
          </h4>
          <ul className="space-y-2">
            {expertise.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-xs text-gray-200 md:text-sm">
                <CheckCircle2 className="text-accent mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-normal">{detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-white/5 pt-4">
          <h4 className="mb-3 font-mono text-xs font-semibold tracking-wider text-gray-400 uppercase">Technologies</h4>
          <div className="flex flex-wrap gap-1.5">
            {expertise.techStack.map((tech) => {
              const name = typeof tech === 'string' ? tech : tech.name;
              const icon = typeof tech === 'string' ? undefined : tech.icon;

              return <TechBadge key={name} name={name} icon={icon} />;
            })}
          </div>
        </div>

        {expertise.learningNote && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-2.5 font-mono text-xs text-yellow-200/90">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" aria-hidden="true" />
            <span className="leading-tight">{expertise.learningNote}</span>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export const CapabilityCard = ExpertiseCard;
