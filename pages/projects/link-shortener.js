import {
  Container,
  Badge,
  Link,
  List,
  ListItem,
  UnorderedList
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, ProjectImage, Meta } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const ReqqApp = () => (
  <Layout
    title="Reqq Link Shortener"
    image="/images/projects/link-shortener_eyecatch.png"
    description="URL shortener with accounts, custom slugs, QR codes, click stats, Google Safe Browsing checks, and per-IP rate limiting."
  >
    <Container maxW="container.lg">
      <Title>
        Reqq Link Shortener <Badge>2025</Badge>
      </Title>
      <P>
        A URL shortener I rebuilt in 2025, moving it from Prisma
        and PlanetScale to the Next.js App Router, Server Actions, and Supabase
        Postgres.
      </P>
      <UnorderedList ml={6} my={4} spacing={2}>
        <ListItem>
          <b>Custom slugs</b> or generated ones, with no sign-up needed to
          shorten a link.
        </ListItem>
        <ListItem>
          <b>Accounts</b> to manage, edit, and delete your links. Supabase
          Row-Level Security limits each account to its own links.
        </ListItem>
        <ListItem>
          <b>Click stats</b> for each link by day, week, or month, broken down
          by referrer, country, and device. The IP address and user agent are
          never stored.
        </ListItem>
        <ListItem>
          <b>A QR code for every link</b>, downloadable as PNG or SVG.
        </ListItem>
        <ListItem>
          <b>Malicious-link checks</b>: Google Safe Browsing checks new and
          edited links and re-checks every link weekly. A flagged link shows a
          warning page instead of redirecting.
        </ListItem>
        <ListItem>
          <b>Rate limiting</b> per IP with Upstash Redis on redirects, link
          creation, edits, deletes, and sign-in.
        </ListItem>
      </UnorderedList>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://www.reqq.cc" isExternal>
            https://www.reqq.cc
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Source</Meta>
          <Link href="https://github.com/utoker/link-shortener" isExternal>
            https://github.com/utoker/link-shortener
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Built with</Meta>
          <span>
            React 19 · Next.js 16 (App Router) · Supabase · TypeScript · Zod ·
            Upstash Redis · Google Safe Browsing
          </span>
        </ListItem>
      </List>
      <ProjectImage src="/images/projects/reqq.gif" alt="Reqq Link Shortener" />
    </Container>
  </Layout>
)

export default ReqqApp
