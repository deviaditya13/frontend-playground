import React from 'react';
import { Check } from 'lucide-react';

interface SubtopicItem {
  id: string;
  title: string;
}

interface ModuleKeyPointsProps {
  keyPoints: string[];
  subtopics: SubtopicItem[];
  onSelectSubtopic: (exampleId: string) => void;
  accent?: 'blue' | 'teal';
}

export const ModuleKeyPoints: React.FC<ModuleKeyPointsProps> = ({
  keyPoints,
  subtopics,
  onSelectSubtopic,
  accent = 'blue',
}) => {
  const iconColor =
    accent === 'teal'
      ? 'text-teal-600 dark:text-teal-400'
      : 'text-blue-600 dark:text-blue-400';

  const linkColor =
    accent === 'teal'
      ? 'text-teal-700 dark:text-teal-400 focus-visible:ring-teal-600'
      : 'text-blue-600 dark:text-blue-400 focus-visible:ring-blue-600';

  return (
    <>
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
          Ringkasan Poin Kunci
        </h2>
        <ul className="space-y-2.5">
          {keyPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-6 text-slate-600 dark:text-slate-300"
            >
              <Check
                className={`h-4 w-4 shrink-0 mt-1 ${iconColor}`}
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          Daftar subtopik:
        </span>
        {subtopics.map((ex, idx) => (
          <span key={ex.id} className="inline-flex items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectSubtopic(ex.id)}
              className={`text-left hover:underline focus-visible:outline-none focus-visible:ring-2 rounded ${linkColor}`}
            >
              {ex.title}
            </button>
            {idx < subtopics.length - 1 && (
              <span
                aria-hidden="true"
                className="text-slate-300 dark:text-slate-700"
              >
                &middot;
              </span>
            )}
          </span>
        ))}
      </div>
    </>
  );
};
