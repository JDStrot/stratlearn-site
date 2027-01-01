// Lottie's Lake content, from Jesse's website-copy.md (sections 2 to 4).
// Updated to Jesse's Dec 1, 2026 brief: the platform is live at learn.stratlearn.co.
// Say "built around the training topics OSHA and many states require".
// Don't add "OSHA certified", "compliant" or "meets legal requirements".
// Don't mention SCORM export, self-serve checkout, Google or Apple sign-in, or the video series (not built).

const IMG = '/lottie/';

// Links used across the Lottie's Lake pages.
export const LINKS = {
  login: 'https://learn.stratlearn.co',
  help: 'https://learn.stratlearn.co/help',
  freeCourse: '/preview',
  packs: '/courses/packs',
  call: 'https://calendly.com/jesse-stratlearn/30min',
};

// The main next step on /courses, the packs and gym pages, and the homepage Lottie section.
// Dec 1, 2026 (full library): the free sample courses are the main offer. No pilot or free trial.
export const mainCta = { label: 'Try a free course', href: LINKS.packs, external: false };
export const secondCta = { label: 'Book a call', href: LINKS.call, external: true };

export const lottieIntro = {
  eyebrow: 'Lottie\'s Lake · Frontline training courses',
  headline: 'Training your crew will actually finish.',
  subhead:
    'Short, game-style courses in English and Spanish, built for frontline teams on their phones. Five to eight minutes, real situations, and a pearl at the end. Try one free from your industry, no sign-up needed.',
  image: { src: IMG + 'phone-1-title-screen.jpg', alt: 'Phone showing the start screen of the course Find Your Leadership Style' },
};

export const proof = [
  { big: '300+', small: 'courses' },
  { big: '2', small: 'languages in every course (EN | ES)' },
  { big: '5–8 min', small: 'per course' },
  { big: '31', small: 'packs with role-based paths' },
];

export const lottie = { src: IMG + 'lottie-pearl.png', alt: 'Lottie the pink axolotl holding a pearl badge' };

export const meetLottie = {
  eyebrow: 'Meet your guide',
  headline: 'Meet Lottie. She never stops growing.',
  body: "Lottie is an axolotl, and axolotls never stop growing. That's the idea behind every course. She and six pond friends coach your crew, one short lesson at a time.",
};

export const friends = [
  { name: 'Cruz', kind: 'the crayfish', src: IMG + 'friend-cruz.png' },
  { name: 'Remy', kind: 'the frog', src: IMG + 'friend-remy.png' },
  { name: 'Shelby', kind: 'the snail', src: IMG + 'friend-shelby.png' },
  { name: 'Dash', kind: 'the dragonfly', src: IMG + 'friend-dash.png' },
  { name: 'Moss', kind: 'the baby turtle', src: IMG + 'friend-moss.png' },
  { name: 'Sol', kind: 'the sunfish', src: IMG + 'friend-sol.png' },
];

// Three free samples shown on /courses. The rest are on the packs page.
export const courses = [
  { slug: 'find-your-leadership-style', category: 'Leadership', title: 'Find Your Leadership Style', time: '6 min', href: LINKS.freeCourse,
    synopsis: 'Find your go-to and stretch styles with a quick style finder built from real shift moments.' },
  { slug: 'slips-trips-falls', category: 'Workplace safety', title: 'Slips, Trips and Falls', time: '6 min', href: '/samples/slips-trips-falls',
    synopsis: 'Spot the spills, cords and clutter that trip people up, and fix them before someone gets hurt.' },
  { slug: 'customer-service-basics', category: 'Customer service', title: 'Customer Service Basics', time: '6 min', href: '/samples/customer-service-basics',
    synopsis: 'Greet people well, fix small problems fast, and leave every customer glad they came in.' },
].map((c: { slug: string; category: string; title: string; time: string; synopsis: string; href: string }) => ({ ...c, image: { src: `${IMG}course-art-${c.slug}.jpg`, alt: `${c.title} course artwork` } }));

// "How it works" on the homepage. Screenshots are real screens from learn.stratlearn.co and the courses.
export const howItWorks = {
  headline: 'How it works',
  steps: [
    {
      title: 'Workers sign in their way',
      body: 'Team code and PIN, a QR badge or an email link. No email address needed.',
      image: { src: '/platform/worker-sign-in.jpg', alt: 'The learn.stratlearn.co sign-in screen with PIN, QR badge and email options' },
    },
    {
      title: 'They take a short course',
      body: 'Quick taps, real shift moments and instant feedback, in English or Spanish.',
      image: { src: IMG + 'phone-3-instant-feedback.jpg', alt: 'A course question marked correct with +10 XP' },
    },
    {
      title: 'They earn a pearl',
      body: 'Finish and Lottie hands over a pearl, golden for a perfect score, plus a certificate.',
      image: { src: IMG + 'lottie-golden-pearl.png', alt: 'Lottie holding a golden pearl' },
      character: true,
    },
  ],
  manager: { title: 'You see who is done.', body: "Assign training by role, see who's finished and who's late, and let reminders go out on their own." },
};

// "For managers" on /courses.
export const managerTools = {
  headline: 'Everything you need to run it.',
  items: [
    { title: 'Assign and track', body: "Give each role its own path, see who's done, and export completion reports." },
    { title: 'Retraining clocks', body: 'Courses can repeat on their own schedule, set by state, like yearly workplace violence training in California.' },
    { title: 'Shared tablet mode', body: 'A crew without phones can take courses on one shared device.' },
    { title: 'Upload your policies', body: 'Add your own company documents next to the courses.' },
    { title: 'Ask a trainer', body: 'Workers can send a safety or HR question to a real trainer.' },
    { title: 'Help for workers', body: 'A simple page for signing in and finding courses.', href: LINKS.help, link: 'See worker help' },
  ],
};

export const faq = [
  { q: 'Do workers need an email?', a: 'No. They sign in with a team code and PIN, or a QR badge.' },
  { q: 'Is it in Spanish?', a: 'Yes. Every course, with one tap.' },
  { q: 'Can I cancel?', a: 'Yes, at the end of your term. You can try a free sample course from every pack first, no sign-up needed.' },
  { q: "Does it cover California's required training?", a: "It includes courses built around California workplace violence (SB 553) and harassment prevention topics. Check with your own advisor on what your business needs." },
  { q: 'Can workers use a shared tablet?', a: "Yes, there's a tablet mode." },
];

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
