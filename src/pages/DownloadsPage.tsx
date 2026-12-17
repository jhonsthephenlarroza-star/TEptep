import React, { useMemo, useState } from 'react';
import { useOsa } from '../context/OsaContext';
import { DOWNLOAD_DOCUMENTS, buildOfficialFormTemplate, triggerTextDownload } from '../data/initialData';
import type { DownloadDocument } from '../types/osa';

type DownloadFilter = 'All' | DownloadDocument['category'];

const FILTER_OPTIONS: { id: DownloadFilter; label: string }[] = [
  { id: 'All', label: 'All Documents' },
  { id: 'Scholarships', label: 'Scholarships' },
  { id: 'Organizations', label: 'Organizations' },
  { id: 'Dormitory', label: 'Dormitory' },
  { id: 'Permits', label: 'Permits & IDs' },
  { id: 'Policies', label: 'Welfare & Policies' },
];

export function DownloadsPage() {
  const { navigateTo } = useOsa();
  const [selectedCategory, setSelectedCategory] = useState<DownloadFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  const filteredDocuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DOWNLOAD_DOCUMENTS.filter((doc) => {
      const matchesCat = selectedCategory === 'All' || doc.category === selectedCategory;
      const matchesQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.categoryLabel.toLowerCase().includes(q) ||
        doc.format.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleDownload = (doc: DownloadDocument) => {
    const safeFilename = `${doc.title.replace(/[^a-zA-Z0-9]+/g, '_')}.txt`;
    triggerTextDownload(safeFilename, buildOfficialFormTemplate(doc.downloadName));
    setDownloadToast(`Downloading ${doc.downloadName} from WVSU-CAF OSA repository.`);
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
            <span>Downloads &amp; Forms Center</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
            <div className="max-w-3xl flex flex-col gap-gutter-sm">
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary text-balance">
                Downloads &amp; Forms Center
              </h1>
              <p className="font-body text-body-lg text-golden-tint max-w-prose text-pretty">
                Official OSA application checklists, accreditation packets, dormitory forms, off-campus permit templates, and university policy manuals.
              </p>
            </div>

            <div className="bg-primary-container border border-outline-variant rounded-md p-gutter-md flex items-center gap-gutter-md shrink-0">
              <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  folder_open
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-body text-label-md text-golden-yellow">Official Document Repository</span>
                <span className="font-body text-body-md text-on-primary">AY 2026–2027 Verified Templates</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Repository Table */}
      <section className="py-section-sm lg:py-section-lg bg-surface">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
          {/* Controls Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Document Category Filter">
              {FILTER_OPTIONS.map((opt) => {
                const active = selectedCategory === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedCategory(opt.id)}
                    className={`px-gutter-md py-gutter-xs rounded-full font-body text-label-md transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:border-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-80 relative flex items-center">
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
                placeholder="Search forms or file types..."
                aria-label="Search forms or file types"
                className="w-full rounded border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-body-md pl-10 pr-gutter-md py-gutter-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Download Confirmation Toast */}
          {downloadToast && (
            <div className="bg-success-container text-on-success-container border border-success rounded-md p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">
                  download_done
                </span>
                <span className="font-body text-body-md">{downloadToast}</span>
              </div>
              <button
                type="button"
                onClick={() => setDownloadToast(null)}
                className="font-body text-label-md underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Documents Table */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-md shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                    Document Title
                  </th>
                  <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                    Category
                  </th>
                  <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                    Format
                  </th>
                  <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant">
                    Updated
                  </th>
                  <th className="px-gutter-md py-gutter-sm font-body text-label-md text-on-surface-variant text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredDocuments.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-gutter-md py-gutter-lg font-body text-body-md text-on-surface-variant">
                      No downloadable documents matched your filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-surface-container-low transition-colors duration-150">
                      <td className="px-gutter-md py-gutter-md">
                        <div className="flex items-center gap-gutter-sm">
                          <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                            description
                          </span>
                          <span className="font-body text-body-md text-on-surface font-medium">{doc.title}</span>
                        </div>
                      </td>
                      <td className="px-gutter-md py-gutter-md">
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-surface-variant text-primary font-body text-label-sm whitespace-nowrap">
                          {doc.categoryLabel}
                        </span>
                      </td>
                      <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-on-surface-variant whitespace-nowrap">
                        {doc.format}
                      </td>
                      <td className="px-gutter-md py-gutter-md font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                        {doc.updated}
                      </td>
                      <td className="px-gutter-md py-gutter-md text-right">
                        <button
                          type="button"
                          onClick={() => handleDownload(doc)}
                          className="inline-flex items-center gap-gutter-xs bg-primary text-on-primary hover:bg-primary-container px-gutter-md py-gutter-xs rounded font-body text-label-md transition-colors duration-150 cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                            download
                          </span>
                          <span>Download</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
