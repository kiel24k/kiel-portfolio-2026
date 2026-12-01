import type { Project, Stat, TechStack } from '@/data/types'
import { joinBase } from '@/lib/base'

export const stackGroupKeys = ['frontend', 'backend', 'database', 'devops', 'hardware'] as const
export type StackGroupKey = (typeof stackGroupKeys)[number]

export interface StackGroup {
  key: StackGroupKey
  items: string[]
}

/** Non-empty tech stack groups in display order. */
export function getStackGroups(stack: TechStack): StackGroup[] {
  return stackGroupKeys
    .map((key) => ({ key, items: stack[key] ?? [] }))
    .filter((group) => group.items.length > 0)
}

/** A short "key stack" summary used in the projects overview. */
export function getKeyStack(stack: TechStack): string[] {
  const picks = [
    ...stack.frontend.slice(0, 2),
    ...stack.backend.slice(0, 1),
    ...stack.database.slice(0, 1),
    ...(stack.hardware ?? []).slice(0, 1),
  ]
  return Array.from(new Set(picks))
}

export function countFeatures(project: Project): number {
  return project.featureGroups.reduce((total, group) => total + group.items.length, 0)
}

/** The low end of a stat value: "350–450" -> 350, "500+" -> 500, "1,200" -> 1200; 0 when it has no number. */
export function statMinimum(value: string): number {
  const match = value.match(/\d[\d,]*/)
  return match ? Number(match[0].replace(/,/g, '')) : 0
}

export type HighlightKey = 'users' | 'companies' | 'features'

export interface Highlight {
  key: HighlightKey
  value: number
  /** "+" when the total is a minimum (summed from ranges or estimates). */
  suffix: string
}

/**
 * Home page totals, computed from the project data: users and companies add up the low end of every
 * result tagged with `counts`, and features add up every listed feature. Totals of 0 are left out.
 */
export function getHighlights(projects: Project[]): Highlight[] {
  const results = projects.flatMap((project) => project.results)
  /** Sum of the tagged stats' low ends; "+" only when one of them is a range or a minimum. */
  const sumTagged = (key: NonNullable<Stat['counts']>): Highlight => {
    const tagged = results.filter((stat) => stat.counts === key)
    return {
      key,
      value: tagged.reduce((total, stat) => total + statMinimum(stat.value), 0),
      suffix: tagged.some((stat) => /[–-]|\+/.test(stat.value)) ? '+' : '',
    }
  }

  const highlights: Highlight[] = [
    sumTagged('users'),
    sumTagged('companies'),
    { key: 'features', value: projects.reduce((total, project) => total + countFeatures(project), 0), suffix: '' },
  ]
  return highlights.filter((highlight) => highlight.value > 0)
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

/** "Key results" text for the overview: every sourced number, or an empty string when there are none. */
export function formatResults(project: Project): string {
  return project.results.map((stat) => `${stat.value} ${stat.label}`).join(' · ')
}

/**
 * Resolves a public-folder path ("/resume/x.pdf" or "resume/x.pdf") against Vite's `base`, so links
 * work under the GitHub Pages sub-path (/kiel-portfolio-2026/). Data keeps base-agnostic paths.
 */
export function publicUrl(path: string): string {
  return joinBase(import.meta.env.BASE_URL, path)
}

export function getProjectBySlug(projects: Project[], slug: string | undefined): Project | undefined {
  return slug ? projects.find((project) => project.slug === slug) : undefined
}

/** The projects before and after `slug` in display order (no wrap-around). */
export function getAdjacentProjects(
  projects: Project[],
  slug: string,
): { previous: Project | undefined; next: Project | undefined } {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return { previous: undefined, next: undefined }
  return { previous: projects[index - 1], next: projects[index + 1] }
}
