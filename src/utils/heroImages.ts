import { getImage } from 'astro:assets';
import heroNervesBg from '../assets/images/hero-nerves-bg.jpg';

export interface HeroBgVariants {
  mobile: string;
  desktop: string;
  width: number;
  height: number;
}

let cachedPromise: Promise<HeroBgVariants> | null = null;

export function getHeroBgVariants(): Promise<HeroBgVariants> {
  if (!cachedPromise) {
    cachedPromise = Promise.all([
      getImage({
        src: heroNervesBg,
        width: 828,
        format: 'webp',
        quality: 66,
      }),
      getImage({
        src: heroNervesBg,
        width: 1600,
        format: 'webp',
        quality: 70,
      }),
    ]).then(([mobileImg, desktopImg]) => ({
      mobile: mobileImg.src,
      desktop: desktopImg.src,
      width: desktopImg.attributes.width ? Number(desktopImg.attributes.width) : 1600,
      height: desktopImg.attributes.height ? Number(desktopImg.attributes.height) : 989,
    }));
  }
  return cachedPromise;
}
