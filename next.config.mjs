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
  experimental: {
    typedRoutes: true,
  },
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
  webpack(config) {
    // Configures webpack to handle SVG files with SVGR. SVGR optimizes and transforms SVG files
    // into React components. See https://react-svgr.com/docs/next/

    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg')
    );

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
        use: {
          loader: '@svgr/webpack',
          options: {
            svgoConfig: {
              plugins: [
                {
                  name: 'prefixIds',
                  params: {
                    prefixClassNames: false,
                  },
                },
              ],
            },
          },
        },
      }
    );

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;
