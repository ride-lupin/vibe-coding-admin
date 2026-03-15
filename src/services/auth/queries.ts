import { useMutation } from '@tanstack/react-query'
import { apiClient } from '@/lib/client'
import { AUTH_ENDPOINTS } from './constants'
import { loginResponseSchema, type LoginRequest } from './schema'

export function useLoginMutation() {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, { json: data }).json()
      return loginResponseSchema.parse(response)
    },
  })
}
