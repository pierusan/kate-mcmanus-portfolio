# kate-mcmanus-portfolio

Portfolio website for Kate McManus

## Images

The original images are on a public Google Cloud bucket, and listed in
`app/_common/remoteMedia.json`. The website shows resized copies, in the
`optimized` folder of the same bucket. Vercel doesn't optimize them, because
that used up its free allowance and broke the live website once (see `images` in
`next.config.mjs`). To add or replace an image:

1. Upload the original to the bucket, and update `remoteMedia.json`
2. Make the copies with `npm run images -- <image name>`
3. Upload them with `npm run images:upload`. It needs the
   [gcloud CLI](https://cloud.google.com/sdk/docs/install)
4. Commit `optimizedImages.ts`

## TODO

- Fix weird patches of background color on Safari desktop
- Fix background color change when changing the orientation of the device on old
  iOS, especially on old devices
- Fix safari not auto-playing videos
