// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.detailingmaniacs.ro',
  // Matches the existing WordPress URLs (e.g. /contact/, /servicii/).
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
