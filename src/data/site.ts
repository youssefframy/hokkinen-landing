// Links and non-translatable data. Anything marked PLACEHOLDER must be confirmed by Michael.
const env = import.meta.env;

export const site = {
  name: 'Michael Hokkinen',
  url: 'https://michaelhokkinen.com', // PLACEHOLDER: set the real domain (also in astro.config.mjs)
  // The one product link: Magic Drops, his ROOT Brands referral.
  productUrl: env.PUBLIC_PRODUCT_URL || 'https://therootbrands.com/collections/wellness?ref=michaelsh',
  // The one featured video (privacy-friendly embed, loads on click).
  video: { id: 'P4qh29WyDMA', url: 'https://www.youtube.com/watch?v=P4qh29WyDMA' },
  spotifyShowId: env.PUBLIC_SPOTIFY_SHOW_ID || '6WanSeNRaLxVmKKw8eVgXC',
  email: env.PUBLIC_CONTACT_EMAIL || 'Michael@hokkinen.com',
  links: {
    youtube: { href: 'https://www.youtube.com/watch?v=P4qh29WyDMA' }, // opens the featured video
    podcast: { href: `https://open.spotify.com/show/${env.PUBLIC_SPOTIFY_SHOW_ID || '6WanSeNRaLxVmKKw8eVgXC'}` },
    // PLACEHOLDER: handles not supplied, these point at the platform roots until confirmed
    instagram: { href: 'https://www.instagram.com/' },
    tiktok: { href: 'https://www.tiktok.com/' },
    facebook: { href: 'https://www.facebook.com/' },
    merch: { href: 'https://theway.myspreadshop.se' },
    protocol: { href: 'https://theleap.co/creator/Michaelizeme' },
  },
  // PLACEHOLDER: follower counts. A row shows its count only when a real number is set, so no fake numbers ever ship.
  followers: { youtube: null, instagram: null, tiktok: null, podcast: null, facebook: null } as Record<string, number | null>,
  credits: [
    // Hero photograph is a placeholder from Unsplash. The About photo is Michael's own.
    { file: 'Hero', author: 'Joshua Earle', source: 'https://unsplash.com/photos/Dwheufds6kQ' },
  ],
};

export const followOrder = ['youtube', 'instagram', 'tiktok', 'podcast', 'facebook'] as const;
