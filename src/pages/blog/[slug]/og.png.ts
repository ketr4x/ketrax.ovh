import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderOgImage } from '../../../lib/og';
import { SITE } from '../../../data/site';

export async function getStaticPaths() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const { post } = props as {
    post: {
      data: {
        title: string;
        description: string;
        date: Date;
        tags: string[];
      };
    };
  };

  const dateLabel = post.data.date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const png = await renderOgImage({
    variant: 'post',
    eyebrow: `${SITE.domain} / blog`,
    title: post.data.title,
    subtitle: post.data.description,
    tags: post.data.tags.map((t) => `#${t}`),
    footerLeft: `${SITE.name} · ${dateLabel}`,
    footerRight: SITE.domain,
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
