'use client'

export function EmptyState({
  mode,
  onReset,
}: {
  mode: 'no-matches' | 'empty-section'
  sectionLabel?: string
  onReset?: () => void
}) {
  if (mode === 'empty-section') {
    return (
      <div className="mt-10 rounded-2xl border border-dashed border-border px-6 py-24 text-center">
        <p className="text-lg font-medium text-muted-foreground">Coming soon</p>
      </div>
    )
  }

  return (
    <div className="mt-10 rounded-2xl border border-dashed border-border py-20 text-center">
      <p className="text-lg font-medium">No matches found</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Try a different search term or clear your filters.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
        >
          Reset filters
        </button>
      )}
    </div>
  )
}

