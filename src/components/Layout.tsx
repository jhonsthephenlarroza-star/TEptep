import React, { useMemo, useState } from 'react';
import { useOsa } from '../context/OsaContext';
import { ASSETS, DOWNLOAD_DOCUMENTS, SCHOLARSHIP_PROGRAMS } from '../data/initialData';
import type { PageId } from '../types/osa';
import { SafeImage } from './SafeImage';

interface NavLinkItem {
  label: string;
  page: PageId;
  anchor?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'About OSA', page: 'about' },
  { label: 'Student Services', page: 'services' },
  { label: 'Scholarships', page: 'scholarships' },
  { label: 'Organizations', page: 'organizations' },
  { label: 'Dormitory', page: 'dormitory' },
  { label: 'Student Activities', page: 'home', anchor: 'activities' },
  { label: 'Downloads', page: 'downloads' },
  { label: 'Announcements', page: 'home', anchor: 'announcements' },
  { label: 'Contact Us', page: 'contact' },
];

interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  page: PageId;
  anchor?: string;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentPage, pendingAnchor, navigateTo, announcements, organizations, personnel } = useOsa();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId, anchor?: string) => {
    navigateTo(page, anchor);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const searchResults = useMemo<SearchResultItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const pool: SearchResultItem[] = [
      { id: 'pg-home', title: 'Homepage — OSA Digital Platform', subtitle: 'Services, announcements, upcoming events & campus gallery', category: 'Page', page: 'home' },
      { id: 'pg-about', title: 'About OSA & Personnel Directory', subtitle: 'Vision, Mission, Core Values, Goals & Organizational Chart', category: 'Page', page: 'about' },
      { id: 'pg-services', title: 'Student Services Hub', subtitle: 'Scholarships, Welfare, Dormitory, IDs, Clearances & Clinic', category: 'Page', page: 'services' },
      { id: 'pg-sch', title: 'Scholarship Management System', subtitle: 'Browse programs, submit online application & track status', category: 'System', page: 'scholarships' },
      { id: 'pg-org', title: 'Student Organization Management System', subtitle: 'Recognized directory, accreditation renewal & activity proposals', category: 'System', page: 'organizations' },
      { id: 'pg-dorm', title: 'Dormitory Management System', subtitle: 'Campus housing guidelines, online application & room occupancy', category: 'System', page: 'dormitory' },
      { id: 'pg-id', title: 'Student ID Services & Clearances', subtitle: 'New/Lost Student ID, Off-Campus Permits & Status Monitor', category: 'System', page: 'id-clearances' },
      { id: 'pg-welfare', title: 'Student Welfare & Protection Center', subtitle: 'Student Handbook, Anti-Hazing, Welfare Reports & Guidance Referrals', category: 'Support', page: 'welfare' },
      { id: 'pg-downloads', title: 'Downloads & Forms Center', subtitle: 'Official PDF, DOCX, and XLSX forms & Student Handbook', category: 'Forms', page: 'downloads' },
      { id: 'pg-contact', title: 'Contact OSA & Direct Inquiry', subtitle: 'Office hours, Lambunao campus location & message form', category: 'Page', page: 'contact' },
      { id: 'pg-portal', title: 'Student Portal', subtitle: 'Profile, notifications, request history & service inquiries', category: 'Portal', page: 'student-portal' },
      { id: 'pg-admin', title: 'Administrator Dashboard', subtitle: 'Coordinator controls, announcements, analytics reports & audit logs', category: 'Admin', page: 'admin-dashboard' },
      ...announcements.map((a) => ({
        id: a.id,
        title: a.title,
        subtitle: a.summary,
        category: a.category,
        page: 'home' as PageId,
        anchor: 'announcements',
      })),
      ...SCHOLARSHIP_PROGRAMS.map((s) => ({
        id: s.id,
        title: s.title,
        subtitle: `${s.deadline} — ${s.eligibility}`,
        category: 'Scholarship',
        page: 'scholarships' as PageId,
      })),
      ...organizations.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: o.description,
        category: o.category,
        page: 'organizations' as PageId,
      })),
      ...DOWNLOAD_DOCUMENTS.map((d) => ({
        id: d.id,
        title: d.title,
        subtitle: `${d.format} • Updated ${d.updated}`,
        category: d.categoryLabel,
        page: 'downloads' as PageId,
      })),
      ...personnel.map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: `${p.roleTitle} — ${p.email}`,
        category: 'OSA Personnel',
        page: 'about' as PageId,
      })),
    ];

    return pool
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [searchQuery, announcements, organizations, personnel]);

  const isNavItemActive = (item: NavLinkItem) => {
    if (item.anchor) {
      return currentPage === item.page && pendingAnchor === item.anchor;
    }
    if (item.page === 'home') {
      return currentPage === 'home' && !pendingAnchor;
    }
    return currentPage === item.page;
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      {/* Top Institutional Bar */}
      <div className="bg-primary text-on-primary border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-sm flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-golden-yellow text-title-md" aria-hidden="true">
              account_balance
            </span>
            <span className="font-body text-label-md text-on-primary">
              West Visayas State University — College of Agriculture and Forestry (Lambunao, Iloilo)
            </span>
          </div>
          <div className="hidden md:flex items-center gap-gutter-md">
            <span className="font-body text-label-md text-golden-tint">
              Empowering Students, Enriching Lives, Building Future Leaders.
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Header & Primary Navigation */}
      <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant shadow-sm">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-sm flex items-center justify-between gap-gutter-sm">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-gutter-sm min-w-0 flex-1 text-left cursor-pointer"
          >
            <SafeImage
              src={ASSETS.officialSeal}
              alt="WVSU College of Agriculture and Forestry Official Seal"
              className="w-10 h-10 sm:w-11 sm:h-11 object-contain rounded-full shrink-0"
              fallbackLabel="CAF"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-primary leading-tight truncate">
                WVSU-CAF OSA CONNECT
              </span>
              <span className="font-body text-label-md text-on-surface-variant truncate">
                Office of Student Affairs
              </span>
            </div>
          </button>

          {/* Global Search & Portal Actions */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search site"
              aria-expanded={searchOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ease-out cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('student-portal')}
              className={`hidden sm:inline-flex items-center justify-center gap-gutter-xs h-10 px-gutter-md rounded font-body text-label-lg transition-colors duration-150 ease-out cursor-pointer ${
                currentPage === 'student-portal'
                  ? 'bg-primary-container text-on-primary ring-2 ring-secondary-container'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span>Student Portal</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('admin-dashboard')}
              className={`hidden sm:inline-flex items-center justify-center gap-gutter-xs h-10 px-gutter-md rounded font-body text-label-lg border transition-colors duration-150 ease-out cursor-pointer ${
                currentPage === 'admin-dashboard'
                  ? 'bg-surface-variant text-primary border-primary'
                  : 'bg-surface-container-lowest text-primary border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                admin_panel_settings
              </span>
              <span>Administrator Login</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 ease-out cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Row */}
        <nav aria-label="Primary Navigation" className="hidden lg:block border-t border-outline-variant bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-page-margin flex items-center justify-between gap-gutter-sm overflow-x-auto">
            <div className="flex items-center gap-gutter-xs">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={`${item.page}-${item.label}`}
                    type="button"
                    onClick={() => handleNav(item.page, item.anchor)}
                    className={`px-gutter-sm py-gutter-sm font-body text-label-lg whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'text-primary border-b-2 border-primary'
                        : 'text-on-surface-variant hover:text-primary border-b-2 border-transparent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Collapsible Site-Wide Search Panel */}
        {searchOpen && (
          <div className="border-t border-outline-variant bg-surface-container-lowest py-gutter-md">
            <div className="max-w-3xl mx-auto px-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <div className="relative flex-1 flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    placeholder="Search announcements, scholarships, organizations, personnel, or forms..."
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md pl-10 pr-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="px-gutter-md py-gutter-sm rounded border border-outline-variant text-on-surface-variant hover:bg-surface-container-low font-body text-label-lg cursor-pointer"
                >
                  Close
                </button>
              </div>

              {searchQuery.trim().length > 0 && (
                <div className="rounded-md border border-outline-variant bg-surface divide-y divide-outline-variant max-h-80 overflow-y-auto">
                  {searchResults.length === 0 ? (
                    <div className="p-gutter-md font-body text-body-md text-on-surface-variant">
                      No matching OSA announcements, services, or documents found for “{searchQuery}”.
                    </div>
                  ) : (
                    searchResults.map((res) => (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => {
                          handleNav(res.page, res.anchor);
                          setSearchQuery('');
                        }}
                        className="w-full text-left px-gutter-md py-gutter-sm hover:bg-surface-container-low flex items-center justify-between gap-gutter-md cursor-pointer"
                      >
                        <div className="flex flex-col min-w-0">
                          <span className="font-body text-label-lg text-primary truncate">{res.title}</span>
                          <span className="font-body text-body-md text-on-surface-variant truncate">{res.subtitle}</span>
                        </div>
                        <span className="shrink-0 inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-surface-variant text-primary font-body text-label-sm">
                          {res.category}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-gutter-md py-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              {NAV_LINKS.map((item) => {
                const active = isNavItemActive(item);
                return (
                  <button
                    key={`mobile-${item.page}-${item.label}`}
                    type="button"
                    onClick={() => handleNav(item.page, item.anchor)}
                    className={`w-full text-left px-gutter-sm py-gutter-sm rounded font-body text-label-lg cursor-pointer ${
                      active
                        ? 'bg-surface-variant text-primary'
                        : 'text-on-surface hover:bg-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-gutter-sm mt-gutter-xs border-t border-outline-variant flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleNav('student-portal')}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-gutter-sm rounded font-body text-label-lg cursor-pointer"
                >
                  Student Portal
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('admin-dashboard')}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs border border-outline-variant text-primary px-gutter-md py-gutter-sm rounded font-body text-label-lg cursor-pointer"
                >
                  Administrator Login
                </button>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Institutional Footer */}
      <footer id="contact" className="bg-primary text-on-primary border-t border-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <SafeImage
                src={ASSETS.officialSeal}
                alt="WVSU College of Agriculture and Forestry Official Seal"
                className="w-12 h-12 object-contain rounded-full bg-surface-container-lowest p-1 shrink-0"
                fallbackLabel="CAF"
              />
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-on-primary">WVSU-CAF OSA CONNECT</span>
                <span className="font-body text-label-md text-golden-yellow">Office of Student Affairs</span>
              </div>
            </div>
            <p className="font-body text-body-md text-golden-tint max-w-prose">
              Empowering Students, Enriching Lives, Building Future Leaders. Committed to accessible student services, welfare protection, and transparent campus governance.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-body text-title-md text-golden-yellow">Quick Links</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-primary items-start">
              <li>
                <button type="button" onClick={() => handleNav('about')} className="hover:underline cursor-pointer">
                  About OSA
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('scholarships')} className="hover:underline cursor-pointer">
                  Scholarship System
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('organizations')} className="hover:underline cursor-pointer">
                  Student Organizations
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('dormitory')} className="hover:underline cursor-pointer">
                  Dormitory Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => handleNav('downloads')} className="hover:underline cursor-pointer">
                  Downloads &amp; Forms Center
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-body text-title-md text-golden-yellow">Office Information</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-primary">
              <li className="flex items-start gap-gutter-xs">
                <span className="material-symbols-outlined text-title-md text-golden-yellow shrink-0" aria-hidden="true">
                  location_on
                </span>
                <span>WVSU College of Agriculture and Forestry, Barangay Jayobo, Lambunao, Iloilo</span>
              </li>
              <li className="flex items-start gap-gutter-xs">
                <span className="material-symbols-outlined text-title-md text-golden-yellow shrink-0" aria-hidden="true">
                  schedule
                </span>
                <span>Monday – Friday, 8:00 AM – 5:00 PM</span>
              </li>
              <li className="flex items-start gap-gutter-xs">
                <span className="material-symbols-outlined text-title-md text-golden-yellow shrink-0" aria-hidden="true">
                  mail
                </span>
                <a href="mailto:cafosa@wvsu.edu.ph" className="hover:underline">
                  cafosa@wvsu.edu.ph
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-container bg-primary">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
            <span className="font-body text-label-md text-golden-tint">
              © 2026 WVSU-CAF Office of Student Affairs. Compliant with the Philippine Data Privacy Act of 2012 (RA 10173).
            </span>
            <span className="font-body text-label-md text-golden-tint">
              All official records &amp; policies subject to institutional verification.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
