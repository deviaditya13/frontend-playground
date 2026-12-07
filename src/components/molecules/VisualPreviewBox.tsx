import React from 'react';
import { Eye } from 'lucide-react';
import { ScopedVisualPreview } from '../atoms/ScopedVisualPreview';

interface VisualPreviewBoxProps {
  html: string;
  css: string;
  isModified: boolean;
}

export const VisualPreviewBox: React.FC<VisualPreviewBoxProps> = ({
  html,
  css,
  isModified,
}) => {
  return (
    <div className="border-t border-slate-800 bg-slate-100 dark:bg-slate-900/95">
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
          <Eye
            className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400"
            aria-hidden="true"
          />
          <span>Output Pratinjau Visual</span>
        </div>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {isModified ? 'Gaya diperbarui langsung' : 'Hasil render CSS'}
        </span>
      </div>

      <div className="p-5 bg-white dark:bg-slate-200/95">
        <ScopedVisualPreview html={html} css={css} />
      </div>
    </div>
  );
};
