import { Container, Badge, Link, List, ListItem } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, ProjectImage, ProjectVideo, Meta } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const ColdTraceApp = () => (
  <Layout title="Cold Trace" image="/images/projects/coldtrace_og.jpg" description="IoT monitoring dashboard for vaccine cold chains with real-time data over WebSockets and Redis PubSub, Recharts visualization, and a simulation engine.">
    <Container maxW="container.lg">
      <Title>
        Cold Trace <Badge>2025</Badge>
      </Title>
      <P>
        IoT monitoring dashboard for vaccine cold chains. It delivers 4,500+
        messages/sec to 30 concurrent clients with sub-350ms p95 write latency,
        using GraphQL subscriptions over WebSockets and Redis PubSub. Recharts
        dashboards over 100K+ stored readings flag readings outside each
        device&apos;s temperature thresholds; each chart computes its stats in
        the browser from at most 1,000 readings per device. A Node.js
        simulation engine generates the synthetic sensor data.
      </P>
      <P> </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Status</Meta>
          <span>Archived. The live site is retired, so the video below shows it running.</span>
        </ListItem>
        <ListItem>
          <Meta>Source</Meta>
          <Link href="https://github.com/utoker/coldtrace" isExternal>
            https://github.com/utoker/coldtrace
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Built with</Meta>
          <span>
            Next.js / React / GraphQL Subscriptions / Node.js / Redis / Zustand / Recharts
          </span>
        </ListItem>
      </List>
      <ProjectVideo
        src="/videos/coldtrace-demo.mp4"
        poster="/images/projects/coldtrace_demo_poster.jpg"
        label="ColdTrace demo: live device readings, a temperature excursion, alerts, and analytics"
      />
      <ProjectImage
        src="/images/projects/coldtrace_eyecatch.png"
        alt="ColdTrace - Real-time IoT Monitoring Platform"
      />
    </Container>
  </Layout>
)

export default ColdTraceApp
