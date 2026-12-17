/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Layout } from './components/Layout';
import { OsaProvider, useOsa } from './context/OsaContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { ContactPage } from './pages/ContactPage';
import { DormitoryPage } from './pages/DormitoryPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { HomePage } from './pages/HomePage';
import { IdClearancesPage } from './pages/IdClearancesPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { StudentPortalPage } from './pages/StudentPortalPage';
import { StudentServicesPage } from './pages/StudentServicesPage';
import { WelfarePage } from './pages/WelfarePage';

function AppRouter() {
  const { currentPage, pendingAnchor, clearPendingAnchor } = useOsa();

  useEffect(() => {
    if (!pendingAnchor) return;
    // Tabbed pages handle their own sub-anchor transitions first;
    // generic element anchors (like #activities, #announcements) are scrolled here.
    if (
      pendingAnchor === 'activities' ||
      pendingAnchor === 'announcements' ||
      pendingAnchor === 'welfare-forms'
    ) {
      const timer = setTimeout(() => {
        const target = document.getElementById(pendingAnchor);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        clearPendingAnchor();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [currentPage, pendingAnchor, clearPendingAnchor]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <StudentServicesPage />;
      case 'scholarships':
        return <ScholarshipsPage />;
      case 'organizations':
        return <OrganizationsPage />;
      case 'dormitory':
        return <DormitoryPage />;
      case 'id-clearances':
        return <IdClearancesPage />;
      case 'welfare':
        return <WelfarePage />;
      case 'downloads':
        return <DownloadsPage />;
      case 'contact':
        return <ContactPage />;
      case 'student-portal':
        return <StudentPortalPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
}

export default function App() {
  return (
    <OsaProvider>
      <AppRouter />
    </OsaProvider>
  );
}
