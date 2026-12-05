// Links and non-translatable data. Anything marked PLACEHOLDER must be confirmed by Michael.
const env = import.meta.env;

export const site = {
  name: 'Michael Hokkinen',
  url: 'https://michaelhokkinen.com', // PLACEHOLDER: set the real domain (also in astro.config.mjs)
  // "Book a session" opens his Calendly page.
  booking: env.PUBLIC_BOOKING_URL || 'https://calendly.com/mhokkinen',
  // The one product link (his ROOT Brands referral). PLACEHOLDER: swap for the exact Clean Slate page with his referral.
  cleanSlateUrl: env.PUBLIC_CLEAN_SLATE_URL || env.PUBLIC_REFERRAL_URL || 'https://therootbrands.com/apps/ref/michaelsh',
  spotifyShowId: env.PUBLIC_SPOTIFY_SHOW_ID || '6WanSeNRaLxVmKKw8eVgXC',
  email: env.PUBLIC_CONTACT_EMAIL || '',
  links: {
    youtube: { href: 'https://www.youtube.com/@Michael33a' },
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
