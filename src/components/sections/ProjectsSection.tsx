import { DemoNoticeButton } from '@/components/DemoNoticeButton'
import { Section } from '@/components/Section'
import { ProjectsOverview } from '@/components/sections/ProjectsOverview'
import type { Project } from '@/data/types'
import { ui } from '@/data/site'

/** Home page Projects section: the live-demo warning icon in the heading row, then one card per project. */
export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects" title={ui.projects.title} intro={ui.projects.intro} action={<DemoNoticeButton />}>
      <ProjectsOverview projects={projects} />
    </Section>
  )
}
