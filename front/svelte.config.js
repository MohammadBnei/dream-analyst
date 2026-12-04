import adapter from 'svelte-adapter-bun';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: [vitePreprocess()],
	kit: {
		// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
		// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
		// See https://svelte.dev/docs/kit/adapters for more information about adapters.
		adapter: adapter({
			// Configuration options
			out: 'build', // Output directory
			precompress: true // Enable pre-compressed files
		}),
		csrf: {
			// Dev origins are added by vite dev itself; never trust one in a prod build.
			// Both during the move to dreamer-v1 (dreamer.bnei.dev goes to dreamer-v2); drop the old one after.
			trustedOrigins: ['https://dreamer-v1.bnei.dev', 'https://dreamer.bnei.dev']
		}
	},
	extensions: ['.svelte']
};

export default config;
