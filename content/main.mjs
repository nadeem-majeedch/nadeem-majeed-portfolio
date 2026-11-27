/* ==========================================================================
   content/main.mjs — Home, About, Technology, Projects, AI & Innovation,
   Industry Collaboration, Contact.

   Every factual statement here comes from the five JSON files (which were
   transcribed from the CV dated 19 January 2026 and verified public profiles).
   Prose that is not in the JSON is written as framing, not as new claims.
   ========================================================================== */

import { PUBLISH, LOGOS } from './site.mjs';
import { CREDLY_BADGES, CREDLY_PROFILE } from './credly.mjs';

const EMAIL = 'nadeem.majeed@pucit.edu.pk';

export default function pages(DATA) {
  const P = DATA.profile;
  const ID = P.identity;
  const CT = P.contact;
  const L = P.links;
  const EXP = DATA.experience;
  const PJ = DATA.projects;
  const PB = DATA.publications;

  const mailto = (subject) =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject || 'Enquiry from the portfolio site')}`;

  const domainHref = (id) => `technology.html#${id}`;

  /* ======================================================================
     HOME
     ====================================================================== */
  const home = {
    out: 'index.html',
    nav: 'home',
    title: 'Engr. Dr. Muhammad Nadeem Majeed — Data Science, AI & Technology | University of the Punjab',
    description:
      'Engr. Dr. Muhammad Nadeem Majeed, Associate Professor of Data Science at PUCIT, University of the Punjab. AI and machine learning researcher, HEC-approved PhD supervisor, and collaborator on generative AI, agentic systems, MLOps and AI security.',
    gsitesName: 'Home',
    navLabel: 'Home',
    layout: 'Full-width hero, then stacked sections. The hero is a two-column layout: text left, portrait right.',
    images:
      'The professional portrait (assets/portrait.jpg) sits in a 4:5 frame in the right column of the hero. The original photograph is preserved outside the repository.',
    links: [
      { label: 'Technology & Expertise', href: 'technology.html' },
      { label: 'Projects', href: 'projects.html' },
      { label: 'Academic Profile', href: 'academic.html' },
      { label: 'Research & Publications', href: 'research.html' },
      { label: 'Industry Collaboration', href: 'industry.html' },
      { label: 'Contact', href: 'contact.html' },
      ...(PUBLISH.cv ? [{ label: 'CV (PDF)', href: 'assets/Nadeem-Majeed-CV.pdf' }] : [])
    ],
    blocks: [
      /* -------------------------------------------------------------- hero */
      {
        k: 'homeHero',
        eyebrow: 'Associate Professor · Department of Data Science · PUCIT',
        lines: ['Engr. Dr. Muhammad', 'Nadeem Majeed'],
        postnominal: 'PhD · PMP · HEC Approved Supervisor',
        role: 'Associate Professor | Data Science | Artificial Intelligence | Technology Innovation',
        intro:
          'Twenty-four years of university teaching, postgraduate supervision and academic leadership, combined with applied work in artificial intelligence, data science and secure software systems. I help institutions teach, build and govern these technologies — and I publish the material that lets the work be inspected.',
        caption: {
          name: 'Engr. Dr. Muhammad Nadeem Majeed',
          role: 'Department of Data Science · PUCIT'
        },
        actions: [
          { label: 'Explore My Expertise', href: 'technology.html', style: 'primary' },
          { label: 'Technology Projects', href: 'projects.html', style: 'ghost' },
          { label: 'Research & Publications', href: 'research.html', style: 'ghost' },
          ...(PUBLISH.cv
            ? [{ label: 'Download CV', href: 'assets/Nadeem-Majeed-CV.pdf', style: 'ghost', download: true }]
            : []),
          { label: "Let's Collaborate", href: 'contact.html', style: 'gold' }
        ],
        standing: ID.standing,
        facts: [
          { k: 'Institution', v: 'University of the Punjab, Lahore' },
          { k: 'Supervision', v: 'HEC-approved PhD / MPhil / MS' },
          { k: 'Focus', v: 'AI · Data Science · AI Security' }
        ],
        stats: P.stats
      },

      /* ------------------------------------------------- professional intro */
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Professional introduction',
        h2: 'Academic rigour, engineering practice, and the judgement to know which a problem needs.',
        blocks: [
          { k: 'prose', items: [P.about.paragraphs[0]] },
          {
            k: 'dl',
            rows: [
              { k: 'Position', v: `${ID.title}, ${ID.department}` },
              { k: 'Faculty', v: `${ID.faculty} — ${ID.institution}` },
              { k: 'Teaching', v: 'Twenty-four years across five institutions, from lecturer to associate professor' },
              { k: 'Research', v: 'Machine learning, medical imaging, intelligent transportation and AI security' },
              { k: 'Delivery', v: 'PMP · PRINCE2 Agile · Professional Scrum Master · ITIL 4 Foundation' }
            ]
          },
          { k: 'moreLink', href: 'about.html', label: 'Read the full professional profile' }
        ],
        aside: {
          title: 'Current focus',
          blocks: [
            { k: 'ul', items: P.about.focus_areas.slice(0, 5) },
            { k: 'quote', text: P.about.vision }
          ]
        }
      },

      /* ------------------------------------------------------ three identities */
      {
        k: 'section',
        tone: 'navy',
        eyebrow: 'Three professional identities',
        h2: 'One career, read three ways.',
        lede:
          'A dean, a CTO and a doctoral candidate are looking for different evidence in the same record. Each of these routes leads to the version of the work written for that reader.',
        blocks: [
          {
            k: 'identities',
            items: [
              {
                title: P.pathways[0].title,
                body: P.pathways[0].description,
                tags: P.pathways[0].bullets,
                href: 'academic.html',
                cta: 'Academic profile'
              },
              {
                title: P.pathways[1].title,
                body: P.pathways[1].description,
                tags: P.pathways[1].bullets,
                href: 'technology.html',
                cta: 'Technology & expertise'
              },
              {
                title: P.pathways[2].title,
                body: P.pathways[2].description,
                tags: P.pathways[2].bullets,
                href: 'industry.html',
                cta: 'Collaboration areas'
              }
            ]
          }
        ]
      },

      /* -------------------------------------------------------- expertise */
      {
        k: 'section',
        eyebrow: 'Featured expertise',
        h2: 'Five domains, each labelled by the evidence behind it.',
        lede:
          'Every area is supported by teaching, published research or inspectable project work. The depth labels distinguish practice from familiarity — a distinction that matters more than a list of technologies.',
        blocks: [
          {
            k: 'cards',
            cols: 3,
            items: [
              ...P.expertise.map((d) => ({
                meta: `${d.items.length} capabilities`,
                title: d.title,
                body: d.summary,
                tag: d.items.slice(0, 3).map((i) => i.name),
                href: domainHref(d.id),
                linkLabel: 'Explore this domain'
              })),
              {
                quiet: true,
                meta: 'How to read this',
                title: 'Depth labels, not self-assessment scores',
                body:
                  '“Applied & taught” means the capability is delivered in a course and exercised in practice. “Research & applied” means it is supported by published results. “Certified” means a credential is held and can be verified.',
                href: 'technology.html',
                linkLabel: 'Full expertise map'
              }
            ]
          }
        ]
      },

      /* --------------------------------------------------------- projects */
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Selected technology projects',
        h2: 'Work that can be opened, run and criticised.',
        lede:
          'A selection from twenty-two public repositories and laboratories. Each entry states what kind of artefact it is — a course, a laboratory, a reference set or an application. None of it is presented as a commercial deployment.',
        blocks: [
          { k: 'projects', ids: ['aitopics', 'mlsec', 'lan-share-chat'], detail: false },
          { k: 'moreLink', href: 'projects.html', label: 'Browse all 22 projects by domain' }
        ]
      },

      /* ---------------------------------------------------- publications */
      {
        k: 'section',
        eyebrow: 'Selected research',
        h2: 'Peer-reviewed work, recorded as published.',
        lede:
          'Recent journal articles and conference papers, with author order preserved as recorded in the CV. The complete list of forty-one records is searchable by title, author, venue, year and type.',
        blocks: [
          { k: 'pubCards', limit: 3 },
          { k: 'moreLink', href: 'research.html', label: 'Search all 41 publications' }
        ]
      },

      /* --------------------------------------------------- credentials */
      {
        k: 'section',
        tone: 'navy',
        eyebrow: 'Verified credentials',
        h2: 'Digital badges, verified by the issuing organisation.',
        lede:
          'Twenty-three badges published on Credly, each one linked to its own verification page. The full gallery — with issue dates, issuers and the skills each badge attests — sits on the credentials page.',
        blocks: [
          {
            k: 'badges',
            items: CREDLY_BADGES,
            limit: 8,
            profileUrl: CREDLY_PROFILE,
            intro:
              'Badges are issued and hosted by Credly on behalf of the awarding organisation. Verification happens at the source, not on this site.',
            more: {
              title: 'All 23 verified credentials, plus CV-recorded certifications',
              text: 'PMP, PRINCE2 Agile, Professional Scrum Master and ITIL 4 Foundation sit alongside the Coursera and IBM professional certificate badges, professional registrations and institutional training.',
              href: 'academic/certifications.html',
              label: 'Open the credentials page'
            }
          }
        ]
      },

      /* ------------------------------------------------------ affiliation */
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Academic affiliation',
        h2: 'Where the academic work happens.',
        lede:
          'Teaching, supervision and research are carried out at the University of the Punjab, in the Faculty of Computing & Information Technology and its Department of Data Science.',
        blocks: [
          {
            k: 'affiliation',
            items: [
              {
                logo: LOGOS.punjab.src,
                alt: LOGOS.punjab.alt,
                width: LOGOS.punjab.width,
                height: LOGOS.punjab.height,
                role: 'Institution',
                name: 'University of the Punjab',
                body:
                  'Founded in 1882, the oldest and largest public university in Pakistan. The appointment is as Associate Professor in the Department of Data Science.'
              },
              {
                logo: LOGOS.pucit.src,
                alt: LOGOS.pucit.alt,
                plate: LOGOS.pucit.plate,
                width: LOGOS.pucit.width,
                height: LOGOS.pucit.height,
                role: 'Faculty & department',
                name: 'PUCIT — Faculty of Computing & Information Technology',
                body:
                  'Punjab University College of Information Technology, the computing faculty of the University of the Punjab, where the Data Science department is based.'
              }
            ],
            note:
              'Institutional marks are reproduced from the official university websites and indicate affiliation only. Independent technology projects described on this site are not endorsed by either institution.'
          },
          { k: 'moreLink', href: 'academic.html', label: 'Academic profile' }
        ]
      },

      /* -------------------------------------------------------- invitation */
      {
        k: 'section',
        blocks: [
          {
            k: 'cta',
            title: 'Interested in an AI, data science or technology collaboration?',
            text: CT.availability,
            actions: [
              { label: 'Start a conversation', href: mailto('Collaboration enquiry'), style: 'gold' },
              { label: 'Collaboration areas', href: 'industry.html', style: 'light' }
            ]
          }
        ]
      }
    ]
  };

  /* ======================================================================
     ABOUT
     ====================================================================== */
  const about = {
    out: 'about.html',
    nav: 'about',
    title: 'About Dr. Muhammad Nadeem Majeed — Data Science Professor and AI Researcher',
    description:
      'Professional profile of Engr. Dr. Muhammad Nadeem Majeed: twenty-four years of university teaching and academic administration, doctoral research in vehicular networks, and current work in applied AI, MLOps and AI security at the University of the Punjab.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'About' }],
    images: 'None required. This page is typographic by design.',
    links: [
      { label: 'Education & Qualifications', href: 'academic/education.html' },
      { label: 'Professional Experience', href: 'academic/experience.html' },
      { label: 'Academic Leadership', href: 'academic/leadership.html' }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'About',
        title: 'A career spent making advanced computing teachable — and defensible.',
        lede:
          'Associate Professor in the Department of Data Science at the University of the Punjab. Twenty-four years of teaching, postgraduate supervision and academic administration, alongside applied work in machine learning, AI security and academic systems.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'About' }],
        facts: [
          { v: '24+', k: 'Years in higher education' },
          { v: '41', k: 'Peer-reviewed publications' },
          { v: 'PhD / MPhil / MS', k: 'HEC-approved supervisor' }
        ]
      },

      {
        k: 'section',
        blocks: [
          {
            k: 'aboutMedia',
            eyebrow: 'Professional profile',
            h2: P.about.headline,
            caption: 'Engr. Dr. Muhammad Nadeem Majeed · Department of Data Science, University of the Punjab',
            blocks: [
              { k: 'prose', items: P.about.paragraphs },
              { k: 'ul', items: P.about.focus_areas },
              { k: 'quote', text: P.about.vision }
            ]
          }
        ]
      },

      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Qualifications',
        h2: 'Three degrees, one direction.',
        lede:
          'Formal training in computer science, computer engineering and network performance — each qualification moving closer to the question of how a system behaves under real constraints.',
        blocks: [
          {
            k: 'yearRows',
            items: EXP.education.map((e) => ({
              year: e.year,
              title: e.degree,
              inst: e.institution,
              note: e.thesis ? `Thesis: “${e.thesis}”` : '',
              fields: e.fields
            }))
          },
          { k: 'moreLink', href: 'academic/education.html', label: 'Education in full' }
        ]
      },

      {
        k: 'section',
        eyebrow: 'Career',
        h2: 'From lecturer in 2001 to associate professor today.',
        lede:
          'Six appointments across five institutions, including a period as Director IT at UET Taxila and eight years directing postgraduate studies in its Software Engineering Department.',
        blocks: [
          {
            k: 'timeline',
            items: EXP.appointments.map((a) => ({
              period: a.period,
              role: a.role,
              org: a.organisation,
              unit: [a.unit, a.location].filter(Boolean).join(' · '),
              current: a.current,
              points: a.responsibilities
            }))
          },
          { k: 'moreLink', href: 'academic/experience.html', label: 'Professional experience in full' }
        ]
      },

      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Research interests',
        h2: 'Eight threads, one habit of asking whether it works.',
        blocks: [
          { k: 'ul', items: EXP.research_interests },
          {
            k: 'notice',
            text:
              'These are declared research interests carried from the CV, not a list of completed projects. Funded projects and publications are recorded separately, with their own evidence.'
          },
          { k: 'moreLink', href: 'research.html', label: 'Research & publications' }
        ]
      },

      {
        k: 'section',
        eyebrow: 'Professional standing',
        h2: 'Credentials, registration and languages.',
        blocks: [
          {
            k: 'dl',
            rows: [
              { k: 'Name', v: ID.honorific_name },
              { k: 'Post-nominals', v: ID.post_nominals },
              { k: 'Position', v: `${ID.title}, ${ID.department}` },
              { k: 'Faculty', v: ID.faculty },
              { k: 'Institution', v: `${ID.institution} (${ID.institution_short}), ${ID.campus}` },
              { k: 'Languages', v: ID.languages.join(' · ') },
              {
                k: 'Engineering registration',
                v: 'Registered Engineer, Pakistan Engineering Council — PEC # COMP/21345'
              },
              { k: 'Supervision status', v: 'HEC Approved Supervisor (PhD / MPhil / MS)' },
              {
                k: 'Professional body',
                v: 'Project Management Institute (PMI) — PMP credential holder'
              },
              { k: 'Email', v: `<a href="mailto:${EMAIL}">${EMAIL}</a>`, html: true }
            ]
          },
          {
            k: 'affiliation',
            items: [
              {
                logo: LOGOS.punjab.src,
                alt: LOGOS.punjab.alt,
                width: LOGOS.punjab.width,
                height: LOGOS.punjab.height,
                role: 'Institution',
                name: 'University of the Punjab',
                body: 'Established 1882, Lahore. The appointment is as Associate Professor in the Department of Data Science.'
              },
              {
                logo: LOGOS.pucit.src,
                alt: LOGOS.pucit.alt,
                plate: LOGOS.pucit.plate,
                width: LOGOS.pucit.width,
                height: LOGOS.pucit.height,
                role: 'Faculty & department',
                name: 'PUCIT — Faculty of Computing & Information Technology',
                body: 'Punjab University College of Information Technology, home of the Department of Data Science.'
              }
            ],
            note:
              'Institutional marks are reproduced from the official university websites and state affiliation only. Independent technology projects are not endorsed by either institution.'
          },
          {
            k: 'notice',
            text:
              'ORCID and ResearchGate profiles were not located during verification and are therefore not listed. They are left empty in the data rather than guessed; add them to PROFILE_DATA.json → links once confirmed.'
          }
        ]
      },

      {
        k: 'section',
        tone: 'tint',
        blocks: [
          {
            k: 'cta',
            title: 'The next section is the work itself.',
            text:
              'Technology expertise, projects, research and collaboration areas each have a dedicated page, so nothing here has to be skimmed.',
            actions: [
              { label: 'Technology & expertise', href: 'technology.html', style: 'gold' },
              { label: 'Projects', href: 'projects.html', style: 'light' }
            ]
          }
        ]
      }
    ]
  };

  /* ======================================================================
     TECHNOLOGY & EXPERTISE
     ====================================================================== */
  const dom = (id) => P.expertise.find((d) => d.id === id);
  const ai = dom('ai');
  const dataDom = dom('data');
  const sw = dom('software');
  const sec = dom('security');
  const pick = (domain, names) => domain.items.filter((i) => names.indexOf(i.name) > -1);

  const techSection = (n, id, eyebrow, h2, lede, items, evidence, linkHref, linkLabel) => ({
    k: 'section',
    id,
    tone: n % 2 === 0 ? 'tint' : 'plain',
    eyebrow,
    h2,
    lede,
    blocks: [
      { k: 'skills', items },
      { k: 'notice', title: 'Evidence on this site', text: evidence },
      { k: 'moreLink', href: linkHref, label: linkLabel }
    ]
  });

  const technology = {
    out: 'technology.html',
    nav: 'technology',
    title: 'Technology & Expertise — AI, Machine Learning, Data Science, Software and AI Security',
    description:
      'Technology expertise of Dr. Muhammad Nadeem Majeed across artificial intelligence, machine learning and deep learning, generative AI and LLMs, agentic AI, data science and analytics, software engineering, and cybersecurity and AI security.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Technology & Expertise' }],
    images: 'None. Domain pages are typographic; the evidence is in linked repositories.',
    links: [
      { label: 'Artificial Intelligence', href: 'technology.html#artificial-intelligence' },
      { label: 'Machine Learning & Deep Learning', href: 'technology.html#machine-learning' },
      { label: 'Generative AI & LLMs', href: 'technology.html#generative-ai' },
      { label: 'Agentic AI', href: 'technology.html#agentic-ai' },
      { label: 'Data Science & Analytics', href: 'technology.html#data-science' },
      { label: 'Software Engineering', href: 'technology.html#software-engineering' },
      { label: 'Cybersecurity & AI Security', href: 'technology.html#cybersecurity' }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Technology & Expertise',
        title: 'Domains, evidence and honest depth labels.',
        lede:
          'Seven areas of technical practice, each supported by teaching material, published research or inspectable repositories. Where depth is academic rather than industrial, that is stated.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Technology & Expertise' }],
        facts: [
          { v: '7', k: 'Technical domains' },
          { v: '22', k: 'Public repositories & labs' },
          { v: '41', k: 'Peer-reviewed publications' }
        ]
      },
      {
        k: 'subnav',
        label: 'Technology domains',
        items: [
          { href: '#artificial-intelligence', label: 'Artificial Intelligence' },
          { href: '#machine-learning', label: 'ML & Deep Learning' },
          { href: '#generative-ai', label: 'Generative AI & LLMs' },
          { href: '#agentic-ai', label: 'Agentic AI' },
          { href: '#data-science', label: 'Data Science & Analytics' },
          { href: '#software-engineering', label: 'Software Engineering' },
          { href: '#cybersecurity', label: 'Cybersecurity & AI Security' }
        ]
      },
      {
        k: 'section',
        blocks: [
          {
            k: 'notice',
            text:
              'Reading the labels: “Applied & taught” means the capability is delivered in a course and exercised in practice. “Research & applied” means it is supported by published results. “Taught” and “Certified” mean exactly what they say. No proficiency percentages are used, because they cannot be defended.'
          }
        ]
      },
      techSection(
        1,
        'artificial-intelligence',
        'Domain 01',
        'Artificial Intelligence',
        'Artificial intelligence as a discipline rather than a slogan: search and reasoning, learning and evaluation, and the judgement to know which of those a problem actually needs.',
        ai.items,
        'Taught as a full undergraduate course (Artificial-Intelligence-Course) and as graduate Applied AI Engineering (AITopics). Applied in supervised theses spanning medical imaging, education technology and intelligent transportation.',
        'projects.html?cat=ai-ml',
        'AI & machine learning projects'
      ),
      techSection(
        2,
        'machine-learning',
        'Domain 02',
        'Machine Learning & Deep Learning',
        'Model choice, training discipline and evaluation — including the part most curricula skip: knowing when a model is not the answer.',
        [
          ...pick(ai, ['Machine Learning', 'Deep Learning']),
          ...pick(dataDom, ['Predictive Modelling']),
          ...pick(ai, ['Fine-tuning & model adaptation'])
        ],
        'Published work in medical image analysis and speech, plus supervised MS theses on Alzheimer’s detection from brain MR images, microbleed detection, crop pest classification and waste detection. MLOps and the Machine Learning Pipeline reference set carry the production side.',
        'projects.html?cat=ai-ml',
        'Machine learning projects'
      ),
      techSection(
        3,
        'generative-ai',
        'Domain 03',
        'Generative AI & LLMs',
        'Language-model applications engineered rather than demonstrated: structured prompting, retrieval, evaluation harnesses and cost-aware design.',
        [
          ...pick(ai, ['Generative AI & LLMs', 'Retrieval-Augmented Generation']),
          ...pick(dom('emerging'), ['Local & open-source LLMs'])
        ],
        'LangChain for Data Science and AITopics contain the working material; Streamlit for Data Science covers interactive applications. Prompt engineering and generative-AI security coursework completed on Coursera is listed as learning, not certification.',
        'projects.html?cat=ai-ml',
        'Generative AI projects'
      ),
      techSection(
        4,
        'agentic-ai',
        'Domain 04',
        'Agentic AI',
        'Agents that plan, call tools and act on external state introduce a new class of failure — and a new attack surface. Both are taught together.',
        [
          ...pick(ai, ['AI Agents & Agentic Systems']),
          ...pick(sec, ['Agent Security']),
          ...pick(dom('emerging'), ['Intelligent Automation', 'AI-assisted Software Development'])
        ],
        'AITopics covers agent construction and orchestration; Agent Security Labs is a reproducible environment for tool-use traces, prompt-injection surface and sandboxed evaluation; ML-Sec covers the adversarial side.',
        'projects.html?cat=security',
        'Security and agent projects'
      ),
      techSection(
        5,
        'data-science',
        'Domain 05',
        'Data Science & Analytics',
        'The working stack behind analysis that can be reproduced and defended — from data quality and leakage detection through to pipelines that survive contact with production.',
        dataDom.items,
        'Eight course repositories in the Data Science curriculum, including Introduction to Data Science, Probability and Statistics, Tools and Techniques, and Big Data Analytics. Analysis practice is also embedded in supervised theses across healthcare, agriculture and environmental monitoring.',
        'projects.html?cat=data-science',
        'Data science projects'
      ),
      techSection(
        6,
        'software-engineering',
        'Domain 06',
        'Software Engineering',
        'Architecture, systems and delivery practice — the engineering half of data science that most curricula leave out.',
        sw.items,
        'Software Engineering, Software Project Management, Database Systems Engineering and System Programming course repositories, plus a local-first productivity application (DayPilot) and LAN Share Chat as working applications.',
        'projects.html?cat=software',
        'Software engineering projects'
      ),
      techSection(
        7,
        'cybersecurity',
        'Domain 07',
        'Cybersecurity & AI Security',
        'Defensive engineering and risk reasoning applied to both conventional systems and machine-learning pipelines — threat modelling before technique.',
        sec.items,
        'ML-Sec (a 20-module machine learning security course with runnable labs), Securing AI Systems, Agent Security Labs, Information Security, Network Security and Cyber Security with Kali Linux. Network security practice is grounded in CCNA and JNCIA certification and five years administering campus infrastructure.',
        'projects.html?cat=security',
        'Cybersecurity and AI security projects'
      ),
      {
        k: 'section',
        eyebrow: 'How the domains connect',
        h2: 'The model is the easy part. The system around it is the work.',
        lede: P.ai_focus.industry_relevance,
        blocks: [
          {
            k: 'cta',
            title: 'See how these domains appear in practice.',
            text: 'Generative AI, agentic systems and AI security have their own page, with the reasoning behind each.',
            actions: [
              { label: 'AI & Innovation', href: 'ai-innovation.html', style: 'gold' },
              { label: 'Research & publications', href: 'research.html', style: 'light' }
            ]
          }
        ]
      }
    ]
  };

  /* ======================================================================
     PROJECTS
     ====================================================================== */
  const projects = {
    out: 'projects.html',
    nav: 'projects',
    title: 'Projects — AI, Data Science, Software Engineering and Educational Technology',
    description:
      'Twenty-two public repositories and laboratories by Dr. Muhammad Nadeem Majeed: applied AI engineering, machine learning security, data science courses, systems programming, developer tools and interactive educational laboratories.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Projects' }],
    images: 'None. Project cards are typographic; each links to its repository.',
    links: [
      { label: 'AI & Machine Learning projects', href: 'projects.html?cat=ai-ml' },
      { label: 'Cybersecurity & AI Security projects', href: 'projects.html?cat=security' },
      { label: 'Educational Technology projects', href: 'projects.html?cat=education' }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Projects',
        title: 'Open, inspectable work — with its status stated.',
        lede:
          'Repositories, laboratories and applications published so that the work can be read, run and criticised. Each entry says what kind of artefact it is and what state it is in.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Projects' }],
        facts: [
          { v: '22', k: 'Published projects' },
          { v: '6', k: 'Domains' },
          { v: '10', k: 'Funded research projects' }
        ]
      },
      {
        k: 'section',
        blocks: [
          {
            k: 'notice',
            text:
              'A course repository is not a product. Nothing on this page is presented as a commercial deployment, and no client work is implied. The repositories are teaching material, laboratories and tools, published openly.'
          },
          { k: 'projects', filter: true, detail: true }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Funded research',
        h2: 'Research projects held as Principal or Co-Principal Investigator.',
        lede: PJ.research_projects.intro,
        blocks: [
          {
            k: 'table',
            caption: 'Funded research projects, as recorded in the CV dated 19 January 2026',
            head: ['Project', 'Role', 'Period', 'Funding body', 'Amount (PKR)'],
            rows: PJ.research_projects.items.map((r) => [
              r.title,
              r.role,
              r.period,
              r.funder,
              r.amount_pkr ? r.amount_pkr.toLocaleString('en-US') : '—'
            ]),
            note: PJ.research_projects.note
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'International collaboration',
        h2: 'Research partnerships recorded in the CV.',
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: PJ.research_projects.international_collaboration.map((c) => ({
              meta: c.period,
              title: c.name,
              body: `${c.partners} — ${c.role}`
            }))
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        blocks: [
          {
            k: 'cta',
            title: 'Looking for the research behind the repositories?',
            text:
              'Publications, supervision themes and research interests are recorded separately, with bibliographic detail transcribed from the CV.',
            actions: [
              { label: 'Research & publications', href: 'research.html', style: 'gold' },
              { label: 'AI & Innovation', href: 'ai-innovation.html', style: 'light' }
            ]
          }
        ]
      }
    ]
  };

  /* ======================================================================
     AI & INNOVATION
     ====================================================================== */
  const aiPage = {
    out: 'ai-innovation.html',
    nav: 'ai',
    title: 'AI & Innovation — Generative AI, Agentic Systems and AI Security',
    description:
      'Generative AI, retrieval-augmented generation, agentic systems and AI security as taught and applied by Dr. Muhammad Nadeem Majeed: evaluation before deployment, retrieval over hallucination, and threat modelling before technique.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'AI & Innovation' }],
    images: 'None. This page uses the dark section treatment for emphasis instead of imagery.',
    links: [
      { label: 'Applied AI Engineering (AITopics)', href: 'https://github.com/nadeem-majeedch/AITopics' },
      { label: 'Agent Security Labs', href: 'https://github.com/nadeem-majeedch/agent-security-labs' },
      { label: 'Machine Learning Security (ML-Sec)', href: 'https://github.com/nadeem-majeedch/MLSec' }
    ],
    blocks: [
      {
        k: 'pageHero',
        dark: true,
        eyebrow: 'AI & Innovation',
        title: 'Generative AI, agents, and the engineering that makes them trustworthy.',
        lede: P.ai_focus.intro,
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'AI & Innovation' }],
        facts: [
          { v: '6', k: 'Areas of AI focus' },
          { v: '20', k: 'ML-Sec course modules' },
          { v: 'NIST AI 100-2', k: 'Threat-model reference' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'AI focus',
        h2: P.ai_focus.headline,
        lede:
          'Six areas where the work is current, each with the repository or course that carries it. The evidence line under every card is the artefact, not a claim.',
        blocks: [
          {
            k: 'cards',
            cols: 3,
            items: P.ai_focus.pillars.map((p) => ({
              title: p.title,
              body: p.body,
              meta: p.evidence
            }))
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Why this matters outside a classroom',
        h2: 'A demo is not a system.',
        lede: P.ai_focus.industry_relevance,
        blocks: [
          {
            k: 'cta',
            title: 'Discuss an AI problem that has to survive production.',
            text:
              'Evaluation, retrieval, agent guardrails and security review are the parts that decide whether an AI project is still running a year later.',
            actions: [
              { label: 'Collaboration areas', href: 'industry.html', style: 'gold' },
              { label: 'Contact', href: 'contact.html', style: 'light' }
            ]
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'AI security',
        h2: 'The attack surface moves when the model starts calling tools.',
        lede:
          'Machine-learning systems fail differently from conventional software: data poisoning, evasion, model extraction, membership inference, and — in agentic systems — prompt injection through tool output. The teaching material works from attacker goals and capability, mapped to NIST AI 100-2 and MITRE ATLAS rather than an invented taxonomy.',
        blocks: [
          { k: 'projects', category: 'security', detail: false, limit: 4 },
          { k: 'moreLink', href: 'projects.html?cat=security', label: 'All cybersecurity and AI security projects' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Applied AI work',
        h2: 'From notebook to deployed behaviour.',
        lede:
          'Course and laboratory repositories covering model training, fine-tuning, agent construction, evaluation and the operational discipline around them.',
        blocks: [
          { k: 'projects', category: 'ai-ml', detail: false, limit: 4 },
          { k: 'moreLink', href: 'projects.html?cat=ai-ml', label: 'All AI and machine learning projects' }
        ]
      }
    ]
  };

  /* ======================================================================
     INDUSTRY COLLABORATION
     ====================================================================== */
  const industry = {
    out: 'industry.html',
    nav: 'industry',
    title: 'Industry Collaboration — AI Advisory, Technical Review and Professional Training',
    description:
      'Collaboration areas for Dr. Muhammad Nadeem Majeed: AI and data science advisory, generative AI and agent architecture, independent technical review, and corporate training in AI, data science, AI security and project management.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Industry Collaboration' }],
    images: 'None.',
    links: [
      { label: 'Contact', href: 'contact.html' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nadeemajeedch/' }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Industry collaboration',
        title: 'Where academic judgement is useful outside the university.',
        lede:
          'Four areas of professional engagement. Each is described as capability and as an invitation to discuss — not as a portfolio of past commercial clients.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Industry Collaboration' }],
        facts: [
          { v: '4', k: 'Collaboration areas' },
          { v: 'PMP · PRINCE2 · PSM', k: 'Delivery credentials' },
          { v: 'Lahore', k: 'Based in Pakistan' }
        ]
      },
      {
        k: 'section',
        blocks: [
          { k: 'notice', tone: 'warn', title: 'A note on how this page should be read', text: P.collaboration_disclaimer }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Collaboration areas',
        h2: 'Four ways an institution or company can work with me.',
        lede:
          'The common thread is a decision that has to be defended: which model, which architecture, which risk, which evidence. That is the same question in a senate committee and in an engineering review.',
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: P.collaboration.map((c) => ({
              meta: c.lead,
              title: c.title,
              list: c.items,
              href: mailto(`${c.title} — enquiry`),
              linkLabel: 'Discuss this area'
            }))
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Professional training',
        h2: 'Courses taught by someone who teaches this for a living.',
        lede:
          'Training drawn from the same material used in graduate courses and open repositories, adapted to the audience and delivered with worked exercises rather than slideware.',
        blocks: [
          {
            k: 'cards',
            cols: 3,
            items: [
              {
                meta: 'Data & AI',
                title: 'Artificial Intelligence and Machine Learning',
                body: 'Foundations through applied model development, with evaluation and failure modes treated as first-class topics.'
              },
              {
                meta: 'Data & AI',
                title: 'Data Science with Python',
                body: 'Analysis workflow from data quality and exploratory work to modelling, visualisation and reporting.'
              },
              {
                meta: 'Generative AI',
                title: 'Generative AI, prompt engineering and agents',
                body: 'LLM application design, retrieval, tool use and evaluation — with the security surface included.'
              },
              {
                meta: 'Security',
                title: 'AI security and secure ML engineering',
                body: 'Threat modelling for ML systems, adversarial evaluation, and deployment hardening including secrets, model cards and governance.'
              },
              {
                meta: 'Security',
                title: 'Cybersecurity fundamentals and network security',
                body: 'Risk frameworks, access control, traffic analysis and intrusion detection, grounded in CCNA/JNCIA practice.'
              },
              {
                meta: 'Delivery',
                title: 'Project management — PMP, PRINCE2 Agile, Scrum',
                body: 'Certification-aligned delivery training from a certified practitioner who also teaches project management at graduate level.'
              }
            ]
          },
          {
            k: 'notice',
            text:
              'Training is delivered directly, not through an intermediary platform. Scope, format, duration and scheduling are agreed individually; the CV and the course repositories show the depth of material available.'
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'How an engagement is discussed',
        h2: 'Three principles, stated plainly.',
        blocks: [
          {
            k: 'proseList',
            items: [
              {
                h: 'The problem is defined before the technique is chosen',
                p:
                  'A first conversation establishes what decision the work has to support, what evidence would change it, and what constraints — data, time, regulation — are real. Model selection comes after that, not before.'
              },
              {
                h: 'University commitments come first',
                p:
                  'Teaching, supervision and committee responsibilities at the University of the Punjab take precedence. Engagements are scoped around them, and any conflict of interest or institutional approval requirement is raised at the start.'
              },
              {
                h: 'Claims are limited to what can be evidenced',
                p:
                  'This site does not list clients, revenue or deployment metrics, because none have been published. Any engagement reference would require written permission and would be stated as what it was.'
              }
            ]
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        blocks: [
          {
            k: 'cta',
            title: 'Start with the problem you are trying to solve.',
            text: CT.availability,
            actions: [
              { label: 'Email me', href: mailto('Collaboration enquiry'), style: 'gold' },
              {
                label: 'Connect on LinkedIn',
                href: L.linkedin,
                style: 'light'
              }
            ]
          }
        ]
      }
    ]
  };

  /* ======================================================================
     CONTACT
     ====================================================================== */
  const contact = {
    out: 'contact.html',
    nav: 'contact',
    title: 'Contact — Dr. Muhammad Nadeem Majeed, University of the Punjab',
    description:
      'Contact details for Engr. Dr. Muhammad Nadeem Majeed, Associate Professor, Department of Data Science, Faculty of Computing & Information Technology, University of the Punjab, Lahore. Email, office, department address and professional profiles.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Contact' }],
    images: 'None.',
    links: [
      { label: 'Email', href: `mailto:${EMAIL}` },
      { label: 'LinkedIn', href: L.linkedin },
      { label: 'GitHub', href: L.github },
      { label: 'Google Scholar', href: L.google_scholar }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Contact',
        title: "Let's discuss teaching, research or a technical problem.",
        lede:
          'Email is the fastest route and is checked most reliably. For research collaboration, include the problem you are working on and the timeline you have in mind.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Contact' }],
        actions: [
          { label: 'Email me', href: mailto('Enquiry from the portfolio site'), style: 'primary' },
          ...(PUBLISH.cv
            ? [{ label: 'Download CV (PDF)', href: 'assets/Nadeem-Majeed-CV.pdf', style: 'ghost', download: true }]
            : [])
        ]
      },
      {
        k: 'section',
        eyebrow: 'Direct details',
        h2: 'Department of Data Science, University of the Punjab.',
        blocks: [
          {
            k: 'dl',
            rows: [
              { k: 'Email', v: `<a href="mailto:${EMAIL}">${EMAIL}</a>`, html: true },
              ...(PUBLISH.alternateEmail
                ? [{ k: 'Alternate email', v: `<a href="mailto:${CT.email_secondary}">${CT.email_secondary}</a>`, html: true }]
                : []),
              { k: 'Office', v: CT.phone_office },
              ...(PUBLISH.mobile ? [{ k: 'Mobile', v: CT.phone_mobile }] : []),
              { k: 'Department', v: `${ID.department}, ${ID.faculty}` },
              { k: 'Institution', v: `${ID.institution} (${ID.institution_short}), ${ID.campus}` },
              { k: 'Address', v: CT.postal_address },
              ...(PUBLISH.cv
                ? [{ k: 'CV', v: `<a href="assets/Nadeem-Majeed-CV.pdf" download>Download the CV (PDF, dated 19 January 2026)</a>`, html: true }]
                : [])
            ]
          },
          {
            k: 'notice',
            text:
              'These details are reproduced from the CV. The University of the Punjab faculty directory lists a different departmental telephone number; both are recorded in the content audit and the CV value is used here.'
          }
        ],
        aside: {
          title: 'Availability',
          blocks: [
            { k: 'p', text: CT.availability },
            {
              k: 'ul',
              style: 'plain',
              items: [
                'Research collaboration and co-supervision',
                'PhD / MPhil / MS supervision enquiries',
                'Curriculum and programme development',
                'Corporate training and technical review'
              ]
            }
          ]
        }
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Professional profiles',
        h2: 'Verified public profiles.',
        lede:
          'Only profiles that were located and checked are linked. ORCID and ResearchGate are intentionally absent rather than guessed.',
        blocks: [
          {
            k: 'cards',
            cols: 3,
            items: [
              {
                meta: 'Code',
                title: 'GitHub',
                body: 'Twenty-two public repositories: course material, laboratories and applications.',
                href: L.github,
                linkLabel: 'github.com/nadeem-majeedch'
              },
              {
                meta: 'Professional network',
                title: 'LinkedIn',
                body: 'Professional profile and direct messaging.',
                href: L.linkedin,
                linkLabel: 'linkedin.com/in/nadeemajeedch'
              },
              {
                meta: 'Research',
                title: 'Google Scholar',
                body: 'Publication record and citation profile.',
                href: L.google_scholar,
                linkLabel: 'Scholar profile'
              },
              {
                meta: 'Institution',
                title: 'Department profile',
                body: 'Department of Data Science, PUCIT.',
                href: L.university_profile,
                linkLabel: 'pucit.edu.pk'
              },
              {
                meta: 'Institution',
                title: 'University directory',
                body: 'Faculty entry at the University of the Punjab.',
                href: L.university_directory,
                linkLabel: 'pu.edu.pk'
              },
              ...(PUBLISH.cv
                ? [{
                    meta: 'Document',
                    title: 'Curriculum vitae',
                    body: 'PDF copy of the CV dated 19 January 2026.',
                    href: 'assets/Nadeem-Majeed-CV.pdf',
                    linkLabel: 'Download PDF'
                  }]
                : [])
            ]
          }
        ]
      },
      {
        k: 'section',
        blocks: [
          {
            k: 'cta',
            title: 'One email is enough to start.',
            text:
              'Describe the problem, the decision you need to make, and the timeline. If it is outside my area, I will say so rather than stretch the answer.',
            actions: [{ label: `Email ${EMAIL}`, href: mailto('Enquiry from the portfolio site'), style: 'gold' }]
          }
        ]
      }
    ]
  };

  return { home, about, technology, projects, aiPage, industry, contact };
}
