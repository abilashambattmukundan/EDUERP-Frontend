export type TimetableSlotRule={id:string;day:string;start:number;end:number;teacher:string;room:string};
export type TimetableConflict={firstId:string;secondId:string;resource:"teacher"|"room"};
export function findTimetableConflicts(slots:TimetableSlotRule[]):TimetableConflict[]{
 const conflicts:TimetableConflict[]=[];
 for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
  const a=slots[i],b=slots[j];
  if(!a.day.trim()||a.day.trim().toLowerCase()!==b.day.trim().toLowerCase()||![a.start,a.end,b.start,b.end].every(Number.isFinite)||a.start>=a.end||b.start>=b.end||!(a.start<b.end&&b.start<a.end))continue;
  if(a.teacher.trim()&&a.teacher.trim().toLowerCase()===b.teacher.trim().toLowerCase())conflicts.push({firstId:a.id,secondId:b.id,resource:"teacher"});
  if(a.room.trim()&&a.room.trim().toLowerCase()===b.room.trim().toLowerCase())conflicts.push({firstId:a.id,secondId:b.id,resource:"room"});
 }
 return conflicts;
}
export function calculateProratedPayroll(input:{basic:number;allowances:number;deductions:number;paidDays:number;periodDays:number}){
 const values=[input.basic,input.allowances,input.deductions,input.paidDays,input.periodDays];
 if(values.some(value=>!Number.isFinite(value))||input.basic<0||input.allowances<0||input.deductions<0||input.paidDays<0||input.periodDays<=0||input.paidDays>input.periodDays) return {valid:false,gross:0,deductions:0,net:0};
 const factor=input.paidDays/input.periodDays;
 const gross=(input.basic+input.allowances)*factor;
 const deductions=input.deductions*factor;
 return {valid:deductions<=gross,gross,deductions,net:Math.max(0,gross-deductions)};
}
export function validateRefund(amount:number,capturedPayment:number,alreadyRefunded=0){
 return [amount,capturedPayment,alreadyRefunded].every(Number.isFinite)&&amount>0&&capturedPayment>0&&alreadyRefunded>=0&&alreadyRefunded<=capturedPayment&&amount<=capturedPayment-alreadyRefunded;
}
export function validateMark(score:number,maximum:number){
 return Number.isFinite(score)&&Number.isFinite(maximum)&&maximum>0&&score>=0&&score<=maximum;
}
export function validateDateRange(from:string,to:string){
 const isRealDate=(value:string)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const [year,month,day]=value.split("-").map(Number);const date=new Date(Date.UTC(year,month-1,day));return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day;};
 return isRealDate(from)&&isRealDate(to)&&from<=to;
}

export type AdmissionStage="Enquiry"|"Application"|"Documents"|"Eligibility"|"Review"|"Offer"|"Accepted"|"Enrolled"|"Declined";
const admissionNext:Record<AdmissionStage,AdmissionStage[]>={Enquiry:["Application","Declined"],Application:["Documents","Declined"],Documents:["Eligibility","Declined"],Eligibility:["Review","Declined"],Review:["Offer","Declined"],Offer:["Accepted","Declined"],Accepted:["Enrolled"],Enrolled:[],Declined:[]};
export function canAdvanceAdmission(current:AdmissionStage,next:AdmissionStage,requirements:{applicantName:string;guardianContact:string;documentsVerified:boolean;eligible:boolean;offerAccepted:boolean}){
 if(!admissionNext[current].includes(next))return false;
 if(next==="Application"&&(!requirements.applicantName.trim()||!requirements.guardianContact.trim()))return false;
 if(next==="Eligibility"&&!requirements.documentsVerified)return false;
 if((next==="Review"||next==="Offer")&&!requirements.eligible)return false;
 if(next==="Enrolled"&&!requirements.offerAccepted)return false;
 return true;
}
export type StudentLifecycle="Active"|"On leave"|"Transferred"|"Withdrawn"|"Graduated";
export function canMoveStudent(current:StudentLifecycle,next:StudentLifecycle,reason:string,hasDestination=false){
 if(current!=="Active"||!reason.trim()||current===next)return false;
 if(next==="Transferred")return hasDestination;
 return ["On leave","Withdrawn","Graduated"].includes(next);
}
export function validateEmployeeOnboarding(input:{employeeCode:string;joiningDate:string;requiredDocuments:string[];verifiedDocuments:string[]}){
 const validDate=validateDateRange(input.joiningDate,input.joiningDate);
 const verified=new Set(input.verifiedDocuments.map(document=>document.trim().toLowerCase()).filter(Boolean));
 return input.employeeCode.trim().length>0&&validDate&&input.requiredDocuments.length>0&&input.requiredDocuments.every(document=>!!document.trim()&&verified.has(document.trim().toLowerCase()));
}

export type GuardianVerification="Pending"|"Verified"|"Rejected"|"Revoked";
export function canSetGuardianVerification(next:GuardianVerification,relationship:string,contact:string,consent:"Not requested"|"Pending"|"Granted"|"Withdrawn"){
 if(next==="Verified")return !!relationship.trim()&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())&&consent==="Granted";
 if(next==="Revoked")return true;
 return next==="Pending"||next==="Rejected";
}
export type AttendanceSessionState="Open"|"Submitted"|"Correction review"|"Locked";
export function canTransitionAttendance(current:AttendanceSessionState,next:AttendanceSessionState,hasRecords:boolean,reason=""){
 if(current==="Open"&&next==="Submitted")return hasRecords;
 if(current==="Submitted"&&next==="Correction review")return !!reason.trim();
 if(current==="Correction review"&&next==="Open")return !!reason.trim();
 if(current==="Submitted"&&next==="Locked")return hasRecords;
 return false;
}
export function canIssueQrCredential(personId:string,deviceId:string,expiresAt:string,now:string){
 return !!personId.trim()&&!!deviceId.trim()&&validateDateRange(now,expiresAt)&&expiresAt>now;
}
export type ResultState="Draft"|"Submitted"|"Moderated"|"Approved"|"Published"|"Under revaluation";
export function canTransitionResult(current:ResultState,next:ResultState,score:number,maximum:number,moderationNote=""){
 const allowed:Record<ResultState,ResultState[]>={Draft:["Submitted"],Submitted:["Moderated"],Moderated:["Approved","Under revaluation"],Approved:["Published","Under revaluation"],Published:["Under revaluation"],"Under revaluation":["Submitted"]};
 if(!allowed[current].includes(next)||!validateMark(score,maximum))return false;
 if(next==="Moderated"||next==="Approved")return !!moderationNote.trim();
 return true;
}

export function canPublishAssignment(title:string,subject:string,dueDate:string,maximumScore:number,now:string){
 return !!title.trim()&&!!subject.trim()&&validateDateRange(now,dueDate)&&dueDate>=now&&Number.isFinite(maximumScore)&&maximumScore>0;
}
export function canStartLabSession(capacity:number,booked:number,safetyCheck:"Pending"|"Passed"|"Failed",supervisor:string){
 return Number.isInteger(capacity)&&capacity>0&&Number.isInteger(booked)&&booked>0&&booked<=capacity&&safetyCheck==="Passed"&&!!supervisor.trim();
}
export function validateStockMovement(currentStock:number,quantity:number,kind:"Receive"|"Issue"){
 return Number.isInteger(currentStock)&&currentStock>=0&&Number.isInteger(quantity)&&quantity>0&&(kind==="Receive"||quantity<=currentStock);
}
export function validateFeePayment(amountDue:number,alreadyPaid:number,paymentAmount:number){
 return [amountDue,alreadyPaid,paymentAmount].every(Number.isFinite)&&amountDue>0&&alreadyPaid>=0&&alreadyPaid<=amountDue&&paymentAmount>0&&paymentAmount<=amountDue-alreadyPaid;
}

export function canSendCommunication(subject:string,body:string,audience:string,scheduledDate:string,now:string){
 return !!subject.trim()&&!!body.trim()&&!!audience.trim()&&validateDateRange(now,scheduledDate)&&scheduledDate>=now;
}
export type NotificationState="Draft"|"Queued"|"Delivered"|"Failed"|"Retrying"|"Escalated";
export function canTransitionNotification(current:NotificationState,next:NotificationState,retryCount:number){
 const allowed:Record<NotificationState,NotificationState[]>={Draft:["Queued"],Queued:["Delivered","Failed"],Delivered:[],Failed:["Retrying","Escalated"],Retrying:["Delivered","Failed","Escalated"],Escalated:[]};
 return allowed[current].includes(next)&&Number.isInteger(retryCount)&&retryCount>=0&&retryCount<=5&&(next!=="Retrying"||retryCount<5)&&(next!=="Escalated"||retryCount>0);
}
export function canIssueCertificate(studentId:string,certificateType:string,eligibilityApproved:boolean,verificationCode:string){
 return !!studentId.trim()&&!!certificateType.trim()&&eligibilityApproved&&/^[A-Z0-9-]{6,32}$/.test(verificationCode.trim());
}
export function canSignDocument(classification:"Public"|"Internal"|"Confidential"|"Restricted",version:string,signer:string,signatureRequested:boolean){
 return !!version.trim()&&!!signer.trim()&&signatureRequested&&classification!=="Public";
}
export function canDecideApproval(current:"Pending"|"Approved"|"Rejected",decision:"Approved"|"Rejected",reason:string,approverRole:string,requesterRole:string){
 const approver=approverRole.trim().toLowerCase(),requester=requesterRole.trim().toLowerCase();
 return current==="Pending"&&(decision==="Approved"||decision==="Rejected")&&!!reason.trim()&&!!approver&&!!requester&&approver!==requester;
}

export function canPublishCalendarEvent(title:string,audience:string,start:string,end:string,now:string){
 return !!title.trim()&&!!audience.trim()&&validateDateRange(start,end)&&validateDateRange(now,start)&&start>=now;
}
export function canApproveTransfer(studentId:string,destination:string,reason:string){
 return !!studentId.trim()&&!!destination.trim()&&!!reason.trim();
}
export function canRecordAlumniContact(name:string,email:string,consent:boolean){
 return !!name.trim()&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())&&consent;
}
export function canResolveGrievance(caseId:string,summary:string,owner:string,note:string,resolving:boolean){
 return !!caseId.trim()&&!!summary.trim()&&!!owner.trim()&&(!resolving||!!note.trim());
}
export function canIssueLibraryBook(title:string,borrowerId:string,availableCopies:number){
 return !!title.trim()&&!!borrowerId.trim()&&Number.isInteger(availableCopies)&&availableCopies>0;
}

export function canDispatchTransport(route:string,driverId:string,vehicleId:string,capacity:number,passengers:number,inspection:"Pending"|"Passed"|"Failed"){
 return !!route.trim()&&!!driverId.trim()&&!!vehicleId.trim()&&Number.isInteger(capacity)&&capacity>0&&Number.isInteger(passengers)&&passengers>=0&&passengers<=capacity&&inspection==="Passed";
}
export function canAssignAsset(asset:string,custodianId:string,condition:"Good"|"Needs maintenance"|"Retired"){
 return !!asset.trim()&&!!custodianId.trim()&&condition==="Good";
}
export function canPublishPlacement(employer:string,role:string,deadline:string,now:string){
 return !!employer.trim()&&!!role.trim()&&validateDateRange(now,deadline)&&deadline>=now;
}
export function canValidateBackup(scope:string,backupDate:string,evidenceVerified:boolean,now:string){
 return !!scope.trim()&&validateDateRange(backupDate,backupDate)&&validateDateRange(now,backupDate)&&backupDate<=now&&evidenceVerified;
}
export function canPrepareReport(reportType:string,from:string,to:string){
 return !!reportType.trim()&&validateDateRange(from,to);
}

export function canCloseAuditFinding(control:string,evidence:string,owner:string,remediation:string){
 return !!control.trim()&&!!evidence.trim()&&!!owner.trim()&&!!remediation.trim();
}
export function canPrepareEducationAnalytics(metric:string,cohort:string,from:string,to:string){
 return !!metric.trim()&&!!cohort.trim()&&validateDateRange(from,to);
}
export function canUpdateStudentDevelopment(studentId:string,baseline:number,current:number,target:number,reviewDate:string,now:string){
 return !!studentId.trim()&&[baseline,current,target].every(Number.isFinite)&&baseline>=0&&current>=0&&target>=0&&target<=100&&validateDateRange(now,reviewDate)&&reviewDate>=now;
}
export function canSubmitTeacherEvaluation(teacherId:string,evaluatorId:string,from:string,to:string,rating:number,evidence:string){
 return !!teacherId.trim()&&!!evaluatorId.trim()&&teacherId.trim().toLowerCase()!==evaluatorId.trim().toLowerCase()&&validateDateRange(from,to)&&Number.isInteger(rating)&&rating>=1&&rating<=5&&!!evidence.trim();
}
export function canStartPhysicalEducationSession(activity:string,coach:string,safetyPassed:boolean,capacity:number,participants:number){
 return !!activity.trim()&&!!coach.trim()&&safetyPassed&&Number.isInteger(capacity)&&capacity>0&&Number.isInteger(participants)&&participants>0&&participants<=capacity;
}

export function canApproveEducationalVisit(title:string,organizer:string,start:string,end:string,consentRequired:boolean,consentComplete:boolean){
 return !!title.trim()&&!!organizer.trim()&&validateDateRange(start,end)&&(!consentRequired||consentComplete);
}
export function canConfirmIndustryVisit(partner:string,objective:string,supervisor:string,capacity:number,participants:number){
 return !!partner.trim()&&!!objective.trim()&&!!supervisor.trim()&&Number.isInteger(capacity)&&capacity>0&&Number.isInteger(participants)&&participants>0&&participants<=capacity;
}
export function canPublishCompetition(name:string,sport:string,coach:string,registrationDeadline:string,eventDate:string,now:string){
 return !!name.trim()&&!!sport.trim()&&!!coach.trim()&&validateDateRange(now,registrationDeadline)&&registrationDeadline>=now&&validateDateRange(registrationDeadline,eventDate);
}
export function canActivateStudentSupport(studentId:string,concern:string,owner:string,actionPlan:string,reviewDate:string,now:string,consentRecorded:boolean){
 return !!studentId.trim()&&!!concern.trim()&&!!owner.trim()&&!!actionPlan.trim()&&validateDateRange(now,reviewDate)&&reviewDate>=now&&consentRecorded;
}

export function validateInstitutionSetup(name:string,code:string,branch:string,academicYear:string,start:string,end:string){
 const normalizedCode=code.trim().toUpperCase();
 return !!name.trim()&&/^[A-Z0-9-]{3,20}$/.test(normalizedCode)&&!!branch.trim()&&!!academicYear.trim()&&validateDateRange(start,end);
}
export function validateCmsDraft(title:string,slug:string,publishDate:string,now:string){
 return !!title.trim()&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)&&validateDateRange(now,publishDate)&&publishDate>=now;
}
export function validateIdentityInvitation(name:string,email:string){
 return !!name.trim()&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
export function canActivateIdentity(current:"Invited"|"Verified"|"Active"|"Suspended"|"Revoked",mfa:"Required"|"Pending"|"Enabled"){
 return current==="Verified"&&mfa==="Enabled";
}
export function validateAccessPolicy(name:string,permission:string,scope:string,requester:string,approver:string){
 const normalizedPermission=permission.trim();
 const normalizedRequester=requester.trim().toLowerCase(),normalizedApprover=approver.trim().toLowerCase();
 return !!name.trim()&&/^[a-z][a-z0-9]*(?:[._-][a-z0-9]+)*$/.test(normalizedPermission)&&!!scope.trim()&&!!normalizedRequester&&!!normalizedApprover&&normalizedRequester!==normalizedApprover;
}
export function validateCurriculum(programme:string,course:string,subject:string,term:string,capacity:number){
 const normalizedCourse=course.trim().toUpperCase();
 return !!programme.trim()&&/^[A-Z0-9-]{2,20}$/.test(normalizedCourse)&&!!subject.trim()&&!!term.trim()&&Number.isInteger(capacity)&&capacity>0;
}
