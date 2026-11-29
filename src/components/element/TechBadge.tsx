'use client';
import { routes } from '@/constants/routes';
import { Code2, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

const DARK_ICONS = new Set(['express', 'vercel', 'nextdotjs']);

interface TechBadgeProps {
  readonly name: string;
  readonly icon?: string;
  readonly slug?: string;
  readonly fallbackIcon?: LucideIcon;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, icon, slug, fallbackIcon }) => {
  const [iconFailed, setIconFailed] = useState(false);

  const iconSlug = slug ?? icon;
  const showCustomIcon = Boolean(iconSlug && !iconFailed);
  const iconColor = iconSlug && DARK_ICONS.has(iconSlug) ? 'fff' : undefined;
  const Fallback = fallbackIcon || Code2;

  return (
    <span className="bg-background-primary hover:border-accent/30 inline-flex items-center gap-1.5 rounded-md border border-white/10 px-2 py-1 font-mono text-xs text-gray-300 transition-colors">
      {showCustomIcon && iconSlug ? (
        <Image
          aria-label={name}
          src={routes.thirdParty.icons(iconSlug, iconColor)}
          alt=""
          width={14}
          height={14}
          className="h-3.5 w-3.5 object-contain"
          unoptimized
          onError={() => setIconFailed(true)}
        />
      ) : (
        <Fallback className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  );
};
