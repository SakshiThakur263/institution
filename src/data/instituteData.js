// Central configuration for the coaching institute.
// Replace these example values with your own institute name, contact info, courses, and faculty.

export const INSTITUTE = {
  name: 'BrightPath Coaching Institute',
  shortName: 'BrightPath',
  tagline: 'Classroom, Home Tuition & Live Online Mentoring',
  exampleNote: 'Example Institute Profile — Replace with your own brand details',
  phone: '+91 98765 00000',
  whatsapp: '+91 98765 00000',
  email: 'admissions@brightpath-example.edu',
  address: '42 Knowledge Park, Academic Avenue, New Delhi - 110001 (Example Campus)',
  hours: 'Mon – Sat: 8:00 AM to 8:00 PM',
};

export const STATS = [
  { value: '14,500+', label: 'Students Mentored', detail: 'Across Boards & Competitive Tracks' },
  { value: '480+', label: 'Verified Faculty', detail: 'Subject Experts & Exam Mentors' },
  { value: '97.4%', label: 'Parent Satisfaction', detail: 'Based on quarterly progress audits' },
  { value: '20+ Cities', label: 'Centers & Home Tutors', detail: 'Plus Pan-India Live Online Classes' },
];

export const LEARNING_MODES = [
  {
    id: 'home',
    title: '1-on-1 Home Tuition',
    badge: 'Most Requested',
    summary:
      'Background-verified subject specialists visit your home on a schedule tailored to your child.',
    highlights: [
      'Customized pace aligned with school syllabus',
      'Weekly parent progress check-ins & attendance logs',
      'Free trial session before regular fee commitment',
      'Flexible rescheduling for school exams & holidays',
    ],
    idealFor: 'Classes LKG–12, Concept Recovery & Board Prep',
  },
  {
    id: 'online',
    title: 'Live Interactive Online',
    badge: 'Pan-India Access',
    summary:
      'HD 1-on-1 and micro-batch sessions featuring interactive whiteboards, recorded revisions, and digital tests.',
    highlights: [
      'Interactive digital whiteboard & screen-share problem solving',
      'Recorded class archive for anytime exam revision',
      'Auto-graded weekly quizzes & downloadable PDF notes',
      'Zero commute — learn from top national faculty',
    ],
    idealFor: 'JEE, NEET, CBSE/ICSE/IB & Global Learners',
  },
  {
    id: 'center',
    title: 'In-Center Classroom Batches',
    badge: 'Small Batches (Max 18)',
    summary:
      'Focused offline coaching centers with peer motivation, doubt-clearing lounges, and OMR/CBT mock labs.',
    highlights: [
      'Strict 18-student cap per batch for personal attention',
      'Daily Doubt Desk after regular lecture hours',
      'Full-length mock test series with rank analysis',
      'Dedicated study library & printed module kits',
    ],
    idealFor: 'IIT-JEE, NEET-UG, Class 9–12 Board Mastery',
  },
];

export const COURSE_CATEGORIES = [
  'All',
  'School Boards',
  'Competitive Exams',
  'Foundation & Olympiads',
  'Languages & Skills',
];

export const COURSES = [
  {
    id: 'boards-primary-middle',
    category: 'School Boards',
    title: 'LKG to Class 8 All-Subject Foundation',
    boards: 'CBSE • ICSE • IB • State Boards',
    modes: ['Home Tuition', 'Live Online'],
    duration: 'Academic Year / Monthly',
    description:
      'Strong conceptual grounding in Mathematics, Science, English, and Social Studies with joyful learning habits.',
    highlights: ['Homework & project guidance', 'Reading & numeracy fluency', 'Bi-weekly parent reports'],
  },
  {
    id: 'boards-9-10',
    category: 'School Boards',
    title: 'Class 9 & 10 Board Excellence',
    boards: 'CBSE • ICSE • IGCSE • State Boards',
    modes: ['Home Tuition', 'In-Center', 'Live Online'],
    duration: '10 Months / Crash Batch',
    description:
      'Complete NCERT + reference mastery, sample paper marathons, and step-by-step board presentation coaching.',
    highlights: ['15+ full board mock papers', 'Chapter-wise formula sheets', 'Dedicated science practical prep'],
  },
  {
    id: 'boards-11-12',
    category: 'School Boards',
    title: 'Class 11 & 12 Stream Mastery',
    boards: 'Science • Commerce • Humanities',
    modes: ['Home Tuition', 'In-Center', 'Live Online'],
    duration: '12 Months',
    description:
      'In-depth coaching for Physics, Chemistry, Maths, Biology, Accountancy, Economics, and Business Studies.',
    highlights: ['CUET & Board integrated prep', 'Numerical problem workshops', '1-on-1 doubt resolution'],
  },
  {
    id: 'jee-mains-adv',
    category: 'Competitive Exams',
    title: 'IIT-JEE (Main & Advanced) Track',
    boards: 'Physics • Chemistry • Mathematics',
    modes: ['In-Center', 'Live Online', 'Home Tuition'],
    duration: '1-Year & 2-Year Programs',
    description:
      'Concept-to-rank engineering preparation with daily practice problems (DPPs), CBT test series, and mentor reviews.',
    highlights: ['All-India CBT test portal', 'Previous 15-year PYQ bank', 'Speed & accuracy clinics'],
  },
  {
    id: 'neet-ug',
    category: 'Competitive Exams',
    title: 'NEET-UG Medical Aspirant Batch',
    boards: 'Biology • Chemistry • Physics',
    modes: ['In-Center', 'Live Online', 'Home Tuition'],
    duration: '1-Year & Dropper Batches',
    description:
      'Line-by-line NCERT Biology mastery paired with high-yield Chemistry mechanisms and fast-track Physics numericals.',
    highlights: ['720-mark OMR/CBT mocks', 'NCERT assertion-reason drills', 'Weekly rank & error logs'],
  },
  {
    id: 'olympiads-entrance',
    category: 'Foundation & Olympiads',
    title: 'Olympiads, NTSE & Sainik / Navodaya Prep',
    boards: 'IMO • NSO • Sainik • JNVST',
    modes: ['Live Online', 'In-Center', 'Home Tuition'],
    duration: '6–10 Months',
    description:
      'Early analytical reasoning, mental ability, and competitive problem solving for Classes 4 to 10.',
    highlights: ['Logical & verbal reasoning', 'Timed OMR strategy training', 'Scholarship test readiness'],
  },
  {
    id: 'spoken-english',
    category: 'Languages & Skills',
    title: 'Spoken English, French & Public Speaking',
    boards: 'Beginner to Fluent Levels',
    modes: ['Live Online', 'Home Tuition'],
    duration: '12 Weeks / Ongoing',
    description:
      'Confidence-first fluency labs covering grammar in context, pronunciation, debate, and stage communication.',
    highlights: ['Live speaking clubs', 'Vocabulary & writing clinics', 'Personalized accent feedback'],
  },
  {
    id: 'coding-placement',
    category: 'Languages & Skills',
    title: 'Computer Science & Campus Placement Prep',
    boards: 'Python • Java • Aptitude • GD/PI',
    modes: ['Live Online', 'In-Center'],
    duration: '8–16 Weeks',
    description:
      'Practical coding fundamentals for school students plus aptitude, group discussions, and mock interviews for college learners.',
    highlights: ['Hands-on coding projects', 'Resume & GD workshops', 'Mock HR & technical interviews'],
  },
];

export const WHOM_WE_SERVE = [
  {
    id: 'students-parents',
    title: 'Students & Parents',
    subtitle: 'Personalized Academic Guidance',
    description:
      'Academic counseling and bespoke tutor matching based on the learner’s pace, board syllabus, and target score.',
    bullets: [
      'Free diagnostic & demo class before joining',
      'Transparent weekly attendance & test reports',
      'Safe, verified home & online mentoring',
    ],
    cta: 'Book Free Demo',
    actionType: 'demo',
  },
  {
    id: 'educators',
    title: 'Tutors & Subject Experts',
    subtitle: 'Teach Online or Offline',
    description:
      'Join our faculty network to connect with motivated students, teach flexible hours, and manage classes in one portal.',
    bullets: [
      'Verified student leads near you or online',
      'Digital attendance, notes & fee tracking',
      'Zero administrative hassle — focus on teaching',
    ],
    cta: 'Apply as Faculty',
    actionType: 'faculty',
  },
  {
    id: 'schools',
    title: 'Schools & Partner Institutions',
    subtitle: 'Academic Collaborations',
    description:
      'Partner with us for Olympiad bootcamps, remedial bridge batches, faculty recruitment support, and STEM workshops.',
    bullets: [
      'On-campus or virtual specialist sessions',
      'Diagnostic assessments for whole grades',
      'Custom curriculum & faculty staffing aid',
    ],
    cta: 'Partner With Us',
    actionType: 'contact',
  },
  {
    id: 'placement',
    title: 'College & Career Learners',
    subtitle: 'Campus Placement Readiness',
    description:
      'Structured preparation for undergraduate & post-graduate students targeting corporate interviews and higher studies.',
    bullets: [
      'Quantitative aptitude & logical reasoning',
      'Group Discussion (GD) & public speaking drills',
      '1-on-1 mock interviews with feedback',
    ],
    cta: 'Explore Career Track',
    actionType: 'demo',
  },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Share Your Goal',
    description:
      'Tell us your class, board or competitive exam, preferred subjects, and whether you want Home, Center, or Online learning.',
  },
  {
    step: '02',
    title: 'Smart Mentor Matching',
    description:
      'Our academic counselors shortlist top-rated, background-verified faculty suited to the student’s learning style and timing.',
  },
  {
    step: '03',
    title: 'Attend a Free Demo',
    description:
      'Experience a full live trial session with your matched mentor and evaluate teaching clarity before paying any tuition fee.',
  },
  {
    step: '04',
    title: 'Learn & Track Progress',
    description:
      'Follow a structured study calendar with digital notes, weekly assessments, attendance logs, and monthly parent reviews.',
  },
];

export const PLATFORM_FEATURES = [
  {
    id: 'matching',
    title: 'Counselor + Smart Tutor Matching',
    headline: 'Matched to the right teacher on day one',
    description:
      'Every learner starts with a short academic assessment so we pair them with a mentor who matches their syllabus, pace, and comfort.',
    metrics: [
      { label: 'Avg. Match Time', value: 'Under 24 hrs' },
      { label: 'Mentor Replacement', value: 'Free & Instant' },
    ],
    previewItems: [
      'Learner Profile: Class 10 CBSE • Maths & Science',
      'Matched Mentor: Ananya Verma (9 yrs exp, 4.9★)',
      'Mode: 1-on-1 Home / Hybrid • Tue, Thu, Sat 5:30 PM',
    ],
  },
  {
    id: 'attendance',
    title: 'Digital Attendance & Schedule Tracker',
    headline: 'Zero guesswork on classes held or missed',
    description:
      'Parents, students, and tutors view the same live calendar with automatic session logs, rescheduling alerts, and topic summaries.',
    metrics: [
      { label: 'Sessions Logged', value: 'Real-Time' },
      { label: 'Reschedule Notice', value: 'Instant SMS/App' },
    ],
    previewItems: [
      'Mon: Quadratic Equations — Completed (60 mins)',
      'Wed: Chemical Reactions Lab — Completed (60 mins)',
      'Fri: Weekly Unit Quiz #4 — Scheduled 5:00 PM',
    ],
  },
  {
    id: 'materials',
    title: 'Notes Vault & Weekly Assessments',
    headline: 'Structured worksheets, DPPs & test analytics',
    description:
      'Mentors upload curated worksheets, annotated board PDFs, and chapter quizzes directly into the student’s study folder.',
    metrics: [
      { label: 'Practice Bank', value: '25,000+ Qs' },
      { label: 'Parent Digest', value: 'Every Sunday' },
    ],
    previewItems: [
      'Uploaded: Trigonometry Formula Sheet + 25 PYQs',
      'Quiz #3 Score: 46 / 50 (+12% vs last month)',
      'Weak Area Flagged: Word Problems (Extra drill added)',
    ],
  },
  {
    id: 'fees',
    title: 'Transparent Fee & Plan Management',
    headline: 'Clear monthly or term plans with no hidden fees',
    description:
      'Start only after you love your free demo. Track invoices, upcoming renewals, and scholarship discounts from one dashboard.',
    metrics: [
      { label: 'Demo Session', value: '100% Free' },
      { label: 'Billing', value: 'Monthly / Term' },
    ],
    previewItems: [
      'Demo Status: Completed & Approved by Parent',
      'Active Plan: Monthly 12-Session Pack',
      'Next Invoice: Auto-generated with itemized log',
    ],
  },
];

export const FACULTY = [
  {
    id: 'f1',
    name: 'Dr. Rajesh Sharma',
    initials: 'RS',
    subject: 'Physics',
    track: 'IIT-JEE & Class 11–12',
    experience: '12+ Years',
    qualification: 'Ph.D. Physics (Example Univ.)',
    rating: '4.9',
    students: '1,400+ Mentored',
    mode: 'In-Center & Online',
    bio: 'Specializes in visual mechanics, electromagnetism, and rank-booster numerical strategies.',
  },
  {
    id: 'f2',
    name: 'Ananya Verma',
    initials: 'AV',
    subject: 'Mathematics',
    track: 'CBSE / ICSE Class 9–12 & JEE',
    experience: '9 Years',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    rating: '4.9',
    students: '980+ Mentored',
    mode: 'Home Tuition & Online',
    bio: 'Known for turning math anxiety into clarity through step-by-step concept ladders.',
  },
  {
    id: 'f3',
    name: 'Dr. Vikram Nair',
    initials: 'VN',
    subject: 'Biology',
    track: 'NEET-UG & Class 11–12',
    experience: '11 Years',
    qualification: 'M.Sc. Biotechnology, NEET Mentor',
    rating: '4.8',
    students: '1,150+ Mentored',
    mode: 'In-Center & Online',
    bio: 'Focuses on NCERT mastery, memory maps, and rapid assertion-reasoning accuracy.',
  },
  {
    id: 'f4',
    name: 'Meera Iyer',
    initials: 'MI',
    subject: 'English & Communication',
    track: 'Spoken English, GD/PI & Boards',
    experience: '8 Years',
    qualification: 'M.A. English, TESOL Certified',
    rating: '4.9',
    students: '1,600+ Mentored',
    mode: 'Home Tuition & Online',
    bio: 'Helps school learners and job seekers build fluent speaking, writing, and interview confidence.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Mrs. Kavita Deshmukh',
    role: 'Parent of Class 10 Student (Example Review)',
    quote:
      'The free demo helped us find a patient home tutor for Maths and Science within two days. Weekly attendance logs and score updates kept us stress-free.',
    highlight: 'Scored 96% in Class 10 Boards',
  },
  {
    name: 'Aarav Kulkarni',
    role: 'IIT-JEE Batch Student (Example Review)',
    quote:
      'Small batch size at BrightPath made all the difference. Whenever I got stuck on Rotational Motion, the Doubt Desk faculty sat with me until it clicked.',
    highlight: '99.1 Percentile in JEE Main',
  },
  {
    name: 'Sneha Tiwari',
    role: 'Final-Year B.Tech Student (Example Review)',
    quote:
      'The Campus Placement module polished my aptitude speed and mock interview answers. I felt genuinely prepared during my campus drives.',
    highlight: 'Cleared 2 Technical & HR Rounds',
  },
];

export const CITIES = [
  'New Delhi & NCR',
  'Indore',
  'Bhopal',
  'Jabalpur',
  'Jaipur',
  'Pune',
  'Bengaluru',
  'Lucknow',
  'Raipur',
  'Gwalior',
  'Nagpur',
  'Pan-India Online',
];

export const FAQS = [
  {
    q: 'How does the Free Demo Class work?',
    a: 'Once you submit your class, subject, and preferred mode (Home, In-Center, or Online), our academic counselor schedules a complimentary 45–60 minute demo session. You enroll in a paid plan only after you are satisfied with the mentor.',
  },
  {
    q: 'Are home tutors verified before being assigned?',
    a: 'Yes. Every home and online faculty member undergoes academic credential verification, a live teaching demonstration, and identity/background checks before onboarding.',
  },
  {
    q: 'Can we switch from Home Tuition to Online Classes or change a tutor later?',
    a: 'Absolutely. If your schedule changes or you prefer a different teaching style, we arrange a free mentor switch or mode transition with zero penalty.',
  },
  {
    q: 'Which boards and competitive exams are covered?',
    a: 'We cover CBSE, ICSE, ISC, IB, IGCSE, and State Boards from LKG to Class 12, alongside IIT-JEE, NEET-UG, CUET, Olympiads, Sainik/Navodaya entrance tests, Spoken English, and Campus Placement prep.',
  },
  {
    q: 'How can experienced teachers apply to join the faculty?',
    a: 'Click "Join as Faculty" in the header or under the Whom We Serve section to submit your subjects, preferred teaching mode, and city. Our academic review team responds within 48 hours.',
  },
];

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy (Sample Template)',
    body: [
      'This is an example privacy policy placeholder for BrightPath Coaching Institute. Replace this text with your institute’s official legal policy before publishing.',
      'We collect only the student name, parent contact details, grade/exam preferences, and city solely to schedule demo sessions, match tutors, and share academic progress reports.',
      'We never sell student or parent contact information to third-party advertisers. Attendance logs and test records are accessible only to authorized faculty, parents, and students.',
    ],
  },
  terms: {
    title: 'Terms & Conditions (Sample Template)',
    body: [
      'This is an example terms of service placeholder for BrightPath Coaching Institute.',
      'Demo sessions are complimentary and carry no obligation to enroll. Regular tuition fees apply per the selected monthly or term plan.',
      'Students and faculty are expected to maintain mutual respect, punctuality, and academic integrity in both physical classrooms and live online sessions.',
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy (Sample Template)',
    body: [
      'This is an example refund policy placeholder for BrightPath Coaching Institute.',
      'If a student discontinues within the first 7 days of a new term plan (excluding completed 1-on-1 sessions), a pro-rata refund or credit adjustment is processed within 7–10 working days.',
      'Tutor replacements are always complimentary if a learner wishes to switch mentors.',
    ],
  },
};
