import React, { useState } from 'react';
import { useOsa } from '../context/OsaContext';
import type { PersonnelMember } from '../types/osa';

export function AboutPage() {
  const { navigateTo, personnel, updatePersonnelMember } = useOsa();
  const [adminEditMode, setAdminEditMode] = useState(false);
  const [editingMember, setEditingMember] = useState<PersonnelMember | null>(null);
  const [editNotice, setEditNotice] = useState<string | null>(null);

  const headMember = personnel.find((p) => p.isHead) || personnel[0];
  const staffMembers = personnel.filter((p) => p.id !== headMember?.id);

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    updatePersonnelMember(editingMember);
    setEditNotice(`Updated directory profile for ${editingMember.name}.`);
    setEditingMember(null);
    setTimeout(() => setEditNotice(null), 4000);
  };

  return (
    <div>
      {/* Page Header Banner */}
      <section className="bg-primary text-on-primary border-b border-primary-container">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-section-sm flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-xs text-golden-yellow font-body text-label-md">
            <button type="button" onClick={() => navigateTo('home')} className="hover:underline cursor-pointer">
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span>About OSA</span>
          </div>
          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
              About the Office of Student Affairs
            </h1>
            <p className="font-body text-body-lg text-golden-tint max-w-prose text-pretty">
              Serving as the dedicated student development, welfare, and support arm of West Visayas State University — College of Agriculture and Forestry in Barangay Jayobo, Lambunao, Iloilo.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Vision Card */}
            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-11 h-11 rounded bg-surface-variant text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    visibility
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-primary">University Vision</h2>
              </div>
              <p className="font-headline text-title-lg text-on-surface text-pretty">
                “A global research university that shapes generations.”
              </p>
            </article>

            {/* Mission Card */}
            <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <div className="w-11 h-11 rounded bg-golden-tint text-on-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    flag
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-primary">University Mission</h2>
              </div>
              <p className="font-body text-body-lg text-on-surface text-pretty">
                We empower lifelong learners as agents of value — delivering impactful research, responsive extension programs, and compassionate healthcare services.
              </p>
            </article>
          </div>

          {/* Core Values */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Institutional Core Values
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                The guiding principles that shape every student program, policy, and service at WVSU-CAF.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-surface-variant text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    workspace_premium
                  </span>
                </div>
                <h3 className="font-body text-title-lg text-primary">Excellence</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  WVSU continually produces quality research and service-oriented professionals.
                </p>
              </article>

              <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-golden-tint text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    lightbulb
                  </span>
                </div>
                <h3 className="font-body text-title-lg text-primary">Creativity and Innovation</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  The institution is the hub in the development and enhancement of creative works and discovery of innovative ideas.
                </p>
              </article>

              <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
                <div className="w-10 h-10 rounded bg-success-container text-on-success-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    volunteer_activism
                  </span>
                </div>
                <h3 className="font-body text-title-lg text-primary">Service</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  WVSU commits to provide quality service to student-clients, partner-communities and organizations to actively participate in national transformation.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Goals & Objectives */}
      <section className="py-section-sm bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
              OSA Goals &amp; Objectives
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Aligning student welfare, leadership formation, and accessible digital services for the CAF community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-title-md text-on-surface">Holistic Student Development</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Foster ethical leadership, civic responsibility, and active participation in recognized student organizations and campus governance.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-title-md text-on-surface">Equitable Scholarship &amp; Aid</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Ensure transparent, timely processing of government and institutional scholarships, grants, and student financial assistance.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-title-md text-on-surface">Student Welfare &amp; Safe Campus</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Uphold student rights, anti-bullying and anti-hazing safeguards, confidential guidance referrals, and safe dormitory living.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                check_circle
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-body text-title-md text-on-surface">Responsive Digital Transactions</h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Streamline student IDs, clearances, activity permits, and official forms with clear tracking and Data Privacy Act compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organizational Structure & Personnel Directory */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
                Organizational Structure &amp; Personnel Directory
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
                Meet the WVSU-CAF Office of Student Affairs team serving students, advisers, and campus organizations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAdminEditMode((prev) => !prev)}
              className={`inline-flex items-center justify-center gap-gutter-xs h-10 px-gutter-md rounded font-body text-label-lg border transition-colors duration-150 ease-out self-start md:self-auto cursor-pointer ${
                adminEditMode
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest text-primary border-outline-variant hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                edit_square
              </span>
              <span>{adminEditMode ? 'Exit Admin Edit Mode' : 'Admin Edit Mode'}</span>
            </button>
          </div>

          {editNotice && (
            <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                check_circle
              </span>
              <span className="font-body text-body-md">{editNotice}</span>
            </div>
          )}

          {/* Visual Organizational Chart */}
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg lg:p-gutter-xl flex flex-col items-center gap-gutter-lg">
            {/* Level 1: Head, OSA */}
            {headMember && (
              <div className="w-full max-w-sm bg-primary text-on-primary rounded-md p-gutter-lg shadow-sm text-center flex flex-col items-center gap-gutter-xs">
                <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container font-body text-label-md">
                  Office Head
                </span>
                <h3 className="font-headline text-title-lg text-on-primary">{headMember.name}</h3>
                <p className="font-body text-body-md text-golden-tint">{headMember.roleTitle}</p>
              </div>
            )}

            {/* Connector Indicator */}
            <div className="w-0.5 h-6 bg-outline-variant" aria-hidden="true" />

            {/* Level 2: Coordinators, Facilitator, Dorm Matron & Medical Services */}
            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
              {staffMembers.map((member) => {
                const orgChartTag =
                  member.badgeLabel === 'Guidance'
                    ? 'Guidance & Welfare'
                    : member.badgeLabel === 'Medical'
                    ? 'Medical Services'
                    : member.roleTitle.includes('Scholarship')
                    ? 'Scholarships'
                    : member.roleTitle.includes('Student Services')
                    ? 'Student Services'
                    : member.badgeLabel;
                return (
                  <div
                    key={`chart-${member.id}`}
                    className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg text-center flex flex-col items-center gap-gutter-xs shadow-sm"
                  >
                    <span className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-surface-variant text-primary font-body text-label-md">
                      {orgChartTag}
                    </span>
                    <h4 className="font-body text-title-md text-on-surface">{member.name}</h4>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {member.roleTitle.replace(' — Medical Services', '')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inline Profile Editor Modal */}
          {editingMember && (
            <form
              onSubmit={handleSaveEdit}
              className="bg-surface-container-lowest border-2 border-primary rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
                <h3 className="font-headline text-title-lg text-primary">
                  Edit Personnel Profile — {editingMember.name}
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="text-on-surface-variant hover:text-on-surface font-body text-label-md cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <label className="font-body text-label-lg text-on-surface">Full Name</label>
                  <input
                    type="text"
                    required
                    value={editingMember.name}
                    onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm"
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <label className="font-body text-label-lg text-on-surface">Role Title</label>
                  <input
                    type="text"
                    required
                    value={editingMember.roleTitle}
                    onChange={(e) => setEditingMember({ ...editingMember, roleTitle: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm"
                  />
                </div>
                <div className="md:col-span-2 flex flex-col gap-gutter-xs">
                  <label className="font-body text-label-lg text-on-surface">Responsibility Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={editingMember.description}
                    onChange={(e) => setEditingMember({ ...editingMember, description: e.target.value })}
                    className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-body-md px-gutter-md py-gutter-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setEditingMember(null)}
                  className="px-gutter-md py-gutter-sm rounded border border-outline-variant text-on-surface-variant font-body text-label-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-gutter-sm rounded bg-primary text-on-primary hover:bg-primary-container font-body text-label-lg cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {/* Detailed Personnel Directory Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {personnel.map((person) => (
              <article
                key={person.id}
                className="h-full bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div className="flex items-start gap-gutter-md">
                  <div
                    className={`w-12 h-12 rounded-full ${
                      person.isHead ? 'bg-primary' : 'bg-primary-container'
                    } text-on-primary flex items-center justify-center shrink-0 font-headline text-title-md`}
                  >
                    {person.initials}
                  </div>
                  <div className="flex flex-col gap-gutter-xs flex-1">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h3 className="font-body text-title-lg text-on-surface">{person.name}</h3>
                      <span
                        className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-body text-label-md ${
                          person.badgeVariant === 'golden'
                            ? 'bg-golden-tint text-on-secondary-container'
                            : 'bg-surface-variant text-primary'
                        }`}
                      >
                        {person.badgeLabel}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-primary">{person.roleTitle}</p>
                    <p className="font-body text-body-md text-on-surface-variant">{person.description}</p>
                  </div>
                </div>
                <footer className="pt-gutter-sm border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
                  <a
                    href={`mailto:${person.email}`}
                    className="inline-flex items-center gap-gutter-xs font-body text-body-md text-primary hover:underline"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      mail
                    </span>
                    <span>{person.email}</span>
                  </a>
                  {adminEditMode && (
                    <button
                      type="button"
                      onClick={() => setEditingMember({ ...person })}
                      className="inline-flex items-center gap-gutter-xs font-body text-label-md text-primary hover:underline cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        edit
                      </span>
                      <span>Edit Profile</span>
                    </button>
                  )}
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Office Hours & Location Summary */}
      <section className="py-section-sm bg-surface-container-low border-t border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
            <span className="material-symbols-outlined text-headline-md text-primary shrink-0" aria-hidden="true">
              location_on
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-body text-title-md text-on-surface">Campus Location</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                WVSU College of Agriculture and Forestry, Barangay Jayobo, Lambunao, Iloilo
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
            <span className="material-symbols-outlined text-headline-md text-primary shrink-0" aria-hidden="true">
              schedule
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-body text-title-md text-on-surface">Office Hours</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Monday – Friday, 8:00 AM – 5:00 PM (Except Declared Holidays)
              </p>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-md p-gutter-lg flex items-start gap-gutter-md">
            <span className="material-symbols-outlined text-headline-md text-primary shrink-0" aria-hidden="true">
              mail
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-body text-title-md text-on-surface">Official Email</h3>
              <a href="mailto:cafosa@wvsu.edu.ph" className="font-body text-body-md text-primary hover:underline">
                cafosa@wvsu.edu.ph
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
