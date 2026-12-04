import Link from 'next/link'
import { ArrowRight, PenLine } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { LatestPosts } from '@/components/latest-posts'
import { cn } from '@/lib/utils'

const STEPS = [
  { title: '撰寫投稿', body: '填寫標題、分類與內容，不需要登入，也不會記錄你的姓名。' },
  { title: '管理員審核', body: '由管理員確認內容符合投稿須知，避免不實或傷害他人的言論。' },
  { title: '公開刊登', body: '通過審核後會獲得投稿編號，並刊登於公開投稿牆。' },
]

const RULES = [
  '請勿公開他人姓名、班級、聯絡方式等個人資料。',
  '請勿發表人身攻擊、歧視、騷擾或不實指控的內容。',
  '涉及校園安全或緊急求助，請直接聯繫導師或學務處。',
  '管理員保有審核與不予刊登的權利。',
]

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-14 px-4 py-10 sm:py-16">
      <section className="flex flex-col gap-6">
        <p className="text-xs font-medium tracking-[0.3em] text-muted-foreground">
          PEACE ANONYMOUS
        </p>
        <h1 className="font-serif text-4xl font-bold leading-tight text-foreground text-balance sm:text-5xl">
          說出想說的話，
          <br />
          不必說出你是誰。
        </h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
          和平匿名是屬於和平校園的匿名投稿平台。無論是感謝、建議、心事或失物招領，都可以在這裡安心分享。所有投稿皆經管理員審核後才會公開。
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/submit"
            className={cn(buttonVariants({ size: 'lg' }), 'h-12 gap-2 px-6 text-base')}
          >
            <PenLine aria-hidden="true" />
            我要投稿
          </Link>
          <Link
            href="/wall"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'lg' }),
              'h-12 gap-2 px-6 text-base',
            )}
          >
            瀏覽投稿牆
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="steps-heading" className="flex flex-col gap-5">
        <h2 id="steps-heading" className="font-serif text-xl font-bold text-foreground">
          投稿流程
        </h2>
        <ol className="flex flex-col gap-3 sm:flex-row">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              className="flex flex-1 flex-col gap-2 rounded-lg border border-border bg-muted p-5"
            >
              <span className="text-xs font-medium tracking-wider text-muted-foreground">
                步驟 {i + 1}
              </span>
              <h3 className="font-bold text-foreground">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="rules-heading" className="flex flex-col gap-4">
        <h2 id="rules-heading" className="font-serif text-xl font-bold text-foreground">
          投稿須知
        </h2>
        <ul className="flex flex-col divide-y divide-border border-y border-border">
          {RULES.map((rule) => (
            <li key={rule} className="py-3 text-sm leading-relaxed text-foreground/85">
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <LatestPosts />
    </div>
  )
}
