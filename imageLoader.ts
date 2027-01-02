// Gives the URL of an image for each width, see `images` in next.config.mjs.
// `src` comes from RemoteImage:
// https://<bucket>/<folder>?full=<width of the original>
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  const [folder, fullWidth] = src.split('?full=');
  return `${folder}/${width >= Number(fullWidth) ? 'full' : width}.webp`;
}
