// Lottie Courses packs and learning paths, as live on learn.stratlearn.co (Dec 1, 2026: 126 courses, 5 packs).
// To add a pack: add an entry to `packs` (and a sample course file in public/samples/).
// To add a path: add { name, courses } to that pack's `paths`. Counts are worked out from the lists.
// Wording rules: no "OSHA certified", "compliant" or "meets your legal requirement"; no Popflow or WashDrops; no "lake" region names.

export const COURSE_COUNT = '125+';

export interface Path { name: string; courses: string[] }
export interface Pack {
  slug: string;
  name: string;
  blurb: string;
  sample: { title: string; href: string; image?: string };
  paths: Path[];
}

const shiftLeads: Path = {
  name: 'Shift leads and managers',
  courses: [
    'Leading Your Friends', 'Running a Great Shift', 'Setting Clear Expectations', 'Training Someone on the Job',
    'Giving Feedback That Lands', 'Recognizing Good Work', 'Delegating Without Dumping',
    'Accountability Talks: Lateness, No-Shows and Slipping Work', 'Running a 5-Minute Safety Huddle', 'Handling an Injury Report',
  ],
};

export const packs: Pack[] = [
  {
    slug: 'workplace-essentials',
    name: 'Workplace Essentials',
    blurb: 'Harassment, workplace violence, core OSHA safety, conduct and cyber. For every team.',
    sample: { title: 'Slips, Trips and Falls', href: '/samples/slips-trips-falls', image: '/lottie/course-art-slips-trips-falls.jpg' },
    paths: [
      {
        name: 'Core',
        courses: [
          'Harassment Prevention', 'California Harassment Prevention for Employees', 'California Harassment Prevention for Supervisors',
          'New York Harassment Prevention', 'New York City Harassment Prevention', 'Illinois Harassment Prevention',
          'Connecticut Harassment Prevention', 'Harassment Prevention Yearly Refresher', 'Workplace Violence and De-escalation',
          'California Workplace Violence Prevention', 'New York Retail Workplace Violence Prevention', 'Your Safety Rights and OSHA',
          'Hazard Communication', 'Emergency Action Plans', 'Fire Safety', 'Slips, Trips and Falls', 'Safe Lifting and Ergonomics',
          'Personal Protective Equipment', 'Bloodborne Pathogens', 'Code of Conduct and Ethics', 'Cybersecurity and Phishing',
          'Data Privacy Basics',
        ],
      },
    ],
  },
  {
    slug: 'safety-respect-people-skills',
    name: 'Safety, Respect and People Skills',
    blurb: 'More safety topics, respect and HR basics, and everyday people skills. Pick a path, or a few courses, for any team.',
    sample: { title: 'Active Listening', href: '/samples/active-listening', image: '/lottie/course-art-active-listening.jpg' },
    paths: [
      {
        name: 'Safety',
        courses: [
          'Electrical Safety', 'Lockout/Tagout', 'Heat Illness Prevention', 'First Aid and CPR Awareness', 'Ladder Safety',
          'Hearing Conservation', 'Respiratory Protection', 'Walking-Working Surfaces and Fall Protection',
          'Forklift and Powered Truck Safety', 'Spill Response and Cleanup', 'Hand and Power Tools', 'Office and Computer Ergonomics',
          'Severe Weather and Natural Disasters', 'Working Alone Safely', 'Active Shooter Response', 'Infection Prevention and Hand Hygiene',
        ],
      },
      {
        name: 'Respect and HR',
        courses: [
          'Unconscious Bias and Fair Treatment', 'Words Matter: Inclusive Language', 'Disability Etiquette and Accessibility',
          'Respecting Religion and Beliefs at Work', 'Workplace Bullying', 'Bystander Intervention', 'Digital Harassment and Remote Respect',
          'Mental Health: Taking Care of You', 'Stress and Anxiety: Quick Coping Tools', 'Passwords and Multi-Factor Authentication',
          'Social Engineering and Tailgating', 'Deepfake and Voice Clone Scams', 'New Hire Orientation',
          'Drugs, Alcohol and Fentanyl at Work', 'Retaliation and Speaking Up', 'Reasonable Accommodations',
        ],
      },
      {
        name: 'People skills',
        courses: [
          'Active Listening', 'Working Out a Conflict With a Coworker', 'Time Management and Showing Up Ready', 'Teamwork on a Busy Shift',
          'Solving Problems on the Spot', 'Writing Clear Texts and Emails at Work', 'Taking Feedback', 'Owning a Mistake',
          'Calling Out and Showing Up', 'Talking to Your Boss', 'Your First Job, Decoded', 'Burnout and Bad Days',
        ],
      },
    ],
  },
  {
    slug: 'fitness-and-gyms',
    name: 'Fitness and Gyms',
    blurb: 'Role paths for trainers, front desk and facility staff, plus shift leads.',
    sample: { title: 'Screening New Clients', href: '/samples/screening-new-clients', image: '/lottie/course-art-anatomy-basics-trainers.jpg' },
    paths: [
      {
        name: 'Trainers',
        courses: [
          'Screening New Clients', 'Anatomy Basics for Trainers', 'Coaching Beginners and Members with Disabilities',
          'Preventing Client Injuries', 'Emergency Response for Fitness Pros', 'Spotting Overtraining and Rhabdo',
          'Concussion and Head Injury Response', 'Scope of Practice for Fitness Pros', 'Hands-On Cues and Touch Consent',
          'Inclusive Coaching for Every Body', 'Professional Boundaries for Fitness Pros', 'Body-Positive Talk at the Gym',
          'Eating Disorder Warning Signs and How to Refer', 'Training Older Adults', 'Training Pregnant and Postpartum Clients',
          'Social Media Do’s and Don’ts for Trainers', 'Building Your Client Base as a Personal Trainer',
        ],
      },
      {
        name: 'Anatomy',
        courses: [
          'Anatomy Basics for Trainers', 'Lower Body Anatomy', 'Upper Body and Shoulder Anatomy', 'Core and Spine',
          'Joints and Movement', 'Posture and Muscle Balance', 'Heart and Lungs During Exercise',
        ],
      },
      {
        name: 'Group classes',
        courses: ['Cueing and Class Design', 'Teaching to the Beat', 'Music Licensing Basics for Fitness Classes'],
      },
      {
        name: 'Front desk',
        courses: [
          'Gym Tours, Trials and First Visits', 'Membership Sales Without the Pressure', 'Handling Cancellations and Freezes',
          'Billing Disputes and Refunds', 'Keeping New Members Past 90 Days', 'Body-Positive Talk at the Gym',
          'Customer Service Basics', 'When a Customer Goes Off', 'Card Payment Safety',
        ],
      },
      {
        name: 'Facility safety',
        courses: [
          'Gym Equipment and Floor Safety', 'Equipment Checks and Repair Reports', 'Pool, Hot Tub and Sauna Safety',
          'Locker Room Privacy and Phone Rules', 'Kids’ Club and Child Watch Safety', 'Opening and Closing the Gym Alone',
          'Gym Cleaning and Sanitation',
        ],
      },
      shiftLeads,
    ],
  },
  {
    slug: 'restaurant-and-food-service',
    name: 'Restaurant and Food Service',
    blurb: 'Food safety, kitchen safety, alcohol service and pay basics for crews, plus shift leads.',
    sample: { title: 'Food Safety and Allergens', href: '/samples/food-safety-allergens' },
    paths: [
      {
        name: 'Crew',
        courses: [
          'Food Safety and Allergens', 'Handwashing, Gloves and Working Sick', 'Food Allergy Orders', 'Kitchen Knife and Burn Safety',
          'Slips, Trips and Falls', 'Cleaning and Chemical Safety', 'Fire Safety', 'Checking IDs and Serving Alcohol Responsibly',
          'When a Customer Goes Off', 'Wage and Hour Basics',
        ],
      },
      { name: 'Illinois add-on', courses: ['Illinois Harassment Prevention for Restaurants and Bars'] },
      shiftLeads,
    ],
  },
  {
    slug: 'retail',
    name: 'Retail',
    blurb: 'Customer service, theft and payment safety, and store safety, plus shift leads.',
    sample: { title: 'Customer Service Basics', href: '/samples/customer-service-basics', image: '/lottie/course-art-customer-service-basics.jpg' },
    paths: [
      {
        name: 'Core',
        courses: [
          'Customer Service Basics', 'When a Customer Goes Off', 'Security and Theft Awareness', 'Card Payment Safety',
          'Checking IDs and Serving Alcohol Responsibly', 'Safe Lifting and Ergonomics', 'Slips, Trips and Falls', 'Emergency Action Plans',
        ],
      },
      shiftLeads,
    ],
  },
];

/** Unique courses in a pack (some courses sit in more than one path). */
export const packCourseCount = (p: Pack) => new Set(p.paths.flatMap((x) => x.courses)).size;
export const packBySlug = (slug: string) => packs.find((p) => p.slug === slug)!;
