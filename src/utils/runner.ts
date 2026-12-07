export interface RunResult {
  lines: string[];
  hasError: boolean;
  durationMs: number;
}

function formatValue(val: unknown): string {
  if (val === null) return 'null';
  if (val === undefined) return 'undefined';
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean' || typeof val === 'bigint') {
    return String(val);
  }
  if (val instanceof Error) {
    return `${val.name}: ${val.message}`;
  }
  if (typeof val === 'function') {
    return `[Function: ${val.name || 'anonymous'}]`;
  }
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
}

export async function runJavaScriptSnippet(code: string): Promise<RunResult> {
  const logs: string[] = [];
  let hasError = false;
  const start = performance.now();

  const customConsole = {
    log: (...args: unknown[]) => {
      logs.push(args.map(formatValue).join(' '));
    },
    info: (...args: unknown[]) => {
      logs.push(args.map(formatValue).join(' '));
    },
    warn: (...args: unknown[]) => {
      logs.push('Peringatan: ' + args.map(formatValue).join(' '));
    },
    error: (...args: unknown[]) => {
      hasError = true;
      logs.push('Error: ' + args.map(formatValue).join(' '));
    },
  };

  // Track pending setTimeout calls so top-level Promise chains with short timers finish cleanly
  const pendingTimers = new Set<Promise<void>>();
  const trackedSetTimeout = (
    handler: (...args: unknown[]) => void,
    timeout = 0,
    ...args: unknown[]
  ) => {
    let resolveTimer!: () => void;
    const timerPromise = new Promise<void>((resolve) => {
      resolveTimer = resolve;
    });
    pendingTimers.add(timerPromise);

    return window.setTimeout(() => {
      try {
        handler(...args);
      } catch (err) {
        hasError = true;
        logs.push('Error: ' + formatValue(err));
      } finally {
        // Allow microtasks (.then / .finally) scheduled by handler to settle
        queueMicrotask(() => resolveTimer());
      }
    }, Math.min(timeout, 1000));
  };

  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (
      ...args: string[]
    ) => (...fnArgs: unknown[]) => Promise<unknown>;

    const fn = new AsyncFunction('console', 'setTimeout', code);
    await fn(customConsole, trackedSetTimeout);

    if (pendingTimers.size > 0) {
      await Promise.race([
        Promise.all(pendingTimers),
        new Promise<void>((resolve) => window.setTimeout(resolve, 1200)),
      ]);
      // Flush one more microtask turn for chained .finally()
      await new Promise<void>((resolve) => queueMicrotask(resolve));
    }
  } catch (err) {
    hasError = true;
    logs.push('Error: ' + formatValue(err));
  }

  const durationMs = Math.max(1, Math.round(performance.now() - start));

  return {
    lines: logs.length > 0 ? logs : ['(Tidak ada output console.log)'],
    hasError,
    durationMs,
  };
}
