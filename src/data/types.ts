export interface ArticleSection {
  heading: string
  paragraphs: string[]
  list?: string[]
  highlight?: string
}

export interface Article {
  id: string
  title: string
  topicId: string
  chapterIndex: number
  emoji: string
  lead: string
  sections: ArticleSection[]
  funFact: string
  references: string[]
  readMinutes: number
}

export interface Chapter {
  id: string
  title: string
  articleId: string
  emoji: string
}

export interface Topic {
  id: string
  number: string
  title: string
  subtitle: string
  description: string
  emoji: string
  color: string
  gradient: string
  chapters: Chapter[]
  featured?: 'timeline' | 'journey' | 'map' | 'quiz'
}

export interface Organ {
  id: string
  name: string
  englishName: string
  system: string
  location: string
  functions: string[]
  howItWorks: string
  relations: string[]
  funFact: string
  color: string
  x: number
  y: number
  size: number
}

export interface QuizQuestion {
  id: string
  topicId?: string
  type: 'choice' | 'truefalse'
  question: string
  options?: string[]
  answer: number | boolean
  explanation: string
  emoji: string
  difficulty: 1 | 2 | 3
}

export interface Experiment {
  id: string
  title: string
  emoji: string
  description: string
  ageRange: string
  duration: string
  materials: string[]
  steps: string[]
  science: string
  safety: string
}

export interface FunFact {
  id: string
  emoji: string
  question: string
  answer: string
  category: string
}

export interface Scientist {
  id: string
  name: string
  years: string
  emoji: string
  field: string
  story: string
  discovery: string
  color: string
}

export interface HealthTip {
  id: string
  emoji: string
  category: string
  title: string
  content: string
  action: string
}
