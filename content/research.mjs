/* ==========================================================================
   content/research.mjs — Research & Publications.
   ========================================================================== */
import { PUBLISH } from './site.mjs';

export default function pages(DATA) {
  const PB = DATA.publications;
  const EXP = DATA.experience;
  const PJ = DATA.projects;
  const P = DATA.profile;

  const counts = PB.publications.reduce((acc, p) => {
    acc[p.type] = (acc[p.type] || 0) + 1;
    return acc;
  }, {});
  const years = PB.publications.map((p) => p.year).filter(Boolean);
  const incomplete = PB.publications.filter((p) => p.incomplete).length;

  const research = {
    out: 'research.html',
    nav: 'research',
    title: 'Research & Publications — 41 Peer-Reviewed Contributions',
    description:
      'Forty-one peer-reviewed publications by Dr. Muhammad Nadeem Majeed: thirty-four journal articles, six conference papers and a Springer book chapter, with search and filtering by year and type. Bibliographic detail transcribed from the CV.',
    breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Research & Publications' }],
    images: 'None. Publication records are typographic and link to publisher pages where a DOI exists.',
    links: [
      { label: 'Google Scholar', href: P.links.google_scholar },
      ...(PUBLISH.cv ? [{ label: 'CV (PDF)', href: 'assets/Nadeem-Majeed-CV.pdf' }] : []),
      { label: 'Funded research projects', href: 'projects.html#funded' }
    ],
    blocks: [
      {
        k: 'pageHero',
        eyebrow: 'Research & publications',
        title: 'Forty-one peer-reviewed contributions.',
        lede:
          'Journal articles, IEEE and ACM conference papers, and a Springer book chapter. Records are transcribed from the CV with author order preserved; incomplete entries are marked rather than completed by guesswork.',
        breadcrumb: [{ label: 'Home', href: 'index.html' }, { label: 'Research & Publications' }],
        facts: [
          { v: String(PB.publications.length), k: 'Total records' },
          { v: `${years.length ? Math.min(...years) : '—'}–${years.length ? Math.max(...years) : '—'}`, k: 'Publication years' },
          { v: String(incomplete), k: 'Records pending verification' }
        ]
      },
      {
        k: 'section',
        blocks: [
          { k: 'stats', items: [
            { value: String(counts.journal || 0), label: 'Journal articles', note: 'HEC-recognised and international journals' },
            { value: String(counts.conference || 0), label: 'Conference papers', note: 'IEEE and ACM proceedings' },
            { value: String(counts.book_chapter || 0), label: 'Book chapter', note: 'Springer' },
            { value: String(PJ.research_projects.items.length), label: 'Funded projects', note: 'Principal or Co-Principal Investigator' }
          ] }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Search the record',
        h2: 'All publications, filterable by year and type.',
        lede:
          'Search covers titles, author lists and venues. Records without a verified year are dated last rather than assigned a plausible one.',
        blocks: [
          { k: 'pubs' },
          {
            k: 'notice',
            text: `Where the CV lacks a complete author list or a year for a record, the entry says so instead of filling the gap. ${incomplete} of ${PB.publications.length} records carry a verification note for exactly that reason.`
          },
          {
            k: 'dl',
            rows: [
              {
                k: 'Profiles',
                v: `<a href="${P.links.google_scholar}" target="_blank" rel="noopener noreferrer">Google Scholar</a> · <a href="${P.links.university_profile}" target="_blank" rel="noopener noreferrer">Department profile</a>${PUBLISH.cv ? ' · <a href="assets/Nadeem-Majeed-CV.pdf" download>Full list in the CV (PDF)</a>' : ''}`,
                html: true
              }
            ]
          }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        id: 'funded',
        eyebrow: 'Other research contributions',
        h2: 'Funded projects and international collaboration.',
        lede:
          'Publications are only one form of research output. The CV also records ten funded projects held as Principal or Co-Principal Investigator, and two international research collaborations.',
        blocks: [
          {
            k: 'table',
            caption: 'Funded research projects, as recorded in the CV',
            head: ['Project', 'Role', 'Period', 'Funding body'],
            rows: PJ.research_projects.items.map((r) => [r.title, r.role, r.period, r.funder])
          },
          {
            k: 'cards',
            cols: 2,
            items: PJ.research_projects.international_collaboration.map((c) => ({
              meta: c.period,
              title: c.name,
              body: `${c.partners} — ${c.role}`
            }))
          },
          {
            k: 'notice',
            tone: 'warn',
            text: PJ.research_projects.note
          }
        ]
      },
      {
        k: 'section',
        eyebrow: 'Research direction',
        h2: 'Where the work is heading.',
        blocks: [
          { k: 'ul', items: EXP.research_interests },
          {
            k: 'prose',
            items: [
              'The published record is concentrated in applied machine learning, medical image analysis, wireless and vehicular networks, and software engineering process. The current research direction has moved toward the security and operational discipline of machine-learning systems — threat modelling, adversarial evaluation and the engineering that decides whether a model survives deployment — which is why the AI security material is maintained as open course repositories rather than only as papers.',
              'Doctoral and MS supervision follows the same direction. Current themes include adversarial attacks on gait-based surveillance, secure energy-efficient routing protocols for wireless sensor networks, and dynamic management of software change requests using artificial intelligence. Completed theses covered predictive analytics, job-market trends in the generative-AI era, Alzheimer’s detection, microbleed detection and pronunciation assessment for Arabic phonemes.'
            ]
          },
          { k: 'moreLink', href: 'academic/supervision.html', label: 'Supervision themes in full' }
        ]
      },
      {
        k: 'section',
        tone: 'tint',
        blocks: [
          {
            k: 'cta',
            title: 'Looking for a co-author, examiner or research partner?',
            text:
              'Collaboration in applied machine learning, AI security and data science education is welcome. Include the problem and the timeline in the first email.',
            actions: [
              { label: 'Email me', href: 'mailto:nadeem.majeed@pucit.edu.pk?subject=Research%20collaboration', style: 'gold' },
              { label: 'Industry collaboration', href: 'industry.html', style: 'light' }
            ]
          }
        ]
      },
      {
        k: 'pager',
        prev: { href: 'academic/certifications.html', label: 'Certifications & achievements' },
        next: { href: 'industry.html', label: 'Industry collaboration' }
      }
    ]
  };

  return [research];
}
