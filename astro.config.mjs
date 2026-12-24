import { defineConfig } from 'astro/config'
import math from 'remark-math'
import katex from 'rehype-katex'
import { unified } from '@astrojs/markdown-remark'

export default defineConfig({
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      remarkPlugins: [math],
      rehypePlugins: [[katex, {throwOnError: true}]]
    }),
    shikiConfig: { theme: 'github-dark' }
  }
})
