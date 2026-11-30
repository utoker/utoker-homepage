import NextLink from 'next/link'
import {
  Link,
  Container,
  Heading,
  Box,
  Button,
  Text,
  SimpleGrid,
  HStack,
  Divider,
  useColorModeValue
} from '@chakra-ui/react'
import { ChevronRightIcon, DownloadIcon } from '@chakra-ui/icons'
import Paragraph from '../components/paragraph'
import Layout from '../components/layouts/article'
import Section from '../components/section'
import { IoLogoLinkedin, IoMail, IoLogoGithub } from 'react-icons/io5'
import Image from 'next/image'
import { ProjectGridItem } from '../components/grid-item'
import thumbLinkShortener from '../public/images/projects/link-shortener_eyecatch.png'
import thumbAirmon from '../public/images/projects/airmon_eyecatch.png'
import BioGroup from '../components/bioGroup'
import TokerImage from '../public/images/Toker.jpg'

const Home = () => (
  <Layout>
    <Container maxW="container.lg">
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            Umut Toker
          </Heading>
          <p>Full-Stack Software Engineer</p>
        </Box>
        <Box flexShrink={0} ml={{ md: 6 }} textAlign="center">
          <Box
            borderColor="whiteAlpha.800"
            borderWidth={2}
            borderStyle="solid"
            w={{ base: '120px', md: '230px' }}
            h={{ base: '120px', md: '230px' }}
            display="inline-block"
            borderRadius="full"
            overflow="hidden"
          >
            <Image
              src={TokerImage}
              alt="Profile image"
              width={230}
              height={230}
              priority
              placeholder="blur"
            />
          </Box>
        </Box>
      </Box>

      <Section delay={0.1}>
        <Heading as="h3" variant="section-title">
          About
        </Heading>
        <Paragraph>
          Tampa-based software engineer working across TypeScript and Python,
          with an M.S. in Software Engineering (Python-focused coursework). As
          the sole contract engineer at an early-stage pharma SaaS startup, I
          built its multi-tenant platform 0-to-1 as an investor-demo MVP. On
          my own time I run airmon, a
          self-hosted air quality monitor on a Raspberry Pi that drives a DIY
          air purifier from live sensor data. I also bring 2+ years of
          enterprise deployment
          experience in GxP-regulated pharma, including onsite go-live work at a
          Fortune 500 company. AWS and Azure certified.
        </Paragraph>
        <HStack spacing={4} justify="center" my={4}>
          <Button
            as="a"
            href="#projects"
            rightIcon={<ChevronRightIcon />}
            colorScheme="teal"
            onClick={(e) => {
              e.preventDefault()
              document
                .getElementById('projects')
                ?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            View My Work
          </Button>
          <Link href="/resume.pdf" isExternal>
            <Button
              leftIcon={<DownloadIcon />}
              variant="outline"
              colorScheme="teal"
            >
              Resume
            </Button>
          </Link>
        </HStack>
      </Section>

      <Section delay={0.2}>
        <Heading as="h3" fontSize={20} mb={4} id="projects">
          Featured Projects
        </Heading>
        <SimpleGrid columns={[1, 2, 2]} gap={6}>
          <ProjectGridItem
            id="airmon"
            title="airmon - Self-hosted Air Quality Monitor"
            thumbnail={thumbAirmon}
          >
            A Raspberry Pi samples particulates, CO2, temperature, and humidity
            every 5 seconds through sensor drivers that use pyserial and smbus2
            alone, without Blinka. Readings survive server restarts, roll up
            into tiered history, and drive a DIY air purifier&apos;s fans in a
            closed loop. Live at airmon.utoker.com.
          </ProjectGridItem>
          <ProjectGridItem
            id="link-shortener"
            title="Reqq Link Shortener"
            thumbnail={thumbLinkShortener}
          >
            A URL shortener with custom slugs and a QR code for every link. An
            account lets you manage your links and see clicks by day, referrer,
            country, and device. Google Safe Browsing checks each link when it
            is created and again every week, and per-IP rate limits cover
            redirects, link creation, and sign-in. Live at reqq.cc.
          </ProjectGridItem>
        </SimpleGrid>
        <Box align="center" my={4}>
          <Link as={NextLink} href="/projects" scroll={false}>
            <Button rightIcon={<ChevronRightIcon />} variant="ghost" colorScheme="teal">
              See all projects
            </Button>
          </Link>
        </Box>
      </Section>

      <Section delay={0.2}>
        <BioGroup />
      </Section>

      <Section delay={0.3}>
        <Divider my={4} />
        <Heading as="h3" variant="section-title">
          Let&apos;s Work Together
        </Heading>
        <Text
          mb={6}
          color={useColorModeValue('gray.600', 'gray.400')}
        >
          Interested in working together or have a question? Feel free to reach
          out.
        </Text>
        <HStack spacing={4} justify="center" flexWrap="wrap">
          <Link href="mailto:utoker@gmail.com" isExternal>
            <Button leftIcon={<IoMail />} colorScheme="teal">
              Get in Touch
            </Button>
          </Link>
          <Link
            href="https://github.com/utoker"
            rel="noopener noreferrer"
            isExternal
          >
            <Button leftIcon={<IoLogoGithub />} variant="outline" colorScheme="teal">
              GitHub
            </Button>
          </Link>
          <Link
            href="https://linkedin.com/in/utoker/"
            rel="noopener noreferrer"
            isExternal
          >
            <Button leftIcon={<IoLogoLinkedin />} variant="outline" colorScheme="teal">
              LinkedIn
            </Button>
          </Link>
        </HStack>
      </Section>
    </Container>
  </Layout>
)

export default Home
