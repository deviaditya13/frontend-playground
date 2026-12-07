import React from 'react';
import { Code2, Layers } from 'lucide-react';
import { cheatsheetModules } from '../../data';
import { cssCheatsheetModules } from '../../data/css';
import { TrackCard } from '../molecules/TrackCard';
import { AppView } from './HomeHeader';

interface TrackSelectionSectionProps {
  onNavigate: (view: AppView) => void;
}

export const TrackSelectionSection: React.FC<TrackSelectionSectionProps> = ({
  onNavigate,
}) => {
  const jsExampleCount = cheatsheetModules.reduce(
    (sum, mod) => sum + mod.examples.length,
    0
  );
  const cssExampleCount = cssCheatsheetModules.reduce(
    (sum, mod) => sum + mod.examples.length,
    0
  );

  const featuredJsModules = [
    cheatsheetModules[0],
    cheatsheetModules[4],
    cheatsheetModules[6],
    cheatsheetModules[8],
    cheatsheetModules[9],
  ];

  const featuredCssModules = [
    cssCheatsheetModules[0],
    cssCheatsheetModules[2],
    cssCheatsheetModules[3],
    cssCheatsheetModules[7],
    cssCheatsheetModules[8],
  ];

  return (
    <section
      id="jalur-belajar"
      className="mx-auto max-w-6xl px-5 sm:px-8 pb-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <TrackCard
          icon={<Code2 className="h-5 w-5" aria-hidden="true" />}
          metadataText={`${cheatsheetModules.length} Modul · ${jsExampleCount} Contoh · Live Runner`}
          title="Belajar JS/TS"
          description="Kumpulan materi inti JavaScript dan TypeScript dari variabel, percabangan, fungsi, manipulasi array & object, hingga async/await dan fitur ES6 modern."
          featuredModules={featuredJsModules}
          ctaLabel="Buka Materi JS/TS"
          onOpen={() => onNavigate('js-ts')}
          accent="blue"
        />

        <TrackCard
          icon={<Layers className="h-5 w-5" aria-hidden="true" />}
          metadataText={`${cssCheatsheetModules.length} Modul · ${cssExampleCount} Contoh · Live Preview`}
          title="Belajar CSS/SCSS"
          description="Panduan tata letak dan styling antarmuka web modern mulai dari selector, Flexbox, CSS Grid, responsif, transisi, hingga variabel, nesting, mixin, dan loop di SCSS."
          featuredModules={featuredCssModules}
          ctaLabel="Buka Materi CSS/SCSS"
          onOpen={() => onNavigate('css-scss')}
          accent="teal"
        />
      </div>
    </section>
  );
};
