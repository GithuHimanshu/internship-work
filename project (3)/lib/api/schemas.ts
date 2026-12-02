import { z } from 'zod'

export const ApiRecordSchema = z.record(z.string(), z.unknown())
const ApiRecordsSchema = z.array(ApiRecordSchema)

export const ApiCollectionSchema = z.union([
  ApiRecordsSchema,
  z.object({ results: ApiRecordsSchema }).passthrough(),
  z.object({ data: ApiRecordsSchema }).passthrough(),
  z.object({ members: ApiRecordsSchema }).passthrough(),
  z.object({ trainers: ApiRecordsSchema }).passthrough(),
])

export const DirectoryEntrySchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  plan: z.string(),
  status: z.string(),
  initials: z.string(),
})

export type DirectoryEntry = z.infer<typeof DirectoryEntrySchema>

export function readString(record: Record<string, unknown>, ...keys: string[]) {
  for (const key of keys) {
    const value = record[key]
    if (typeof value === 'string' || typeof value === 'number') {
      const normalized = String(value).trim()
      if (normalized) return normalized
    }
  }
  return ''
}

export function getApiRecords(payload: unknown): z.infer<typeof ApiRecordSchema>[] {
  const parsed = ApiCollectionSchema.safeParse(payload)
  if (!parsed.success) throw new Error('The directory API returned an unexpected response format.')
  if (Array.isArray(parsed.data)) return parsed.data
  const collection = parsed.data as { results?: unknown; data?: unknown; members?: unknown; trainers?: unknown }
  const records = collection.results ?? collection.data ?? collection.members ?? collection.trainers
  return Array.isArray(records) ? (records as z.infer<typeof ApiRecordSchema>[]) : []
}

export function getInitials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'M'
}
