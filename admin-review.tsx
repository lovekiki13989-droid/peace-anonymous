'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, Eye, LogOut, X } from 'lucide-react'
import { isAuthConfigured } from '@/lib/admin-auth'
import { Button } from '@/components/ui/button'
import { PageIntro } from '@/components/page-intro'
import { SubmissionCard } from '@/components/submission-card'
import { useSubmissions } from '@/components/submissions-provider'
import type { SubmissionStatus } from '@/lib/demo-data'
import { cn } from '@/lib/utils'

const TABS: { value: SubmissionStatus; label: string }[] = [
  { value: 'pending', label: '待審核' },
  { value: 'approved', label: '已核准' },
  { value: 'rejected', label: '已拒絕' },
]

export function AdminReview() {
  const router = useRouter()
  const { submissions, approve, reject } = useSubmissions()
  const [tab, setTab] = useState<SubmissionStatus>('pending')

  const list = submissions
    .filter((s) => s.status === tab)
    .sort((a, b) =>
      tab === 'pending'
        ? a.createdAt.localeCompare(b.createdAt)
        : b.createdAt.localeCompare(a.createdAt),
    )

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10">
      <div className="flex items-start justify-between gap-4">
        <PageIntro eyebrow="REVIEW" title="投稿審核" />
        <Button
          variant="outline"
          className="h-10 gap-1.5 px-3"
          onClick={() => router.push('/admin/login')}
        >
          <LogOut aria-hidden="true" />
          {isAuthConfigured ? '登出' : '離開'}
        </Button>
      </div>

      {!isAuthConfigured && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-lg border border-border bg-muted p-4 text-sm leading-relaxed text-muted-foreground"
        >
          <Eye className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
          <p>
            <span className="font-medium text-foreground">介面預覽模式，</span>
            尚未登入也未連接驗證。以下為示範資料，核准或拒絕不會儲存，重新整理後會還原。
          </p>
        </div>
      )}

      <div role="tablist" aria-label="投稿狀態" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
        {TABS.map((t) => {
          const count = submissions.filter((s) => s.status === t.value).length
          const active = tab === t.value
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.value)}
              className={cn(
                'flex h-10 items-center justify-center gap-1.5 rounded-md text-sm transition-colors',
                active
                  ? 'bg-background font-medium text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {t.label}
              <span
                className={cn(
                  'min-w-5 rounded-full px-1.5 text-xs',
                  active ? 'bg-primary text-primary-foreground' : 'bg-accent text-muted-foreground',
                )}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div role="tabpanel" className="flex flex-col gap-3">
        {list.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-6 py-12 text-center text-muted-foreground">
            {tab === 'pending' ? '目前沒有待審核的投稿。' : '目前沒有資料。'}
          </p>
        ) : (
          list.map((s) => (
            <SubmissionCard key={s.id} submission={s}>
              {tab === 'pending' ? (
                <div className="grid grid-cols-2 gap-2 border-t border-border pt-4">
                  <Button
                    variant="outline"
                    className="h-11 gap-1.5 text-destructive hover:text-destructive"
                    onClick={() => reject(s.id)}
                  >
                    <X aria-hidden="true" />
                    拒絕
                  </Button>
                  <Button className="h-11 gap-1.5" onClick={() => approve(s.id)}>
                    <Check aria-hidden="true" />
                    核准刊登
                  </Button>
                </div>
              ) : tab === 'rejected' ? (
                <div className="border-t border-border pt-4">
                  <Button variant="outline" className="h-10 w-full" onClick={() => approve(s.id)}>
                    改為核准
                  </Button>
                </div>
              ) : null}
            </SubmissionCard>
          ))
        )}
      </div>
    </div>
  )
}
