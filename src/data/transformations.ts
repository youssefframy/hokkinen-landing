// Before/after photo pairs, one entry per story in i18n `transformations.stories` (same order).
// Square 1000px crops made from src/assets/raw-transformation (originals untouched).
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
import legsBefore from '../assets/transformations/legs-before.jpg';
import legsAfter from '../assets/transformations/legs-after.jpg';
import handsBefore from '../assets/transformations/hands-before.jpg';
import handsAfter from '../assets/transformations/hands-after.jpg';

export type BeforeAfter = { before: ImageMetadata; after: ImageMetadata };

// Story order matches i18n `transformations.stories`: 1 = 60 days, 2 = 10 days (both ear pairs), 3 = child (wrist + ankle).
// Matching confirmed by Michael: all ear pictures belong to the 10-day story; the 60-day story has its own photos.
export const storyMedia: BeforeAfter[][] = [
  [{ before: legsBefore, after: legsAfter }],
  [{ before: ear1Before, after: ear1After }, { before: ear2Before, after: ear2After }],
  [{ before: wristBefore, after: wristAfter }, { before: ankleBefore, after: ankleAfter }],
];

// Carousel: every pair, in this order, then it loops back to the first.
export const carouselPairs: BeforeAfter[] = [
  ...storyMedia.flat(),
  { before: handsBefore, after: handsAfter },
];
