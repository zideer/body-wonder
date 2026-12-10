import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'

interface Progress {
  stars: number
  readArticles: string[]
  completedQuizzes: string[]
  completedExperiments: string[]
}

const STORAGE_KEY = 'bodywonder-progress-v1'

const initial: Progress = { stars: 0, readArticles: [], completedQuizzes: [], completedExperiments: [] }

interface ProgressCtx {
  progress: Progress
  addStars: (n: number) => void
  markArticle: (id: string) => void
  completeQuiz: (id: string, stars: number) => void
  completeExperiment: (id: string) => void
  reset: () => void
}

const Ctx = createContext<ProgressCtx | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? { ...initial, ...JSON.parse(raw) } : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const addStars = useCallback((n: number) => setProgress((p) => ({ ...p, stars: p.stars + n })), [])
  const markArticle = useCallback((id: string) => setProgress((p) => (
    p.readArticles.includes(id) ? p : { ...p, readArticles: [...p.readArticles, id], stars: p.stars + 1 }
  )), [])
  const completeQuiz = useCallback((id: string, stars: number) => setProgress((p) => ({
    ...p,
    completedQuizzes: p.completedQuizzes.includes(id) ? p.completedQuizzes : [...p.completedQuizzes, id],
    stars: p.stars + stars,
  })), [])
  const completeExperiment = useCallback((id: string) => setProgress((p) => ({
    ...p,
    completedExperiments: p.completedExperiments.includes(id) ? p.completedExperiments : [...p.completedExperiments, id],
    stars: p.stars + 2,
  })), [])
  const reset = useCallback(() => setProgress(initial), [])

  return (
    <Ctx.Provider value={{ progress, addStars, markArticle, completeQuiz, completeExperiment, reset }}>
      {children}
    </Ctx.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
