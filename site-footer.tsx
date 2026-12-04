import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-medium text-foreground">和平匿名</span> PEACE ANONYMOUS
        </p>
        <div className="flex items-center gap-4">
          <Link href="/wall" className="hover:text-foreground">
            投稿牆
          </Link>
          <Link href="/admin/login" className="hover:text-foreground">
            管理員登入
          </Link>
        </div>
      </div>
    </footer>
  )
}
