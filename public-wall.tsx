'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSubmissions } from '@/components/submissions-provider'
import { SubmissionCard } from '@/components/submission-card'
import { CATEGORIES, type Category } from '@/lib/demo-data'
import { cn } from '@/lib/utils'

export function PublicWall() {
  const { submissions } = useSubmissions()
  const [filter, setFilter] = useState<Category | '全部'>('全部')

  const approved = submissions
    .filter((s) => s.status === 'approved')
    .filter((s) => filter === '全部' || s.category === filter)
    .sort((a, b) => (b.serial ?? 0) - (a.serial ?? 0))

  return (
    <div className="flex flex-col gap-5">
      <div
        role="group"
        aria-label="依分類篩選"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]"
      >
        {(['全部', ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              'h-9 shrink-0 rounded-full border px-4 text-sm transition-colors',
              filter === c
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:text-foreground',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {approved.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border px-6 py-12 text-center">
          <p className="text-foreground">這個分類目前還沒有刊登的投稿。</p>
          <Link href="/submit" className="text-sm text-muted-foreground underline underline-offset-4">
            成為第一位投稿者
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {approved.map((s) => (
            <SubmissionCard key={s.id} submission={s} />
          ))}
        </div>
      )}
    </div>
  )
}
