import React from 'react';
import { Terminal, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ConsoleOutputBoxProps {
  lines: string[];
  hasCustomRun: boolean;
  runError: boolean;
  runDuration: number | null;
}

export const ConsoleOutputBox: React.FC<ConsoleOutputBoxProps> = ({
  lines,
  hasCustomRun,
  runError,
  runDuration,
}) => {
  return (
    <div className="border-t border-slate-800 bg-slate-900/95 px-4 py-3.5">
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Terminal className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>Output</span>
        </div>

        {hasCustomRun ? (
          <div
            className={`flex items-center gap-1.5 text-xs font-medium tabular-nums ${
              runError ? 'text-rose-400' : 'text-emerald-400'
            }`}
          >
            {runError ? (
              <>
                <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Error eksekusi</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Berhasil &middot; {runDuration} ms</span>
              </>
            )}
          </div>
        ) : (
          <span className="text-xs text-slate-400">Hasil eksekusi konsol</span>
        )}
      </div>

      <div className="space-y-1 font-mono text-[13px] leading-6">
        {lines.map((line, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 break-words ${
              runError ? 'text-rose-300' : 'text-emerald-300'
            }`}
          >
            <span
              aria-hidden="true"
              className="select-none text-slate-500 shrink-0"
            >
              &rsaquo;
            </span>
            <span className="min-w-0 flex-1 whitespace-pre-wrap">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
