import { type ChangeEvent, type FormEvent, useState } from 'react'
import { loginRequestSchema } from '@/services/auth/schema'
import { useLogin } from './hooks/use-login'

type FieldErrors = Partial<Record<'loginId' | 'password', string>>

export function LoginPage() {
  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const { handleLogin, isPending } = useLogin()

  const validate = (): boolean => {
    const result = loginRequestSchema.safeParse({ loginId, password })
    if (result.success) return true
    const next: FieldErrors = {}
    for (const issue of result.error.issues) {
      const field = issue.path[0] as keyof FieldErrors
      if (!next[field]) next[field] = issue.message
    }
    setErrors(next)
    return false
  }

  const handleChange = (field: keyof FieldErrors, setter: (v: string) => void) =>
    (e: ChangeEvent<HTMLInputElement>) => {
      setter(e.target.value)
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    handleLogin({ loginId, password })
  }

  const inputClass = (hasError: boolean) =>
    [
      'w-full rounded-lg border px-3 py-2 text-sm text-gray-900 placeholder-gray-400',
      'focus:outline-none focus:ring-2 focus:border-transparent',
      hasError ? 'border-red-400 focus:ring-red-400' : 'border-gray-300 focus:ring-blue-500',
    ].join(' ')

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">RideNow Admin</h1>
          <p className="mt-1 text-sm text-gray-500">관리자 계정으로 로그인하세요</p>
        </div>

        <form
          onSubmit={onSubmit}
          className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4"
        >
          <div>
            <label htmlFor="loginId" className="block text-sm font-medium text-gray-700 mb-1">
              아이디
            </label>
            <input
              id="loginId"
              type="text"
              autoComplete="username"
              value={loginId}
              onChange={handleChange('loginId', setLoginId)}
              placeholder="아이디를 입력하세요"
              className={inputClass(!!errors.loginId)}
            />
            {errors.loginId && <p className="mt-1 text-xs text-red-500">{errors.loginId}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              비밀번호
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={handleChange('password', setPassword)}
              placeholder="비밀번호를 입력하세요"
              className={inputClass(!!errors.password)}
            />
            {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isPending ? '로그인 중...' : '로그인'}
          </button>
        </form>
      </div>
    </div>
  )
}
