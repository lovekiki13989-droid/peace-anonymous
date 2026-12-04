export const CATEGORIES = [
  '校園生活',
  '課業學習',
  '感情心事',
  '建議反映',
  '失物招領',
  '其他',
] as const

export type Category = (typeof CATEGORIES)[number]
export type SubmissionStatus = 'pending' | 'approved' | 'rejected'

export type Submission = {
  id: string
  serial: number | null
  title: string
  category: Category
  content: string
  status: SubmissionStatus
  createdAt: string
}

export const DEMO_SUBMISSIONS: Submission[] = [
  {
    id: 'd1',
    serial: 128,
    title: '謝謝早上幫我撿回悠遊卡的同學',
    category: '失物招領',
    content:
      '今天早上在校門口公車站掉了悠遊卡，有位穿二年級運動服的同學追上來還給我，當下太趕只說了聲謝謝。真的很感謝你，祝你段考順利！',
    status: 'approved',
    createdAt: '2026-04-11T08:20:00+08:00',
  },
  {
    id: 'd2',
    serial: 127,
    title: '圖書館自習室可以延長開放時間嗎',
    category: '建議反映',
    content:
      '期中考前自習室常常一位難求，晚上九點就關門有點可惜。希望學校可以考慮考試週延長到十點，或是開放部分空教室讓大家讀書。',
    status: 'approved',
    createdAt: '2026-04-10T21:05:00+08:00',
  },
  {
    id: 'd3',
    serial: 126,
    title: '數學小考到底要怎麼準備',
    category: '課業學習',
    content:
      '每次寫講義都覺得懂了，可是一考試就卡住。有沒有學長姐可以分享一下讀書方法？想知道大家是先刷題還是先整理觀念。',
    status: 'approved',
    createdAt: '2026-04-09T17:42:00+08:00',
  },
  {
    id: 'd4',
    serial: 125,
    title: '福利社的新口味飯糰很好吃',
    category: '校園生活',
    content: '這週新上架的照燒雞肉飯糰真的推，第三節下課去買通常還有。希望不要下架！',
    status: 'approved',
    createdAt: '2026-04-08T12:10:00+08:00',
  },
  {
    id: 'd5',
    serial: null,
    title: '想對畢業的學長說一聲謝謝',
    category: '感情心事',
    content:
      '高一剛進社團時什麼都不會，是學長一直耐心教我。現在換我帶學弟妹了，才知道當時有多不容易。雖然你應該看不到，但還是想說謝謝。',
    status: 'pending',
    createdAt: '2026-04-12T09:30:00+08:00',
  },
  {
    id: 'd6',
    serial: null,
    title: '操場跑道有一段坑洞',
    category: '建議反映',
    content:
      '操場靠近司令台那一段跑道有好幾個坑洞，體育課跑步時很容易扭到腳，希望總務處可以找時間修繕。',
    status: 'pending',
    createdAt: '2026-04-12T10:15:00+08:00',
  },
  {
    id: 'd7',
    serial: null,
    title: '有人在三樓撿到藍色水壺嗎',
    category: '失物招領',
    content: '昨天放學後在三樓走廊遺失一個藍色保溫瓶，上面有貼一張貓咪貼紙。撿到的話麻煩送到學務處，感謝！',
    status: 'pending',
    createdAt: '2026-04-12T11:02:00+08:00',
  },
  {
    id: 'd8',
    serial: null,
    title: '測試',
    category: '其他',
    content: '這是一則內容不完整的測試投稿。',
    status: 'rejected',
    createdAt: '2026-04-07T15:00:00+08:00',
  },
]

export function formatDate(iso: string) {
  const taipei = new Date(new Date(iso).getTime() + 8 * 60 * 60 * 1000)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${taipei.getUTCFullYear()}/${pad(taipei.getUTCMonth() + 1)}/${pad(taipei.getUTCDate())} ${pad(taipei.getUTCHours())}:${pad(taipei.getUTCMinutes())}`
}

export function formatSerial(serial: number | null) {
  return serial === null ? '待編號' : `#${String(serial).padStart(4, '0')}`
}
