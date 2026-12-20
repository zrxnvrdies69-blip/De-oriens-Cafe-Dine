import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Rewrites OpenGraph/Twitter image & canonical URLs to absolute HTTPS
      // URLs automatically on Netlify (URL / DEPLOY_PRIME_URL) and AI Studio (APP_URL).
      {
        name: 'absolute-og-urls',
        transformIndexHtml(html: string): string {
          const rawSiteUrl =
            process.env.SITE_URL ||
            process.env.URL ||
            process.env.DEPLOY_PRIME_URL ||
            process.env.APP_URL ||
            '';
          const siteUrl = rawSiteUrl.trim().replace(/\/+$/, '');
          if (!siteUrl || !/^https?:\/\//i.test(siteUrl)) {
            return html;
          }
          return html
            .replace(
              '<meta property="og:image" content="/og-preview.jpg" />',
              `<meta property="og:url" content="${siteUrl}/" />\n    <meta property="og:image" content="${siteUrl}/og-preview.jpg" />\n    <meta property="og:image:secure_url" content="${siteUrl}/og-preview.jpg" />\n    <link rel="canonical" href="${siteUrl}/" />`
            )
            .replace(
              '<meta name="twitter:image" content="/og-preview.jpg" />',
              `<meta name="twitter:image" content="${siteUrl}/og-preview.jpg" />`
            );
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
