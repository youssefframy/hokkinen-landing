// Testimonials. Add ONLY real quotes with the person's written permission and reviewed wording.
// Health outcomes are a claims risk: keep to what the person experienced, no treat/cure/prevent language.
export type Testimonial = { quote: { en: string; sv: string }; name: string; context?: string };

export const testimonials: Testimonial[] = [
  // { quote: { en: '...', sv: '...' }, name: 'First name', context: 'City, month year' },
];

// QA-only samples: shown in dev or when PUBLIC_SHOW_PLACEHOLDERS=1. Never ships to production by default.
const samples: Testimonial[] = [
  { quote: { en: 'Placeholder testimonial. A real quote from a real person goes here.', sv: 'Platshållare. Ett riktigt citat från en riktig person kommer hit.' }, name: 'Placeholder name', context: 'City, month year' },
  { quote: { en: 'Placeholder testimonial. Short, specific, in their own words.', sv: 'Platshållare. Kort, konkret och med deras egna ord.' }, name: 'Placeholder name', context: 'City, month year' },
  { quote: { en: 'Placeholder testimonial. One more voice, so the layout can be judged.', sv: 'Platshållare. Ytterligare en röst, så att layouten kan bedömas.' }, name: 'Placeholder name', context: 'City, month year' },
];

export function getTestimonials(): Testimonial[] {
  if (testimonials.length) return testimonials;
  return import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_PLACEHOLDERS === '1' ? samples : [];
}
