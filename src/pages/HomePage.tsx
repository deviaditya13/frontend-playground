import React from 'react';
import { HomeHeader, AppView } from '../components/organisms/HomeHeader';
import { HomeHeroSection } from '../components/organisms/HomeHeroSection';
import { TrackSelectionSection } from '../components/organisms/TrackSelectionSection';
import { WorkflowHighlightsSection } from '../components/organisms/WorkflowHighlightsSection';
import { HomeFooter } from '../components/organisms/HomeFooter';

export type { AppView };

interface HomePageProps {
  onNavigate: (view: AppView) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  isDark,
  onToggleTheme,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <HomeHeader
        onNavigate={onNavigate}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
      />

      <main className="flex-1">
        <HomeHeroSection />
        <TrackSelectionSection onNavigate={onNavigate} />
        <WorkflowHighlightsSection />
      </main>

      <HomeFooter onNavigate={onNavigate} />
    </div>
  );
};
