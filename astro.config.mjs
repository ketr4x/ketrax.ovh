import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

function hasPublishedBlogPosts() {
  try {
    const blogDir = join(process.cwd(), 'src', 'content', 'blog');
    const files = readdirSync(blogDir).filter((f) => f.endsWith('.md') && !f.startsWith('_'));
    return files.some((file) => {
      const content = readFileSync(join(blogDir, file), 'utf-8');
      const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!fmMatch) return false;
      return !/^\s*draft\s*:\s*true\s*$/m.test(fmMatch[1]);
    });
  } catch {
    return false;
  }
}

const blogHasPosts = hasPublishedBlogPosts();

export default defineConfig({
  site: 'https://ketrax.ovh',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.endsWith('/404/') || page.endsWith('/404.html')) return false;
        if (!blogHasPosts && (page === 'https://ketrax.ovh/blog/' || page === 'https://ketrax.ovh/blog')) {
          return false;
        }
        return true;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
