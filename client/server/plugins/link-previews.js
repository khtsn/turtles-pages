// Link previews read the HTML without running scripts, and with ssr: false every
// address gets the same HTML. This adds the title, description and picture for
// the requested page. Keep the titles equal to the ones in pages/*.vue.
const ORIGIN = 'https://turtleoncro.com'

const site = {
  title: 'Home',
  description: 'Welcome to Turtle on Cronos, the ultimate destination for $TURTLE enthusiasts! You will find all resources and links related to our multi-chain, community-driven memecoin right here.',
  image: '/previews/site.jpg',
  imageAlt: 'The Turtle On Cronos pixel art turtle',
}

const pages = {
  '/': {},
  '/about': {
    title: 'About Us',
    description: 'This is a community takeover for the memecoin TURTLE on Cronos.',
  },
  '/branding': { title: 'Branding' },
  '/bridge': {
    title: 'Bridge Turtle Tokens',
    description: 'Bridge wTURTLE tokens between Cronos and Ethereum',
  },
  '/buy-turtle': {
    title: 'How to Buy Turtle',
    description: 'How to buy $TURTLE on Cronos and $wTURTLE on Ethereum.',
  },
  '/earning-turtle': {
    title: 'Earning Turtle',
    description: '$TURTLE and Turtles NFTs are programmed to work together. These are key details of our earning contract.',
  },
  '/generator': {
    title: 'NFT Generator',
    description: 'Add an overlay to a Turtle you already own.',
  },
  '/links': { title: 'Links' },
  '/mint-turtle': {
    title: 'Mint Turtles NFTs',
    description: 'Turtles NFTs live on Cronos. Max supply: 10,625.',
  },
  '/partners': { title: 'Partners' },
  '/turtle-paper': { title: 'Turtle Paper' },
  '/turtles-3d': {
    title: 'Turtles in 3D',
    description: 'Turn a 3D Turtle around and zoom in on the details. No wallet needed.',
    image: '/previews/turtles-3d.jpg',
    imageAlt: 'The default 3D Turtle',
  },
  '/vault': {
    title: 'Turtle Redemption Vault',
    description: 'Your live, on-chain liquidity engine for Turtle NFTs on Cronos',
  },
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (html, { event }) => {
    const requested = event.path.split('?')[0].replace(/\/+$/, '') || '/'
    const path = Object.hasOwn(pages, requested) ? requested : '/'
    const page = { ...site, ...pages[path] }
    const title = `${page.title} - Turtle On Cronos`
    const shareTitle = path === '/' ? 'Turtle On Cronos' : title
    const image = ORIGIN + page.image

    html.head = html.head.map(chunk => chunk.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`))
    html.head.push(
      `<meta name="description" content="${page.description}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="Turtle On Cronos">`,
      `<meta property="og:title" content="${shareTitle}">`,
      `<meta property="og:description" content="${page.description}">`,
      `<meta property="og:url" content="${ORIGIN}${path}">`,
      `<meta property="og:image" content="${image}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta property="og:image:alt" content="${page.imageAlt}">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${shareTitle}">`,
      `<meta name="twitter:description" content="${page.description}">`,
      `<meta name="twitter:image" content="${image}">`,
    )
  })
})
