// Versión optimizada (máx. 1200 px) de una imagen importada, para og:image y el schema.
// Evita publicar el original sin comprimir (algunos PNG pesan más de 2 MB).
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export async function webImg(img: ImageMetadata, opts: { width?: number; format?: 'jpg' | 'png' | 'webp' } = {}): Promise<string> {
  const width = Math.min(opts.width ?? 1200, img.width);
  const format = opts.format ?? (img.format === 'png' ? 'png' : 'jpg');
  const out = await getImage({ src: img, width, format, quality: 80 });
  return out.src;
}
