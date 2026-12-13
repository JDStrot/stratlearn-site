// STRATLEARN Insights (blog). One entry per post; the body lives in src/insights/<slug>.astro.
// A post goes live on the first build on or after its date. Scheduled posts are hidden in
// production builds; set PUBLIC_SHOW_SCHEDULED=true (or run `astro dev`) to preview them.
//
// Content rules for every post (Jesse, Dec 2026):
// - Never write "OSHA certified", "compliant" or "meets legal requirements".
// - No SCORM, self-serve checkout, Google/Apple sign-in, video series, pilots or free trials.
// - No Popflow, WashDrops or Pilates Daddy.
// - Test prep: "Practice score estimates ... Not official scores." Speak to parents, never market to students.
// - Every number has a linked source. Vendor surveys are named as vendor research.

export type Audience = 'teams' | 'students';

export interface Source { label: string; href: string; note?: string }

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD, publish date
  updated?: string;
  audience: Audience;
  minutes: number;
  pillar?: boolean;
  hook: { stat: string; text: string; source: Source };
  jesse: string; // "Take it from Jesse" note, first person (Jesse to review)
  sources: Source[];
}

export const AUDIENCES: Record<Audience, { label: string; eyebrow: string }> = {
  teams: { label: 'Training for Teams', eyebrow: 'Frontline training' },
  students: { label: 'Studying for Students', eyebrow: 'SAT & ACT Prep' },
};

export const posts: Post[] = [
  {
    slug: 'course-library-vs-custom-vs-in-house',
    title: 'Course library, custom courses or build your own? How frontline teams should choose',
    description:
      'A side-by-side look at the three ways to train a frontline team: building courses in-house, paying for custom courses, or using a ready course library. What each costs in time and money, and when each one wins.',
    date: '2027-01-05',
    audience: 'teams',
    minutes: 8,
    pillar: true,
    hook: {
      stat: '$874',
      text: 'average training spend per learner at U.S. companies in 2025. Small companies spent the most: $1,091 per learner.',
      source: { label: 'Training magazine, 2025 Training Industry Report', href: 'https://trainingmag.com/2025-training-industry-report' },
    },
    jesse:
      "The fastest way to waste a training budget is to build from scratch what already exists, and the second fastest is to buy a library nobody finishes. I've spent my career designing training for people who don't sit at desks. My advice: buy the common topics, build what makes you different, and keep every course short enough to fit into the workday.",
    sources: [
      { label: 'Training magazine, 2025 Training Industry Report', href: 'https://trainingmag.com/2025-training-industry-report', note: 'U.S. organizations with 100+ employees, surveyed April to July 2025' },
      { label: 'Kahoot!, 360 Frontline Workers Report (Sept 30, 2026)', href: 'https://kahoot.com/blog/2026/09/30/report-more-than-half-of-frontline-workers-asked-to-perform-tasks-without-training/', note: 'Vendor survey of 4,000 frontline workers in the US and UK' },
      { label: 'TalentLMS, Deskless workers training research', href: 'https://www.talentlms.com/research/deskless-workers-training', note: 'Vendor survey of 600 deskless employees in the US, UK, Canada and Australia' },
    ],
  },
  {
    slug: 'sat-vs-act-2027',
    title: 'SAT vs ACT in 2027: which test fits your student?',
    description:
      'Both tests changed recently. A side-by-side guide for parents to the 2027 SAT and ACT: length, sections, pacing, score scales and spring test dates, plus a simple way to pick one.',
    date: '2027-01-07',
    audience: 'students',
    minutes: 7,
    pillar: true,
    hook: {
      stat: '1.95M',
      text: 'students in the class of 2026 took the SAT, and the average total score rose to 1045.',
      source: { label: 'Higher Ed Dive, on College Board class of 2026 results (Sept 30, 2026)', href: 'https://www.highereddive.com/news/sat-scores-are-up-across-the-board-for-class-of-2026/831811/' },
    },
    jesse:
      "Parents ask me which test is easier. Neither is. What matters is which one fits how your student thinks and works under time pressure, and you can only see that with a real practice test of each. Pick one, plan backward from a test date, and practice in short sessions most days rather than long ones on weekends.",
    sources: [
      { label: 'College Board, How long does the SAT take?', href: 'https://blog.collegeboard.org/how-long-does-the-sat-take' },
      { label: 'College Board, SAT dates and deadlines', href: 'https://satsuite.collegeboard.org/sat/dates-deadlines' },
      { label: 'ACT, Test enhancements', href: 'https://act.org/content/act/en/products-and-services/the-act/test-changes/enhancements.html' },
      { label: 'College Raptor, ACT test dates 2026–2027', href: 'https://www.collegeraptor.com/getting-in/articles/act-sat/upcoming-act-test-dates' },
      { label: 'Higher Ed Dive, SAT scores are up for the class of 2026', href: 'https://www.highereddive.com/news/sat-scores-are-up-across-the-board-for-class-of-2026/831811/' },
      { label: 'The College Investor, Colleges requiring SAT and ACT scores for 2027 (Oct 12, 2026)', href: 'https://thecollegeinvestor.com/77443/colleges-are-requiring-sat-and-act-scores-again-heres-the-full-list-for-2027/' },
    ],
  },
];

const showScheduled = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_SCHEDULED === 'true';
const today = new Date().toISOString().slice(0, 10);

/** Posts that are live in this build, newest first. */
export const livePosts = posts
  .filter((p) => showScheduled || p.date <= today)
  .sort((a, b) => b.date.localeCompare(a.date));

export const isScheduled = (p: Post) => p.date > today;

export const formatDate = (d: string) =>
  new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
