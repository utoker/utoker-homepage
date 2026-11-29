import { mainProjects, learningProjects } from '../lib/projects-array'
import Section from './section'
import { ProjectGridItem } from './grid-item'

const ProjectList = ({ projects }) =>
  projects.map(project => (
    <Section key={project.id} delay={project.delay}>
      <ProjectGridItem
        id={project.id}
        title={project.title}
        thumbnail={project.thumbnail}
      >
        {project.description}
      </ProjectGridItem>
    </Section>
  ))

export const MainProjects = () => <ProjectList projects={mainProjects} />

export const LearningProjects = () => (
  <ProjectList projects={learningProjects} />
)
