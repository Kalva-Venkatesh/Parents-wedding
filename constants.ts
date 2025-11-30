import { RitualType, Video } from './types';

// =====================================================================
// Video Data
// =====================================================================

export const WEDDING_VIDEOS: Video[] = [
  {
    id: 'part1',
    title: 'Marriage part-1',
    description: 'The beginning of the sacred union of Gopal & Venkatalakshmi. Witness the arrival, initial rituals, and the gathering of loved ones.',
    url: 'https://mega.nz/file/lM0GnaRL#glGm2FU614pcvhIx4jSFZG2UwCqqI9bm_n3CJ-0fvuE',
    thumbnail: 'https://images.unsplash.com/photo-1545232979-8bf68ee0523f?q=80&w=1000&auto=format&fit=crop', // Wedding specific placeholder
    ritual: RitualType.WEDDING,
    duration: 'Part 1'
  },
  {
    id: 'part2',
    title: 'Marriage part-2',
    description: 'The culmination of the ceremony. The Muhurtham, Mangalya Dharanam, and the blessings of the elders.',
    url: 'https://mega.nz/file/RR1SSZSb#4qjVo4a7_xQpcDQP7ePxXzUibLQUlKSI7ez87se-rPw',
    thumbnail: 'https://images.unsplash.com/photo-1605218427368-35b0f9c2d1bd?q=80&w=1000&auto=format&fit=crop', // Wedding specific placeholder
    ritual: RitualType.WEDDING,
    duration: 'Part 2'
  }
];

export const APP_NAME = "Vivaha";
export const APP_TAGLINE = "Celebrating the Sacred Union";