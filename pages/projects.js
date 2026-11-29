import { Container, Divider, Heading, SimpleGrid } from '@chakra-ui/react'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { MainProjects, LearningProjects } from '../components/projects'

const Projects = () => {
  return (
    <Layout
      title="Projects"
      description="Projects by Umut Toker: airmon, Reqq, Cold Trace, LaunchKit, and earlier learning projects."
    >
      <Container maxW="container.lg">
        <Heading as="h3" fontSize={20} mb={4}>
          Projects
        </Heading>
        <SimpleGrid columns={[1, 2, 2]} gap={6}>
          <MainProjects />
        </SimpleGrid>

        <Section delay={0.2}>
          <Divider my={6} />
          <Heading as="h3" fontSize={20} mb={4}>
            Earlier learning projects
          </Heading>
        </Section>

        <SimpleGrid columns={[1, 2, 2]} gap={6}>
          <LearningProjects />
        </SimpleGrid>
      </Container>
    </Layout>
  )
}

export default Projects
