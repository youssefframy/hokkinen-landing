// Links and non-translatable data. Anything with `placeholder: true` must be confirmed by Michael.
const env = import.meta.env;

export const site = {
  name: 'Michael Hokkinen',
  url: 'https://michaelhokkinen.com', // placeholder: set the real domain (also in astro.config.mjs)
  referral: env.PUBLIC_REFERRAL_URL || 'https://therootbrands.com/apps/ref/michaelsh',
  // Stripe payment link. Empty = the booking button scrolls to the contact form instead.
  booking: env.PUBLIC_BOOKING_URL || '',
  youtubeChannelId: env.PUBLIC_YOUTUBE_CHANNEL_ID || 'UCnLZTatuJT0-cLXxWIVGkjA',
  spotifyShowId: env.PUBLIC_SPOTIFY_SHOW_ID || '6WanSeNRaLxVmKKw8eVgXC',
  email: env.PUBLIC_CONTACT_EMAIL || '',
  links: {
    youtube: { href: 'https://www.youtube.com/@Michael33a', placeholder: false },
    podcast: { href: `https://open.spotify.com/show/${env.PUBLIC_SPOTIFY_SHOW_ID || '6WanSeNRaLxVmKKw8eVgXC'}`, placeholder: false },
    // placeholder: handles not supplied, these point at the platform roots until confirmed
    instagram: { href: 'https://www.instagram.com/', placeholder: true },
    tiktok: { href: 'https://www.tiktok.com/', placeholder: true },
    facebook: { href: 'https://www.facebook.com/', placeholder: true },
    merch: { href: 'https://theway.myspreadshop.se', placeholder: false },
    protocol: { href: 'https://theleap.co/creator/Michaelizeme', placeholder: false },
  },
  credits: [
    { file: 'Hero', author: 'Joshua Earle', source: 'https://unsplash.com/photos/Dwheufds6kQ' },
    { file: 'Story', author: 'Luke Pamer', source: 'https://unsplash.com/photos/oUhr-qMTJoc' },
  ],
};

export const followOrder = ['youtube', 'instagram', 'tiktok', 'podcast', 'facebook'] as const;

// Content guardrail: video titles matching this are hidden from the site (no claims to treat, cure or
// prevent a condition). Edit or loosen once Michael has reviewed the titles. Shorts are always excluded.
export const hideVideoTitles =
  /\b(cure[sd]?|treat(s|ment|ing)?|heal(s|ing)?|detox\w*|heavy metals?|mercury|psoriasis|shingles|eczema|relief|reverse[sd]?|medicat\w+|prescription|disease|cancer|diagnos\w+|leaky gut|histamine|parasite\w*|works almost too well)\b/i;
