import React, { useMemo, useState } from 'react';
import { useOsa } from '../context/OsaContext';
import {
  buildOfficialFormTemplate,
  SCHOLARSHIP_PROGRAMS,
  triggerTextDownload,
} from '../data/initialData';
import type { ScholarshipStatus } from '../types/osa';

type SchTab = 'browse' | 'track' | 'coordinator';

const STATUS_OPTIONS: ScholarshipStatus[] = [
  'Submitted',
  'Under Review',
  'For Compliance',
  'Approved',
  'Disapproved',
];

function getStatusBadgeClass(status: ScholarshipStatus): string {
  switch (status) {
    case 'Approved':
      return 'bg-success-container text-on-success-container';
    case 'For Compliance':
      return 'bg-warning-container text-on-warning-container';
    case 'Disapproved':
      return 'bg-error-container text-on-error-container';
    default:
      return 'bg-surface-variant text-primary';
  }
}

export function ScholarshipsPage() {
  const {
    navigateTo,
    scholarshipApplications,
    submitScholarshipApplication,
    updateScholarshipStatus,
  } = useOsa();

  const [activeTab, setActiveTab] = useState<SchTab>('browse');

  // Application form state
  const [studentId, setStudentId] = useState('');
  const [applicantName, setApplicantName] = useState('');
  const [programAndYear, setProgramAndYear] = useState('BS Agriculture — 2nd Year');
  const [scholarshipName, setScholarshipName] = useState('CHED Tertiary Education Subsidy (TES)');
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [submitConfirm, setSubmitConfirm] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  // Tracker search
  const [trackerQuery, setTrackerQuery] = useState('');

  // Coordinator feedback
  const [coordNotice, setCoordNotice] = useState<string | null>(null);

  const handleSelectScholarship = (title: string) => {
    setScholarshipName(title);
    document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadForm = (label: string, programTitle: string) => {
    const filename = `${programTitle.replace(/[^a-z0-9]+/gi, '_')}_${label.replace(/[^a-z0-9]+/gi, '_')}.txt`;
    triggerTextDownload(filename, buildOfficialFormTemplate(`${programTitle} — ${label}`));
    setDownloadNotice(`Downloaded "${programTitle} — ${label}".`);
    setTimeout(() => setDownloadNotice(null), 4000);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNo = submitScholarshipApplication({
      studentId: studentId.trim(),
      applicantName: applicantName.trim(),
      programAndYear,
      scholarshipName,
      files: selectedFiles,
    });
    setSubmitConfirm(
      `Application submitted successfully. Your Reference Number is ${refNo} (${scholarshipName}). You can monitor your evaluation under the Application Tracker tab.`,
    );
    setStudentId('');
    setApplicantName('');
    setSelectedFiles([]);
    setPrivacyConsent(false);
  };

  const filteredTracker = useMemo(() => {
    const q = trackerQuery.trim().toLowerCase();
    if (!q) return scholarshipApplications;
    return scholarshipApplications.filter(
      (app) =>
        app.refNo.toLowerCase().includes(q) ||
        app.applicantName.toLowerCase().includes(q) ||
        app.scholarshipName.toLowerCase().includes(q) ||
        app.status.toLowerCase().includes(q),
    );
  }, [scholarshipApplications, trackerQuery]);

  const metrics = useMemo(() => {
    const total = scholarshipApplications.length;
    const underReview = scholarshipApplications.filter(
      (a) => a.status === 'Under Review' || a.status === 'Submitted',
    ).length;
    const forCompliance = scholarshipApplications.filter((a) => a.status === 'For Compliance').length;
    const approved = scholarshipApplications.filter((a) => a.status === 'Approved').length;
    return { total, underReview, forCompliance, approved };
  }, [scholarshipApplications]);

  const handleExportCsv = () => {
    const header = ['Reference No.', 'Student ID', 'Applicant', 'Program', 'Scholarship', 'Status', 'Date Submitted', 'Remarks'];
    const rows = scholarshipApplications.map((a) => [
      a.refNo,
      a.studentId,
      a.applicantName,
      a.programAndYear,
      a.scholarshipName,
      a.status,
      a.dateSubmitted,
      a.remarks,
    ]);
    const csv = [header, ...rows]
      .map((cols) => cols.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    triggerTextDownload('WVSU_CAF_OSA_Scholarship_Applications_2026.csv', csv, 'text/csv;charset=utf-8');
    setCoordNotice('Exported Scholarship Applications CSV report.');
    setTimeout(() => setCoordNotice(null), 4000);
  };

  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-primary text-on-primary border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-xs text-golden-yellow font-body text-label-md">
            <button type="button" onClick={() => navigateTo('home')} className="hover:underline cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => navigateTo('services')} className="hover:underline cursor-pointer">
              Student Services
            </button>
            <span aria-hidden="true">/</span>
            <span>Scholarships</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                Scholarship Management System
              </h1>
              <p className="font-body text-body-lg text-golden-tint max-w-prose text-pretty">
                Explore available grants, verify eligibility and documentary requirements, submit online applications, and track review statuses in real time.
              </p>
            </div>
            <div className="bg-primary-container border border-outline-variant rounded-md px-gutter-md py-gutter-sm flex items-center gap-gutter-sm self-start lg:self-auto">
              <span className="material-symbols-outlined text-golden-yellow text-title-lg" aria-hidden="true">
                support_agent
              </span>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-golden-yellow">Scholarship Coordinator</span>
                <span className="font-body text-body-md text-on-primary">Ella Mae L. Larupay • cafosa@wvsu.edu.ph</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role / Workflow Switcher Bar */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="tablist" aria-label="Scholarship workflow views">
            {[
              { id: 'browse', icon: 'school', label: 'Available Scholarships & Apply' },
              { id: 'track', icon: 'track_changes', label: 'Application Tracker' },
              { id: 'coordinator', icon: 'fact_check', label: 'Coordinator Review Desk' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id as SchTab)}
                  className={`inline-flex items-center gap-gutter-xs h-10 px-gutter-md rounded font-body text-label-lg transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:border-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
          <span className="font-body text-label-md text-on-surface-variant">
            Academic Year 2026–2027 • Second Semester
          </span>
        </div>
      </section>

      {/* TAB 1: Available Scholarships & Online Application */}
      {activeTab === 'browse' && (
        <section className="py-section-sm lg:py-section-lg bg-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Available Scholarship Programs
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                Review eligibility criteria, benefits, documentary requirements, and filing deadlines before submitting your online application.
              </p>
            </div>

            {downloadNotice && (
              <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  file_download_done
                </span>
                <span className="font-body text-body-md">{downloadNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
              {SCHOLARSHIP_PROGRAMS.map((sch) => (
                <article
                  key={sch.id}
                  className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col justify-between gap-gutter-md"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <span
                        role="status"
                        className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-md ${
                          sch.badgeVariant === 'success'
                            ? 'bg-success-container text-on-success-container'
                            : sch.badgeVariant === 'golden'
                            ? 'bg-golden-tint text-on-secondary-container'
                            : 'bg-surface-variant text-primary'
                        }`}
                      >
                        {sch.badgeLabel}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                        {sch.deadline}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-primary">{sch.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{sch.description}</p>
                    <div className="pt-gutter-xs flex flex-col gap-gutter-xs font-body text-body-md text-on-surface">
                      <p>
                        <strong className="text-primary">Eligibility:</strong> {sch.eligibility}
                      </p>
                      <p>
                        <strong className="text-primary">Requirements:</strong> {sch.requirements}
                      </p>
                    </div>
                  </div>
                  <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => handleSelectScholarship(sch.title)}
                      className="inline-flex items-center justify-center gap-gutter-xs h-10 bg-primary text-on-primary hover:bg-primary-container px-gutter-md rounded font-body text-label-lg transition-colors duration-150 cursor-pointer"
                    >
                      <span>Apply Online</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadForm(sch.downloadLabel, sch.title)}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        download
                      </span>
                      <span>{sch.downloadLabel}</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>

            {/* Online Scholarship Application Form */}
            <div
              id="apply-form"
              className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Online Scholarship Application
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Complete the fields below and attach your supporting documents. A unique tracking reference number will be issued upon submission.
                </p>
              </div>

              <form onSubmit={handleApplicationSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">Student ID Number</span>
                  <input
                    type="text"
                    required
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="e.g., 2024-0142-CAF"
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">Full Name</span>
                  <input
                    type="text"
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="Last Name, First Name, Middle Initial"
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">Degree Program &amp; Year Level</span>
                  <select
                    value={programAndYear}
                    onChange={(e) => setProgramAndYear(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="BS Agriculture — 2nd Year">BS Agriculture — 2nd Year</option>
                    <option value="BS Forestry — 3rd Year">BS Forestry — 3rd Year</option>
                    <option value="BS Agribusiness — 1st Year">BS Agribusiness — 1st Year</option>
                    <option value="BS Agricultural & Biosystems Engineering — 4th Year">
                      BS Agricultural &amp; Biosystems Engineering — 4th Year
                    </option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">Scholarship Program</span>
                  <select
                    value={scholarshipName}
                    onChange={(e) => setScholarshipName(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    {SCHOLARSHIP_PROGRAMS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface">Supporting Documents (PDF, JPG, PNG)</span>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => {
                      const files = e.target.files ? Array.from(e.target.files).map((f) => f.name) : [];
                      setSelectedFiles(files);
                    }}
                    className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary"
                  />
                  <span className="font-body text-body-md text-on-surface-variant">
                    {selectedFiles.length > 0
                      ? `Attached: ${selectedFiles.join(', ')}`
                      : 'Upload your Certificate of Registration (COR), Certified Grade Slip, and required indigency or endorsement forms.'}
                  </span>
                </label>

                <div className="md:col-span-2 flex items-start gap-gutter-sm pt-gutter-xs">
                  <input
                    id="privacy-consent"
                    type="checkbox"
                    required
                    checked={privacyConsent}
                    onChange={(e) => setPrivacyConsent(e.target.checked)}
                    className="mt-1 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <label htmlFor="privacy-consent" className="font-body text-body-md text-on-surface-variant">
                    I consent to the collection and processing of my personal and academic records by WVSU-CAF OSA in accordance with the Philippine Data Privacy Act of 2012 (RA 10173).
                  </label>
                </div>

                <div className="md:col-span-2 flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-xs h-10 bg-primary text-on-primary hover:bg-primary-container px-gutter-lg rounded font-body text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span>Submit Scholarship Application</span>
                  </button>
                </div>
              </form>

              {submitConfirm && (
                <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-md">{submitConfirm}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('track')}
                    className="shrink-0 font-body text-label-lg text-primary hover:underline cursor-pointer"
                  >
                    View in Tracker
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Application Status Tracker */}
      {activeTab === 'track' && (
        <section className="py-section-sm lg:py-section-lg bg-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Application Status Tracker
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant">
                  Monitor your scholarship evaluation across Submitted, Under Review, For Compliance, Approved, and Disapproved stages.
                </p>
              </div>
              <div className="w-full md:w-80 relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3 pointer-events-none"
                >
                  search
                </span>
                <input
                  type="search"
                  value={trackerQuery}
                  onChange={(e) => setTrackerQuery(e.target.value)}
                  placeholder="Search Reference # or Name..."
                  className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md pl-10 pr-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Reference No.
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Applicant
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Scholarship Program
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Status
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Coordinator Remarks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {filteredTracker.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-gutter-md py-gutter-lg font-body text-body-md text-on-surface-variant">
                        No applications matched “{trackerQuery}”.
                      </td>
                    </tr>
                  ) : (
                    filteredTracker.map((app) => (
                      <tr key={app.id}>
                        <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-primary tabular-nums">
                          {app.refNo}
                        </td>
                        <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface">
                          {app.applicantName}
                        </td>
                        <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface-variant">
                          {app.scholarshipName}
                        </td>
                        <td className="px-gutter-md py-gutter-md">
                          <span
                            className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-md ${getStatusBadgeClass(
                              app.status,
                            )}`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface-variant">
                          {app.remarks}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: Coordinator Review Desk */}
      {activeTab === 'coordinator' && (
        <section className="py-section-sm lg:py-section-lg bg-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                  Coordinator Review Desk
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant">
                  Verify documentary requirements, update application statuses, record remarks, and export summary reports.
                </p>
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center justify-center gap-gutter-xs h-10 bg-primary text-on-primary hover:bg-primary-container px-gutter-md rounded font-body text-label-lg transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  download
                </span>
                <span>Export CSV Report</span>
              </button>
            </div>

            {coordNotice && (
              <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md">{coordNotice}</span>
              </div>
            )}

            {/* Summary Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface-variant">Total Applications</span>
                <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary tabular-nums">
                  {metrics.total}
                </span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface-variant">Under Review</span>
                <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary tabular-nums">
                  {metrics.underReview}
                </span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface-variant">For Compliance</span>
                <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-warning tabular-nums">
                  {metrics.forCompliance}
                </span>
              </div>
              <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface-variant">Approved Grantees</span>
                <span className="font-headline text-headline-lg-mobile lg:text-headline-lg text-success tabular-nums">
                  {metrics.approved}
                </span>
              </div>
            </div>

            {/* Coordinator Action Table */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">Ref #</th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Student
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">Grant</th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Update Status
                    </th>
                    <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                      Remarks
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {scholarshipApplications.map((app) => (
                    <tr key={`coord-${app.id}`}>
                      <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-primary tabular-nums">
                        {app.refNo}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface">
                        {app.applicantName}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface-variant">
                        {app.scholarshipName}
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <select
                          aria-label={`Update status for ${app.refNo}`}
                          value={app.status}
                          onChange={(e) => {
                            const nextStatus = e.target.value as ScholarshipStatus;
                            updateScholarshipStatus(app.id, nextStatus);
                            setCoordNotice(`Updated ${app.refNo} status to ${nextStatus}.`);
                            setTimeout(() => setCoordNotice(null), 3500);
                          }}
                          className="rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-sm py-gutter-xs"
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface-variant">
                        {app.remarks}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
