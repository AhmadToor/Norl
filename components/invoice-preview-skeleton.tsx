export function InvoicePreviewSkeleton() {
  return (
    <div className="w-full rounded-xl border border-border bg-card p-6">
      <div className="animate-pulse">
        <div className="h-10 w-2/3 rounded bg-slate-200/70 mb-6" />

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="h-24 rounded bg-slate-200/70" />
          <div className="h-24 rounded bg-slate-200/70" />
        </div>

        <div className="h-6 w-full rounded bg-slate-200/70 mb-3" />
        <div className="h-6 w-5/6 rounded bg-slate-200/70 mb-3" />
        <div className="h-6 w-4/6 rounded bg-slate-200/70 mb-3" />

        <div className="mt-6 h-32 w-full rounded bg-slate-200/70" />
      </div>

      {/* Premium Loading Message */}
      <div className="mt-8 text-center">
        <div className="inline-flex animate-pulse items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          ✨ Preparing your professional workspace
        </div>

        <p className="mt-4 text-sm text-muted-foreground max-w-md mx-auto leading-6">
          Setting up high-quality invoice templates, smart calculations, and
          print-ready layouts so you can create polished invoices in seconds.
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs text-muted-foreground">
          <span>✓ Auto calculations</span>
          <span>✓ PDF export</span>
          <span>✓ Print-ready design</span>
        </div>
      </div>
    </div>
  );
}