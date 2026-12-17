import React, { useMemo, useState } from 'react';
import { useOsa } from '../context/OsaContext';

export function StudentPortalPage() {
  const {
    navigateTo,
    scholarshipApplications,
    notifications,
    portalRequests,
    markAllNotificationsRead,
    submitPortalRequest,
  } = useOsa();

  const [showLoginView, setShowLoginView] = useState(false);
  const [loginId, setLoginId] = useState('2024-0142-CAF');
  const [loginPassword, setLoginPassword] = useState('••••••••••••');

  // Online Inquiry / Service Request form
  const [serviceCategory, setServiceCategory] = useState('Student ID Replacement Request');
  const [requestSubject, setRequestSubject] = useState('');
  const [requestDetails, setRequestDetails] = useState('');
  const [requestFeedback, setRequestFeedback] = useState<string | null>(null);

  const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications]);
  const latestScholarship = scholarshipApplications[0];

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowLoginView(false);
  };

  const handlePortalRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNo = submitPortalRequest(serviceCategory, requestSubject.trim() || serviceCategory);
    setRequestFeedback(`Service request submitted. Tracking Reference: ${refNo}.`);
    setRequestSubject('');
    setRequestDetails('');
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
            <span>Student Portal</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                WVSU-CAF Student Portal
              </h1>
              <p className="font-body text-body-lg text-golden-tint max-w-prose text-pretty">
                Monitor your scholarship compliance, dormitory assignments, organization memberships, notifications, and OSA service transactions.
              </p>
            </div>

            <button
              id="portal-view-toggle"
              type="button"
              onClick={() => setShowLoginView((prev) => !prev)}
              className="inline-flex items-center justify-center gap-gutter-xs bg-primary-container text-golden-yellow border border-outline-variant hover:border-golden-yellow px-gutter-md py-gutter-sm rounded font-body text-label-lg transition-colors duration-150 shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {showLoginView ? 'dashboard' : 'login'}
              </span>
              <span>{showLoginView ? 'Return to Dashboard' : 'Preview Login Screen'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Login View */}
      {showLoginView ? (
        <section className="py-section-lg bg-surface">
          <div className="max-w-md mx-auto px-gutter-md">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
                <div className="w-12 h-12 rounded-full bg-surface-variant text-primary flex items-center justify-center mb-gutter-xs">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    account_circle
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-primary">Sign In to Student Portal</h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Access your personal WVSU-CAF OSA student service tracker and digital records.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="portal-login-id" className="font-body text-label-lg text-on-surface">
                    Student ID or WVSU Email
                  </label>
                  <input
                    id="portal-login-id"
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    placeholder="e.g., 2024-0142-CAF or name@wvsu.edu.ph"
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="portal-login-password" className="font-body text-label-lg text-on-surface">
                    Password
                  </label>
                  <input
                    id="portal-login-password"
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-container px-gutter-lg py-gutter-sm rounded font-body text-label-lg transition-colors duration-150 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    login
                  </span>
                  <span>Sign In</span>
                </button>
              </form>

              <p className="font-body text-body-sm text-on-surface-variant border-t border-outline-variant pt-gutter-md">
                Protected under the Philippine Data Privacy Act of 2012 (RA 10173). Never share your portal password with anyone.
              </p>
            </div>
          </div>
        </section>
      ) : (
        /* Dashboard View */
        <section className="py-section-sm lg:py-section-lg bg-surface">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            {/* Student Profile Summary + 4 Quick Status Tiles */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="w-14 h-14 rounded-full bg-primary text-golden-yellow font-headline text-title-lg flex items-center justify-center shrink-0">
                    MC
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <div className="flex flex-wrap items-center gap-gutter-sm">
                      <h2 className="font-headline text-headline-md text-primary">Maria Clara Santos</h2>
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container font-body text-label-sm">
                        Enrolled
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant">
                      BS Agriculture — 3rd Year • Student ID:{' '}
                      <span className="font-mono text-mono-sm text-on-surface">2024-0142-CAF</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigateTo('downloads')}
                  className="inline-flex items-center gap-gutter-xs bg-surface-container-low border border-outline-variant text-primary hover:border-primary px-gutter-md py-gutter-sm rounded font-body text-label-md transition-colors duration-150 self-start sm:self-auto cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    folder_open
                  </span>
                  <span>Download Official Forms</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                <button
                  type="button"
                  onClick={() => navigateTo('scholarships')}
                  className="text-left bg-surface-container-low hover:bg-surface-container border border-outline-variant hover:border-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 cursor-pointer"
                >
                  <span className="font-body text-label-md text-on-surface-variant">Scholarship Update</span>
                  <span className="font-headline text-title-md text-primary">
                    {latestScholarship
                      ? `${latestScholarship.scholarshipName.includes('TES') ? 'CHED TES' : latestScholarship.scholarshipName} — ${latestScholarship.status}`
                      : 'CHED TES — For Compliance'}
                  </span>
                  <span className="font-body text-label-sm text-secondary">View in Scholarship Desk →</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('dormitory')}
                  className="text-left bg-surface-container-low hover:bg-surface-container border border-outline-variant hover:border-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 cursor-pointer"
                >
                  <span className="font-body text-label-md text-on-surface-variant">Dormitory Assignment</span>
                  <span className="font-headline text-title-md text-primary">Hall B • Room 204</span>
                  <span className="font-body text-label-sm text-secondary">View Dormitory Details →</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('organizations')}
                  className="text-left bg-surface-container-low hover:bg-surface-container border border-outline-variant hover:border-primary rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 cursor-pointer"
                >
                  <span className="font-body text-label-md text-on-surface-variant">Organization</span>
                  <span className="font-headline text-title-md text-primary">CAF Agro-Society (Active)</span>
                  <span className="font-body text-label-sm text-secondary">Open Organization Portal →</span>
                </button>

                <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-body text-label-md text-on-surface-variant">Pending Requests</span>
                  <span className="font-headline text-title-md text-primary tabular-nums">
                    {portalRequests.length} Active Transactions
                  </span>
                  <span className="font-body text-label-sm text-on-surface-variant">Synced live across OSA offices</span>
                </div>
              </div>
            </div>

            {/* Notification Center + Transaction Table */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
              {/* In-App Notification Center */}
              <div className="lg:col-span-5 bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-sm">
                  <div className="flex items-center gap-gutter-sm">
                    <h3 className="font-headline text-title-lg text-primary">Notifications</h3>
                    {unreadCount > 0 && (
                      <span className="px-gutter-sm py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container font-body text-label-sm tabular-nums">
                        {unreadCount} Unread
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    disabled={unreadCount === 0}
                    className={`font-body text-label-md transition-colors duration-150 ${
                      unreadCount === 0
                        ? 'text-on-surface-variant opacity-60 cursor-default'
                        : 'text-primary hover:underline cursor-pointer'
                    }`}
                  >
                    Mark all read
                  </button>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`border rounded-md p-gutter-md flex flex-col gap-gutter-xs transition-colors duration-150 ${
                        notif.unread
                          ? 'bg-surface-container-low border-primary'
                          : 'bg-surface border-outline-variant opacity-80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${
                            notif.categoryVariant === 'success'
                              ? 'bg-success-container text-on-success-container'
                              : notif.categoryVariant === 'secondary'
                              ? 'bg-warning-container text-on-warning-container'
                              : 'bg-surface-variant text-primary'
                          }`}
                        >
                          {notif.category}
                        </span>
                        <span className="font-mono text-mono-sm text-on-surface-variant">{notif.date}</span>
                      </div>
                      <p className="font-body text-body-md text-on-surface">{notif.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service Request & Transaction History Table */}
              <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
                <div className="border-b border-outline-variant pb-gutter-sm flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-primary">Service Request &amp; Transaction History</h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Live queue tracking for scholarships, dormitory applications, IDs, permits, and portal inquiries.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-outline-variant">
                        <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                          Reference
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                          Service / Transaction
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                          Date Submitted
                        </th>
                        <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant">
                      {portalRequests.map((req) => (
                        <tr key={req.id}>
                          <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-primary whitespace-nowrap">
                            {req.refNo}
                          </td>
                          <td className="px-gutter-md py-gutter-md font-body text-body-md text-on-surface">
                            {req.service}
                          </td>
                          <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                            {req.dateSubmitted}
                          </td>
                          <td className="px-gutter-md py-gutter-md whitespace-nowrap">
                            <span
                              className={`px-gutter-sm py-gutter-xs rounded-full font-body text-label-sm ${
                                req.statusVariant === 'success'
                                  ? 'bg-success-container text-on-success-container'
                                  : req.statusVariant === 'warning'
                                  ? 'bg-warning-container text-on-warning-container'
                                  : 'bg-surface-variant text-primary'
                              }`}
                            >
                              {req.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Submit Online Inquiry or Service Request Form */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="border-b border-outline-variant pb-gutter-md flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-headline-md text-primary">
                  Submit Online Inquiry or Service Request
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Log a direct transaction with WVSU-CAF OSA and receive an instant reference code in your transaction table above.
                </p>
              </div>

              {requestFeedback && (
                <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md">{requestFeedback}</span>
                </div>
              )}

              <form onSubmit={handlePortalRequestSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <label htmlFor="portal-service-category" className="font-body text-label-lg text-on-surface">
                    Service Category
                  </label>
                  <select
                    id="portal-service-category"
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full max-w-full min-w-0 rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Student ID Replacement Request">Student ID Replacement Request</option>
                    <option value="Off-Campus Activity / Research Permit">Off-Campus Activity / Research Permit</option>
                    <option value="Dormitory Application / Inquiry">Dormitory Application / Inquiry</option>
                    <option value="General OSA Inquiry">General OSA Inquiry</option>
                  </select>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="portal-request-subject" className="font-body text-label-lg text-on-surface">
                    Subject / Brief Summary
                  </label>
                  <input
                    id="portal-request-subject"
                    type="text"
                    required
                    value={requestSubject}
                    onChange={(e) => setRequestSubject(e.target.value)}
                    placeholder="e.g., Request for Good Moral Character Certificate"
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <label htmlFor="portal-request-details" className="font-body text-label-lg text-on-surface">
                    Request Details
                  </label>
                  <textarea
                    id="portal-request-details"
                    rows={3}
                    required
                    value={requestDetails}
                    onChange={(e) => setRequestDetails(e.target.value)}
                    placeholder="Provide supporting notes, preferred pickup date, or reference details..."
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-container px-gutter-lg py-gutter-sm rounded font-body text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      send
                    </span>
                    <span>Submit Service Request</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
