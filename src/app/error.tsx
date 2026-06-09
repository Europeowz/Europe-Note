"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="text-5xl">:(</div>
        <h2 className="text-xl font-semibold text-ink">出了点问题</h2>
        <p className="max-w-md text-sm text-ink-muted">
          页面加载时出现了意外错误。请稍后再试。
        </p>
        <button
          onClick={reset}
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          重试
        </button>
      </div>
    </div>
  );
}
