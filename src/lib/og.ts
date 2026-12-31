import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { SITE } from '../data/site';

interface OgCardOptions {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  footerLeft?: string;
  footerRight?: string;
  tags?: string[];
  variant?: 'home' | 'post';
}

let cachedFonts:
  | Array<{
      name: string;
      data: Buffer;
      weight: 400 | 500 | 600;
      style: 'normal' | 'italic';
    }>
  | undefined;

function loadFonts() {
  if (cachedFonts) return cachedFonts;
  const root = process.cwd();
  const read = (rel: string) => readFileSync(join(root, 'node_modules', rel));

  cachedFonts = [
    {
      name: 'Newsreader',
      data: read('@fontsource/newsreader/files/newsreader-latin-500-normal.woff2'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'Newsreader',
      data: read('@fontsource/newsreader/files/newsreader-latin-400-italic.woff2'),
      weight: 400,
      style: 'italic',
    },
    {
      name: 'Inter',
      data: read('@fontsource/inter/files/inter-latin-400-normal.woff2'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'Inter',
      data: read('@fontsource/inter/files/inter-latin-500-normal.woff2'),
      weight: 500,
      style: 'normal',
    },
    {
      name: 'JetBrains Mono',
      data: read('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2'),
      weight: 400,
      style: 'normal',
    },
    {
      name: 'JetBrains Mono',
      data: read('@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2'),
      weight: 500,
      style: 'normal',
    },
  ];

  return cachedFonts;
}

let cachedLogoDataUri: string | undefined;

function loadLogoDataUri(): string {
  if (cachedLogoDataUri) return cachedLogoDataUri;
  const png = readFileSync(join(process.cwd(), 'public', 'favicon.png'));
  cachedLogoDataUri = `data:image/png;base64,${png.toString('base64')}`;
  return cachedLogoDataUri;
}

export async function renderOgImage(options: OgCardOptions): Promise<Uint8Array> {
  const {
    title,
    subtitle,
    eyebrow = SITE.domain,
    footerLeft = `@${SITE.handle} · ${SITE.location}`,
    footerRight = SITE.domain,
    tags = [],
    variant = 'home',
  } = options;

  const isHome = variant === 'home';

  const element = {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#F7F5F0',
        color: '#161513',
        borderTop: '8px solid #B8431B',
        padding: '48px 68px 46px 68px',
        fontFamily: 'Inter',
      },
      children: [
        // Header row: domain dot + right badge
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid #E2DDD3',
              paddingBottom: '20px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: '20px',
                    fontWeight: 500,
                    color: '#4E4A43',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          width: '10px',
                          height: '10px',
                          borderRadius: '9999px',
                          backgroundColor: '#B8431B',
                        },
                      },
                    },
                    { type: 'span', props: { children: eyebrow } },
                  ],
                },
              },
              // Actual site logo from public/favicon.png
              {
                type: 'img',
                props: {
                  src: loadLogoDataUri(),
                  width: 48,
                  height: 48,
                  style: {
                    width: '48px',
                    height: '48px',
                  },
                },
              },
            ],
          },
        },
        // Center editorial body
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: '20px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '18px',
                    flexWrap: 'wrap',
                  },
                  children: [
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'Newsreader',
                          fontSize: isHome ? '74px' : '58px',
                          fontWeight: 500,
                          lineHeight: 1.08,
                          letterSpacing: '-0.025em',
                          color: '#161513',
                        },
                        children: title,
                      },
                    },
                    ...(isHome
                      ? [
                          {
                            type: 'div',
                            props: {
                              style: {
                                fontFamily: 'JetBrains Mono',
                                fontSize: '24px',
                                fontWeight: 400,
                                color: '#6C675E',
                              },
                              children: `@${SITE.handle}`,
                            },
                          },
                        ]
                      : []),
                  ],
                },
              },
              ...(subtitle
                ? [
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontSize: isHome ? '26px' : '24px',
                          lineHeight: 1.48,
                          color: '#4E4A43',
                          maxWidth: '940px',
                        },
                        children: subtitle,
                      },
                    },
                  ]
                : []),
              ...(tags.length > 0
                ? [
                    {
                      type: 'div',
                      props: {
                        style: {
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '10px',
                          marginTop: '6px',
                        },
                        children: tags.slice(0, 5).map((tag) => ({
                          type: 'div',
                          props: {
                            style: {
                              fontFamily: 'JetBrains Mono',
                              fontSize: '16px',
                              color: '#4E4A43',
                              backgroundColor: '#EFECE4',
                              border: '1px solid #E2DDD3',
                              borderRadius: '6px',
                              padding: '6px 14px',
                            },
                            children: tag,
                          },
                        })),
                      },
                    },
                  ]
                : []),
            ],
          },
        },
        // Footer row
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              width: '100%',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid #E2DDD3',
              paddingTop: '20px',
              fontFamily: 'JetBrains Mono',
              fontSize: '18px',
              color: '#6C675E',
            },
            children: [
              { type: 'span', props: { children: footerLeft } },
              {
                type: 'span',
                props: {
                  style: { color: '#B8431B', fontWeight: 500 },
                  children: footerRight,
                },
              },
            ],
          },
        },
      ],
    },
  };

  const svg = await satori(element as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: loadFonts(),
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  });

  return resvg.render().asPng();
}
