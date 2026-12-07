import React from 'react';

interface TrackFeatureItemProps {
  index: string;
  title: string;
  description: string;
}

export const TrackFeatureItem: React.FC<TrackFeatureItemProps> = ({
  index,
  title,
  description,
}) => {
  return (
    <div>
      <p className="font-mono text-xs text-slate-400 dark:text-slate-500 tabular-nums">
        {index}
      </p>
      <h3 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  );
};
