'use client'
import { routes } from "@/constants/routes";
import { Code2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const DARK_ICONS = new Set(['express', 'vercel', 'nextdotjs']);

interface TechBadgeProps {
  readonly name: string;
  readonly icon?: string;
}

export const TechBadge: React.FC<TechBadgeProps> = ({ name, icon }) => {
  const [iconFailed, setIconFailed] = useState(false);

  const showCustomIcon = Boolean(icon && !iconFailed);
  const iconColor = icon && DARK_ICONS.has(icon) ? 'fff' : undefined;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-background-primary px-2 py-1 font-mono text-xs text-gray-300 transition-colors hover:border-accent/30">
      {showCustomIcon && icon ? (
        <Image
          aria-label={name}
          src={routes.thirdParty.icons(icon, iconColor)}
          alt=""
          width={14}
          height={14}
          className="h-3.5 w-3.5 object-contain"
          unoptimized
          onError={() => setIconFailed(true)}
        />
      ) : (
        <Code2 className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  );
};
