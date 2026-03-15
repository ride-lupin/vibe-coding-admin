import { ROUTES } from '@/constants/routes'
import { useLoginMutation } from '@/services/auth/queries'
import type { LoginRequest } from '@/services/auth/schema'
import { useAuthStore } from '@/store'
import { HTTPError } from 'ky'
import { useNavigate } from 'react-router-dom'

export function useLogin() {
  const navigate = useNavigate()
  const setToken = useAuthStore((state) => state.setToken)
  const { mutate: login, isPending } = useLoginMutation()

  const handleLogin = (data: LoginRequest) => {
    login(data, {
      onSuccess: (response) => {
        setToken(response.row.accessToken)
        navigate(ROUTES.HOME, { replace: true })
      },
      onError: async (error) => {
        console.log(error)
        let message = '로그인에 실패했습니다.'
        if (error instanceof HTTPError) {
          try {
            const body = await error.response.json<{ message?: string }>()
            if (body.message) message = body.message
          } catch {
            // ignore
          }
        }
        alert(message)
      },
    })
  }

  return { handleLogin, isPending }
}
