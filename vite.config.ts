import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { resolve } from 'path'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
	plugins: [svelte(), tailwindcss()],
	build: {
		rollupOptions: {
			input: {
				main: resolve(__dirname, 'index.html'),
				content: resolve(__dirname, 'src/content.ts'),
			},
			output: {
				entryFileNames: chunk => {
					if (chunk.name === 'content') {
						return 'content.js'
					}
					return 'assets/[name]-[hash].js'
				},
			},
		},
	},
})
