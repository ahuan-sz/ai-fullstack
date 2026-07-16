import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
	plugins: [
		// react(),
		vue()
	],
	resolve: {
		alias: {
			'@': '/src',
		},
	},
	server: {
		port: 3000,
		host: '0.0.0.0',
		open: true,
		proxy: {
			'/api/cnode': {
				target: 'https://cnodejs.org/api/v1',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/api\/cnode/, ''),
			},
		},
	},
	build: {
		// outDir: 'build',
		rollupOptions: {
			output: {
				chunkFileNames: 'static/js/[name]-[hash].js',
			},
		},
	},
});
