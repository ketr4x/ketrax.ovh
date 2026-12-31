import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ABOUT_TEXT, NOW_ITEMS, PROJECTS, SITE, SOCIALS, STACK } from '../data/site';

const stripMarkdownLinks = (text: string) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 ($2)');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const lines: string[] = [
    `# ${SITE.name} (${SITE.handle}) — ${SITE.domain}`,
    '',
    `> ${SITE.description}`,
    '',
    `- Website: https://${SITE.domain}/`,
    `- Email: ${SITE.primaryEmail}`,
    `- Location: ${SITE.location}`,
    `- Stack: ${STACK.join(', ')}`,
    '',
    '## About',
    '',
    ABOUT_TEXT,
    '',
    '## Now',
    '',
    ...NOW_ITEMS.map((item) => `- ${stripMarkdownLinks(item)}`),
    '',
    '## Selected Projects',
    '',
    ...PROJECTS.map((p) => {
      const links = [
        p.liveUrl ? `[Live](${p.liveUrl})` : null,
        p.repoUrl ? `[GitHub](${p.repoUrl})` : null,
      ]
        .filter(Boolean)
        .join(' · ');
      return `- **${p.name}** (${p.stack}): ${p.description}${links ? ` — ${links}` : ''}`;
    }),
    '',
    '## Socials',
    '',
    ...SOCIALS.map((s) =>
      s.href ? `- ${s.label}: ${s.href}` : `- ${s.label}: ${s.handle}`,
    ),
  ];

  if (posts.length > 0) {
    lines.push(
      '',
      '## Writing',
      '',
      ...posts.map(
        (post) =>
          `- [${post.data.title}](https://${SITE.domain}/blog/${post.id}/) (${post.data.date.toISOString().slice(0, 10)}): ${post.data.description}`,
      ),
    );
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
