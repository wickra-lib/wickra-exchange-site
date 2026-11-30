import { defineConfig } from 'vitepress'
import { applySeo, productSite, sitemapItems } from './seo'
import wasm from 'vite-plugin-wasm'
import topLevelAwait from 'vite-plugin-top-level-await'

// JSON-LD structured data (Organization + SoftwareApplication) so search
// engines and LLM crawlers can resolve the product's entity, ownership, and
// where it is published. Emitted once in the document <head> below.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://exchange.wickra.org/#organization',
      name: 'Wickra',
      url: 'https://exchange.wickra.org/',
      logo: 'https://exchange.wickra.org/wickra-mark.svg',
      sameAs: [
        'https://github.com/wickra-lib/wickra-exchange',
        'https://github.com/wickra-lib/wickra',
        'https://wickra.org/',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://exchange.wickra.org/#software',
      name: 'Wickra Exchange',
      url: 'https://exchange.wickra.org/',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      programmingLanguage: ['Rust', 'Python', 'JavaScript', 'C', 'C++', 'C#', 'Go', 'Java', 'R'],
      description:
        'One typed API across ten crypto exchanges — market data and signed order execution, in ten languages, built on the Wickra core.',
      license: 'https://github.com/wickra-lib/wickra-exchange#license',
      publisher: { '@id': 'https://exchange.wickra.org/#organization' },
    },
  ],
}

// Per-page canonical, title, description, og/twitter tags and JSON-LD; thin
// API/security/privacy pages leave the index. See seo.ts.
const SEO = productSite('https://exchange.wickra.org', 'Wickra Exchange')

export default defineConfig({
  title: 'Wickra Exchange',
  description:
    'One typed API across ten crypto exchanges — market data and signed order execution, in ten languages. Built on the Wickra core.',
  lang: 'en-US',
  cleanUrls: true,

  // VitePress prefetches the page chunk of every link in view
  // (/assets/<page>.md.<hash>.js). With Cloudflare's Speed Brain on, a prefetch
  // that misses the edge cache is answered 503, and Search Console counted those
  // as server errors on 40 % of Googlebot's requests. Pages load their chunk on
  // navigation instead.
  router: { prefetchLinks: false },

  // Served at the domain root (exchange.wickra.org via Cloudflare Pages), so the
  // base is '/'. Do NOT reintroduce a '/<repo>/' sub-path.
  base: '/',

  // VitePress' built-in sitemap generator; CF Pages serves dist/sitemap.xml at
  // the domain root. robots.txt points discovery here.
  sitemap: { hostname: 'https://exchange.wickra.org', transformItems: sitemapItems },

  // README.md is repo documentation, not a site page — keep it out of the build.
  srcExclude: ['README.md'],

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/wickra-mark.svg' }],
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }],
    ['link', { rel: 'manifest', href: '/site.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#0ea5e9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:image', content: 'https://exchange.wickra.org/og-card.jpg' }],
    ['meta', { property: 'og:image:type', content: 'image/jpeg' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'Wickra Exchange — One typed API. Ten exchanges.' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: 'https://exchange.wickra.org/og-card.jpg' }],
    ['meta', { name: 'twitter:image:alt', content: 'Wickra Exchange — One typed API. Ten exchanges.' }],
    ['script', { type: 'application/ld+json' }, JSON.stringify(structuredData)],
  ],

  // VitePress emits neither a canonical link nor a per-page og:url on its own;
  // derive both from each page's clean path.
  transformPageData(pageData, ctx) {
    applySeo(pageData, ctx, SEO)
  },

  themeConfig: {
    siteTitle: 'Wickra Exchange',
    logo: { src: '/wickra-mark.svg', alt: 'Wickra Exchange', width: 30, height: 30 },

    // The brand mark loops back to the ecosystem home (wickra.org), not this
    // site's own root — consistent with the docs site's logoLink.
    logoLink: 'https://wickra.org/',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Demo', link: '/demo' },
      { text: 'Live', link: 'https://live.wickra.org' },
      { text: 'Benchmarks', link: '/benchmarks' },
      {
        text: 'API',
        items: [
          { text: 'Rust API', link: '/api/rust' },
          { text: 'Python API', link: '/api/python' },
          { text: 'Node API', link: '/api/node' },
          { text: 'C API', link: '/api/c' },
          { text: 'C# API', link: '/api/csharp' },
          { text: 'Go API', link: '/api/go' },
          { text: 'Java API', link: '/api/java' },
          { text: 'R API', link: '/api/r' },
        ],
      },
      { text: 'GitHub', link: 'https://github.com/wickra-lib/wickra-exchange' },
      {
        text: 'Links',
        items: [
          { text: 'crates.io', link: 'https://crates.io/crates/wickra-exchange' },
          { text: 'PyPI', link: 'https://pypi.org/project/wickra-exchange/' },
          { text: 'npm', link: 'https://www.npmjs.com/package/wickra-exchange' },
          { text: 'NuGet', link: 'https://www.nuget.org/packages/WickraExchange' },
          { text: 'Maven Central', link: 'https://central.sonatype.com/artifact/org.wickra/wickra-exchange' },
          { text: 'Go module', link: 'https://pkg.go.dev/github.com/wickra-lib/wickra-exchange-go' },
          { text: 'r-universe', link: 'https://wickra-lib.r-universe.dev' },
        ],
      },
      {
        text: 'v0.2.3',
        items: [
          { text: 'Release notes', link: 'https://github.com/wickra-lib/wickra-exchange/releases' },
          { text: 'Changelog', link: 'https://github.com/wickra-lib/wickra-exchange/blob/main/CHANGELOG.md' },
          { text: 'docs.rs', link: 'https://docs.rs/wickra-exchange/latest/wickra_exchange/' },
        ],
      },
      {
        text: 'Ecosystem',
        items: [
          {
            text: 'Core',
            items: [
              { text: 'Wickra', link: 'https://wickra.org' },
              { text: 'Docs', link: 'https://docs.wickra.org' },
              { text: 'Live demo', link: 'https://live.wickra.org' },
            ],
          },
          {
            text: 'Data',
            items: [
              { text: 'Exchange', link: 'https://exchange.wickra.org' },
              { text: 'Synth', link: 'https://synth.wickra.org' },
              { text: 'Time Machine', link: 'https://timemachine.wickra.org' },
              { text: 'Genome', link: 'https://genome.wickra.org' },
              { text: 'Feature Store', link: 'https://feature-store.wickra.org' },
            ],
          },
          {
            text: 'Research',
            items: [
              { text: 'Backtest', link: 'https://backtest.wickra.org' },
              { text: 'Screener', link: 'https://screener.wickra.org' },
              { text: 'Darwin', link: 'https://darwin.wickra.org' },
              { text: 'Gym', link: 'https://gym.wickra.org' },
              { text: 'Impact', link: 'https://impact.wickra.org' },
            ],
          },
          {
            text: 'Trust',
            items: [
              { text: 'Verify', link: 'https://verify.wickra.org' },
              { text: 'Proof', link: 'https://proof.wickra.org' },
              { text: 'ZK', link: 'https://zk.wickra.org' },
              { text: 'Strategy-CI', link: 'https://strategy-ci.wickra.org' },
              { text: 'Benchmark', link: 'https://benchmark.wickra.org' },
            ],
          },
          {
            text: 'Surface',
            items: [
              { text: 'Terminal', link: 'https://terminal.wickra.org' },
              { text: 'X-Ray', link: 'https://xray.wickra.org' },
              { text: 'Radar', link: 'https://radar.wickra.org' },
              { text: 'Copilot', link: 'https://copilot.wickra.org' },
              { text: 'Shazam', link: 'https://shazam.wickra.org' },
            ],
          },
          {
            text: 'Edge',
            items: [
              { text: 'Compile', link: 'https://compile.wickra.org' },
              { text: 'Embed', link: 'https://embed.wickra.org' },
              { text: 'Pico', link: 'https://pico.wickra.org' },
            ],
          },
        ],
      },
    ],

    sidebar: {
      '/api/': [
        {
          text: 'Bindings',
          items: [
            { text: 'Rust API', link: '/api/rust' },
            { text: 'Python API', link: '/api/python' },
            { text: 'Node API', link: '/api/node' },
            { text: 'C API', link: '/api/c' },
            { text: 'C# API', link: '/api/csharp' },
            { text: 'Go API', link: '/api/go' },
            { text: 'Java API', link: '/api/java' },
            { text: 'R API', link: '/api/r' },
          ],
        },
      ],
    },

    socialLinks: [{ icon: 'github', link: 'https://github.com/wickra-lib/wickra-exchange' }],

    // The footer is rendered by theme/SiteFooter.vue (layout-bottom slot) so it
    // can carry the badge row + the per-page "Updated" date.

    search: { provider: 'local' },

    outline: { level: [2, 3], label: 'On this page' },

    lastUpdated: { text: 'Updated', formatOptions: { dateStyle: 'medium' } },
  },

  markdown: {
    // No permalink anchor in the H1: its zero-width-space symbol became part of
    // the heading text that search engines read.
    anchor: { level: [2, 3, 4, 5, 6] },
    theme: { light: 'github-light', dark: 'github-dark' },
    lineNumbers: false,
  },

  vite: {
    // wickra-wasm is a wasm-pack `--target bundler` build: its JS glue does
    // `import * as wasm from './wickra_wasm_bg.wasm'` and expects the bundler
    // to instantiate the module and expose its exports. vite-plugin-wasm does
    // exactly that, and vite-plugin-top-level-await handles the top-level await
    // the wasm init emits.
    plugins: [wasm(), topLevelAwait()],
    optimizeDeps: {
      // esbuild's dep pre-bundling can't follow the .wasm ESM import, so keep
      // wickra-wasm out of it and let vite-plugin-wasm handle it on demand.
      exclude: ['wickra-wasm'],
    },
    server: {
      fs: {
        allow: ['..'],
      },
    },
  },
})
