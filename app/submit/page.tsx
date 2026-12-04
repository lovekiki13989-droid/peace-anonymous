import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { SubmitForm } from '@/components/submit-form'

export const metadata: Metadata = {
  title: '投稿 | 和平匿名 PEACE ANONYMOUS',
}

export default function SubmitPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10">
      <PageIntro
        eyebrow="SUBMIT"
        title="匿名投稿"
        description="不需要登入，也不會記錄你的姓名。投稿經管理員審核後才會公開。"
      />
      <SubmitForm />
    </div>
  )
}
