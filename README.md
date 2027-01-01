# kate-mcmanus-portfolio

Portfolio website for Kate McManus

## Images

The original images are on a public Google Cloud bucket, and listed in
`app/_common/remoteMedia.json`. The website doesn't show these originals, which
are heavy. It shows resized copies, which are in the `optimized` folder of the
same bucket. To add or replace an image:

1. Upload the original to the bucket, and update `remoteMedia.json`
2. Run `npm run images -- <image name>`, which saves the copies in
   `optimized-images`
3. Run `npm run images:upload` to copy them to the bucket. It needs the
   [gcloud CLI](https://cloud.google.com/sdk/docs/install), signed in with the
   account of the bucket
4. Commit `optimizedImages.ts`. Deploying it before the upload would show a
   broken image

The name of a copy changes with its content, so browsers keep them for a year
and never show an old one. Copies that aren't used anymore can stay in the
bucket: older deployments still need them.

Vercel used to resize the images on demand, until the free monthly allowance ran
out in December 2026 and broke them. `next.config.mjs` has the details.

## TODO

- Fix weird patches of background color on Safari desktop
- Fix background color change when changing the orientation of the device on old
  iOS, especially on old devices
- Fix safari not auto-playing videos
