import type { MetadataRoute } from 'next'
import { SECTION_LIST } from '@/lib/sections'

const BASE_URL = 'https://sprintapi.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    ...SECTION_LIST.map((section) => ({
      url: `${BASE_URL}${section.href}`,
      lastModified: now,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    })),
  ]
}

