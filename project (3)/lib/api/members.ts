import { apiClient } from '@/lib/api/http'
import { DirectoryEntrySchema, getApiRecords, getInitials, readString } from '@/lib/api/schemas'

export async function getMembers() {
  const { data } = await apiClient.get('/members/')
  return getApiRecords(data).map((record, index) => {
    const firstName = readString(record, 'first_name', 'firstName')
    const lastName = readString(record, 'last_name', 'lastName')
    const name = readString(record, 'name', 'full_name', 'fullName', 'member_name') || [firstName, lastName].filter(Boolean).join(' ') || 'Unnamed member'
    const email = readString(record, 'email', 'email_address', 'emailAddress')
    return DirectoryEntrySchema.parse({
      id: readString(record, 'id', 'uuid') || email || `member-${index}`,
      name,
      email,
      plan: readString(record, 'plan', 'membership_plan', 'membershipPlan', 'membership_type', 'membershipType') || '—',
      status: readString(record, 'status', 'membership_status', 'membershipStatus') || 'Active',
      initials: getInitials(name),
    })
  })
}
