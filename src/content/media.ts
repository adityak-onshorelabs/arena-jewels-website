/** Video and poster paths per section. Videos are cut from the client's own catalogue photos (scripts/build-videos.sh). */
export const media = {
  hero: {
    desktop: '/media/video/hero-desktop.mp4',
    mobile: '/media/video/hero-mobile.mp4',
    posterDesktop: '/media/posters/hero-desktop.jpg',
    posterMobile: '/media/posters/hero-mobile.jpg',
    alt: 'Close view of a rose gold lace necklace with pear-shaped drops',
  },
  craft: {
    desktop: '/media/video/craft-desktop.mp4',
    mobile: '/media/video/craft-mobile.mp4',
    posterDesktop: '/media/posters/craft-desktop.jpg',
    posterMobile: '/media/posters/craft-mobile.jpg',
    alt: 'Close view of a polished gold collar set with coloured stones',
  },
} as const;
