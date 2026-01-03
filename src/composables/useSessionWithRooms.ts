import type { Model } from '@/model'
import { CapacitorHttp } from '@capacitor/core'
import { ApiEndpoints } from '@/api'
import { useAuth } from '@/stores/auth'
import { QUERY_KEY } from '../key'

export function useSessionWithRooms() {
  const { activeAuth } = useAuth()

  const { data: sessionWithRooms, refetch, isLoading } = useQuery({
    key: QUERY_KEY.sessionWithRooms,
    query() {
      return CapacitorHttp.get({
        url: `${activeAuth.value?.url}/${ApiEndpoints.allOpenBliveRooms}`,
        headers: {
          authorization: `Bearer ${activeAuth.value?.token}`,
        },
      }).then(res => res.data as Model.SessionWithRooms[])
    },
  })

  return {
    sessionWithRooms,
    isLoading,
    refetch,
  }
}
