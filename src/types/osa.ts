export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'scholarships'
  | 'organizations'
  | 'dormitory'
  | 'id-clearances'
  | 'welfare'
  | 'downloads'
  | 'contact'
  | 'student-portal'
  | 'admin-dashboard';

export interface AnnouncementItem {
  id: string;
  title: string;
  category: 'Scholarship' | 'Organizations' | 'Dormitory' | 'Advisory';
  date: string;
  summary: string;
  attachmentLabel: string;
  status: 'Published' | 'Scheduled' | 'Draft';
}

export interface ScholarshipProgram {
  id: string;
  title: string;
  badgeLabel: string;
  badgeVariant: 'success' | 'golden' | 'neutral';
  deadline: string;
  description: string;
  eligibility: string;
  requirements: string;
  downloadLabel: string;
}

export type ScholarshipStatus =
  | 'Submitted'
  | 'Under Review'
  | 'For Compliance'
  | 'Approved'
  | 'Disapproved';

export interface ScholarshipApplication {
  id: string;
  refNo: string;
  studentId: string;
  applicantName: string;
  programAndYear: string;
  scholarshipName: string;
  status: ScholarshipStatus;
  remarks: string;
  dateSubmitted: string;
  files?: string[];
}

export interface PersonnelMember {
  id: string;
  initials: string;
  name: string;
  roleTitle: string;
  badgeLabel: string;
  badgeVariant: 'golden' | 'neutral';
  description: string;
  email: string;
  isHead?: boolean;
}

export interface StudentOrganization {
  id: string;
  name: string;
  category: 'Governance' | 'Academic' | 'Environmental';
  status: 'Accredited' | 'Renewal Review';
  description: string;
  footerNote: string;
}

export interface ActivityProposal {
  id: string;
  refNo: string;
  title: string;
  scheduleAndVenue: string;
  adviserEndorsement: string;
  status: 'Approved' | 'Under Evaluation';
}

export interface DormitoryRoom {
  id: string;
  room: string;
  hall: string;
  occupied: number;
  capacity: number;
  moveInDate: string;
}

export interface DormitoryApplication {
  id: string;
  refNo: string;
  studentId: string;
  applicantName: string;
  municipality: string;
  preferredHall: string;
  dateSubmitted: string;
  status: string;
}

export interface IdClearanceRecord {
  id: string;
  refNo: string;
  applicant: string;
  serviceType: string;
  dateLogged: string;
  status: string;
  statusVariant: 'success' | 'warning' | 'neutral';
}

export interface PortalNotification {
  id: string;
  category: string;
  categoryVariant: 'secondary' | 'primary' | 'success';
  date: string;
  message: string;
  unread: boolean;
}

export interface PortalServiceRequest {
  id: string;
  refNo: string;
  service: string;
  dateSubmitted: string;
  status: string;
  statusVariant: 'warning' | 'neutral' | 'success';
}

export interface DownloadDocument {
  id: string;
  title: string;
  category: 'Scholarships' | 'Organizations' | 'Dormitory' | 'Permits' | 'Policies';
  categoryLabel: string;
  format: string;
  size: string;
  updated: string;
  downloadName: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  personnel: string;
  role: string;
  action: string;
}
