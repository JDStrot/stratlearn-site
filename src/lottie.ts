// Lottie Courses content, from Jesse's website-copy.md (sections 2 to 4).
// Updated to Jesse's Dec 1, 2026 brief: the platform is live at learn.stratlearn.co.
// Say "built around the training topics OSHA and many states require".
// Don't add "OSHA certified", "compliant" or "meets legal requirements".
// Don't mention SCORM export, self-serve checkout, Google or Apple sign-in, or the video series (not built).

const IMG = '/lottie/';

// Links used across the Lottie Courses pages.
export const LINKS = {
  login: 'https://learn.stratlearn.co',
  help: 'https://learn.stratlearn.co/help',
  freeCourse: '/preview',
  packs: '/courses/packs',
  call: 'https://calendly.com/jesse-stratlearn/30min',
};

// The main next step on /courses, the packs and gym pages, and the homepage Lottie section.
// Dec 1, 2026 (full library): the free sample courses are the main offer. No pilot or free trial.
export const mainCta = { label: 'Try a free course from your industry', href: LINKS.packs, external: false };
export const secondCta = { label: 'Book a call', href: LINKS.call, external: true };

export const lottieIntro = {
  eyebrow: 'Lottie Courses by STRATLEARN',
  headline: 'Training your crew will actually finish.',
  subhead:
    'Short, game-style courses in English and Spanish, built for frontline teams on their phones. Five to eight minutes, real situations, and a pearl at the end.',
  image: { src: IMG + 'phone-1-title-screen.jpg', alt: 'Phone showing the start screen of the course Find Your Leadership Style' },
};

export const proof = [
  { big: '300+', small: 'courses' },
  { big: '2', small: 'languages in every course (EN | ES)' },
  { big: '5–8 min', small: 'per course' },
  { big: '31', small: 'packs with role-based paths' },
];

export const features = [
  {
    title: 'Feels like a game, teaches like a trainer.',
    body: "Every course is a run of quick taps, checks and mini-games with instant feedback. People stay with it because it's fun, and it sticks because they practice.",
    image: { src: IMG + 'phone-3-instant-feedback.jpg', alt: 'Phone showing a quiz answer marked correct with +10 XP' },
    kind: 'phone',
  },
  {
    title: 'English and Spanish, one tap apart.',
    body: 'Every course has an EN | ES switch built in. No separate versions to manage.',
    image: { src: IMG + 'phone-5-spanish.jpg', alt: 'Phone showing the same course in Spanish' },
    kind: 'phone',
  },
  {
    title: 'Made for the people who keep things running.',
    body: 'Frontline and entry-level crews are the heart of every shift. Each lesson is phone-first, easy to read, and quick enough to learn and get right back to work. Real shift moments, plain words, no lectures.',
    image: { src: IMG + 'phone-2-lesson-map.jpg', alt: 'Phone showing a course map of short lessons with Lottie the axolotl' },
    kind: 'phone',
  },
  {
    title: 'Pearls, badges and a real certificate.',
    body: "Finish a course and Lottie hands over a pearl. Ace it and it's golden. Every course also gives a certificate with a verify link, and badges can be shared.",
    image: { src: IMG + 'lottie-golden-pearl.png', alt: 'Lottie with star eyes holding a golden pearl' },
    kind: 'character',
  },
];

export const lottie = { src: IMG + 'lottie-pearl.png', alt: 'Lottie the pink axolotl holding a pearl badge' };

export const meetLottie = {
  eyebrow: 'Meet your guide',
  headline: 'Meet Lottie. She never stops growing.',
  body: [
    "Lottie is an axolotl, and axolotls never stop growing. They can even regrow what they lose.",
    "That's the idea behind every course. Learning isn't a box you check once. Lottie coaches your crew through every lesson, so they keep growing too, one short course at a time.",
    'Six pond friends help out along the way.',
  ],
};

export const friends = [
  { name: 'Cruz', kind: 'the crayfish', src: IMG + 'friend-cruz.png' },
  { name: 'Remy', kind: 'the frog', src: IMG + 'friend-remy.png' },
  { name: 'Shelby', kind: 'the snail', src: IMG + 'friend-shelby.png' },
  { name: 'Dash', kind: 'the dragonfly', src: IMG + 'friend-dash.png' },
  { name: 'Moss', kind: 'the baby turtle', src: IMG + 'friend-moss.png' },
  { name: 'Sol', kind: 'the sunfish', src: IMG + 'friend-sol.png' },
];

export const freePreview = {
  headline: 'Try a free course: Find Your Leadership Style',
  body: 'Six quick rounds built from real shift moments. Find your go-to style and your stretch style, then see the five styles every great lead can use. About 6 minutes, no sign-up, in English or Spanish.',
  image: { src: IMG + 'course-art-find-your-leadership-style.jpg', alt: 'Find Your Leadership Style course artwork' },
};

export const previewShots = [
  { src: IMG + 'phone-1-title-screen.jpg', alt: 'Phone showing the start screen of the course Find Your Leadership Style' },
  { src: IMG + 'phone-4-flip-cards.jpg', alt: 'Phone showing flip cards for five leadership styles' },
];

export const courses = [
  { slug: 'find-your-leadership-style', category: 'Leadership', title: 'Find Your Leadership Style', time: '6 min', free: true,
    synopsis: 'Find your go-to and stretch styles with a quick style finder built from real shift moments.' },
  { slug: 'active-listening', category: 'People skills', title: 'Active Listening', time: '7 min', sample: '/samples/active-listening',
    synopsis: 'Most of us listen just long enough to answer. Learn to really hear customers, coworkers and your manager.' },
  { slug: 'slips-trips-falls', category: 'Workplace safety', title: 'Slips, Trips and Falls', time: '6 min', sample: '/samples/slips-trips-falls',
    synopsis: 'Spot the spills, cords and clutter that trip people up, and fix them before someone gets hurt.' },
  { slug: 'customer-service-basics', category: 'Customer service', title: 'Customer Service Basics', time: '6 min', sample: '/samples/customer-service-basics',
    synopsis: 'Greet people well, fix small problems fast, and leave every customer glad they came in.' },
  { slug: 'fire-safety', category: 'Workplace safety', title: 'Fire Safety', time: '7 min',
    synopsis: 'How fires start, how to stop them, how to use an extinguisher, and when to just get out.' },
  { slug: 'anatomy-basics-trainers', category: 'Fitness pros', title: 'Anatomy Basics for Trainers', time: '7 min',
    synopsis: 'The big muscle groups, how joints move and why the spine curves, so trainers coach smarter and safer.' },
].map((c: { slug: string; category: string; title: string; time: string; synopsis: string; free?: boolean; sample?: string }) => ({ ...c, image: { src: `${IMG}course-art-${c.slug}.jpg`, alt: `${c.title} course artwork` } }));

export const packsIntro = {
  headline: 'A ready-made path for every role.',
  body: 'Courses come in packs. Each pack has learning paths by role, so a new trainer, cook or cashier gets the right courses in the right order. Managers assign a pack or a path by role in a few taps.',
  note: 'Every pack has a free sample course, no sign-up needed. Courses are built around the training topics OSHA and many states require.',
};

// "How it works" on /courses. Screenshots are real screens from learn.stratlearn.co and the courses.
export const howItWorks = {
  headline: 'How it works',
  sub: 'The STRATLEARN learning platform is live at learn.stratlearn.co. Here is what your team gets.',
  steps: [
    {
      title: 'Workers sign in their way',
      body: 'Team code, name and PIN, a QR badge, or an email link. No email address needed.',
      image: { src: '/platform/worker-sign-in.jpg', alt: 'The learn.stratlearn.co sign-in screen with PIN, QR badge and email options' },
    },
    {
      title: 'They take a 5-minute course',
      body: 'Quick taps, real shift moments and instant feedback. English or Spanish, one tap apart.',
      image: { src: IMG + 'phone-3-instant-feedback.jpg', alt: 'A course question marked correct with +10 XP' },
    },
    {
      title: 'They earn a pearl',
      body: 'Every finished course gives a pearl badge, golden for a perfect score, and a certificate with a verify link.',
      image: { src: IMG + 'lottie-golden-pearl.png', alt: 'Lottie holding a golden pearl' },
      character: true,
    },
    {
      title: 'You see who is done',
      body: "Assign packs and paths by role. See who's done and who's late, send automatic reminders, and export completion reports.",
      // TODO: swap for a real manager dashboard screenshot (needs a demo team; no real worker names).
      image: { src: '/platform/manager-console.jpg', alt: 'The manager console sign-in page on learn.stratlearn.co' },
      wide: true,
    },
  ],
  more: [
    { title: 'Shared tablet mode', body: 'A crew without phones can take courses on one shared device.' },
    { title: 'Retraining clocks', body: 'Each course can repeat on its own schedule, set by state. For example, yearly workplace violence training in California.' },
    { title: 'Ask a trainer', body: 'Workers can send a safety or HR question to a real trainer.' },
    { title: 'Upload your policies', body: 'Managers can add their own company documents.' },
    { title: 'Shareable badges', body: 'Workers can share their pearls. Certificates have a link anyone can use to check them.' },
    { title: 'Help when they need it', body: 'Workers get a simple help page for signing in and finding courses.', href: 'https://learn.stratlearn.co/help', link: 'Worker help' },
  ],
};

export const faq = [
  { q: 'Do workers need an email?', a: 'No. They sign in with a team code and PIN, or a QR badge.' },
  { q: 'Is it in Spanish?', a: 'Yes. Every course, with one tap.' },
  { q: 'Can I cancel?', a: 'Yes, at the end of your term. You can try a free sample course from every pack first, no sign-up needed.' },
  { q: "Does it cover California's required training?", a: "It includes courses built around California workplace violence (SB 553) and harassment prevention topics. Check with your own advisor on what your business needs." },
  { q: 'Can workers use a shared tablet?', a: "Yes, there's a tablet mode." },
];

export const closing = { headline: 'See it for yourself in six minutes.' };

// Pricing. Annual billing only (Jesse, Dec 2, 2026). Founding prices are negotiated privately, never listed here.
// Dec 13, 2026 (Jesse): path-based plans. Every plan = Core (compliance, safety, leadership) + 1 industry path.
// No plan sells the full library. Small Team $890 up to 30 workers; Standard $29/worker for 31+; extra path $8/worker.
export const pricing = {
  eyebrow: 'Pricing',
  headline: 'Pick your path. Simple pricing.',
  sub: 'Every plan includes the Core courses for compliance, safety and leadership, plus one industry path: a full course pack, like Fitness and Gyms or Restaurants. Every course comes in English and Spanish, with pearl badges and certificates. Seats are reusable: when someone leaves, their seat moves to the new hire.',
  billingNote: 'All plans are billed yearly.',
  lead: {
    name: 'Small Team', note: 'For small businesses, up to 30 workers',
    price: '$890', unit: 'per year, flat',
    items: ['Core courses: compliance, safety and leadership', 'One industry path of your choice', 'One flat price, no seat counting', 'Great for a single gym, café or shop'],
  },
  plans: [
    {
      name: 'Standard', price: '$29', unit: 'per worker per year', note: 'For 31 workers or more',
      items: ['Core courses: compliance, safety and leadership', 'One industry path of your choice', 'Manager dashboard, reports and reminders', 'Upload your own policies'],
    },
    {
      name: 'Extra paths', price: '$8', unit: 'per worker per year, per path', note: 'For mixed teams, like a gym with a café',
      items: ['Add another industry path to any plan', 'Role-based learning paths inside each one', 'Assign each path to the right team'],
    },
    {
      name: 'Enterprise', price: 'From $5,000', unit: 'per year', note: '250+ workers',
      items: ['Everything in Standard', 'Fully custom training, built to your brand guidelines', 'Multi-year terms'],
    },
  ],
  extras: ['SCORM add-on: play the courses inside your own HR system or LMS. Same plan prices, plus a one-time $500 setup.'] as string[],
};
