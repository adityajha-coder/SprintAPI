import type {
  AiModelEntry,
  AiSkillEntry,
  ApiEntry,
  ExtensionEntry,
  GroupedCategory,
  SectionId,
  SectionItemMap,
  ToolEntry,
} from '@/lib/types'

const cache = new Map<SectionId, unknown[]>()
const inflight = new Map<SectionId, Promise<unknown[]>>()

function flatten<T extends { category: string }>(
  raw: GroupedCategory<Omit<T, 'category'>>[],
): T[] {
  return raw.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.cat }) as T),
  )
}

async function importSection(id: SectionId): Promise<unknown[]> {
  switch (id) {
    case 'apis': {
      const mod = await import('@/data/apis.json')
      return mod.default as ApiEntry[]
    }
    case 'tools': {
      const mod = await import('@/data/tools.json')
      return flatten<ToolEntry>(
        mod.default as GroupedCategory<Omit<ToolEntry, 'category'>>[],
      )
    }
    case 'extensions': {
      const mod = await import('@/data/extensions.json')
      return flatten<ExtensionEntry>(
        mod.default as GroupedCategory<Omit<ExtensionEntry, 'category'>>[],
      )
    }
    case 'chrome-extensions': {
      const mod = await import('@/data/chrome-extensions.json')
      return flatten<ExtensionEntry>(
        mod.default as GroupedCategory<Omit<ExtensionEntry, 'category'>>[],
      )
    }
    case 'ai-skills': {
      const mod = await import('@/data/ai-skills.json')
      return flatten<AiSkillEntry>(
        mod.default as GroupedCategory<Omit<AiSkillEntry, 'category'>>[],
      )
    }
    case 'ai-models': {
      const mod = await import('@/data/ai-models.json')
      return mod.default as AiModelEntry[]
    }
  }
}

export async function loadSectionData<K extends SectionId>(
  id: K,
): Promise<SectionItemMap[K][]> {
  const hit = cache.get(id)
  if (hit) return hit as SectionItemMap[K][]

  const pending = inflight.get(id)
  if (pending) return pending as Promise<SectionItemMap[K][]>

  const promise = importSection(id).then((items) => {
    cache.set(id, items)
    inflight.delete(id)
    return items
  })
  inflight.set(id, promise)
  return promise as Promise<SectionItemMap[K][]>
}

export function prefetchSection(id: SectionId): void {
  if (cache.has(id) || inflight.has(id)) return
  void loadSectionData(id)
}

