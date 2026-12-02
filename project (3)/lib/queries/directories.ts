import { useQuery } from '@tanstack/react-query'
import { getMembers } from '@/lib/api/members'
import { getTrainers } from '@/lib/api/trainers'

export const directoryKeys = {
  members: ['directory', 'members'] as const,
  trainers: ['directory', 'trainers'] as const,
}

export function useMembers(enabled = true) {
  return useQuery({ queryKey: directoryKeys.members, queryFn: getMembers, enabled })
}

export function useTrainers(enabled = true) {
  return useQuery({ queryKey: directoryKeys.trainers, queryFn: getTrainers, enabled })
}
