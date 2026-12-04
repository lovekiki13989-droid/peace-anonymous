import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { PublicWall } from '@/components/public-wall'

export const metadata: Metadata = {
  title: '投稿牆 | 和平匿名 PEACE ANONYMOUS',
}

export default function WallPage() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10">
      <PageIntro
        eyebrow="WALL"
        title="投稿牆"
        description="這裡刊登所有通過審核的匿名投稿。"
      />
      <PublicWall />
    </div>
  )
}
