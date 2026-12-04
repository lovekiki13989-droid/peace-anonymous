import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { AdminLoginForm } from '@/components/admin-login-form'

export const metadata: Metadata = {
  title: '管理員登入 | 和平匿名 PEACE ANONYMOUS',
  robots: { index: false, follow: false },
}

export default function AdminLoginPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-8 px-4 py-10">
      <PageIntro eyebrow="ADMIN" title="管理員登入" description="僅限管理員使用。" />
      <AdminLoginForm />
    </div>
  )
}
