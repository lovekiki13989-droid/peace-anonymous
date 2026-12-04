'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import {
  DEMO_SUBMISSIONS,
  type Category,
  type Submission,
} from '@/lib/demo-data'

type NewSubmission = { title: string; category: Category; content: string }

type SubmissionsContextValue = {
  submissions: Submission[]
  addSubmission: (input: NewSubmission) => void
  approve: (id: string) => void
  reject: (id: string) => void
}

const SubmissionsContext = createContext<SubmissionsContextValue | null>(null)

export function SubmissionsProvider({ children }: { children: React.ReactNode }) {
  const [submissions, setSubmissions] = useState<Submission[]>(DEMO_SUBMISSIONS)

  const addSubmission = useCallback((input: NewSubmission) => {
    setSubmissions((prev) => [
      {
        id: crypto.randomUUID(),
        serial: null,
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...input,
      },
      ...prev,
    ])
  }, [])

  const approve = useCallback((id: string) => {
    setSubmissions((prev) => {
      const nextSerial = Math.max(0, ...prev.map((s) => s.serial ?? 0)) + 1
      return prev.map((s) =>
        s.id === id ? { ...s, status: 'approved', serial: s.serial ?? nextSerial } : s,
      )
    })
  }, [])

  const reject = useCallback((id: string) => {
    setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status: 'rejected' } : s)))
  }, [])

  const value = useMemo(
    () => ({ submissions, addSubmission, approve, reject }),
    [submissions, addSubmission, approve, reject],
  )

  return <SubmissionsContext.Provider value={value}>{children}</SubmissionsContext.Provider>
}

export function useSubmissions() {
  const ctx = useContext(SubmissionsContext)
  if (!ctx) throw new Error('useSubmissions must be used within SubmissionsProvider')
  return ctx
}
