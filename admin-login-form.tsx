'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Info, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SIGN_IN_ERROR_MESSAGES, isAuthConfigured, signInAdmin } from '@/lib/admin-auth'

const fieldClass =
  'h-12 w-full rounded-lg border border-input bg-background px-3.5 text-base text-foreground outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AdminLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('請輸入電子郵件與密碼。')
      return
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('電子郵件格式不正確。')
      return
    }
    setError('')
    setPending(true)
    try {
      const result = await signInAdmin(email.trim(), password)
      if (result.ok) {
        router.push('/admin')
        return
      }
      setError(SIGN_IN_ERROR_MESSAGES[result.reason])
    } catch {
      setError(SIGN_IN_ERROR_MESSAGES.network)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-5 rounded-xl border border-border bg-card p-5"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="username"
            placeholder="name@example.com"
            value={email}
            aria-invalid={Boolean(error) || undefined}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-sm font-medium text-foreground">
            密碼
          </label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            aria-invalid={Boolean(error) || undefined}
            onChange={(e) => setPassword(e.target.value)}
            className={fieldClass}
          />
        </div>
        {error && (
          <p role="alert" className="text-sm leading-relaxed text-destructive">
            {error}
          </p>
        )}
        <Button type="submit" size="lg" className="h-12 text-base" disabled={pending}>
          {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {pending ? '登入中…' : '登入'}
        </Button>
      </form>

      {!isAuthConfigured && (
        <div className="flex flex-col gap-3 rounded-lg bg-muted p-4 text-sm leading-relaxed text-muted-foreground">
          <div className="flex items-start gap-2">
            <Info className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
            <p>
              <span className="font-medium text-foreground">驗證服務尚未連接。</span>
              本頁不提供示範帳號，連接 Supabase 驗證前無法登入。
            </p>
          </div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 self-start font-medium text-foreground underline-offset-4 hover:underline"
          >
            查看審核後台介面預覽
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  )
}
