import type { APIRoute } from 'astro';
import { renderOgImage } from '../lib/og';
import { SITE } from '../data/site';

export const GET: APIRoute = async () => {
  const png = await renderOgImage({
    variant: 'home',
    eyebrow: SITE.domain,
    title: SITE.name,
    subtitle:
      'Student developer in Poland building interactive web explainers, Godot games, Flutter apps, and small desktop tools.',
    tags: [
      'jpeg.ketrax.ovh',
      'braess.ketrax.ovh',
      'ghosted.ketrax.ovh',
      'rezonans.ketrax.ovh',
    ],
    footerLeft: `github.com/${SITE.handle} · ${SITE.location}`,
    footerRight: SITE.domain,
  });

  return new Response(Buffer.from(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
