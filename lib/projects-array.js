import thumbFoodOrderApp from '../public/images/projects/food-order-app_eyecatch.png'
import thumbLinkShortener from '../public/images/projects/link-shortener_eyecatch.png'
import thumbBookOrderApp from '../public/images/projects/book-order-app_eyecatch.png'
import thumbFoodData from '../public/images/projects/fooddata_eyecatch.png'
import thumbSearchNpm from '../public/images/projects/search-npm_eyecatch.png'
import thumbToDoApp from '../public/images/projects/todo-app_eyecatch.png'
import thumbResumeBuilder from '../public/images/projects/resume-builder_eyecatch.png'
import thumbMemoryGame from '../public/images/projects/memory-game_eyecatch.png'
import thumbCalculator from '../public/images/projects/calculator_eyecatch.png'
import thumbTicTocToe from '../public/images/projects/tic-tac-toe_eyecatch.png'
import thumbEtchASketch from '../public/images/projects/etch-a-sketch_eyecatch.png'
import thumbShoppingList from '../public/images/projects/shopping-list_eyecatch.png'
import thumbFoodCheck from '../public/images/projects/food-check_eyecatch.png'
import thumbAlbertSolver from '../public/images/projects/albert-solver_eyecatch.png'
import thumbColdTrace from '../public/images/projects/coldtrace_eyecatch.png'
import thumbLaunchKit from '../public/images/projects/launchkit_eyecatch.png'
import thumbAirmon from '../public/images/projects/airmon_eyecatch.png'

// Shown first on /projects, in this order.
export const mainProjects = [
  {
    id: 'airmon',
    title: 'airmon',
    thumbnail: thumbAirmon,
    description:
      'Self-hosted air quality monitor on a Raspberry Pi: sensor drivers on pyserial and smbus2 alone (no Blinka), ingestion that survives server restarts, tiered downsampling, and closed-loop control of a DIY air purifier.',
    delay: 0
  },
  {
    id: 'link-shortener',
    title: 'Reqq Link Shortener',
    thumbnail: thumbLinkShortener,
    description:
      'URL shortener with accounts, custom slugs, QR codes, click stats, Google Safe Browsing checks on every link, and per-IP rate limiting.',
    delay: 0
  },
  {
    id: 'coldtrace',
    title: 'Cold Trace',
    thumbnail: thumbColdTrace,
    description:
      'IoT monitoring dashboard for vaccine cold chains. Real-time data over WebSockets and Redis PubSub, visualized with Recharts, plus a Node.js simulation engine that generates synthetic sensor data.',
    delay: 0.1
  },
  {
    id: 'launchkit',
    title: 'LaunchKit',
    thumbnail: thumbLaunchKit,
    description:
      'A SaaS boilerplate with per-user data isolation (PostgreSQL RLS), Stripe Checkout and Customer Portal with 3 webhook event types, and streaming AI chat powered by Claude.',
    delay: 0.1
  }
]

// Older exercises, grouped at the bottom of /projects.
export const learningProjects = [
  {
    id: 'albert-solver',
    title: 'Albert Solver',
    thumbnail: thumbAlbertSolver,
    description:
      "This project provides an assistance with essays and homework using cutting-edge AI technology, powered by OpenAI's GPT-3 language model.",
    delay: 0.2
  },
  {
    id: 'food-data',
    title: 'Food Data',
    thumbnail: thumbFoodData,
    description:
      'A service for getting nutrient profile data of requested food from USDA Food Database with Rest API.',
    delay: 0.2
  },
  {
    id: 'search-npm',
    title: 'Search NPM',
    thumbnail: thumbSearchNpm,
    description:
      'A web app for searching node packages with the implementation of npms.io Rest API.',
    delay: 0.2
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    thumbnail: thumbResumeBuilder,
    description:
      'A React app which allows users to create their own resume and save it as a PDF file.',
    delay: 0.2
  },
  {
    id: 'book-order-app',
    title: 'Book Order App',
    thumbnail: thumbBookOrderApp,
    description: 'A shopping cart app built with React and Redux',
    delay: 0.3
  },
  {
    id: 'memory-game',
    title: 'Memory Game',
    thumbnail: thumbMemoryGame,
    description: 'A React app for playing a memory game.',
    delay: 0.3
  },
  {
    id: 'food-order-app',
    title: 'Food Order App',
    thumbnail: thumbFoodOrderApp,
    description: 'A shopping cart app built with React useReducer',
    delay: 0.3
  },
  {
    id: 'todo-app',
    title: 'To Do App',
    thumbnail: thumbToDoApp,
    description: 'A TypeScript React app for creating to do list.',
    delay: 0.3
  },
  {
    id: 'food-check',
    title: 'Food Check',
    thumbnail: thumbFoodCheck,
    description:
      "Food Check is a simple barcode grocery scanner that lets you quickly discover a food's ingredients.",
    delay: 0.4
  },
  {
    id: 'calculator',
    title: 'Calculator',
    thumbnail: thumbCalculator,
    description: 'A calculator web app made with vanilla JavaScript.',
    delay: 0.4
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe',
    thumbnail: thumbTicTocToe,
    description: 'A mini tic tac toe game made with vanilla JavaScript.',
    delay: 0.4
  },
  {
    id: 'etch-a-sketch',
    title: 'Etch a Sketch',
    thumbnail: thumbEtchASketch,
    description: 'A mini paint app made with vanilla JavaScript.',
    delay: 0.4
  },
  {
    id: 'shopping-list',
    title: 'Shopping List',
    thumbnail: thumbShoppingList,
    description: 'A shopping list web app made with vanilla JavaScript.',
    delay: 0.4
  }
]
