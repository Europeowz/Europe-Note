import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="text-6xl font-bold text-accent">404</div>
        <h2 className="text-xl font-semibold text-ink">页面不存在</h2>
        <p className="max-w-md text-sm text-ink-muted">
          你访问的页面可能已被移除或地址有误。
        </p>
        <Link
          href="/"
          className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
        >
          返回首页
        </Link>
      </div>
    </div>
  );
}
