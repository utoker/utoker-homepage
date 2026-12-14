import { motion } from 'framer-motion'
import Head from 'next/head'

const variants = {
  hidden: { opacity: 0, x: 0, y: 20 },
  enter: { opacity: 1, x: 0, y: 0 },
  exit: { opacity: 0, x: -0, y: 20 }
}

const SITE = 'https://www.utoker.com'

// `image` is a path under /public. Link previews (LinkedIn, Slack) show it
// in place of the site-wide portrait.
const Layout = ({ children, title, description, image }) => {
  const t = `${title} - Umut Toker`
  return (
    <motion.article
      initial="hidden"
      animate="enter"
      exit="exit"
      variants={variants}
      transition={{ duration: 0.4, type: 'easeInOut' }}
      style={{ position: 'relative' }}
    >
      <>
        {title && (
          <Head>
            <title>{t}</title>
            <meta key="og:title" property="og:title" content={t} />
            {description && (
              <>
                <meta name="description" content={description} />
                <meta
                  key="og:description"
                  property="og:description"
                  content={description}
                />
              </>
            )}
            <meta name="twitter:title" content={t} />
            {description && (
              <meta name="twitter:description" content={description} />
            )}
            {image && (
              <>
                <meta
                  key="og:image"
                  property="og:image"
                  content={`${SITE}${image}`}
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:image" content={`${SITE}${image}`} />
              </>
            )}
          </Head>
        )}
        {children}
      </>
    </motion.article>
  )
}

export default Layout
