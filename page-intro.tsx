export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium tracking-[0.3em] text-muted-foreground">{eyebrow}</p>
      <h1 className="font-serif text-3xl font-bold text-foreground text-balance">{title}</h1>
      {description && (
        <p className="leading-relaxed text-muted-foreground text-pretty">{description}</p>
      )}
    </div>
  )
}
