import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'

// If your repo is <user>.github.io, set base to '/'.
// Otherwise set it to '/<repo-name>/' (GITHUB_REPOSITORY gives this automatically in CI).
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repo && !repo.endsWith('.github.io') ? `/${repo}/` : '/'

export default defineConfig({
  base,
  // Light mode only (no dark-mode toggle)
  appearance: false,
  vite: {
    // '@/components/X.vue' points at docs/.vitepress/theme/components/X.vue
    resolve: {
      alias: { '@': fileURLToPath(new URL('./theme', import.meta.url)) }
    },
    // Vuetify ships CSS imports, so it must be bundled for SSR
    ssr: { noExternal: ['vuetify'] }
  },
  title: 'Kitty.fm',
  description: 'Link website for SloppierKitty7',
  themeConfig: {
  }
})
