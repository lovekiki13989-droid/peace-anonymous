'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LockKeyhole } from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/', label: '首頁' },
  { href: '/submit', label: '投稿' },
  { href: '/wall', label: '投稿牆' },
]

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-2 px-4">
        <Link href="/" className="flex shrink-0 flex-col leading-none" aria-label="和平匿名 首頁">
          <span className="font-serif text-lg font-bold tracking-wide text-foreground">和平匿名</span>
          <span className="mt-0.5 whitespace-nowrap text-[9px] font-medium tracking-[0.18em] text-muted-foreground sm:text-[10px] sm:tracking-[0.25em]">
            PEACE ANONYMOUS
          </span>
        </Link>
        <nav aria-label="主要導覽" className="shrink-0">
          <ul className="flex items-center gap-0.5 whitespace-nowrap sm:gap-1">
            {NAV.map((item) => {
              const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'rounded-md px-2 py-2 text-sm transition-colors sm:px-3',
                      active
                        ? 'bg-muted font-medium text-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
            <li className="ml-1 border-l border-border pl-1">
              <Link
                href="/admin/login"
                aria-current={pathname.startsWith('/admin') ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-1 rounded-md px-2 py-2 text-xs transition-colors',
                  pathname.startsWith('/admin')
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <LockKeyhole className="size-4" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">管理員登入</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
