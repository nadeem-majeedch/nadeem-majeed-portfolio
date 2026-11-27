/* ==========================================================================
   content/site.mjs — global site configuration shared by every page.
   ========================================================================== */

/**
 * The address where the static site is hosted. Used for canonical URLs,
 * Open Graph URLs, sitemap.xml, robots.txt and the embed URLs printed in the
 * Google Sites documents.
 */
export const BASE_URL = 'https://nadeem-majeedch.github.io/nadeem-majeed-portfolio/';

/**
 * The professional portrait supplied by the owner (`Nadeem_01.jpeg`), cropped
 * to a 4:5 frame and re-encoded for the web. The original file is kept outside
 * the repository and is never overwritten by the build.
 *
 * No facial retouching, no generative edit, no substitute image: the two files
 * below are the same photograph at two compression levels.
 */
export const PORTRAIT = {
  jpg: 'assets/portrait.jpg',
  webp: 'assets/portrait.webp',
  width: 768,
  height: 960,
  alt: 'Engr. Dr. Muhammad Nadeem Majeed — Associate Professor of Data Science'
};

/**
 * Institutional marks, downloaded from the official university websites and
 * stored unmodified in `assets/logos/`. Sources and usage notes are recorded in
 * BRAND_ASSETS_SOURCES.md.
 *
 * These are used to state a factual affiliation, never to imply that either
 * institution endorses independent technology work.
 */
export const LOGOS = {
  punjab: {
    src: 'assets/logos/university-of-the-punjab.png',
    alt: 'Crest of the University of the Punjab',
    name: 'University of the Punjab',
    width: 50,
    height: 67
  },
  pucit: {
    // The PUCIT site uses the University crest with a white wordmark, so this
    // lockup is only legible on a dark plate — the same treatment their own
    // header applies. It is never recoloured or redrawn.
    src: 'assets/logos/pucit-fcit.png',
    alt: 'Punjab University College of Information Technology — Faculty of Computing & Information Technology',
    name: 'Punjab University College of Information Technology',
    width: 400,
    height: 133,
    plate: 'dark'
  }
};

/**
 * Publication gates for personal information.
 *
 * `cv`     — the file served as `assets/Nadeem-Majeed-CV.pdf` is the separately
 *            redacted public CV (home address, personal mobile, personal email
 *            and referees' mobile numbers removed), not the original. Set to
 *            false to withdraw the download and every link to it.
 * `mobile` — the mobile number is withheld; the office number and department
 *            address remain, which is enough for a public academic presence.
 * `alternateEmail` — the personal Yahoo address is withheld permanently.
 */
export const PUBLISH = {
  cv: true,
  mobile: false,
  alternateEmail: false
};

export const SITE = {
  baseUrl: BASE_URL,
  name: 'Dr. Muhammad Nadeem Majeed',
  fullName: 'Engr. Dr. Muhammad Nadeem Majeed, PhD, PMP',
  role: 'Associate Professor, Department of Data Science',
  affiliation: 'Faculty of Computing & Information Technology · University of the Punjab, Lahore',
  email: 'nadeem.majeed@pucit.edu.pk',
  linkedin: 'https://www.linkedin.com/in/nadeemajeedch/',
  github: 'https://github.com/nadeem-majeedch',
  scholar: 'https://scholar.google.com/citations?user=dNuFtb4AAAAJ',
  credly: 'https://www.credly.com/users/nadeemajeedch/badges/credly',
  cv: 'assets/Nadeem-Majeed-CV.pdf',
  themeColor: '#101B35',
  keywords:
    'Muhammad Nadeem Majeed, Data Science Professor, Artificial Intelligence, Machine Learning, Generative AI, Agentic AI, AI Security, Data Science Research, Technology Innovation, University of the Punjab, PUCIT'
};

export const NAV = [
  { key: 'home', label: 'Home', href: 'index.html' },
  { key: 'about', label: 'About', href: 'about.html' },
  { key: 'technology', label: 'Technology', href: 'technology.html' },
  { key: 'projects', label: 'Projects', href: 'projects.html' },
  { key: 'ai', label: 'AI & Innovation', href: 'ai-innovation.html' },
  { key: 'academic', label: 'Academic', href: 'academic.html' },
  { key: 'research', label: 'Research', href: 'research.html' },
  { key: 'industry', label: 'Industry', href: 'industry.html' },
  { key: 'contact', label: 'Contact', href: 'contact.html', cta: true }
];

export const ACADEMIC_NAV = [
  { key: 'academic', label: 'Academic Profile', href: 'academic.html' },
  { key: 'education', label: 'Education & Qualifications', href: 'academic/education.html' },
  { key: 'experience', label: 'Professional Experience', href: 'academic/experience.html' },
  { key: 'teaching', label: 'Teaching & Courses', href: 'academic/teaching.html' },
  { key: 'supervision', label: 'Student Supervision', href: 'academic/supervision.html' },
  { key: 'leadership', label: 'Academic Leadership', href: 'academic/leadership.html' },
  { key: 'certifications', label: 'Certifications & Achievements', href: 'academic/certifications.html' }
];

export const FOOTER_GROUPS = [
  {
    title: 'Portfolio',
    links: [
      { label: 'Home', href: 'index.html' },
      { label: 'About', href: 'about.html' },
      { label: 'Technology & Expertise', href: 'technology.html' },
      { label: 'Projects', href: 'projects.html' },
      { label: 'AI & Innovation', href: 'ai-innovation.html' }
    ]
  },
  {
    title: 'Academic',
    links: [
      { label: 'Academic Profile', href: 'academic.html' },
      { label: 'Education & Qualifications', href: 'academic/education.html' },
      { label: 'Professional Experience', href: 'academic/experience.html' },
      { label: 'Teaching & Courses', href: 'academic/teaching.html' },
      { label: 'Student Supervision', href: 'academic/supervision.html' }
    ]
  },
  {
    title: 'More',
    links: [
      { label: 'Academic Leadership', href: 'academic/leadership.html' },
      { label: 'Certifications & Achievements', href: 'academic/certifications.html' },
      { label: 'Research & Publications', href: 'research.html' },
      { label: 'Industry Collaboration', href: 'industry.html' },
      { label: 'Contact', href: 'contact.html' }
    ]
  },
  {
    title: 'Verified profiles',
    links: [
      { label: 'Email', href: 'mailto:nadeem.majeed@pucit.edu.pk' },
      { label: 'Credly credentials', href: 'https://www.credly.com/users/nadeemajeedch/badges/credly' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nadeemajeedch/' },
      { label: 'GitHub', href: 'https://github.com/nadeem-majeedch' },
      { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=dNuFtb4AAAAJ' },
      ...(PUBLISH.cv ? [{ label: 'Download CV (PDF)', href: 'assets/Nadeem-Majeed-CV.pdf' }] : [])
    ]
  }
];
