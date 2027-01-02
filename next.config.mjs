import { setDefaultAutoSelectFamilyAttemptTimeout } from 'node:net';
import { screenImageWidths, smallImageWidths } from './imageWidths.mjs';

// Since version 20, Node gives up on a connection that takes more than 250 ms when
// a website has several addresses. That was sometimes too short for downloading
// the fonts from Google, and made the build on Vercel fail.
setDefaultAutoSelectFamilyAttemptTimeout(5000);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // It should have been enabled by default by Next.js but it doesn't seem to be
  // the case. Enabling it to follow the best practices from React 18
  reactStrictMode: true,
  typedRoutes: true,
  // Images are resized once by scripts/optimizeImages.mjs and served as plain
  // files from the storage bucket, instead of being optimized by Vercel on demand
  // (which is what `next/image` does by default).
  //
  // Don't go back to the default. In December 2026 it broke the images of the live
  // website. What happened:
  // - Vercel's free plan has a monthly allowance for image optimization, shared by
  //   all the projects of the account (pierre-amelot-portfolio is one of them)
  // - the storage bucket sends `cache-control: max-age=3600`, so Vercel threw the
  //   results away after an hour and did it all again for the next visitor
  // - automated screenshots of pierre-amelot-portfolio used up what was left
  // - above the allowance, Vercel answers "402 Payment Required" for every size
  //   that isn't in its cache, and the image is broken
  images: {
    loader: 'custom',
    loaderFile: './imageLoader.ts',
    imageSizes: smallImageWidths,
    deviceSizes: screenImageWidths,
  },
  turbopack: {
    rules: {
      // SVG files are imported as React components with SVGR, except for the ones
      // ending in ?url. See https://react-svgr.com/docs/next/
      '*.svg': [
        {
          condition: { not: { query: /url/ } },
          loaders: [
            {
              loader: '@svgr/webpack',
              options: {
                svgoConfig: {
                  plugins: [
                    { name: 'prefixIds', params: { prefixClassNames: false } },
                  ],
                },
              },
            },
          ],
          as: '*.js',
        },
      ],
    },
  },
};

export default nextConfig;
