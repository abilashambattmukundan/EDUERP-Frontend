import {describe,expect,it} from "vitest";
import {validateInstitutionSetup,validateCmsDraft,validateIdentityInvitation,canActivateIdentity,validateAccessPolicy,validateCurriculum} from "./acceptanceRules";
import {calculateProratedPayroll,canAdvanceAdmission,canMoveStudent,canIssueQrCredential,canSetGuardianVerification,canTransitionAttendance,canTransitionResult,canPublishAssignment,canStartLabSession,validateFeePayment,validateStockMovement,canSendCommunication,canTransitionNotification,canIssueCertificate,canSignDocument,canDecideApproval,findTimetableConflicts,validateDateRange,validateEmployeeOnboarding,validateMark,validateRefund,canPublishCalendarEvent,canApproveTransfer,canRecordAlumniContact,canResolveGrievance,canIssueLibraryBook,canDispatchTransport,canAssignAsset,canPublishPlacement,canValidateBackup,canPrepareReport,canCloseAuditFinding,canPrepareEducationAnalytics,canUpdateStudentDevelopment,canSubmitTeacherEvaluation,canStartPhysicalEducationSession,canApproveEducationalVisit,canConfirmIndustryVisit,canPublishCompetition,canActivateStudentSupport} from "./acceptanceRules";
describe("Education ERP acceptance rules",()=>{
 it("detects overlapping teacher and room assignments but ignores adjacent slots",()=>{
  const slots=[{id:"a",day:"Mon",start:9,end:10,teacher:"T1",room:"R1"},{id:"b",day:"Mon",start:9.5,end:10.5,teacher:"t1",room:"R2"},{id:"c",day:"Mon",start:10.5,end:11,teacher:"T1",room:"R1"}];
  expect(findTimetableConflicts(slots)).toEqual([{firstId:"a",secondId:"b",resource:"teacher"}]);
  expect(findTimetableConflicts([{id:"x",day:"Monday",start:9,end:10,teacher:"T1",room:"R1"},{id:"y",day:" monday ",start:9.5,end:10.5,teacher:"t1",room:"r1"}])).toEqual([{firstId:"x",secondId:"y",resource:"teacher"},{firstId:"x",secondId:"y",resource:"room"}]);
  expect(findTimetableConflicts([{id:"x",day:"Mon",start:10,end:9,teacher:"T1",room:"R1"},{id:"y",day:"Mon",start:9,end:11,teacher:"T1",room:"R1"}])).toEqual([]);
  expect(findTimetableConflicts([{id:"x",day:"Mon",start:9,end:10,teacher:"T1",room:"R1"},{id:"y",day:"Mon",start:9.5,end:10.5,teacher:"T1",room:"R1"}])).toHaveLength(2);
 });
 it("calculates prorated payroll and rejects invalid or over-deducted inputs",()=>{
  expect(calculateProratedPayroll({basic:30000,allowances:6000,deductions:3000,paidDays:15,periodDays:30})).toEqual({valid:true,gross:18000,deductions:1500,net:16500});
  expect(calculateProratedPayroll({basic:1000,allowances:0,deductions:1200,paidDays:30,periodDays:30}).valid).toBe(false);
  expect(calculateProratedPayroll({basic:1,allowances:0,deductions:0,paidDays:31,periodDays:30}).valid).toBe(false);
 });
 it("validates refunds against a captured payment",()=>{
  expect(validateRefund(250,1000)).toBe(true);expect(validateRefund(250,1000,750)).toBe(true);expect(validateRefund(251,1000,750)).toBe(false);expect(validateRefund(1001,1000)).toBe(false);expect(validateRefund(0,1000)).toBe(false);expect(validateRefund(10,1000,-1)).toBe(false);
 });
 it("rejects marks outside the configured maximum",()=>{
  expect(validateMark(0,100)).toBe(true);expect(validateMark(100,100)).toBe(true);expect(validateMark(101,100)).toBe(false);expect(validateMark(-1,100)).toBe(false);
 });
 it("validates ordered date ranges",()=>{
  expect(validateDateRange("2026-01-01","2026-12-31")).toBe(true);expect(validateDateRange("2026-12-31","2026-01-01")).toBe(false);expect(validateDateRange("2026-02-30","2026-03-01")).toBe(false);expect(validateDateRange("2026-13-01","2026-13-02")).toBe(false);
 });

 it("enforces ordered admission stages and readiness gates",()=>{
  const ready={applicantName:"Asha",guardianContact:"guardian@example.test",documentsVerified:true,eligible:true,offerAccepted:true};
  expect(canAdvanceAdmission("Enquiry","Application",ready)).toBe(true);
  expect(canAdvanceAdmission("Enquiry","Offer",ready)).toBe(false);
  expect(canAdvanceAdmission("Documents","Eligibility",{...ready,documentsVerified:false})).toBe(false);
  expect(canAdvanceAdmission("Review","Offer",{...ready,eligible:false})).toBe(false);
  expect(canAdvanceAdmission("Accepted","Enrolled",ready)).toBe(true);
 });
 it("requires reasons and transfer destinations for student lifecycle movements",()=>{
  expect(canMoveStudent("Active","Transferred","Family relocation",true)).toBe(true);
  expect(canMoveStudent("Active","Transferred","Family relocation",false)).toBe(false);
  expect(canMoveStudent("Active","Withdrawn","")).toBe(false);
  expect(canMoveStudent("Graduated","On leave","Correction")).toBe(false);
 });
 it("requires complete employee onboarding evidence and a real date",()=>{
  const requiredDocuments=["Identity proof","Previous marksheet"];
  expect(validateEmployeeOnboarding({employeeCode:"EMP-1",joiningDate:"2026-06-01",requiredDocuments,verifiedDocuments:requiredDocuments})).toBe(true);
  expect(validateEmployeeOnboarding({employeeCode:"EMP-1",joiningDate:"2026-06-01",requiredDocuments:[" Identity proof ","Previous Marksheet"],verifiedDocuments:["identity proof"," previous marksheet "]})).toBe(true);
  expect(validateEmployeeOnboarding({employeeCode:"",joiningDate:"2026-06-01",requiredDocuments,verifiedDocuments:requiredDocuments})).toBe(false);
  expect(validateEmployeeOnboarding({employeeCode:"EMP-1",joiningDate:"2026-02-30",requiredDocuments,verifiedDocuments:requiredDocuments})).toBe(false);
  expect(validateEmployeeOnboarding({employeeCode:"EMP-1",joiningDate:"2026-06-01",requiredDocuments,verifiedDocuments:["Identity proof"]})).toBe(false);
 });

 it("requires consent and contact details before guardian verification",()=>{
  expect(canSetGuardianVerification("Verified","Mother","parent@example.test","Granted")).toBe(true);
  expect(canSetGuardianVerification("Verified"," Mother "," parent@example.test ","Granted")).toBe(true);
  expect(canSetGuardianVerification("Verified","Mother","invalid","Granted")).toBe(false);
  expect(canSetGuardianVerification("Verified","Mother","parent@example.test","Pending")).toBe(false);
  expect(canSetGuardianVerification("Revoked","","","Withdrawn")).toBe(true);
 });
 it("enforces attendance session submission, correction and lock transitions",()=>{
  expect(canTransitionAttendance("Open","Submitted",true)).toBe(true);
  expect(canTransitionAttendance("Open","Submitted",false)).toBe(false);
  expect(canTransitionAttendance("Submitted","Correction review",true,"Wrong register")).toBe(true);
  expect(canTransitionAttendance("Submitted","Correction review",true,"")).toBe(false);
  expect(canTransitionAttendance("Submitted","Locked",true)).toBe(true);
 });
 it("requires an identified device and future expiry for QR credential preparation",()=>{
  expect(canIssueQrCredential("STU-1","KIOSK-1","2026-12-23","2026-12-22")).toBe(true);
  expect(canIssueQrCredential("STU-1","","2026-12-23","2026-12-22")).toBe(false);
  expect(canIssueQrCredential("STU-1","KIOSK-1","2026-12-22","2026-12-22")).toBe(false);
 });
 it("requires valid marks and moderation evidence before result approval",()=>{
  expect(canTransitionResult("Draft","Submitted",80,100)).toBe(true);
  expect(canTransitionResult("Submitted","Moderated",80,100,"Verified script")).toBe(true);
  expect(canTransitionResult("Submitted","Moderated",80,100,"")).toBe(false);
  expect(canTransitionResult("Moderated","Approved",101,100,"Reviewed")).toBe(false);
  expect(canTransitionResult("Approved","Published",80,100)).toBe(true);
  expect(canTransitionResult("Draft","Published",80,100)).toBe(false);
 });

 it("gates assignment publication on complete valid details",()=>{
  expect(canPublishAssignment("Unit 4","Mathematics","2026-12-29",20,"2026-12-22")).toBe(true);
  expect(canPublishAssignment("","Mathematics","2026-12-29",20,"2026-12-22")).toBe(false);
  expect(canPublishAssignment("Unit 4","Mathematics","2026-12-21",20,"2026-12-22")).toBe(false);
  expect(canPublishAssignment("Unit 4","Mathematics","2026-12-29",0,"2026-12-22")).toBe(false);
 });
 it("requires lab capacity, supervisor and passed safety inspection",()=>{
  expect(canStartLabSession(24,18,"Passed","Dr. Varma")).toBe(true);
  expect(canStartLabSession(24,25,"Passed","Dr. Varma")).toBe(false);
  expect(canStartLabSession(24,18,"Pending","Dr. Varma")).toBe(false);
  expect(canStartLabSession(24,0,"Passed","Dr. Varma")).toBe(false);
  expect(canStartLabSession(24,18,"Passed","")).toBe(false);
 });
 it("prevents invalid stock issues and non-integer quantities",()=>{
  expect(validateStockMovement(10,5,"Issue")).toBe(true);
  expect(validateStockMovement(10,11,"Issue")).toBe(false);
  expect(validateStockMovement(10,1.5,"Receive")).toBe(false);
  expect(validateStockMovement(10,5,"Receive")).toBe(true);
 });
 it("keeps fee allocations within the outstanding balance",()=>{
  expect(validateFeePayment(18000,10000,8000)).toBe(true);
  expect(validateFeePayment(18000,10000,8001)).toBe(false);
  expect(validateFeePayment(18000,18000,1)).toBe(false);
  expect(validateFeePayment(18000,10000,0)).toBe(false);
 });

 it("validates communication content, audience and schedule",()=>{
  expect(canSendCommunication("Meeting","Join at 10","Grade 8","2026-12-24","2026-12-22")).toBe(true);
  expect(canSendCommunication("","Join at 10","Grade 8","2026-12-24","2026-12-22")).toBe(false);
  expect(canSendCommunication("Meeting","Join at 10","Grade 8","2026-12-21","2026-12-22")).toBe(false);
 });
 it("bounds notification retries and permits only valid delivery transitions",()=>{
  expect(canTransitionNotification("Queued","Delivered",0)).toBe(true);
  expect(canTransitionNotification("Failed","Retrying",1)).toBe(true);
  expect(canTransitionNotification("Failed","Retrying",5)).toBe(false);
  expect(canTransitionNotification("Delivered","Retrying",1)).toBe(false);
  expect(canTransitionNotification("Failed","Escalated",1)).toBe(true);
 });
 it("requires approved eligibility and valid reference before certificate issuance",()=>{
  expect(canIssueCertificate("STU-1","Bonafide",true,"EDU-26-001A")).toBe(true);
  expect(canIssueCertificate(" STU-1 "," Bonafide ",true," EDU-26-001A ")).toBe(true);
  expect(canIssueCertificate("STU-1","Bonafide",false,"EDU-26-001A")).toBe(false);
  expect(canIssueCertificate("","Bonafide",true,"EDU-26-001A")).toBe(false);
  expect(canIssueCertificate("STU-1","Bonafide",true,"bad")).toBe(false);
 });
 it("requires a non-public versioned document and named signer for signing",()=>{
  expect(canSignDocument("Confidential","1.0","Registrar",true)).toBe(true);
  expect(canSignDocument("Public","1.0","Registrar",true)).toBe(false);
  expect(canSignDocument("Restricted","1.0","",true)).toBe(false);
  expect(canSignDocument("Internal","1.0","Registrar",false)).toBe(false);
 });
 it("enforces independent approver and reason for decisions",()=>{
  expect(canDecideApproval("Pending","Approved","Policy checked","principal","teacher")).toBe(true);
  expect(canDecideApproval("Pending","Approved","Policy checked"," Principal ","principal")).toBe(false);
  expect(canDecideApproval("Pending","Rejected","Policy checked"," PRINCIPAL ","principal")).toBe(false);
  expect(canDecideApproval("Pending","Approved","Policy checked","principal","teacher ")).toBe(true);
  expect(canDecideApproval("Pending","Rejected","","principal","teacher")).toBe(false);
  expect(canDecideApproval("Pending","Approved","Looks good","teacher","teacher")).toBe(false);
  expect(canDecideApproval("Pending","Approved","Looks good","principal"," ")).toBe(false);
  expect(canDecideApproval("Pending","Approved","Looks good"," ","teacher")).toBe(false);
  expect(canDecideApproval("Approved","Rejected","Reason","principal","teacher")).toBe(false);
 });
});

 it("validates academic calendar publication and date ranges",()=>{
  expect(canPublishCalendarEvent("Parent meeting","Grade 8","2026-12-28","2026-12-28","2026-12-22")).toBe(true);
  expect(canPublishCalendarEvent("","Grade 8","2026-12-28","2026-12-28","2026-12-22")).toBe(false);
  expect(canPublishCalendarEvent("Meeting","Grade 8","2026-12-29","2026-12-28","2026-12-22")).toBe(false);
  expect(canPublishCalendarEvent("Meeting","Grade 8","2026-12-20","2026-12-21","2026-12-22")).toBe(false);
 });
 it("requires complete student transfer details",()=>{
  expect(canApproveTransfer("STU-1","North Campus","Relocation")).toBe(true);
  expect(canApproveTransfer("","North Campus","Relocation")).toBe(false);
  expect(canApproveTransfer("STU-1","","Relocation")).toBe(false);
 });
 it("requires explicit consent for alumni outreach",()=>{
  expect(canRecordAlumniContact("Asha","asha@example.edu",true)).toBe(true);
  expect(canRecordAlumniContact("Asha"," asha@example.edu ",true)).toBe(true);
  expect(canRecordAlumniContact("Asha","bad-email",true)).toBe(false);
  expect(canRecordAlumniContact("Asha","asha@example.edu",false)).toBe(false);
 });
 it("requires an assigned grievance owner and a resolution note to close",()=>{
  expect(canResolveGrievance("GRV-1","Safety concern","Officer","Reviewed and corrected",true)).toBe(true);
  expect(canResolveGrievance("GRV-1","Safety concern","Officer","",true)).toBe(false);
  expect(canResolveGrievance("GRV-1","Safety concern","","",false)).toBe(false);
 });
 it("prevents library issue without a valid available copy",()=>{
  expect(canIssueLibraryBook("Biology","STU-1",1)).toBe(true);
  expect(canIssueLibraryBook("Biology","STU-1",0)).toBe(false);
  expect(canIssueLibraryBook("Biology","",2)).toBe(false);
 });

 it("requires transport inspection and capacity before dispatch",()=>{
  expect(canDispatchTransport("R-1","EMP-1","BUS-1",40,38,"Passed")).toBe(true);
  expect(canDispatchTransport("R-1","EMP-1","BUS-1",40,41,"Passed")).toBe(false);
  expect(canDispatchTransport("R-1","EMP-1","BUS-1",40,20,"Pending")).toBe(false);
 });
 it("assigns only serviceable assets to a custodian",()=>{
  expect(canAssignAsset("AST-1","EMP-1","Good")).toBe(true);
  expect(canAssignAsset("AST-1","EMP-1","Needs maintenance")).toBe(false);
  expect(canAssignAsset("AST-1","","Good")).toBe(false);
 });
 it("validates placement employer role and deadline",()=>{
  expect(canPublishPlacement("Northstar","Developer","2027-01-15","2026-12-22")).toBe(true);
  expect(canPublishPlacement("","Developer","2027-01-15","2026-12-22")).toBe(false);
  expect(canPublishPlacement("Northstar","Developer","2026-12-21","2026-12-22")).toBe(false);
 });
 it("requires verified backup evidence and a non-future date",()=>{
  expect(canValidateBackup("Tenant DB","2026-12-22",true,"2026-12-22")).toBe(true);
  expect(canValidateBackup("Tenant DB","2026-12-23",true,"2026-12-22")).toBe(false);
  expect(canValidateBackup("Tenant DB","2026-12-22",false,"2026-12-22")).toBe(false);
 });
 it("validates report type and ordered date range",()=>{
  expect(canPrepareReport("Attendance","2026-12-01","2026-12-22")).toBe(true);
  expect(canPrepareReport("Attendance","2026-12-23","2026-12-22")).toBe(false);
  expect(canPrepareReport("","2026-12-01","2026-12-22")).toBe(false);
 });

 it("requires control, evidence, owner and remediation before audit closure",()=>{
  expect(canCloseAuditFinding("AC-01","Evidence-1","Auditor","Access policy corrected")).toBe(true);
  expect(canCloseAuditFinding("AC-01","","Auditor","Access policy corrected")).toBe(false);
  expect(canCloseAuditFinding("AC-01","Evidence-1","","Access policy corrected")).toBe(false);
 });
 it("requires metric, cohort and valid dates for analytics",()=>{
  expect(canPrepareEducationAnalytics("Attendance rate","Grade 8","2026-12-01","2026-12-22")).toBe(true);
  expect(canPrepareEducationAnalytics("","Grade 8","2026-12-01","2026-12-22")).toBe(false);
  expect(canPrepareEducationAnalytics("Attendance rate","Grade 8","2026-12-23","2026-12-22")).toBe(false);
 });
 it("validates student development targets and review dates",()=>{
  expect(canUpdateStudentDevelopment("STU-1",55,68,80,"2027-01-15","2026-12-22")).toBe(true);
  expect(canUpdateStudentDevelopment("",55,68,80,"2027-01-15","2026-12-22")).toBe(false);
  expect(canUpdateStudentDevelopment("STU-1",55,68,101,"2027-01-15","2026-12-22")).toBe(false);
  expect(canUpdateStudentDevelopment("STU-1",55,68,80,"2026-12-21","2026-12-22")).toBe(false);
 });
 it("requires independent evaluator, evidence and valid teacher rating",()=>{
  expect(canSubmitTeacherEvaluation("T-1","HOD-1","2026-12-01","2026-12-22",4,"Observation record")).toBe(true);
  expect(canSubmitTeacherEvaluation("T-1","T-1","2026-12-01","2026-12-22",4,"Observation record")).toBe(false);
  expect(canSubmitTeacherEvaluation(" T-1 ","t-1","2026-12-01","2026-12-22",4,"Observation record")).toBe(false);
  expect(canSubmitTeacherEvaluation("T-1","HOD-1","2026-12-01","2026-12-22",6,"Observation record")).toBe(false);
  expect(canSubmitTeacherEvaluation("T-1","HOD-1","2026-12-01","2026-12-22",4,"")).toBe(false);
 });
 it("requires PE coach, safety clearance and available capacity",()=>{
  expect(canStartPhysicalEducationSession("Athletics","Coach-1",true,30,24)).toBe(true);
  expect(canStartPhysicalEducationSession("Athletics","Coach-1",false,30,24)).toBe(false);
  expect(canStartPhysicalEducationSession("Athletics","Coach-1",true,30,31)).toBe(false);
  expect(canStartPhysicalEducationSession("","Coach-1",true,30,24)).toBe(false);
 });

 it("requires visit itinerary and guardian consent when required",()=>{
  expect(canApproveEducationalVisit("Museum visit","Teacher-1","2027-01-10","2027-01-10",true,true)).toBe(true);
  expect(canApproveEducationalVisit("Museum visit","Teacher-1","2027-01-10","2027-01-10",true,false)).toBe(false);
  expect(canApproveEducationalVisit("","Teacher-1","2027-01-10","2027-01-10",false,false)).toBe(false);
 });
 it("validates industry partner, learning objective, supervisor and capacity",()=>{
  expect(canConfirmIndustryVisit("Factory Ltd","Observe production safety","Staff-1",40,32)).toBe(true);
  expect(canConfirmIndustryVisit("Factory Ltd","Observe production safety","Staff-1",30,32)).toBe(false);
  expect(canConfirmIndustryVisit("Factory Ltd","","Staff-1",40,32)).toBe(false);
 });
 it("requires complete competition details and ordered deadlines",()=>{
  expect(canPublishCompetition("Annual meet","Athletics","Coach-1","2027-01-05","2027-01-20","2026-12-22")).toBe(true);
  expect(canPublishCompetition("Annual meet","Athletics","Coach-1","2027-01-25","2027-01-20","2026-12-22")).toBe(false);
  expect(canPublishCompetition("Annual meet","Athletics","","2027-01-05","2027-01-20","2026-12-22")).toBe(false);
 });
 it("requires a consented, owned and reviewable student support plan",()=>{
  expect(canActivateStudentSupport("STU-1","Attendance concern","Counsellor-1","Weekly mentoring","2027-01-15","2026-12-22",true)).toBe(true);
  expect(canActivateStudentSupport("STU-1","Attendance concern","Counsellor-1","Weekly mentoring","2027-01-15","2026-12-22",false)).toBe(false);
  expect(canActivateStudentSupport("STU-1","Attendance concern","","Weekly mentoring","2027-01-15","2026-12-22",true)).toBe(false);
 });

describe("Institution, CMS, identity, access and academic setup acceptance rules",()=>{
 it("validates institution identity and a real ordered academic-year range",()=>{
  expect(validateInstitutionSetup("Northstar Academy","NSA-001","North Campus","2026-27","2026-06-01","2027-03-31")).toBe(true);
  expect(validateInstitutionSetup("","NSA-001","North Campus","2026-27","2026-06-01","2027-03-31")).toBe(false);
  expect(validateInstitutionSetup("Northstar","bad code","North Campus","2026-27","2026-06-01","2027-03-31")).toBe(false);
  expect(validateInstitutionSetup("Northstar","NSA-001","North Campus","2026-27","2027-03-31","2026-06-01")).toBe(false);
  expect(validateInstitutionSetup("Northstar","NSA-001","North Campus","2026-27","2026-02-30","2026-03-01")).toBe(false);
 });
 it("validates CMS slugs and prevents past or malformed publication dates",()=>{
  expect(validateCmsDraft("Admissions","admissions-2027","2027-01-05","2026-12-22")).toBe(true);
  expect(validateCmsDraft("Admissions","/admissions","2027-01-05","2026-12-22")).toBe(false);
  expect(validateCmsDraft("Admissions","admissions","2026-12-21","2026-12-22")).toBe(false);
 });
 it("validates invitation identity and gates activation on MFA",()=>{
  expect(validateIdentityInvitation("Asha Nair","asha@example.edu")).toBe(true);
  expect(validateIdentityInvitation("Asha","bad-email")).toBe(false);
  expect(canActivateIdentity("Verified","Enabled")).toBe(true);
  expect(canActivateIdentity("Verified","Pending")).toBe(false);
  expect(canActivateIdentity("Invited","Enabled")).toBe(false);
  expect(canActivateIdentity("Revoked","Enabled")).toBe(false);
 });
 it("requires valid scoped access policy and independent approver",()=>{
  expect(validateAccessPolicy("Student read","student.profile.read","Class","teacher","admin")).toBe(true);
  expect(validateAccessPolicy("Student read"," student.profile.read ","Class","teacher","admin")).toBe(true);
  expect(validateAccessPolicy("Student read","student.profile.read","Class"," ","admin")).toBe(false);
  expect(validateAccessPolicy("Student read","student profile","Class","teacher","admin")).toBe(false);
  expect(validateAccessPolicy("Student read","student.profile.read","Class","teacher","teacher")).toBe(false);
 });
 it("validates curriculum code and positive integer capacity",()=>{
  expect(validateCurriculum("BSc","BIO-101","Biology","Semester 1",60)).toBe(true);
  expect(validateCurriculum("BSc"," bio-101 ","Biology","Semester 1",60)).toBe(true);
  expect(validateCurriculum("BSc","bad code","Biology","Semester 1",60)).toBe(false);
  expect(validateCurriculum("BSc","BIO-101","Biology","Semester 1",0)).toBe(false);
  expect(validateCurriculum("BSc","BIO-101","Biology","Semester 1",1.5)).toBe(false);
 });
});
