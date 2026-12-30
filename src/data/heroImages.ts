import { getImage } from 'astro:assets';
import heroBanner from '../assets/hero-banner-suburb.webp';
import heroBannerMobile from '../assets/hero-banner-suburb-mobile.webp';

// Shared by HeroSection.astro (rendering) and BaseLayout.astro (preload) so the
// preloaded candidate and the rendered srcset are identical - the hero image is
// fetched once, not twice.
export const heroMobileWidths = [760, 620, 500, 400, 320];
export const heroMobileQuality = 46;
export const heroDesktopWidths = [1969, 1600, 1300, 1000, 800];

export const heroDesktop = await getImage({
  src: heroBanner,
  widths: heroDesktopWidths,
  format: 'webp',
  quality: 82,
});
export const heroMobile = await getImage({
  src: heroBannerMobile,
  widths: heroMobileWidths,
  format: 'webp',
  quality: heroMobileQuality,
});
