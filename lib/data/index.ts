import apisRaw from '@/data/apis.json'
import toolsRaw from '@/data/tools.json'
import extensionsRaw from '@/data/extensions.json'
import chromeExtensionsRaw from '@/data/chrome-extensions.json'
import aiSkillsRaw from '@/data/ai-skills.json'
import aiModelsRaw from '@/data/ai-models.json'
import type {
  AiModelEntry,
  AiSkillEntry,
  ApiEntry,
  ExtensionEntry,
  GroupedCategory,
  SectionCounts,
  ToolEntry,
} from '@/lib/types'

function flattenGroups<T extends { category: string }>(
  raw: GroupedCategory<Omit<T, 'category'>>[],
): T[] {
  return raw.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.cat }) as T),
  )
}

export function getApis(): ApiEntry[] {
  return apisRaw as ApiEntry[]
}

export function getTools(): ToolEntry[] {
  return flattenGroups<ToolEntry>(
    toolsRaw as GroupedCategory<Omit<ToolEntry, 'category'>>[],
  )
}

export function getExtensions(): ExtensionEntry[] {
  return flattenGroups<ExtensionEntry>(
    extensionsRaw as GroupedCategory<Omit<ExtensionEntry, 'category'>>[],
  )
}

export function getChromeExtensions(): ExtensionEntry[] {
  return flattenGroups<ExtensionEntry>(
    chromeExtensionsRaw as GroupedCategory<Omit<ExtensionEntry, 'category'>>[],
  )
}

export function getAiSkills(): AiSkillEntry[] {
  return flattenGroups<AiSkillEntry>(
    aiSkillsRaw as GroupedCategory<Omit<AiSkillEntry, 'category'>>[],
  )
}

export function getAiModels(): AiModelEntry[] {
  return aiModelsRaw as AiModelEntry[]
}

export function getCounts(): SectionCounts {
  const toolGroups = toolsRaw as GroupedCategory<Omit<ToolEntry, 'category'>>[]
  let toolsTotal = 0
  let toolsOpenSource = 0

  for (const group of toolGroups) {
    toolsTotal += group.items.length
    for (const item of group.items) {
      if (item.openSource === true) toolsOpenSource++
    }
  }

  return {
    apis: (apisRaw as ApiEntry[]).length,
    tools: toolsTotal,
    toolsOpenSource,
    toolsNotOpenSource: toolsTotal - toolsOpenSource,
    extensions: (extensionsRaw as GroupedCategory<unknown>[]).reduce(
      (sum, g) => sum + g.items.length,
      0,
    ),
    'chrome-extensions': (
      chromeExtensionsRaw as GroupedCategory<unknown>[]
    ).reduce((sum, g) => sum + g.items.length, 0),
    'ai-skills': (aiSkillsRaw as GroupedCategory<unknown>[]).reduce(
      (sum, g) => sum + g.items.length,
      0,
    ),
    'ai-models': (aiModelsRaw as AiModelEntry[]).length,
  }
}

