import SectionTitle from '../components/SectionTitle'
import ProjectIndex from '../components/ProjectIndex'
import { useApp } from '../context/AppContext'
import { projects } from '../data/projects'

export default function Projects() {
  const { t } = useApp()
  return (
    <div className="pt-16 sm:pt-24">
      <SectionTitle eyebrow={t.projects.eyebrow} description={t.projects.description}>
        {t.projects.title}
      </SectionTitle>
      <ProjectIndex items={projects} />
    </div>
  )
}
