import { ThemeSwitch } from "@/components/theme-switch";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-foreground bg-brand-black">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <h1 className="text-3xl font-semibold tracking-tight text-brand-yellow">TV Shows</h1>
        <ThemeSwitch />
      </div>
    </header>
  );
}
