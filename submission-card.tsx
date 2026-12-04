import { formatDate, formatSerial, type Submission } from '@/lib/demo-data'

export function SubmissionCard({
  submission,
  children,
}: {
  submission: Submission
  children?: React.ReactNode
}) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="font-serif text-sm font-bold tracking-wider text-foreground">
          和平匿名 {formatSerial(submission.serial)}
        </span>
        <span className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
          {submission.category}
        </span>
      </div>
      <h3 className="text-base font-bold leading-snug text-foreground text-pretty">
        {submission.title}
      </h3>
      <p className="whitespace-pre-line text-[15px] leading-relaxed text-foreground/85">
        {submission.content}
      </p>
      <time dateTime={submission.createdAt} className="text-xs text-muted-foreground">
        {formatDate(submission.createdAt)}
      </time>
      {children}
    </article>
  )
}
