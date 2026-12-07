import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FeaturedModulePreview {
  id: string;
  number: string;
  title: string;
}

interface TrackCardProps {
  icon: React.ReactNode;
  metadataText: string;
  title: string;
  description: string;
  featuredModules: FeaturedModulePreview[];
  ctaLabel: string;
  onOpen: () => void;
  accent: 'blue' | 'teal';
}

export const TrackCard: React.FC<TrackCardProps> = ({
  icon,
  metadataText,
  title,
  description,
  featuredModules,
  ctaLabel,
  onOpen,
  accent,
}) => {
  const iconBg = accent === 'teal' ? 'bg-teal-600' : 'bg-blue-600';
  const numColor =
    accent === 'teal'
      ? 'text-teal-600 dark:text-teal-400'
      : 'text-blue-600 dark:text-blue-400';
  const buttonStyles =
    accent === 'teal'
      ? 'bg-teal-600 hover:bg-teal-700 focus-visible:ring-teal-600'
      : 'bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-600';

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-4">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${iconBg}`}
          >
            {icon}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            {metadataText}
          </span>
        </div>

        <h2 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3">
            Cuplikan Modul Tersedia
          </p>
          <ul className="space-y-2">
            {featuredModules.map((mod) => (
              <li
                key={mod.id}
                className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300"
              >
                <span
                  className={`font-mono text-xs tabular-nums shrink-0 ${numColor}`}
                >
                  {mod.number}
                </span>
                <span className="truncate">{mod.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={onOpen}
          className={`inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 ${buttonStyles}`}
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
