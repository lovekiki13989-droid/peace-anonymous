import type { Metadata } from 'next'
import { AdminReview } from '@/components/admin-review'

export const metadata: Metadata = {
  title: '投稿審核 | 和平匿名 PEACE ANONYMOUS',
  robots: { index: false, follow: false },
}

export default function AdminPage() {
  return <AdminReview />
}
