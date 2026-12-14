import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import './vuetify-fix.css'
import './custom.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
  ssr: true,
  theme: { defaultTheme: 'light' },
  components,
  directives
})

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.use(vuetify)
  }
} satisfies Theme
