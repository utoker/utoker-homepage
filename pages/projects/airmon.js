import {
  Container,
  Badge,
  Heading,
  Link,
  List,
  ListItem,
  UnorderedList
} from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, ProjectImage, Meta } from '../../components/project'
import P from '../../components/paragraph'
import Layout from '../../components/layouts/article'

const AirmonApp = () => (
  <Layout
    title="airmon"
    description="Self-hosted air quality monitor on a Raspberry Pi with hand-rolled sensor drivers, outage-proof ingestion, tiered downsampling, and closed-loop control of a DIY air purifier."
  >
    <Container maxW="container.lg">
      <Title>
        airmon <Badge>2026</Badge>
      </Title>
      <P>
        An end-to-end air quality monitor for my apartment, running 24/7 on a
        Raspberry Pi 4. It samples particulate matter, CO2, temperature, and
        humidity every 5 seconds, stores the readings in SQLite behind a
        FastAPI service, and serves a live React dashboard. The same data
        drives the fans of a DIY air purifier.
      </P>
      <P style={{ marginTop: '1em' }}>
        I built it to know what I&apos;m breathing, and to practice building a
        system that keeps working when nobody is watching it: unattended for
        months, tolerant of network and power outages, and close to free to
        run.
      </P>
      <List ml={4} my={4}>
        <ListItem>
          <Meta>Website</Meta>
          <Link href="https://airmon.utoker.com" isExternal>
            airmon.utoker.com
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Source</Meta>
          <Link href="https://github.com/utoker/airmon" isExternal>
            https://github.com/utoker/airmon
            <ExternalLinkIcon mx="2px" />
          </Link>
        </ListItem>
        <ListItem>
          <Meta>Built with</Meta>
          <span>
            Python / FastAPI / SQLite / React / Recharts / Raspberry Pi / ESP32
            (ESPHome) / Home Assistant / Caddy / Cloudflare
          </span>
        </ListItem>
      </List>
      <ProjectImage
        src="/images/projects/airmon_eyecatch.png"
        alt="airmon dashboard showing live PM2.5, CO2, temperature, and humidity readings"
        width="720px"
      />
      <Heading as="h4" fontSize={18} mt={6} mb={2}>
        Engineering highlights
      </Heading>
      <UnorderedList ml={6} mb={8} spacing={2}>
        <ListItem>
          Hand-rolled Python drivers for all three sensors over UART and I2C,
          including the SPS30&apos;s byte-stuffed, checksummed SHDLC protocol,
          so OS upgrades can&apos;t break a dependency tree.
        </ListItem>
        <ListItem>
          Outage-proof ingestion: every reading lands in a local SQLite queue
          first and replays with a UUID idempotency key when the network
          returns, so nothing is lost and nothing is inserted twice.
        </ListItem>
        <ListItem>
          Tiered downsampling keeps raw 5-second readings for 14 days,
          per-minute aggregates for 90 days, and per-hour aggregates
          indefinitely, so recent data stays at full resolution and the
          database stays small. Before pruning, a daily job recomputes sampled
          aggregates from raw rows and refuses to delete anything if they
          disagree.
        </ListItem>
        <ListItem>
          Closed-loop purifier control: an ESP32 polls the API for a fan duty
          computed from the last 5 minutes of PM2.5. The curve lives on the
          server, so the policy changes without a firmware update, and Home
          Assistant boosts the fans when the cats use the litter box.
        </ListItem>
        <ListItem>
          Self-hosted on the Pi behind Cloudflare and Caddy, with DDNS, nightly
          backups to Cloudflare R2, a UPS, and a dead-man&apos;s-switch health
          check.
        </ListItem>
      </UnorderedList>
    </Container>
  </Layout>
)

export default AirmonApp
