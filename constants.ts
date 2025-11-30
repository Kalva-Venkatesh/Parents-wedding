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
    thumbnail: 'https://i.pinimg.com/736x/6e/16/36/6e163602167fff472926d4fe11a415d5.jpg', // Wedding specific placeholder
    ritual: RitualType.WEDDING,
    duration: 'Part 1'
  },
  {
    id: 'part2',
    title: 'Marriage part-2',
    description: 'The culmination of the ceremony. The Muhurtham, Mangalya Dharanam, and the blessings of the elders.',
    url: 'https://mega.nz/file/RR1SSZSb#4qjVo4a7_xQpcDQP7ePxXzUibLQUlKSI7ez87se-rPw',
    thumbnail: 'https://i.pinimg.com/736x/08/51/f4/0851f49432337f37864687e301565d30.jpg', // Wedding specific placeholder
    ritual: RitualType.WEDDING,
    duration: 'Part 2'
  }
];

export const APP_NAME = "Vivaha";
export const APP_TAGLINE = "Celebrating the Sacred Union";