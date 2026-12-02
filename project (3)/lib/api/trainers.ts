import { apiClient } from '@/lib/api/http'
import { DirectoryEntrySchema, getApiRecords, getInitials, readString } from '@/lib/api/schemas'

export async function getTrainers() {
  const { data } = await apiClient.get('/trainers/')
  return getApiRecords(data).map((record, index) => {
    const firstName = readString(record, 'first_name', 'firstName')
    const lastName = readString(record, 'last_name', 'lastName')
    const name = readString(record, 'name', 'full_name', 'fullName', 'trainer_name') || [firstName, lastName].filter(Boolean).join(' ') || 'Unnamed trainer'
    const email = readString(record, 'email', 'email_address', 'emailAddress')
    return DirectoryEntrySchema.parse({
      id: readString(record, 'id', 'uuid') || email || `trainer-${index}`,
      name,
      email,
      plan: readString(record, 'specialty', 'specialization', 'focus', 'expertise') || '—',
      status: readString(record, 'status', 'employment_status') || 'Active',
      initials: getInitials(name),
    })
  })
}
