/* ==========================================================================
   content/academic.mjs — Academic Profile overview and its six sub-pages.
   ========================================================================== */
import { ACADEMIC_NAV, LOGOS } from './site.mjs';
import { CREDLY_BADGES, CREDLY_PROFILE } from './credly.mjs';

export default function pages(DATA) {
  const P = DATA.profile;
  const EXP = DATA.experience;
  const C = DATA.courses;
  const ID = P.identity;

  const sub = (key, out, title, description, blocks, extra = {}) => ({
    out,
    nav: 'academic',
    subnav: true,
    title,
    description,
    breadcrumb: [
      { label: 'Home', href: 'index.html' },
      { label: 'Academic Profile', href: 'academic.html' },
      { label: (ACADEMIC_NAV.find((n) => n.key === key) || {}).label || title }
    ],
    images: 'None.',
    ...extra,
    blocks
  });

  const overview = {
    out: 'academic.html',
    nav: 'academic',
    title: 'Academic Profile — Teaching, Supervision and Leadership | Dr. Nadeem Majeed',
    description:
      'Academic profile of Engr. Dr. Muhammad Nadeem Majeed, Associate Professor of Data Science at the University of the Punjab: qualifications, twenty-four years of teaching, postgraduate supervision, programme coordination and academic governance.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Academic Profile' }],
    images: 'None.',
    links: ACADEMIC_NAV.map((n) => ({ label: n.label, href: n.href })),
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile',
        title: 'Twenty-four years of teaching, supervision and academic service.',
        lede:
          'Appointments from lecturer to associate professor across five institutions, doctoral and postgraduate supervision, and the administrative work that keeps a faculty functioning: programme coordination, admissions, quality assurance, committees and institutional IT.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Academic Profile' }],
        facts: [
          { v: 'Associate Professor', k: 'Since September 2020' },
          { v: 'HEC Approved', k: 'PhD / MPhil / MS supervisor' },
          { v: '80+', k: 'Undergraduate projects supervised' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'The profile in six parts',
        h2: 'What a doctoral committee, a dean or a prospective student needs to check.',
        lede:
          'Each area has its own page so that the evidence — dates, committees, course lists, supervision themes — is recorded in full rather than summarised into a paragraph.',
        blocks: [
          {
            k: 'pagelinks',
            items: [
              {
                href: 'academic/education.html',
                eyebrow: '01',
                title: 'Education & Qualifications',
                desc: 'PhD Computer Engineering (UET Taxila, 2015), MS Computer Engineering (2008), Master of Computer Science (Hamdard University, 1999–2001).',
                more: 'Qualifications'
              },
              {
                href: 'academic/experience.html',
                eyebrow: '02',
                title: 'Professional Experience',
                desc: 'Six appointments from 2001 to the present, including Director IT at UET Taxila and Director of Postgraduate Studies.',
                more: 'Appointments'
              },
              {
                href: 'academic/teaching.html',
                eyebrow: '03',
                title: 'Teaching & Courses',
                desc: 'Eight course groups across data science, AI, programming, networks, security and software engineering — with open course material where it exists.',
                more: 'Courses'
              },
              {
                href: 'academic/supervision.html',
                eyebrow: '04',
                title: 'Student Supervision',
                desc: 'Doctoral theses, MS research themes and more than eighty undergraduate final-year projects, with student names withheld.',
                more: 'Supervision'
              },
              {
                href: 'academic/leadership.html',
                eyebrow: '05',
                title: 'Academic Leadership',
                desc: 'Nineteen committee, board and programme roles across three universities, including two committee chairmanships.',
                more: 'Leadership'
              },
              {
                href: 'academic/certifications.html',
                eyebrow: '06',
                title: 'Certifications & Achievements',
                desc: 'PMP, PRINCE2 Agile, PSM, Six Sigma, ITIL, CCNA and JNCIA, plus PEC registration, HEC approval and continuous professional development.',
                more: 'Credentials'
              }
            ]
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Academic identity',
        h2: 'What the academic work is actually about.',
        blocks: [
          {
            k: 'prose',
            items: [
              'The teaching load has always been broad: programming and data structures at the start, then databases, operating systems, networks, software engineering, information security, and — since joining the Department of Data Science — machine learning, MLOps, applied AI engineering and generative AI. That breadth is deliberate. It is difficult to teach MLOps honestly without having administered the systems the models eventually run on.',
              'The research has followed a similar pattern of moving toward whatever a real deployment makes difficult: handoff decisions in vehicular networks for the doctorate, medical image analysis in supervised theses with clinical collaborators, software change-request mining with industry-adjacent datasets, and now the security and operational discipline of machine-learning systems.',
              'The administrative work is the part that rarely appears on a profile and shapes everything else: directing postgraduate studies at UET Taxila for six years, coordinating postgraduate studies in the Department of Data Science, chairing the Campus Management System and Course Allocation committees, and sitting on doctoral programme, tenure review and board-of-studies committees.'
            ]
          },
          {
            k: 'dl',
            rows: [
              { k: 'Department', v: `${ID.department}, ${ID.faculty}` },
              { k: 'Institution', v: `${ID.institution} (${ID.institution_short}), ${ID.campus}` },
              { k: 'Position', v: `${ID.title} (since September 2020)` },
              { k: 'Supervision status', v: 'HEC Approved Supervisor — PhD / MPhil / MS' },
              { k: 'Engineering registration', v: 'Pakistan Engineering Council — PEC # COMP/21345' }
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
                body: 'Established 1882, Lahore. Associate Professor in the Department of Data Science since September 2020.'
              },
              {
                logo: LOGOS.pucit.src,
                alt: LOGOS.pucit.alt,
                plate: LOGOS.pucit.plate,
                width: LOGOS.pucit.width,
                height: LOGOS.pucit.height,
                role: 'Faculty & department',
                name: 'PUCIT — Faculty of Computing & Information Technology',
                body: 'The computing faculty of the University of the Punjab, where the Department of Data Science sits.'
              }
            ],
            note: 'Institutional marks indicate affiliation only and are reproduced from the official university websites.'
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Research interests',
        h2: 'Declared interests, carried from the CV.',
        blocks: [
          { k: 'ul', items: EXP.research_interests },
          { k: 'moreLink', href: 'research.html', label: 'Research & publications' }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        blocks: [
          {
            k: 'cta',
            title: 'Prospective PhD or MS students: start with the research direction.',
            text:
              'Supervision themes and current openings are listed on the supervision page. Student names are deliberately omitted there to respect privacy.',
            actions: [
              { label: 'Student supervision', href: 'academic/supervision.html', style: 'gold' },
              { label: 'Contact', href: 'contact.html', style: 'light' }
            ]
          }
        ]
      }
    ]
  };

  /* ------------------------------------------------------------ education */
  const education = sub(
    'education',
    'academic/education.html',
    'Education & Qualifications — PhD Computer Engineering, UET Taxila',
    'Academic qualifications of Dr. Muhammad Nadeem Majeed: PhD in Computer Engineering from UET Taxila (2015), MS in Computer Engineering (2008), and a Master of Computer Science from Hamdard University (1999–2001).',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Education',
        title: 'Education & qualifications.',
        lede:
          'Doctoral research in mobility management for vehicular ad-hoc networks, preceded by postgraduate work in computer engineering and a first master’s in computer science.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Education' }
        ],
        facts: [
          { v: '2015', k: 'PhD, UET Taxila' },
          { v: '2008', k: 'MS Computer Engineering' },
          { v: '1999–2001', k: 'Master of Computer Science' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Degrees',
        h2: 'Three qualifications, in reverse chronological order.',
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
          {
            k: 'notice',
            text:
              'Degree titles and years are transcribed from the CV dated 19 January 2026. Where a formal academic record differs in wording, the university register takes precedence.'
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Doctoral work',
        h2: 'What the PhD addressed, in plain terms.',
        blocks: [
          {
            k: 'prose',
            items: [
              'Vehicles move, and networks notice. A handoff decision that looks optimal on a static diagram can fail once packet loss, delay and speed are real. The doctoral work addressed delay- and packet-loss-aware vertical and horizontal handoff algorithms for vehicular ad-hoc networks — the problem of deciding when a moving node should leave one network for another, and doing so without breaking the session it is carrying.',
              'The research sat at the boundary between networking theory and deployment constraints: the algorithms had to be evaluated against conditions that occur on a road, not just in a simulator configuration chosen to flatter them. That habit — asking whether a result survives contact with a real system — carried directly into later work on wireless body-area networks, medical imaging and, eventually, the operational side of machine learning.'
            ]
          },
          {
            k: 'dl',
            rows: [
              { k: 'Degree', v: EXP.education[0].degree },
              { k: 'Institution', v: EXP.education[0].institution },
              { k: 'Year', v: EXP.education[0].year },
              { k: 'Thesis', v: EXP.education[0].thesis },
              { k: 'Fields', v: EXP.education[0].fields }
            ]
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Continuing development',
        h2: 'Formal training after the degrees.',
        lede:
          'Institutional and professional training recorded in the CV, distinct from the certifications listed on the credentials page.',
        blocks: [
          {
            k: 'table',
            head: ['Programme', 'Provider', 'Year', 'Duration'],
            rows: P.certifications.training.map((t) => [t.name, t.provider, t.year || '—', t.duration || '—'])
          },
          { k: 'moreLink', href: 'academic/certifications.html', label: 'Certifications and credentials' }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Current appointment',
        h2: 'Where the qualifications are now applied.',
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
                body: 'Associate Professor, Department of Data Science, Faculty of Computing & Information Technology — since September 2020.'
              }
            ],
            note: 'Degrees were awarded by UET Taxila and Hamdard University; the institutional mark shown here indicates the current appointment only.'
          }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic.html', label: 'Academic profile' },
        next: { href: 'academic/experience.html', label: 'Professional experience' }
      }
    ]
  );

  /* ----------------------------------------------------------- experience */
  const experience = sub(
    'experience',
    'academic/experience.html',
    'Professional Experience — 24 Years in Higher Education',
    'Professional appointments of Dr. Muhammad Nadeem Majeed: Lecturer (2001–2002), Lecturer at Arid Agriculture University (2002–2008), NUST SEECS (2008–2009), and UET Taxila (2009–2020) before joining the University of the Punjab as Associate Professor in 2020.',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Experience',
        title: 'Professional experience.',
        lede:
          'Six appointments across five institutions since 2001, including a concurrent period as Director IT at UET Taxila and eight years directing postgraduate studies in its Software Engineering Department.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Experience' }
        ],
        facts: [
          { v: '6', k: 'Appointments' },
          { v: '5', k: 'Institutions' },
          { v: '2020–', k: 'University of the Punjab' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Appointments',
        h2: 'Current and previous positions.',
        lede:
          'Dates and responsibilities are reproduced from the CV. Two roles overlap deliberately: the Director IT appointment at UET Taxila ran alongside an Assistant Professorship from 2009 to 2011.',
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
          {
            k: 'affiliation',
            items: [
              {
                logo: LOGOS.punjab.src,
                alt: LOGOS.punjab.alt,
                width: LOGOS.punjab.width,
                height: LOGOS.punjab.height,
                role: 'Current appointment',
                name: 'University of the Punjab',
                body: 'Associate Professor, Department of Data Science — September 2020 to present.'
              },
              {
                logo: LOGOS.pucit.src,
                alt: LOGOS.pucit.alt,
                plate: LOGOS.pucit.plate,
                width: LOGOS.pucit.width,
                height: LOGOS.pucit.height,
                role: 'Departmental affiliation',
                name: 'PUCIT — Faculty of Computing & Information Technology',
                body: 'Punjab University College of Information Technology, Lahore.'
              }
            ],
            note: 'Institutional marks indicate affiliation only. The five teaching institutions listed above include UET Taxila, NUST SEECS and Arid Agriculture University.'
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Infrastructure and systems',
        h2: 'The non-academic work that made the academic work possible.',
        blocks: [
          {
            k: 'prose',
            items: [
              'Between 2009 and 2011 the Director IT role at UET Taxila covered procurement policy, technology decision-making, and the operation of university IT services: a 2,500+ node LAN/WAN that was designed, implemented and administered in-house, a campus-wide 802.11 b/g wireless deployment with a one-kilometre radius, Exchange 2003 and Kerio mail administration, and the monitoring and documentation that keeps a network auditable.',
              'Earlier, at NUST SEECS, the work included managing infrastructure for the PERN performance-monitoring initiative (PETWORK) and acting as project manager and network administrator for the MAGGIE research project with SLAC in the United States. Those years explain why the current teaching on MLOps and systems programming is not theoretical.'
            ]
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Teaching institutions',
        h2: 'Where the courses have been taught.',
        blocks: [
          { k: 'ul', items: C.institutions_taught },
          { k: 'moreLink', href: 'academic/teaching.html', label: 'Teaching and courses' }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/education.html', label: 'Education & qualifications' },
        next: { href: 'academic/teaching.html', label: 'Teaching & courses' }
      }
    ]
  );

  /* -------------------------------------------------------------- teaching */
  const teaching = sub(
    'teaching',
    'academic/teaching.html',
    'Teaching & Courses — Data Science, Artificial Intelligence and Software Engineering',
    'Courses taught by Dr. Muhammad Nadeem Majeed across eight groups: data science, artificial intelligence and machine learning, programming, computer science foundations, computer networks, information security, software engineering, and emerging technologies — with open course repositories.',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Teaching',
        title: 'Teaching & courses.',
        lede:
          'Taught at undergraduate, graduate and professional levels across five institutions. Where a public repository exists it is linked: the material is open, and so is the standard it holds itself to.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Teaching' }
        ],
        facts: [
          { v: '8', k: 'Course groups' },
          { v: '5', k: 'Institutions' },
          { v: '20+', k: 'Open course repositories' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Course catalogue',
        h2: 'What is taught, and where the material lives.',
        lede:
          'Course repositories are teaching material, not deployed learning platforms. Several include verification steps and knowledge checks so a student without an instructor in the room can still test themselves.',
        blocks: [{ k: 'courses' }]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Teaching philosophy',
        h2: 'Assessment by artefact, not by recall.',
        blocks: [
          { k: 'quote', text: C.teaching_philosophy.statement },
          { k: 'ul', items: C.teaching_philosophy.practices },
          {
            k: 'notice',
            text:
              'Every lab states what “done” looks like, and every repository states what has and has not been tested. Where a module is incomplete, the material says so rather than implying a finished product.'
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Institutions',
        h2: 'Five universities, one curriculum habit.',
        blocks: [
          { k: 'ul', items: C.institutions_taught },
          {
            k: 'prose',
            items: [
              'The same course taught at a different institution is not the same course. Cohort preparation, laboratory access and assessment regulations differ, and material that assumes a GPU cluster fails in a lab with shared desktops. The repositories reflect that: local-first labs, free tools, and explicit statements of what hardware a module needs.'
            ]
          }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/experience.html', label: 'Professional experience' },
        next: { href: 'academic/supervision.html', label: 'Student supervision' }
      }
    ]
  );

  /* ----------------------------------------------------------- supervision */
  const S = EXP.supervision;
  const half = Math.ceil(S.ms_themes.length / 2);
  const supervision = sub(
    'supervision',
    'academic/supervision.html',
    'Student Supervision — PhD, MS and Undergraduate Research',
    'Postgraduate and doctoral supervision by Dr. Muhammad Nadeem Majeed: PhD theses in predictive analytics, adversarial attacks and secure protocols, twenty-nine MS research themes, and more than eighty undergraduate final-year projects. Student names withheld.',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Supervision',
        title: 'Student supervision & mentorship.',
        lede:
          'Supervision across two decades, from final-year projects to doctoral theses. Student names are deliberately omitted; research themes are shown so prospective students can see the direction of the group.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Supervision' }
        ],
        facts: [
          { v: '6', k: 'Doctoral themes' },
          { v: '29', k: 'MS research themes' },
          { v: '80+', k: 'Undergraduate projects' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Doctoral supervision',
        h2: 'PhD research themes and status.',
        lede: S.summary,
        blocks: [
          {
            k: 'table',
            caption: 'Doctoral research themes, as recorded in the CV. Completions should be verified against departmental records before formal use.',
            head: ['Research theme', 'Status'],
            rows: S.phd.map((p) => [p.theme, p.status])
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'MS / postgraduate supervision',
        h2: 'Twenty-nine research themes.',
        lede:
          'Themes span medical imaging, wireless and body-area networks, software quality, security assessment, recommender systems, computer vision and applied machine learning. Listed without student names.',
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: [
              { title: 'Themes 1–' + half, list: S.ms_themes.slice(0, half), quiet: true },
              { title: 'Themes ' + (half + 1) + '–' + S.ms_themes.length, list: S.ms_themes.slice(half), quiet: true }
            ]
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Current supervision',
        h2: 'In progress at the time of writing.',
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: [
              { meta: 'MS', title: 'Currently under supervision', list: S.current_ms },
              {
                meta: S.undergraduate.count,
                title: 'Undergraduate final-year projects',
                body: S.undergraduate.note
              }
            ]
          },
          {
            k: 'notice',
            tone: 'warn',
            title: 'Data quality note',
            text: S.data_quality
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Prospective students',
        h2: 'What to bring to a first conversation.',
        blocks: [
          {
            k: 'proseList',
            items: [
              {
                h: 'A problem, not a technology',
                p:
                  '“I want to use transformers” is a technique in search of a question. A stronger starting point is the decision the work should support and the evidence that would change it.'
              },
              {
                h: 'Something you have already built',
                p:
                  'A notebook, a repository, a measured result — anything that shows how you work. The course repositories on this site are a reasonable indication of the level expected.'
              },
              {
                h: 'Realistic access to data and compute',
                p:
                  'Several of the strongest completed theses used public datasets and modest hardware. Say what you have access to early; it shapes the topic, not the ambition.'
              }
            ]
          },
          { k: 'moreLink', href: 'contact.html', label: 'Contact details for supervision enquiries' }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/teaching.html', label: 'Teaching & courses' },
        next: { href: 'academic/leadership.html', label: 'Academic leadership' }
      }
    ]
  );

  /* ------------------------------------------------------------ leadership */
  const leadership = sub(
    'leadership',
    'academic/leadership.html',
    'Academic Leadership — Committees, Boards and Programme Coordination',
    'Academic leadership and governance roles of Dr. Muhammad Nadeem Majeed: Program Coordinator for Postgraduate Studies, Chair of the Campus Management System and Course Allocation committees, doctoral programme and tenure review committees, boards of studies, and Director of Postgraduate Studies at UET Taxila.',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Leadership',
        title: 'Academic leadership & governance.',
        lede:
          'Nineteen committee, board and programme roles across three universities. Two are chairmanships; the rest are the reviewing, admissions and quality-assurance work that decides how a faculty actually runs.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Leadership' }
        ],
        facts: [
          { v: '19', k: 'Committee roles' },
          { v: '2', k: 'Chairmanships' },
          { v: '3', k: 'Universities' }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Programme leadership',
        h2: 'Coordination and chairmanships.',
        blocks: [
          {
            k: 'cards',
            cols: 3,
            items: [
              {
                meta: '2021 – present',
                title: 'Program Coordinator, Postgraduate Studies',
                body: 'Department of Data Science, University of the Punjab. Coordination of MS and PhD programme administration.'
              },
              {
                meta: 'Present',
                title: 'Chairperson, Campus Management System Committee',
                body: 'Digital academic infrastructure — development and implementation across the faculty.'
              },
              {
                meta: '2023 – present',
                title: 'Chairperson, Course Allocation Committee',
                body: 'Faculty of Computing & Information Technology, University of the Punjab.'
              }
            ]
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Governance record',
        h2: 'All roles, as recorded in the CV.',
        blocks: [
          {
            k: 'table',
            head: ['Role', 'Body', 'Period'],
            rows: EXP.leadership.map((l) => [l.role, l.body, l.period])
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'What this work involves',
        h2: 'The unglamorous half of an academic career.',
        blocks: [
          {
            k: 'prose',
            items: [
              'Committee work is where curriculum decisions are actually made: which course is compulsory, which elective survives a credit-hour reduction, whether a thesis submission meets the standard, and what happens when a faculty grows faster than its timetable can absorb. Sitting on boards of studies at three universities — Punjab, Gujrat and GCU Faisalabad — means seeing the same questions answered differently, which is useful when defending an answer at home.',
              'The Campus Management System chairmanship is closer to engineering than governance: academic records, scheduling and student-facing services that either work quietly or become the most visible failure in the institution. Treating that as a systems problem rather than an administrative one is the same instinct that produced MLOps and systems-programming course material.'
            ]
          },
          {
            k: 'notice',
            text:
              'Roles and periods are transcribed from the CV. Committee membership changes annually; confirm current appointments with the department before quoting them in a formal document.'
          }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/supervision.html', label: 'Student supervision' },
        next: { href: 'academic/certifications.html', label: 'Certifications & achievements' }
      }
    ]
  );

  /* -------------------------------------------------------- certifications */
  const CR = P.certifications;
  const certifications = sub(
    'certifications',
    'academic/certifications.html',
    'Certifications & Credentials — verified Credly badges, PMP, PRINCE2 Agile, PSM, ITIL, CCNA and JNCIA',
    'Verified digital credentials of Dr. Muhammad Nadeem Majeed: 23 Credly badges from PMI, PeopleCert, Scrum.org and Coursera, plus PMP, PRINCE2 Agile, Professional Scrum Master, Lean Six Sigma, ITIL, CCNA, JNCIA, PEC registration and HEC approved supervisor status.',
    [
      {
        k: 'pageHero',
        eyebrow: 'Academic profile · Credentials',
        title: 'Certifications & professional development.',
        lede:
          'Verified digital badges, professional certifications, statutory registration and continuous technical development — the reason programme coordination and technical delivery are described in the same breath.',
        breadcrumb: [
          { label: 'Home', href: 'index.html' },
          { label: 'Academic Profile', href: 'academic.html' },
          { label: 'Certifications' }
        ],
        facts: [
          { v: '23', k: 'Verified Credly badges' },
          { v: '7', k: 'Professional certifications' },
          { v: '2', k: 'Statutory registrations' }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Verified digital credentials',
        h2: 'Badges issued, hosted and verified by the awarding organisation.',
        lede:
          'Every credential below is a public badge on Credly. The artwork is the issuer\u2019s own; the dates and skills are taken from the badge record; the verification link opens the credential at its source rather than on this site.',
        blocks: [
          {
            k: 'badges',
            items: CREDLY_BADGES,
            profileUrl: CREDLY_PROFILE,
            introHtml:
              '<strong>23 public badges</strong> from the Project Management Institute, PeopleCert, Scrum.org and Coursera. Badges whose validity window has closed keep their recorded expiry date rather than being removed.'
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Professional certifications',
        h2: 'Seven credentials, each with an issuing body.',
        blocks: [
          {
            k: 'table',
            head: ['Certification', 'Issuing body', 'Year'],
            rows: CR.professional.map((c) => [c.name, c.issuer, c.year || '—']),
            note:
              'Credential identifiers and years are recorded only where the CV states them. Certifications without a recorded year are listed without one rather than assigned an approximate date.'
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Registration & recognition',
        h2: 'Statutory and national recognition.',
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: CR.registration.map((r) => ({
              meta: r.issuer,
              title: r.name,
              body: r.reference ? `Reference: ${r.reference}` : 'Approved supervisor status for PhD, MPhil and MS supervision.'
            }))
          },
          {
            k: 'dl',
            rows: P.memberships.map((m) => ({
              k: m.name,
              v: `${m.role}${m.reference ? ` — ${m.reference}` : ''}${m.note ? `. ${m.note}` : ''}`
            }))
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Institutional training',
        h2: 'Programmes attended as a faculty member.',
        blocks: [
          {
            k: 'table',
            head: ['Programme', 'Provider', 'Year', 'Duration'],
            rows: CR.training.map((t) => [t.name, t.provider, t.year || '—', t.duration || '—'])
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        eyebrow: 'Continuous professional development',
        h2: 'Coursera coursework, listed as learning.',
        lede: CR.coursera.note,
        blocks: [
          {
            k: 'cards',
            cols: 2,
            items: CR.coursera.groups.map((g) => ({
              meta: `${g.courses.length} courses`,
              title: g.title,
              list: g.courses,
              quiet: true
            }))
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Awards',
        h2: 'Why there is no awards section.',
        blocks: [
          { k: 'notice', tone: 'warn', title: 'Recorded, not invented', text: EXP.awards.note }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/leadership.html', label: 'Academic leadership' },
        next: { href: 'research.html', label: 'Research & publications' }
      }
    ]
  );

  return [overview, education, experience, teaching, supervision, leadership, certifications];
}
