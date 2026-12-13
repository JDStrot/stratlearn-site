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
  art: string; // alt text for the Lottie hero art at public/insights/<slug>.jpg (drawn by scripts/insights-art.cjs)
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
    date: '2026-12-15',
    audience: 'teams',
    minutes: 8,
    pillar: true,
    hook: {
      stat: '$874',
      text: 'average training spend per learner at U.S. companies in 2025. Small companies spent the most: $1,091 per learner.',
      source: { label: 'Training magazine, 2025 Training Industry Report', href: 'https://trainingmag.com/2025-training-industry-report' },
    },
    art: 'Lottie the axolotl thinking beside three Lottie course cards, one marked with a check',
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
    date: '2026-12-15',
    audience: 'students',
    minutes: 7,
    pillar: true,
    hook: {
      stat: '1.95M',
      text: 'students in the class of 2026 took the SAT, and the average total score rose to 1045.',
      source: { label: 'Higher Ed Dive, on College Board class of 2026 results (Sept 30, 2026)', href: 'https://www.highereddive.com/news/sat-scores-are-up-across-the-board-for-class-of-2026/831811/' },
    },
    art: 'Lottie the axolotl wondering between an SAT card and an ACT card',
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
  {
    slug: 'frontline-training-gap',
    title: '58% of frontline workers are asked to do tasks they were never trained for',
    description: 'New 2026 research shows how often frontline workers are thrown in without training, what it costs in mistakes and rework, and three ways to close the gap in your first week.',
    date: '2026-12-22',
    audience: 'teams',
    minutes: 6,
    hook: { stat: '58%', text: 'of frontline workers have been asked to carry out a task without the relevant training.', source: { label: 'Kahoot! survey of 4,000 US and UK frontline workers, Sept 2026', href: 'https://kahoot.com/blog/2026/09/30/report-more-than-half-of-frontline-workers-asked-to-perform-tasks-without-training/' } },
    art: 'Lottie the axolotl beside a week-one training checklist with two items checked',
    jesse: "Nobody sets out to skip training. It gets skipped because the course isn't ready when the new hire is. The fix is boring and it works: decide what every role needs in week one, have it ready before day one, and make it short enough to finish during the shift you scheduled for it.",
    sources: [{ label: 'Kahoot!, 360 Frontline Workers Report (Sept 30, 2026)', href: 'https://kahoot.com/blog/2026/09/30/report-more-than-half-of-frontline-workers-asked-to-perform-tasks-without-training/', note: 'Vendor survey of 4,000 frontline workers in the US and UK' }, { label: 'Axonify, 2026 Frontline Enablement Report', href: 'https://axonify.com/frontline-enablement-report/', note: 'Vendor survey of 1,594 frontline employees, managers and corporate leaders' }],
  },
  {
    slug: 'spring-2027-sat-act-dates',
    title: 'Spring 2027 SAT and ACT dates every parent should save',
    description: 'Every spring and early summer 2027 SAT and ACT test date, with registration and late deadlines, in one calendar. Plus how far ahead to start practicing.',
    date: '2026-12-22',
    audience: 'students',
    minutes: 4,
    hook: { stat: 'Jan 22', text: 'is the regular registration deadline for the February 27 ACT, the first national test date of spring 2027.', source: { label: 'College Raptor, ACT test dates 2026–2027', href: 'https://www.collegeraptor.com/getting-in/articles/act-sat/upcoming-act-test-dates' } },
    art: 'Lottie the axolotl waving beside a spring 2027 calendar with SAT and ACT dates circled',
    jesse: "The most common prep mistake I see is picking a test date last. Pick the date first, put the registration deadline on the family calendar, and count back the weeks. Then the plan builds itself.",
    sources: [{ label: 'College Board, SAT dates and deadlines', href: 'https://satsuite.collegeboard.org/sat/dates-deadlines' }, { label: 'College Raptor, ACT test dates 2026–2027', href: 'https://www.collegeraptor.com/getting-in/articles/act-sat/upcoming-act-test-dates', note: 'Confirm on act.org before registering' }],
  },
  {
    slug: 'frontline-turnover-cost',
    title: 'What frontline turnover really costs, and the training math',
    description: 'Gallup puts the cost of replacing a frontline employee at about 40% of their salary. Here is how to estimate your own number, and why training is one of the cheapest ways to bring it down.',
    date: '2026-12-29',
    audience: 'teams',
    minutes: 6,
    hook: { stat: '40%', text: 'of annual salary: Gallup\'s estimate of what it costs to replace one frontline employee.', source: { label: 'Gallup', href: 'https://www.gallup.com/workplace/646538/employee-turnover-costs-replaceable.aspx' } },
    art: 'Lottie the axolotl smiling with her pond friends and a heart',
    jesse: "When a business tells me training is too expensive, I ask what last year's turnover cost. Nobody has that number handy, and it's always bigger than the training budget. Training won't stop every resignation, but it's one of the few levers you control on day one.",
    sources: [{ label: 'Gallup, The cost of employee turnover (updated Feb 16, 2026)', href: 'https://www.gallup.com/workplace/646538/employee-turnover-costs-replaceable.aspx' }, { label: 'Kahoot!, 360 Frontline Workers Report (Sept 30, 2026)', href: 'https://kahoot.com/blog/2026/09/30/report-more-than-half-of-frontline-workers-asked-to-perform-tasks-without-training/', note: 'Vendor survey of 4,000 frontline workers in the US and UK' }],
  },
  {
    slug: 'test-optional-is-not-test-blind',
    title: "Test-optional isn't test-blind: 72 colleges now require scores",
    description: 'More colleges are asking for SAT or ACT scores again. What test-optional really means for the class of 2027 and 2028, and how to decide whether your student should test.',
    date: '2026-12-29',
    audience: 'students',
    minutes: 5,
    hook: { stat: '72', text: 'colleges and university systems required SAT or ACT scores in some form for fall 2027 entry, as of October 2026.', source: { label: 'The College Investor (Oct 12, 2026)', href: 'https://thecollegeinvestor.com/77443/colleges-are-requiring-sat-and-act-scores-again-heres-the-full-list-for-2027/' } },
    art: 'Lottie the axolotl in a graduation cap beside a college building',
    jesse: "Optional doesn't mean ignored. A score is one more way for your student to show what they can do, and with a good plan the prep is a few months of short sessions, not a lost year. Test first, then decide whether to send it.",
    sources: [{ label: 'The College Investor, Colleges requiring SAT and ACT scores for 2027 (Oct 12, 2026)', href: 'https://thecollegeinvestor.com/77443/colleges-are-requiring-sat-and-act-scores-again-heres-the-full-list-for-2027/' }, { label: 'Higher Ed Dive, SAT scores are up for the class of 2026 (Sept 30, 2026)', href: 'https://www.highereddive.com/news/sat-scores-are-up-across-the-board-for-class-of-2026/831811/' }],
  },
  {
    slug: 'phone-first-microlearning',
    title: 'Phone-first microlearning: what deskless teams say they want',
    description: '80% of deskless workers prefer short, regular training. Nearly half would rather train on a phone, but only 6% do. How to close that gap without pulling people off the floor.',
    date: '2027-01-05',
    audience: 'teams',
    minutes: 5,
    hook: { stat: '6%', text: 'of deskless workers get most of their training on a phone or tablet, though 46% say they prefer one.', source: { label: 'TalentLMS deskless workers research', href: 'https://www.talentlms.com/research/deskless-workers-training' } },
    art: 'Lottie the axolotl celebrating beside a phone showing a short Lottie course',
    jesse: "Short isn't a shortcut. A five-minute course with one clear skill and a quick practice round beats an hour-long module nobody remembers. Schedule it during paid time, keep it on the device people already carry, and let them get back to work.",
    sources: [{ label: 'TalentLMS, Deskless workers training research', href: 'https://www.talentlms.com/research/deskless-workers-training', note: 'Vendor survey of 600 deskless employees in the US, UK, Canada and Australia' }],
  },
  {
    slug: 'how-the-digital-sat-adapts',
    title: 'How the digital SAT adapts, and why practice format matters',
    description: 'The SAT is digital and adaptive: how the two-module format works, how the time breaks down, and how to practice so test day feels familiar.',
    date: '2027-01-05',
    audience: 'students',
    minutes: 5,
    hook: { stat: '2h 14m', text: 'is the length of the digital SAT, in two sections of two modules each. The second module of each section adapts to how the first went.', source: { label: 'College Board', href: 'https://blog.collegeboard.org/how-long-does-the-sat-take' } },
    art: 'Lottie the axolotl beside a tablet showing SAT module 1 leading to module 2',
    jesse: "Students lose points to surprise. If the first time your student sees a harder second module is on test day, it can feel like something went wrong when it actually went right. Practice in the real format, under real timing, and test day becomes just another practice run.",
    sources: [{ label: 'College Board, How long does the SAT take?', href: 'https://blog.collegeboard.org/how-long-does-the-sat-take' }, { label: 'College Board, SAT dates and deadlines', href: 'https://satsuite.collegeboard.org/sat/dates-deadlines' }],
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
