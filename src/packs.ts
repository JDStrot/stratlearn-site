// Lottie Courses packs and learning paths, as live on learn.stratlearn.co (Dec 1, 2026: 309 courses, 31 packs).
// The lists come from src/data/course-packs-full-list.md (exported by the LMS project).
// To update: replace that .md, put any new sample files in public/samples/, run `npm run packs`,
// then place any new pack in a group below (new packs land in "More industries" by default).
// Wording rules: no "OSHA certified", "compliant" or "meets your legal requirement"; no Popflow or WashDrops; no "lake" region names.
import data from './data/course-packs.json';

export const COURSE_COUNT = '300+';

export interface Path { name: string; courses: string[] }
export interface Pack {
  slug: string;
  name: string;
  blurb: string;
  sample: { title: string; href: string; image?: string };
  paths: Path[];
}

export const packs: Pack[] = data as Pack[];
export const PACK_COUNT = packs.length;

// Page grouping (Jesse's brief): 8 big industry packs, the other industry packs, then cross-industry packs.
const BIG = [
  'workplace-essentials', 'safety-respect-and-people-skills', 'fitness-and-gyms', 'restaurant-and-food-service',
  'retail', 'employee-wellbeing', 'warehouse-and-delivery', 'hotels-and-hospitality',
];
const CROSS = ['state-and-city-training', 'mandated-reporter', 'yearly-refreshers', 'shift-leads-and-managers'];

const bySlug = (s: string) => {
  const p = packs.find((x) => x.slug === s);
  if (!p) throw new Error(`Unknown pack ${s}: check src/packs.ts against src/data/course-packs.json`);
  return p;
};

export const packGroups = [
  { id: 'main-packs', title: 'Main industry packs', blurb: 'Our biggest packs, with a learning path for every role.', packs: BIG.map(bySlug) },
  { id: 'more-industries', title: 'More industries', blurb: 'Each pack has a crew path, a leads path and add-ons a manager can switch on.', packs: packs.filter((p) => !BIG.includes(p.slug) && !CROSS.includes(p.slug)) },
  { id: 'any-team', title: 'For any team', blurb: 'Packs you can add to any industry: state training, mandated reporting, yearly refreshers and leadership.', packs: CROSS.map(bySlug) },
];

// Course art shown on a few pack tiles (only where we have it).
const art: Record<string, string> = {
  'workplace-essentials': '/lottie/course-art-slips-trips-falls.jpg',
  'safety-respect-and-people-skills': '/lottie/course-art-active-listening.jpg',
  'fitness-and-gyms': '/lottie/course-art-anatomy-basics-trainers.jpg',
  retail: '/lottie/course-art-customer-service-basics.jpg',
};
for (const p of packs) if (art[p.slug]) p.sample.image = art[p.slug];

/** Unique courses in a pack (some courses sit in more than one path). */
export const packCourseCount = (p: Pack) => new Set(p.paths.flatMap((x) => x.courses)).size;
export const packBySlug = bySlug;
export const isAddOn = (path: Path) => /add-ons$/i.test(path.name);
