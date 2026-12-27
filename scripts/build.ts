import { SveltePlugin } from 'bun-plugin-svelte'

Bun.build({
  entrypoints: ['src/index.ts'],
  plugins: [SveltePlugin()],
  outdir: 'dist'
})
