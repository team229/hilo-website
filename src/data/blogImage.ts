import imageDims from './imageDims.json';

type Dim = { w: number; h: number };
const FALLBACK: Dim = { w: 1200, h: 675 };

/**
 * Intrinsic size for a blog image. Uses src/data/imageDims.json when the image
 * is registered and falls back to the standard blog ratio (1200x675) so the
 * required width/height attributes on BlogImage are always present.
 */
export function blogImageDims(image: string | undefined): Dim {
  if (image) {
    const d = (imageDims as Record<string, Dim>)[image];
    if (d && d.w > 0 && d.h > 0) return d;
  }
  return FALLBACK;
}
