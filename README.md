# kate-mcmanus-portfolio

Portfolio website for Kate McManus

## Images

The original images are on a public Google Cloud bucket, and listed in
`app/_common/remoteMedia.json`. The website doesn't show these originals, which
are heavy. It serves the resized copies in `public/images`, which are committed
to this repository. To add or replace an image:

1. Upload it to the bucket, and update `remoteMedia.json`
2. Run `npm run images -- <image name>`
3. Commit `public/images` and `optimizedImages.json`

Everything has to stay under 100 MB, the most that a free Vercel account can
upload for a deployment. The images take 44 MB now.

Vercel used to resize the images on demand, until the free monthly allowance ran
out in December 2026 and broke them. `next.config.mjs` has the details.

## TODO

- Fix weird patches of background color on Safari desktop
- Fix background color change when changing the orientation of the device on old
  iOS, especially on old devices
- Fix safari not auto-playing videos
