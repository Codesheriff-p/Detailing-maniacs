import type { ImageMetadata } from 'astro';
import type { ImageKey } from '../data/services';

const photos = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.{jpg,png}', { eager: true });
const blog = import.meta.glob<{ default: ImageMetadata }>('../assets/blog/*.{jpg,png}', { eager: true });

const byName = (files: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, mod]) => [path.split('/').pop()!.replace(/\.(jpg|png)$/, ''), mod.default]),
  );

const photoMap = byName(photos);
const blogMap = byName(blog);

export function photo(key: ImageKey): ImageMetadata {
  const img = photoMap[key];
  if (!img) throw new Error(`Missing photo: ${key}`);
  return img;
}

export function blogImage(key: string): ImageMetadata {
  const img = blogMap[key];
  if (!img) throw new Error(`Missing blog image: ${key}`);
  return img;
}
