import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useOsa } from '../context/OsaContext';
import { ASSETS, buildOfficialFormTemplate, triggerTextDownload } from '../data/initialData';

export function HomePage() {
  const { navigateTo, announcements } = useOsa();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Scholarship' | 'Dormitory' | 'Organizations'>('all');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const visibleAnnouncements = announcements
    .filter((item) => item.status === 'Published')
    .filter((item) => (selectedCategory === 'all' ? true : item.category === selectedCategory));

  const handleAttachmentDownload = (label: string) => {
    const filename = label.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '') + '.txt';
    triggerTextDownload(filename, buildOfficialFormTemplate(label));
    setDownloadToast(`Downloaded "${label}" successfully.`);
    setTimeout(() => setDownloadToast(null), 4000);
  };

  return (
    <div>
      {/* Hero Campus Banner */}
      <section className="relative bg-primary overflow-hidden">
        <SafeImage
          src={ASSETS.heroCampusBanner}
          alt="WVSU College of Agriculture and Forestry sunlit campus grounds"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/80" />

        <div className="relative max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm lg:py-section-lg">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs self-start px-gutter-md py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                verified
              </span>
              <span className="font-body text-label-md">Official Digital Student Affairs Platform</span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              Welcome to the Office of Student Affairs
            </h1>

            <p className="font-body text-body-lg text-on-primary max-w-prose text-pretty">
              Your centralized digital gateway for student development, welfare, leadership, and campus engagement at West Visayas State University — College of Agriculture and Forestry.
            </p>

            <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => navigateTo('services')}
                className="inline-flex items-center justify-center gap-gutter-sm bg-secondary-container text-on-secondary-container hover:bg-golden-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-yellow px-gutter-lg py-gutter-sm rounded font-body text-label-lg transition-colors duration-150 ease-out cursor-pointer"
              >
                <span>Explore Student Services</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('student-portal')}
                className="inline-flex items-center justify-center gap-gutter-sm bg-surface-container-lowest text-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary px-gutter-lg py-gutter-sm rounded font-body text-label-lg transition-colors duration-150 ease-out cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  login
                </span>
                <span>Access Student Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Student Services (9 Cards) */}
      <section id="services" className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Student Services &amp; Quick Access
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                Convenient online access to scholarships, organizations, housing, clearances, and student support.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo('downloads')}
              className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline shrink-0 cursor-pointer"
            >
              <span>View All Downloadable Forms</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
            {/* 1. Scholarship Assistance */}
            <button
              type="button"
              onClick={() => navigateTo('scholarships')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  school
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Scholarship Assistance
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Browse government and institutional grants, submit applications, and track review statuses online.
              </p>
            </button>

            {/* 2. Student Organizations */}
            <button
              type="button"
              onClick={() => navigateTo('organizations')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  groups
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Student Organizations
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Explore recognized campus organizations, apply for accreditation renewal, and submit activity proposals.
              </p>
            </button>

            {/* 3. Student Welfare */}
            <button
              type="button"
              onClick={() => navigateTo('welfare')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  health_and_safety
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Student Welfare
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Access the Student Handbook, anti-bullying and anti-hazing policies, grievance procedures, and confidential reporting.
              </p>
            </button>

            {/* 4. Dormitory Services */}
            <button
              type="button"
              onClick={() => navigateTo('dormitory')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  apartment
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Dormitory Services
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                View campus housing guidelines, admission requirements, room assignments, and submit dormitory applications.
              </p>
            </button>

            {/* 5. Student ID Services */}
            <button
              type="button"
              onClick={() => navigateTo('id-clearances', 'id-services')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  badge
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Student ID Services
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Request new student identification cards, file lost or damaged ID replacements, and check claiming schedules.
              </p>
            </button>

            {/* 6. Student Permits and Clearances */}
            <button
              type="button"
              onClick={() => navigateTo('id-clearances', 'permits')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  verified_user
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Student Permits &amp; Clearances
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Apply for off-campus academic activity permits, research clearances, parental consent, and adviser endorsements.
              </p>
            </button>

            {/* 7. Student Activities */}
            <a
              href="#activities"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('activities')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group h-full bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  event_available
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Student Activities
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Discover leadership summits, cultural programs, extension drives, and campus-wide student engagements.
              </p>
            </a>

            {/* 8. Guidance Referrals */}
            <button
              type="button"
              onClick={() => navigateTo('welfare', 'guidance')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  psychology
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Guidance Referrals
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Schedule confidential counseling sessions, academic wellness consultations, and psychosocial support referrals.
              </p>
            </button>

            {/* 9. Downloadable Forms */}
            <button
              type="button"
              onClick={() => navigateTo('downloads')}
              className="group h-full text-left bg-surface-container-lowest border border-outline-variant hover:border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition-colors duration-150 ease-out cursor-pointer"
            >
              <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  folder_open
                </span>
              </div>
              <h3 className="font-body text-title-md text-on-surface group-hover:text-primary transition-colors duration-150">
                Downloadable Forms
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Access official scholarship, dormitory, organization accreditation, clearance, and parent consent templates.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Latest Announcements Section */}
      <section id="announcements" className="py-section-sm lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Latest Announcements
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Official OSA advisories, scholarship deadlines, and campus memoranda.
              </p>
            </div>

            {/* Interactive Category Filters */}
            <div className="flex flex-wrap items-center gap-gutter-xs" role="tablist" aria-label="Announcement categories">
              {(['all', 'Scholarship', 'Dormitory', 'Organizations'] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-gutter-md py-gutter-xs rounded-full font-body text-label-md transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant hover:border-primary'
                    }`}
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                );
              })}
            </div>
          </div>

          {downloadToast && (
            <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                file_download_done
              </span>
              <span className="font-body text-body-md">{downloadToast}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {visibleAnnouncements.map((item) => (
              <article
                key={item.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      role="status"
                      className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-surface-variant text-primary font-body text-label-md"
                    >
                      {item.category}
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="font-body text-title-lg text-on-surface">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{item.summary}</p>
                </div>
                <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => handleAttachmentDownload(item.attachmentLabel)}
                    className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      download
                    </span>
                    <span>{item.attachmentLabel}</span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events & Featured Student Activities */}
      <section id="activities" className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left Column: Upcoming Events (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Upcoming Events
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Schedules, campus venues, and student registration links.
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md">
              {/* Event 1 */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex gap-gutter-md items-start">
                <div className="shrink-0 w-16 rounded bg-primary text-on-primary p-gutter-sm flex flex-col items-center justify-center text-center">
                  <span className="font-body text-label-md text-golden-yellow">JAN</span>
                  <span className="font-headline text-headline-md tabular-nums">12</span>
                </div>
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-body text-title-md text-on-surface">
                    Student Leaders Orientation &amp; Governance Forum
                  </h3>
                  <div className="flex flex-wrap items-center gap-gutter-md text-on-surface-variant font-body text-body-md">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        schedule
                      </span>
                      8:30 AM – 4:00 PM
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        location_on
                      </span>
                      CAF Multipurpose Hall
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Mandatory briefing on activity proposal workflows, budget liquidation, and campus event standards.
                  </p>
                  <div className="pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => navigateTo('student-portal')}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline cursor-pointer"
                    >
                      <span>Register via Student Portal</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Event 2 */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex gap-gutter-md items-start">
                <div className="shrink-0 w-16 rounded bg-primary text-on-primary p-gutter-sm flex flex-col items-center justify-center text-center">
                  <span className="font-body text-label-md text-golden-yellow">JAN</span>
                  <span className="font-headline text-headline-md tabular-nums">20</span>
                </div>
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-body text-title-md text-on-surface">
                    Scholarship &amp; Financial Aid Assistance Desk
                  </h3>
                  <div className="flex flex-wrap items-center gap-gutter-md text-on-surface-variant font-body text-body-md">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        schedule
                      </span>
                      9:00 AM – 3:00 PM
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        location_on
                      </span>
                      OSA Student Center
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    On-site verification of documentary requirements and compliance assistance for applicants.
                  </p>
                  <div className="pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => navigateTo('scholarships')}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline cursor-pointer"
                    >
                      <span>View Requirements</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>

              {/* Event 3 */}
              <article className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex gap-gutter-md items-start">
                <div className="shrink-0 w-16 rounded bg-primary text-on-primary p-gutter-sm flex flex-col items-center justify-center text-center">
                  <span className="font-body text-label-md text-golden-yellow">FEB</span>
                  <span className="font-headline text-headline-md tabular-nums">04</span>
                </div>
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <h3 className="font-body text-title-md text-on-surface">
                    CAF Green Campus Tree-Planting &amp; Eco-Drive
                  </h3>
                  <div className="flex flex-wrap items-center gap-gutter-md text-on-surface-variant font-body text-body-md">
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        schedule
                      </span>
                      6:30 AM – 10:30 AM
                    </span>
                    <span className="inline-flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        location_on
                      </span>
                      CAF Forestry Reserve
                    </span>
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Joint student organization environmental stewardship initiative open to all BS Forestry and Agriculture students.
                  </p>
                  <div className="pt-gutter-xs">
                    <button
                      type="button"
                      onClick={() => navigateTo('organizations')}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline cursor-pointer"
                    >
                      <span>Join Volunteer Roster</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Right Column: Featured Student Activities & University News (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Featured Activities &amp; University News
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Highlights from WVSU-CAF student leadership, community extension, and academic life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              {/* Featured Activity 1 */}
              <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">
                <SafeImage
                  src={ASSETS.activityLeadershipSummit}
                  alt="WVSU-CAF student leaders during the annual leadership summit"
                  className="w-full h-48 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-golden-tint text-on-secondary-container font-body text-label-md">
                      Student Leadership
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">Nov 28, 2026</span>
                  </div>
                  <h3 className="font-body text-title-lg text-on-surface">
                    Annual CAF Student Leadership &amp; Governance Summit
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Organization officers and class representatives convened to align student-led programs with campus sustainability and welfare goals.
                  </p>
                </div>
              </article>

              {/* Featured Activity 2 */}
              <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">
                <SafeImage
                  src={ASSETS.activityForestryPlanting}
                  alt="Agriculture and forestry students planting native seedlings on campus"
                  className="w-full h-48 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-md">
                      Extension
                    </span>
                    <span className="font-mono text-mono-sm text-on-surface-variant">Nov 19, 2026</span>
                  </div>
                  <h3 className="font-body text-title-lg text-on-surface">
                    Reforestation &amp; Native Seedling Nursery Drive
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Student volunteers partnered with faculty advisers to plant native forest species along the Lambunao watershed reserve.
                  </p>
                </div>
              </article>

              {/* University News Wide Card */}
              <article className="md:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
                <SafeImage
                  src={ASSETS.newsAgriFair}
                  alt="WVSU-CAF Agriculture Innovation Fair booth on campus"
                  className="md:col-span-5 w-full h-52 md:h-full object-cover"
                />
                <div className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-sm">
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-surface-variant text-primary font-body text-label-md">
                        University News
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">Dec 03, 2026</span>
                    </div>
                    <h3 className="font-body text-title-lg text-on-surface">
                      WVSU-CAF Showcases Student Agri-Innovation Exhibits
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      Student organizations and research teams presented sustainable farming practices, organic produce, and forestry conservation models during the campus fair.
                    </p>
                  </div>
                  <div>
                    <a
                      href="#announcements"
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('announcements')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline"
                    >
                      <span>Read Full Campus Story</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Photo Gallery */}
      <section className="py-section-sm lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Campus Life Photo Gallery
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Scenes from the WVSU College of Agriculture and Forestry campus in Lambunao, Iloilo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <figure className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
              <SafeImage
                src={ASSETS.galleryCampusQuad}
                alt="WVSU-CAF Academic Quadrangle"
                className="w-full h-48 object-cover"
              />
              <figcaption className="p-gutter-md font-body text-body-md text-on-surface-variant">
                Main Academic Quadrangle
              </figcaption>
            </figure>
            <figure className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
              <SafeImage
                src={ASSETS.galleryDormitoryHall}
                alt="Student Dormitory Hall"
                className="w-full h-48 object-cover"
              />
              <figcaption className="p-gutter-md font-body text-body-md text-on-surface-variant">
                Campus Student Dormitory
              </figcaption>
            </figure>
            <figure className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
              <SafeImage
                src={ASSETS.activityForestryPlanting}
                alt="Forestry Field Activity"
                className="w-full h-48 object-cover"
              />
              <figcaption className="p-gutter-md font-body text-body-md text-on-surface-variant">
                Forestry Conservation Drive
              </figcaption>
            </figure>
            <figure className="bg-surface-container-lowest border border-outline-variant rounded-md overflow-hidden shadow-sm">
              <SafeImage
                src={ASSETS.activityLeadershipSummit}
                alt="Student Leadership Forum"
                className="w-full h-48 object-cover"
              />
              <figcaption className="p-gutter-md font-body text-body-md text-on-surface-variant">
                Student Leaders Assembly
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </div>
  );
}
