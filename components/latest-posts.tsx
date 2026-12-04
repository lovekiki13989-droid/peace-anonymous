'use client'

import Link from 'next/link'
import { useSubmissions } from '@/components/submissions-provider'
import { SubmissionCard } from '@/components/submission-card'

export function LatestPosts() {
  const { submissions } = useSubmissions()
  const latest = submissions
    .filter((s) => s.status === 'approved')
    .sort((a, b) => (b.serial ?? 0) - (a.serial ?? 0))
    .slice(0, 2)

  return (
    <section aria-labelledby="latest-heading" className="flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <h2 id="latest-heading" className="font-serif text-xl font-bold text-foreground">
          最新刊登
        </h2>
        <Link href="/wall" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          查看全部
        </Link>
      </div>
      <div className="flex flex-col gap-3">
        {latest.map((s) => (
          <SubmissionCard key={s.id} submission={s} />
        ))}
      </div>
    </section>
  )
}
