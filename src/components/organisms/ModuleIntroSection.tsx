import React from 'react';
import { ModuleKeyPoints } from '../molecules/ModuleKeyPoints';

interface SubtopicItem {
  id: string;
  title: string;
}

interface ModuleIntroSectionProps {
  moduleNumber: string;
  totalModules: number;
  exampleCount: number;
  title: string;
  summary: string;
  keyPoints: string[];
  subtopics: SubtopicItem[];
  onSelectSubtopic: (exampleId: string) => void;
  accent?: 'blue' | 'teal';
}

export const ModuleIntroSection: React.FC<ModuleIntroSectionProps> = ({
  moduleNumber,
  totalModules,
  exampleCount,
  title,
  summary,
  keyPoints,
  subtopics,
  onSelectSubtopic,
  accent = 'blue',
}) => {
  return (
    <div className="pb-8 border-b border-slate-200 dark:border-slate-800">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
        <span>
          Modul {moduleNumber} dari {totalModules}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span>{exampleCount} Contoh Praktis</span>
      </div>

      <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
        {title}
      </h1>

      <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300 max-w-3xl">
        {summary}
      </p>

      <ModuleKeyPoints
        keyPoints={keyPoints}
        subtopics={subtopics}
        onSelectSubtopic={onSelectSubtopic}
        accent={accent}
      />
    </div>
  );
};
