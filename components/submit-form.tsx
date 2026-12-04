'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { useSubmissions } from '@/components/submissions-provider'
import { CATEGORIES, type Category } from '@/lib/demo-data'
import { cn } from '@/lib/utils'

const TITLE_MAX = 50
const CONTENT_MIN = 10
const CONTENT_MAX = 1000

type Errors = Partial<Record<'title' | 'category' | 'content', string>>

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground/70 outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/30 aria-invalid:border-destructive'

export function SubmitForm() {
  const { addSubmission } = useSubmissions()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<Category | ''>('')
  const [content, setContent] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): Errors {
    const next: Errors = {}
    if (!title.trim()) next.title = '請輸入標題'
    else if (title.trim().length > TITLE_MAX) next.title = `標題請勿超過 ${TITLE_MAX} 字`
    if (!category) next.category = '請選擇分類'
    if (content.trim().length < CONTENT_MIN) next.content = `內容至少需要 ${CONTENT_MIN} 個字`
    else if (content.trim().length > CONTENT_MAX) next.content = `內容請勿超過 ${CONTENT_MAX} 字`
    return next
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0 || !category) return
    addSubmission({ title: title.trim(), category, content: content.trim() })
    setSubmitted(true)
  }

  function reset() {
    setTitle('')
    setCategory('')
    setContent('')
    setAgreed(false)
    setErrors({})
    setSubmitted(false)
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-lg border border-border bg-muted px-6 py-10 text-center"
      >
        <CheckCircle2 className="size-10 text-foreground" aria-hidden="true" />
        <h2 className="font-serif text-xl font-bold text-foreground">投稿已送出</h2>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          感謝你的分享！投稿目前為「待審核」狀態，管理員審核通過後就會刊登在投稿牆上。
        </p>
        <div className="flex w-full flex-col gap-3 pt-2 sm:w-auto sm:flex-row">
          <Button size="lg" className="h-11 px-5" onClick={reset}>
            再投一篇
          </Button>
          <Link
            href="/wall"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}
          >
            前往投稿牆
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="title" className="text-sm font-medium text-foreground">
            標題
          </label>
          <span className="text-xs text-muted-foreground" aria-live="polite">
            {title.length} / {TITLE_MAX}
          </span>
        </div>
        <input
          id="title"
          type="text"
          value={title}
          maxLength={TITLE_MAX}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="用一句話描述你的投稿"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title ? 'title-error' : undefined}
          className={cn(fieldClass, 'h-12')}
        />
        {errors.title && (
          <p id="title-error" className="text-sm text-destructive">
            {errors.title}
          </p>
        )}
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium text-foreground">分類</legend>
        <div
          className="grid grid-cols-3 gap-2"
          aria-describedby={errors.category ? 'category-error' : undefined}
        >
          {CATEGORIES.map((c) => (
            <label
              key={c}
              className={cn(
                'flex h-11 cursor-pointer items-center justify-center rounded-lg border text-sm transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/30',
                category === c
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input bg-background text-foreground hover:bg-muted',
              )}
            >
              <input
                type="radio"
                name="category"
                value={c}
                checked={category === c}
                onChange={() => setCategory(c)}
                className="sr-only"
              />
              {c}
            </label>
          ))}
        </div>
        {errors.category && (
          <p id="category-error" className="text-sm text-destructive">
            {errors.category}
          </p>
        )}
      </fieldset>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="content" className="text-sm font-medium text-foreground">
            內容
          </label>
          <span className="text-xs text-muted-foreground">
            {content.length} / {CONTENT_MAX}
          </span>
        </div>
        <textarea
          id="content"
          value={content}
          maxLength={CONTENT_MAX}
          onChange={(e) => setContent(e.target.value)}
          rows={8}
          placeholder="請在這裡寫下你想分享的內容……"
          aria-invalid={!!errors.content}
          aria-describedby={errors.content ? 'content-error' : 'content-hint'}
          className={cn(fieldClass, 'resize-y py-3 leading-relaxed')}
        />
        {errors.content ? (
          <p id="content-error" className="text-sm text-destructive">
            {errors.content}
          </p>
        ) : (
          <p id="content-hint" className="text-xs text-muted-foreground">
            請勿包含他人姓名、班級或聯絡方式等個人資料。
          </p>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-muted p-4 text-sm leading-relaxed text-foreground/85">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="mt-1 size-4 shrink-0 accent-primary"
        />
        我已閱讀投稿須知，並了解投稿需經管理員審核後才會公開。
      </label>

      <Button type="submit" size="lg" disabled={!agreed} className="h-12 text-base">
        送出投稿
      </Button>
    </form>
  )
}
