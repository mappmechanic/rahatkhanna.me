export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-[max(1rem,env(safe-area-inset-left,0px))] focus-visible:top-[max(1rem,env(safe-area-inset-top,0px))] focus-visible:z-[60] focus-visible:inline-flex focus-visible:min-h-11 focus-visible:items-center focus-visible:rounded-md focus-visible:bg-space-signal focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      Skip to main content
    </a>
  );
}
