import type {Role} from "../domain/access";
export type ModuleField={name:string;label:string;type:"text"|"date"|"number"|"email"|"select";required?:boolean;options?:string[]};
export type EducationModule={id:string;code:string;name:string;group:string;description:string;roles:Role[];fields:ModuleField[];recordsLabel:string};
const all:Role[]=["institution-owner","institution-admin","branch-admin","hod","teacher","student","parent","finance-officer","hr-officer","exam-controller","librarian","transport-officer","lab-manager","store-manager","auditor","security-admin"];
const admin:Role[]=["institution-owner","institution-admin","branch-admin"];
const academic:Role[]=["institution-owner","institution-admin","branch-admin","hod","teacher","student"];
const finance:Role[]=["institution-owner","institution-admin","finance-officer","auditor"];
const people:Role[]=["institution-owner","institution-admin","branch-admin","hr-officer","hod"];
const make=(code:string,name:string,group:string,description:string,roles:Role[]=all,fields:ModuleField[]=[{name:"name",label:"Name",type:"text",required:true},{name:"reference",label:"Reference",type:"text"},{name:"effectiveDate",label:"Effective date",type:"date"},{name:"status",label:"Status",type:"select",options:["Draft","Submitted","Approved","Archived"]}]):EducationModule=>({id:code.toLowerCase(),code,name,group,description,roles,fields,recordsLabel:name+" records"});
export const modules:EducationModule[]=[
make("EDU-001","Institution Management","Administration","Institution profile, branches, departments, academic years, settings and policies.",admin),
make("EDU-002","Website CMS","Administration","Public pages, programmes, faculty, events, media, enquiries and publication governance.",admin),
make("EDU-003","Authentication & Identity","Administration","Sign-in, invitations, recovery, MFA, sessions and account lifecycle.",["institution-owner","institution-admin","security-admin"]),
make("EDU-004","Authorization & Access Control","Administration","Role and attribute policies, permission catalogue and scoped access.",["institution-owner","institution-admin","security-admin","auditor"]),
make("EDU-005","Admissions","Student Lifecycle","Enquiries, applications, documents, eligibility, offers and enrolment.",["institution-owner","institution-admin","branch-admin","hod"]),
make("EDU-006","Student Management","Student Lifecycle","Student profiles, identifiers, enrolments, academic history and lifecycle.",["institution-owner","institution-admin","branch-admin","hod","teacher","student"]),
make("EDU-007","Guardian Management","Student Lifecycle","Verified relationships, consent, emergency contacts and guardian access.",["institution-owner","institution-admin","branch-admin","teacher","parent"]),
make("EDU-008","Employee Management","People","Employee profiles, qualifications, experience, documents and lifecycle.",people),
make("EDU-009","HRMS","People","Joining, letters, attendance, leave, shifts, performance and employee requests.",people),
make("EDU-010","Academic Management","Academics","Programmes, courses, subjects, terms, batches, classes and teaching assignments.",academic),
make("EDU-011","Timetable & Scheduling","Academics","Teacher, room, lab and class scheduling, conflict checks and publication.",academic),
make("EDU-012","Attendance Management","Academics","Student and employee attendance, sessions, corrections and reports.",academic),
make("EDU-013","QR Identification","Academics","QR student/staff IDs, short-lived tokens, verification, replacement and revocation.",["institution-owner","institution-admin","branch-admin","teacher","student","security-admin"]),
make("EDU-014","Examination Management","Academics","Exam calendar, question bank, setup, assessment and invigilation.",["institution-owner","institution-admin","branch-admin","hod","teacher","exam-controller","student"]),
make("EDU-015","Results & Marksheet","Academics","Mark entry, evaluation, moderation, approval, publication and transcripts.",["institution-owner","institution-admin","hod","teacher","exam-controller","student","parent"]),
make("EDU-016","Assignments & Learning Resources","Academics","Learning materials, assignments, submissions, rubrics and feedback.",["institution-owner","institution-admin","hod","teacher","student","parent"]),
make("EDU-017","Laboratory Management","Operations","Lab sessions, equipment issue/return, practical attendance and safety.",["institution-owner","institution-admin","branch-admin","hod","teacher","lab-manager","student"]),
make("EDU-018","Inventory & Stores","Operations","Items, stock, suppliers, requisitions, receipts, issues and stock audit.",["institution-owner","institution-admin","branch-admin","store-manager","finance-officer","auditor"]),
make("EDU-019","Fees & Student Finance","Finance","Fee structures, installments, invoices, payments, receipts and refunds.",["institution-owner","institution-admin","branch-admin","finance-officer","student","parent","auditor"]),
make("EDU-020","Payroll","Finance","Salary structures, periods, calculations, review, approval and payslips.",["institution-owner","institution-admin","hr-officer","finance-officer","auditor"]),
make("EDU-021","Communication & Collaboration","Engagement","Messaging, groups, meetings, discussions, attachments and moderation.",all),
make("EDU-022","Notifications","Engagement","In-app, email and push templates, preferences, retries and delivery logs.",all),
make("EDU-023","Certificates & Verification","Student Lifecycle","Eligibility, approvals, generation, signatures, QR verification and revocation.",["institution-owner","institution-admin","branch-admin","hod","student","parent"]),
make("EDU-024","Document Management","Governance","Secure uploads, templates, versions, access, signatures and retention.",["institution-owner","institution-admin","branch-admin","hod","teacher","hr-officer","finance-officer","auditor"]),
make("EDU-025","Approval & Workflow Engine","Governance","Sequential, parallel and conditional workflows, delegation, SLA and history.",["institution-owner","institution-admin","branch-admin","hod","finance-officer","hr-officer","exam-controller","auditor"]),
make("EDU-026","Academic Calendar","Academics","Terms, holidays, exams, events, meetings and deadlines.",academic),
make("EDU-027","Transfers & Student Movement","Student Lifecycle","Course, batch, department and branch transfers, withdrawal and readmission.",["institution-owner","institution-admin","branch-admin","hod"]),
make("EDU-028","Alumni Management","Engagement","Graduate profiles, employment, events, mentoring and statistics.",["institution-owner","institution-admin","branch-admin"]),
make("EDU-029","Complaints & Grievances","Governance","Confidential tickets, assignment, investigation, evidence and appeal.",["institution-owner","institution-admin","branch-admin","hod","teacher","student","parent","auditor"]),
make("EDU-030","Library Management","Operations","Catalogue, copies, membership, issue/return, reservations and fines.",["institution-owner","institution-admin","branch-admin","librarian","student","teacher"]),
make("EDU-031","Transport Management","Operations","Vehicles, drivers, routes, stops, allocation, capacity and maintenance.",["institution-owner","institution-admin","branch-admin","transport-officer","parent","student"]),
make("EDU-032","Asset Management","Operations","Asset register, assignment, maintenance, transfer, disposal and audit.",["institution-owner","institution-admin","branch-admin","store-manager","auditor"]),
make("EDU-033","Placement & Career Services","Student Lifecycle","Companies, vacancies, eligibility, applications, interviews and offers.",["institution-owner","institution-admin","branch-admin","hod","teacher","student"]),
make("EDU-034","Backup & Recovery","Platform & Assurance","Backup, integrity checks, restore tests, approvals and evidence.",["institution-owner","institution-admin","security-admin","auditor"]),
make("EDU-035","Reports & Analytics","Platform & Assurance","Operational, academic, finance, HR dashboards, exports and scheduled reports.",all),
make("EDU-036","Audit & Compliance Monitoring","Platform & Assurance","Append-only audit, security events, access logs and investigations.",["institution-owner","institution-admin","security-admin","auditor"]),
make("EDU-037","Advanced Education Analytics","Platform & Assurance","Institutional intelligence, indicators and cohort analysis.",["institution-owner","institution-admin","hod","auditor"]),
make("EDU-038","Student Performance & Development","Student Lifecycle","Academic progress, engagement, goals, development evidence and interventions.",["institution-owner","institution-admin","hod","teacher","student","parent"]),
make("EDU-039","Teacher Performance & Evaluation","People","Teaching evidence, workload, review, feedback and development.",["institution-owner","institution-admin","hod","teacher","hr-officer"]),
make("EDU-040","Physical Education","Student Lifecycle","Age-appropriate fitness assessments, progress and accessibility.",["institution-owner","institution-admin","hod","teacher","student","parent"]),
make("EDU-041","Sports & Competition","Student Lifecycle","Teams, coaching, fixtures, results, awards and participation.",["institution-owner","institution-admin","branch-admin","hod","teacher","student","parent"]),
make("EDU-042","Tours & Educational Visits","Operations","Proposals, itineraries, approvals, guardian consent, travel and closure.",["institution-owner","institution-admin","branch-admin","hod","teacher","parent","student"]),
make("EDU-043","Industrial Visits & Industry Engagement","Operations","Partners, visit requests, learning objectives, reports and feedback.",["institution-owner","institution-admin","branch-admin","hod","teacher","student"]),
make("EDU-044","Student Intervention & Academic Support","Student Lifecycle","Early alerts, support plans, referrals, follow-up and outcomes.",["institution-owner","institution-admin","hod","teacher","student","parent"])
];
export const moduleGroups=[...new Set(modules.map(item=>item.group))];
