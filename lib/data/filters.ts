export function uniqueSorted(values: string[]): string[] {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  )
}

export function matchesQuery(query: string, ...fields: (string | undefined)[]): boolean {
  if (!query) return true
  const q = query.trim().toLowerCase()
  if (!q) return true
  return fields.some((field) => field && field.toLowerCase().includes(q))
}

