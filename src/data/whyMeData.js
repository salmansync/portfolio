// Drop certificate images into public/certificates/ and gallery photos into public/gallery/.
// Set `status: "loading"` for pending certificates; change to "verified" + add `image` when ready.

export const WHY_ME_HIGHLIGHTS = [
  {
    value: '4.00',
    label: '6th Sem CGPA · 1st Rank',
    detail: 'Top across all departments in session',
  },
  {
    value: '3.96',
    label: '7th Sem CGPA · 2nd Rank',
    detail: 'Government Graphic Arts Institute',
  },
  {
    value: '3×',
    label: 'NSDA Level-3 Certified',
    detail: 'IT Support · Web/Graphic · Digital Marketing',
  },
];

export const CERTIFICATES = [
  // --- 2x Academic Honor Certificates ---
  {
    id: 'honor-6th-sem',
    category: 'honor',
    status: 'verified',
    badge: '1st Position',
    title: 'Academic Honor · 6th Semester',
    subtitle: 'CGPA 4.00 / 4.00 · 1st Across All Departments',
    issuer: 'Government Graphic Arts Institute, Dhaka',
    date: 'May 2026',
    image: '/certificates/honor-6th-sem.jpg',
    accent: 'red',
  },
  {
    id: 'honor-7th-sem',
    category: 'honor',
    status: 'verified',
    badge: '2nd Position',
    title: 'Academic Honor · 7th Semester',
    subtitle: 'CGPA 3.96 / 4.00 · 2nd Across All Departments',
    issuer: 'Government Graphic Arts Institute, Dhaka',
    date: 'November 2026',
    image: '/certificates/honor-7th-sem.jpg',
    accent: 'red',
  },

  // --- 3x NSDA Level-3 Certificates ---
  {
    id: 'nsda-it-support',
    category: 'nsda',
    status: 'verified',
    badge: 'NSDA L-3',
    title: 'IT Support Service',
    subtitle: 'National Skills Development Authority · Level-3',
    issuer: 'NSDA Bangladesh',
    date: 'Certified',
    image: '/certificates/nsda-it-support.jpg',
    accent: 'emerald',
  },
  {
    id: 'nsda-web-graphic',
    category: 'nsda',
    status: 'verified',
    badge: 'NSDA L-3',
    title: 'Web / Graphic Design',
    subtitle: 'National Skills Development Authority · Level-3',
    issuer: 'NSDA Bangladesh',
    date: 'Certified',
    image: '/certificates/nsda-web-graphic.jpg',
    accent: 'emerald',
  },
  {
    id: 'nsda-digital-marketing',
    category: 'nsda',
    status: 'verified',
    badge: 'NSDA L-3',
    title: 'Digital Marketing for Freelancing',
    subtitle: 'National Skills Development Authority · Level-3',
    issuer: 'PMS Skills Institute · NSDA',
    date: 'December 2025',
    image: '/certificates/nsda-digital-marketing.jpg',
    accent: 'emerald',
  },

  // --- Pending / Loading Program Certificates ---
  // {
  //   id: 'ph-b14-loading',
  //   category: 'programs',
  //   status: 'loading',
  //   loadingText: 'Certificate loading...',
  //   badge: 'Batch 14 · Pending',
  //   title: 'Programming Hero · B14',
  //   subtitle: 'AI Driven Full Stack Web Engineer · Certificate slot',
  //   issuer: 'Programming Hero',
  //   date: 'In Progress',
  //   image: '',
  //   accent: 'amber',
  // },
  // {
  //   id: 'creative-it-iaw-loading',
  //   category: 'programs',
  //   status: 'loading',
  //   loadingText: 'Certificate loading...',
  //   badge: 'IAW-2601 · Pending',
  //   title: 'Creative IT Industrial Attachment',
  //   subtitle:
  //     'Front End Development with React & Web Design · Certificate slot',
  //   issuer: 'Creative IT Institute, Dhanmondi',
  //   date: 'Wrapping Dec 2026',
  //   image: '',
  //   accent: 'amber',
  // },

  // --- Competition Certificates ---
  {
    id: 'asset-champion-2025',
    category: 'competition',
    status: 'verified',
    badge: 'Champion',
    title: 'Skills Competition 2025',
    subtitle: '1st Place · Institute Level (ASSET Project)',
    issuer: 'Graphic Arts Institute · DTE',
    date: '27 February 2025',
    image: '/certificates/asset-champion-2025.jpg',
    accent: 'amber',
  },
  {
    id: 'asset-participation-2025',
    category: 'competition',
    status: 'verified',
    badge: 'Participation',
    title: 'Skills And Innovation Competition 2025',
    subtitle: 'Institute Level Participant (ASSET Project)',
    issuer: 'Graphic Arts Institute · DTE',
    date: '27 September 2025',
    image: '/certificates/asset-participation-2025.jpg',
    accent: 'amber',
  },
];

// Moments in My Life gallery (matched to your public/gallery/ filenames)
export const LIFE_GALLERY = [
  {
    id: 'scout-duty',
    tag: 'Scouting · ASPAL',
    title: 'Scout Duty',
    caption:
      'Leadership and field duty memories carried into daily routines and bench work.',
    date: '2020',
    image: '/gallery/scout-duty.jpg',
  },
  {
    id: 'smart-weather-project',
    tag: 'Project · IoT',
    title: 'Smart Weather Project',
    caption:
      'ESP32 RFID hardware builds, lab sessions, and LibraSync capstone prep in Dhaka.',
    date: '2026',
    image: '/gallery/smart-weather-project.jpg',
  },
  {
    id: 'certificate-of-excellence',
    tag: 'Honor · GGAI',
    title: 'Certificate of Excellence',
    caption:
      'Academic milestone at Graphic Arts Institute alongside Creative IT batch work.',
    date: '2026',
    image: '/gallery/certificate-of-excellence.jpg',
  },
  {
    id: 'gai-22-23',
    tag: 'Campus · 2022–23',
    title: 'GAI Session 2022–23',
    caption:
      'Azimpur to Dhaka/Gazipur commutes, diploma milestones, and batch memories.',
    date: '2026–2027',
    image: '/gallery/gai-22-23.jpg.jpeg',
  },
];
