// Before/after photo pairs, one entry per story in i18n `transformations.stories` (same order).
// Square crops made from src/assets/raw-transformation (originals untouched).
// Only add a pair with the person's written permission.
import type { ImageMetadata } from 'astro';
import ear1Before from '../assets/transformations/ear-1-before.jpg';
import ear1After from '../assets/transformations/ear-1-after.jpg';
import ear2Before from '../assets/transformations/ear-2-before.jpg';
import ear2After from '../assets/transformations/ear-2-after.jpg';
import wristBefore from '../assets/transformations/wrist-before.jpg';
import wristAfter from '../assets/transformations/wrist-after.jpg';
import ankleBefore from '../assets/transformations/ankle-before.jpg';
import ankleAfter from '../assets/transformations/ankle-after.jpg';
import handsBefore from '../assets/transformations/hands-before.jpg';
import handsAfter from '../assets/transformations/hands-after.jpg';

export type BeforeAfter = { before: ImageMetadata; after: ImageMetadata };

// PLACEHOLDER MATCHING: story 1 = ear 2, story 2 = ear 1, story 3 = wrist + ankle. Confirm with Michael.
export const storyMedia: BeforeAfter[][] = [
  [{ before: ear2Before, after: ear2After }],
  [{ before: ear1Before, after: ear1After }],
  [{ before: wristBefore, after: wristAfter }, { before: ankleBefore, after: ankleAfter }],
];

// Carousel: every pair, in this order, then it loops back to the first.
export const carouselPairs: BeforeAfter[] = [
  ...storyMedia.flat(),
  { before: handsBefore, after: handsAfter },
];
