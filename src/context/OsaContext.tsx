import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ACTIVITY_PROPOSALS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_AUDIT_LOGS,
  INITIAL_DORMITORY_ROOMS,
  INITIAL_ID_CLEARANCE_RECORDS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORGANIZATIONS,
  INITIAL_PERSONNEL,
  INITIAL_PORTAL_REQUESTS,
  INITIAL_SCHOLARSHIP_APPLICATIONS,
} from '../data/initialData';
import type {
  ActivityProposal,
  AnnouncementItem,
  AuditLogEntry,
  DormitoryApplication,
  DormitoryRoom,
  IdClearanceRecord,
  PageId,
  PersonnelMember,
  PortalNotification,
  PortalServiceRequest,
  ScholarshipApplication,
  ScholarshipStatus,
  StudentOrganization,
} from '../types/osa';

interface OsaPersistedState {
  announcements: AnnouncementItem[];
  scholarshipApplications: ScholarshipApplication[];
  personnel: PersonnelMember[];
  organizations: StudentOrganization[];
  activityProposals: ActivityProposal[];
  dormitoryRooms: DormitoryRoom[];
  dormitoryApplications: DormitoryApplication[];
  idClearanceRecords: IdClearanceRecord[];
  notifications: PortalNotification[];
  portalRequests: PortalServiceRequest[];
  auditLogs: AuditLogEntry[];
  activeAdminRole: string;
}

const STORAGE_KEY = 'wvsu_caf_osa_connect_v1';

const DEFAULT_STATE: OsaPersistedState = {
  announcements: INITIAL_ANNOUNCEMENTS,
  scholarshipApplications: INITIAL_SCHOLARSHIP_APPLICATIONS,
  personnel: INITIAL_PERSONNEL,
  organizations: INITIAL_ORGANIZATIONS,
  activityProposals: INITIAL_ACTIVITY_PROPOSALS,
  dormitoryRooms: INITIAL_DORMITORY_ROOMS,
  dormitoryApplications: [],
  idClearanceRecords: INITIAL_ID_CLEARANCE_RECORDS,
  notifications: INITIAL_NOTIFICATIONS,
  portalRequests: INITIAL_PORTAL_REQUESTS,
  auditLogs: INITIAL_AUDIT_LOGS,
  activeAdminRole: 'OSA Administrator — Charie T. Lanada',
};

function loadInitialState(): OsaPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<OsaPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface OsaContextValue extends OsaPersistedState {
  currentPage: PageId;
  pendingAnchor: string | null;
  navigateTo: (page: PageId, anchor?: string) => void;
  clearPendingAnchor: () => void;
  setActiveAdminRole: (role: string) => void;
  addAnnouncement: (item: Omit<AnnouncementItem, 'id' | 'date'>) => void;
  submitScholarshipApplication: (payload: {
    studentId: string;
    applicantName: string;
    programAndYear: string;
    scholarshipName: string;
    files?: string[];
  }) => string;
  updateScholarshipStatus: (id: string, status: ScholarshipStatus, remarks?: string) => void;
  updatePersonnelMember: (updated: PersonnelMember) => void;
  submitOrgAccreditation: (orgName: string, appType: string) => string;
  submitActivityProposal: (title: string, scheduleAndVenue: string) => string;
  submitDormitoryApplication: (payload: {
    studentId: string;
    applicantName: string;
    municipality: string;
    preferredHall: string;
  }) => string;
  submitIdRequest: (payload: {
    name: string;
    studentNumber: string;
    program: string;
    requestType: string;
  }) => string;
  submitPermitRequest: (payload: {
    leadName: string;
    org: string;
    activity: string;
  }) => string;
  submitPortalRequest: (serviceCategory: string, subject: string) => string;
  markAllNotificationsRead: () => void;
  logAuditEvent: (action: string, personnel?: string, role?: string) => void;
}

const OsaContext = createContext<OsaContextValue | null>(null);

const PAGE_HASH_MAP: Record<string, PageId> = {
  home: 'home',
  about: 'about',
  services: 'services',
  scholarships: 'scholarships',
  organizations: 'organizations',
  dormitory: 'dormitory',
  'id-clearances': 'id-clearances',
  welfare: 'welfare',
  downloads: 'downloads',
  contact: 'contact',
  'student-portal': 'student-portal',
  'admin-dashboard': 'admin-dashboard',
};

function parseInitialRoute(): { page: PageId; anchor: string | null } {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash) return { page: 'home', anchor: null };
  const [pagePart, anchorPart] = hash.split(':');
  if (pagePart && PAGE_HASH_MAP[pagePart]) {
    return { page: PAGE_HASH_MAP[pagePart], anchor: anchorPart || null };
  }
  if (hash === 'activities' || hash === 'announcements') {
    return { page: 'home', anchor: hash };
  }
  return { page: 'home', anchor: null };
}

export function OsaProvider({ children }: { children: React.ReactNode }) {
  const initialRoute = parseInitialRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [pendingAnchor, setPendingAnchor] = useState<string | null>(initialRoute.anchor);
  const [state, setState] = useState<OsaPersistedState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseInitialRoute();
      setCurrentPage(next.page);
      setPendingAnchor(next.anchor);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId, anchor?: string) => {
    setCurrentPage(page);
    setPendingAnchor(anchor ?? null);
    const nextHash = anchor ? `#${page}:${anchor}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (!anchor) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const clearPendingAnchor = () => setPendingAnchor(null);

  const nowTimestamp = () => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const logAuditEvent = (action: string, personnel = 'System User', role = state.activeAdminRole) => {
    setState((prev) => ({
      ...prev,
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowTimestamp(),
          personnel,
          role,
          action,
        },
        ...prev.auditLogs,
      ],
    }));
  };

  const setActiveAdminRole = (role: string) => {
    setState((prev) => ({ ...prev, activeAdminRole: role }));
  };

  const addAnnouncement = (item: Omit<AnnouncementItem, 'id' | 'date'>) => {
    const newItem: AnnouncementItem = {
      ...item,
      id: `ann-${Date.now()}`,
      date: 'Dec 17, 2026',
    };
    const parts = state.activeAdminRole.split('—');
    const roleName = parts[0]?.trim() || 'OSA Administrator';
    const personName = parts[1]?.trim() || 'Charie T. Lanada';
    setState((prev) => ({
      ...prev,
      announcements: [newItem, ...prev.announcements],
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowTimestamp(),
          personnel: personName,
          role: roleName,
          action: `${item.status === 'Published' ? 'Published' : 'Saved'} announcement "${item.title}"`,
        },
        ...prev.auditLogs,
      ],
    }));
  };

  const submitScholarshipApplication: OsaContextValue['submitScholarshipApplication'] = (payload) => {
    const refNo = `SCH-2026-${Math.floor(150 + Math.random() * 800)}`;
    const newApp: ScholarshipApplication = {
      id: `sa-${Date.now()}`,
      refNo,
      studentId: payload.studentId,
      applicantName: `${payload.applicantName} (${payload.programAndYear.split('—')[0].trim()})`,
      programAndYear: payload.programAndYear,
      scholarshipName: payload.scholarshipName,
      status: 'Submitted',
      remarks: 'Application received; awaiting initial documentary check.',
      dateSubmitted: 'Dec 17, 2026',
      files: payload.files,
    };
    const newPortalReq: PortalServiceRequest = {
      id: `pr-${Date.now()}`,
      refNo,
      service: payload.scholarshipName,
      dateSubmitted: 'Dec 17, 2026',
      status: 'Submitted',
      statusVariant: 'neutral',
    };
    setState((prev) => ({
      ...prev,
      scholarshipApplications: [newApp, ...prev.scholarshipApplications],
      portalRequests: [newPortalReq, ...prev.portalRequests],
      notifications: [
        {
          id: `notif-${Date.now()}`,
          category: 'Scholarship Submitted',
          categoryVariant: 'primary',
          date: 'Dec 17',
          message: `Application ${refNo} for ${payload.scholarshipName} has been logged.`,
          unread: true,
        },
        ...prev.notifications,
      ],
    }));
    return refNo;
  };

  const updateScholarshipStatus = (id: string, status: ScholarshipStatus, remarks?: string) => {
    setState((prev) => {
      let targetRef = '';
      const updatedApps = prev.scholarshipApplications.map((app) => {
        if (app.id !== id) return app;
        targetRef = app.refNo;
        return {
          ...app,
          status,
          remarks: remarks !== undefined ? remarks : app.remarks,
        };
      });
      const updatedPortal = prev.portalRequests.map((req) => {
        if (req.refNo !== targetRef) return req;
        const variant: PortalServiceRequest['statusVariant'] =
          status === 'Approved' ? 'success' : status === 'For Compliance' || status === 'Disapproved' ? 'warning' : 'neutral';
        return { ...req, status, statusVariant: variant };
      });
      const parts = prev.activeAdminRole.split('—');
      return {
        ...prev,
        scholarshipApplications: updatedApps,
        portalRequests: updatedPortal,
        auditLogs: [
          {
            id: `log-${Date.now()}`,
            timestamp: nowTimestamp(),
            personnel: parts[1]?.trim() || 'Ella Mae L. Larupay',
            role: parts[0]?.trim() || 'Scholarship Coordinator',
            action: `Updated ${targetRef} status to ${status}`,
          },
          ...prev.auditLogs,
        ],
      };
    });
  };

  const updatePersonnelMember = (updated: PersonnelMember) => {
    setState((prev) => ({
      ...prev,
      personnel: prev.personnel.map((p) => (p.id === updated.id ? updated : p)),
      auditLogs: [
        {
          id: `log-${Date.now()}`,
          timestamp: nowTimestamp(),
          personnel: 'Charie T. Lanada',
          role: 'OSA Administrator',
          action: `Updated personnel directory profile for ${updated.name}`,
        },
        ...prev.auditLogs,
      ],
    }));
  };

  const submitOrgAccreditation = (orgName: string, appType: string) => {
    const refNo = `ORG-2026-${Math.floor(100 + Math.random() * 899)}`;
    setState((prev) => ({
      ...prev,
      portalRequests: [
        {
          id: `pr-${Date.now()}`,
          refNo,
          service: `${appType}: ${orgName}`,
          dateSubmitted: 'Dec 17, 2026',
          status: 'Under Review',
          statusVariant: 'neutral',
        },
        ...prev.portalRequests,
      ],
    }));
    return refNo;
  };

  const submitActivityProposal = (title: string, scheduleAndVenue: string) => {
    const refNo = `ACT-2026-${Math.floor(100 + Math.random() * 899)}`;
    const newProposal: ActivityProposal = {
      id: `act-${Date.now()}`,
      refNo,
      title,
      scheduleAndVenue,
      adviserEndorsement: 'Pending Endorsement',
      status: 'Under Evaluation',
    };
    setState((prev) => ({
      ...prev,
      activityProposals: [newProposal, ...prev.activityProposals],
    }));
    return refNo;
  };

  const submitDormitoryApplication: OsaContextValue['submitDormitoryApplication'] = (payload) => {
    const refNo = `DRM-2026-${Math.floor(200 + Math.random() * 799)}`;
    const newDormApp: DormitoryApplication = {
      id: `drm-${Date.now()}`,
      refNo,
      studentId: payload.studentId,
      applicantName: payload.applicantName,
      municipality: payload.municipality,
      preferredHall: payload.preferredHall,
      dateSubmitted: 'Dec 17, 2026',
      status: 'Submitted',
    };
    setState((prev) => ({
      ...prev,
      dormitoryApplications: [newDormApp, ...prev.dormitoryApplications],
      portalRequests: [
        {
          id: `pr-${Date.now()}`,
          refNo,
          service: `Dormitory Housing (${payload.preferredHall})`,
          dateSubmitted: 'Dec 17, 2026',
          status: 'Submitted',
          statusVariant: 'neutral',
        },
        ...prev.portalRequests,
      ],
    }));
    return refNo;
  };

  const submitIdRequest: OsaContextValue['submitIdRequest'] = (payload) => {
    const refNo = `ID-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRec: IdClearanceRecord = {
      id: `idc-${Date.now()}`,
      refNo,
      applicant: `${payload.name} (${payload.program})`,
      serviceType: payload.requestType,
      dateLogged: 'Dec 17, 2026',
      status: 'Pending OSA Review',
      statusVariant: 'warning',
    };
    setState((prev) => ({
      ...prev,
      idClearanceRecords: [newRec, ...prev.idClearanceRecords],
      portalRequests: [
        {
          id: `pr-${Date.now()}`,
          refNo,
          service: payload.requestType,
          dateSubmitted: 'Dec 17, 2026',
          status: 'Pending OSA Review',
          statusVariant: 'warning',
        },
        ...prev.portalRequests,
      ],
    }));
    return refNo;
  };

  const submitPermitRequest: OsaContextValue['submitPermitRequest'] = (payload) => {
    const refNo = `PRM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRec: IdClearanceRecord = {
      id: `idc-${Date.now()}`,
      refNo,
      applicant: `${payload.org} (${payload.leadName})`,
      serviceType: `Off-Campus Permit: ${payload.activity}`,
      dateLogged: 'Dec 17, 2026',
      status: 'Pending OSA Review',
      statusVariant: 'warning',
    };
    setState((prev) => ({
      ...prev,
      idClearanceRecords: [newRec, ...prev.idClearanceRecords],
      portalRequests: [
        {
          id: `pr-${Date.now()}`,
          refNo,
          service: `Off-Campus Permit: ${payload.activity}`,
          dateSubmitted: 'Dec 17, 2026',
          status: 'Pending OSA Review',
          statusVariant: 'warning',
        },
        ...prev.portalRequests,
      ],
    }));
    return refNo;
  };

  const submitPortalRequest = (_serviceCategory: string, subject: string) => {
    const refNo = `REQ-2026-${Math.floor(500 + Math.random() * 499)}`;
    setState((prev) => ({
      ...prev,
      portalRequests: [
        {
          id: `pr-${Date.now()}`,
          refNo,
          service: subject || _serviceCategory,
          dateSubmitted: 'Dec 17, 2026',
          status: 'Submitted',
          statusVariant: 'neutral',
        },
        ...prev.portalRequests,
      ],
    }));
    return refNo;
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, unread: false })),
    }));
  };

  return (
    <OsaContext.Provider
      value={{
        ...state,
        currentPage,
        pendingAnchor,
        navigateTo,
        clearPendingAnchor,
        setActiveAdminRole,
        addAnnouncement,
        submitScholarshipApplication,
        updateScholarshipStatus,
        updatePersonnelMember,
        submitOrgAccreditation,
        submitActivityProposal,
        submitDormitoryApplication,
        submitIdRequest,
        submitPermitRequest,
        submitPortalRequest,
        markAllNotificationsRead,
        logAuditEvent,
      }}
    >
      {children}
    </OsaContext.Provider>
  );
}

export function useOsa() {
  const ctx = useContext(OsaContext);
  if (!ctx) throw new Error('useOsa must be used inside OsaProvider');
  return ctx;
}
