import {useMemo,useState} from "react";
import {CalendarDays,ArrowLeftRight,GraduationCap,MessageSquareWarning,Library,History,FilePlus2,ShieldCheck,BookOpenCheck,AlertTriangle,CheckCircle2} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {canPublishCalendarEvent,canApproveTransfer,canRecordAlumniContact,canResolveGrievance,canIssueLibraryBook,validateDateRange} from "../../domain/acceptanceRules";

type Props={module:EducationModule};
type EventState="Draft"|"In review"|"Published"|"Cancelled";
type TransferState="Draft"|"Clearance review"|"Approved"|"Rejected"|"Applied";
type CaseState="Open"|"Triage"|"Investigating"|"Resolved"|"Appeal"|"Closed"|"Escalated";
type LoanState="Available"|"Issued"|"Renewed"|"Returned"|"Lost";
type CalendarEvent={id:string;title:string;audience:string;venue:string;start:string;end:string;state:"Published"|"Cancelled"};
function dateInput(offset=0){const date=new Date();date.setDate(date.getDate()+offset);return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
function minutes(value:string){const [hour,minute]=value.split(":").map(Number);return hour*60+minute;}
function daysBetween(from:string,to:string){const start=new Date(from+"T00:00:00Z").getTime(),end=new Date(to+"T00:00:00Z").getTime();return Math.max(0,Math.floor((end-start)/86400000));}
const today=dateInput();
const nextWeek=dateInput(7);
const seedCalendarEvents:CalendarEvent[]=[{id:"CAL-26018",title:"Science showcase",audience:"All staff",venue:"Auditorium",start:dateInput(14),end:dateInput(14),state:"Published"}];
export function AcademicCommunityWorkbench({module}:Props){
 const [notice,setNotice]=useState("");

 const [title,setTitle]=useState("Term 2 parent conference");
 const [eventType,setEventType]=useState("Parent meeting");
 const [start,setStart]=useState(nextWeek);
 const [end,setEnd]=useState(nextWeek);
 const [startTime,setStartTime]=useState("10:00");
 const [endTime,setEndTime]=useState("12:00");
 const [audience,setAudience]=useState("Grade 8");
 const [organizer,setOrganizer]=useState("Academic Office");
 const [venue,setVenue]=useState("Main Hall");
 const [calendar,setCalendar]=useState<EventState>("Draft");
 const [calendarReviewer,setCalendarReviewer]=useState("");
 const [calendarDecision,setCalendarDecision]=useState("");
 const [cancelReason,setCancelReason]=useState("");
 const [calendarHistory,setCalendarHistory]=useState<string[]>([]);
 const [calendarEvents,setCalendarEvents]=useState(seedCalendarEvents);
 const calendarConflict=useMemo(()=>calendarEvents.find(item=>item.state==="Published"&&item.venue.trim().toLowerCase()===venue.trim().toLowerCase()&&start<=item.end&&item.start<=end),[calendarEvents,venue,start,end]);
 const submitCalendarEvent=()=>{
  if(!canPublishCalendarEvent(title,audience,start,end,today)||!eventType.trim()||!organizer.trim()||!venue.trim()||minutes(startTime)>=minutes(endTime)){
   setNotice("Enter event type, title, audience, organizer, venue, a valid date range and a finish time after the start time.");return;
  }
  if(calendarConflict){setNotice("The selected venue conflicts with "+calendarConflict.title+" during the requested date range.");return;}
  setCalendar("In review");setCalendarHistory(current=>[...current,"Submitted for calendar review · "+today]);setNotice("Event submitted for approval locally; it has not been published.");
 };
 const approveCalendarEvent=()=>{
  if(calendar!=="In review"||!calendarReviewer.trim()||calendarDecision.trim().length<8){setNotice("A named calendar reviewer and reasoned approval are required.");return;}
  if(calendarConflict){setNotice("A venue conflict appeared before approval. Resolve it before publishing.");return;}
  setCalendar("Published");setCalendarEvents(current=>[{id:"CAL-"+String(current.length+26019),title,audience,venue,start,end,state:"Published"},...current]);setCalendarHistory(current=>[...current,"Published by "+calendarReviewer+": "+calendarDecision]);setNotice("Event published in local preview after review.");
 };

 const [student,setStudent]=useState("STU-2026-014");
 const [destination,setDestination]=useState("North Campus");
 const [reason,setReason]=useState("Family relocation");
 const [transfer,setTransfer]=useState<TransferState>("Draft");
 const [transferEffective,setTransferEffective]=useState(dateInput(14));
 const [transferEvidence,setTransferEvidence]=useState("TR-REQ-26014");
 const [financeClearance,setFinanceClearance]=useState(false);
 const [libraryClearance,setLibraryClearance]=useState(false);
 const [guardianClearance,setGuardianClearance]=useState(false);
 const [academicMapping,setAcademicMapping]=useState(false);
 const [transferReviewer,setTransferReviewer]=useState("");
 const [transferDecision,setTransferDecision]=useState("");
 const [transferHistory,setTransferHistory]=useState<string[]>([]);
 const submitTransfer=()=>{
  if(!canApproveTransfer(student,destination,reason)||!validateDateRange(today,transferEffective)||transferEffective<today||!transferEvidence.trim()||!financeClearance||!libraryClearance||!guardianClearance||!academicMapping){
   setNotice("Transfer submission requires student, receiving campus, reason, effective date, evidence reference and all four clearance checks.");return;
  }
  setTransfer("Clearance review");setTransferHistory(current=>[...current,"Submitted with finance, library, guardian and academic checks · "+today]);setNotice("Transfer submitted for independent review locally.");
 };
 const decideTransfer=(decision:"Approved"|"Rejected")=>{
  if(transfer!=="Clearance review"||!transferReviewer.trim()||transferDecision.trim().length<8){setNotice("A named independent reviewer and reasoned decision are required.");return;}
  setTransfer(decision);setTransferHistory(current=>[...current,decision+" by "+transferReviewer+": "+transferDecision]);setNotice("Transfer "+decision.toLowerCase()+" locally.");
 };
 const applyTransfer=()=>{
  if(transfer!=="Approved"){setNotice("Only an approved transfer can be applied.");return;}
  setTransfer("Applied");setTransferHistory(current=>[...current,"Student transfer applied to local preview · "+transferEffective]);setNotice("Transfer applied in local preview. No official student record was moved.");
 };

 const [alumni,setAlumni]=useState("Asha Nair");
 const [contact,setContact]=useState("asha@example.edu");
 const [graduationYear,setGraduationYear]=useState("2024");
 const [employer,setEmployer]=useState("Northstar Systems");
 const [sector,setSector]=useState("Technology");
 const [consent,setConsent]=useState(false);
 const [mentorConsent,setMentorConsent]=useState(false);
 const [alumniState,setAlumniState]=useState<"Unverified"|"Active"|"Opted out">("Unverified");
 const [alumniLog,setAlumniLog]=useState<string[]>([]);
 const [mentoringRequests,setMentoringRequests]=useState<string[]>([]);
 const recordAlumni=()=>{
  if(!canRecordAlumniContact(alumni,contact,consent)||!/^\d{4}$/.test(graduationYear)||!employer.trim()||!sector.trim()){setNotice("A valid name, email, graduation year, employer and explicit communication consent are required.");return;}
  setAlumniState("Active");setAlumniLog(current=>[alumni+" · "+contact+" · "+graduationYear+" · "+employer,...current]);setNotice("Consented alumni profile updated in local preview.");
 };
 const addMentoringRequest=()=>{
  if(alumniState!=="Active"||!consent||!mentorConsent){setNotice("Alumni communication and mentoring consent are both required.");return;}
  setMentoringRequests(current=>[alumni+" · "+sector,...current]);setNotice("Mentoring interest recorded locally.");
 };
 const withdrawAlumniConsent=()=>{
  setConsent(false);setMentorConsent(false);setAlumniState("Opted out");setNotice("Alumni outreach and mentoring preferences marked withdrawn locally.");
 };

 const [caseId,setCaseId]=useState("GRV-26014");
 const [caseReason,setCaseReason]=useState("Transport safety concern");
 const [owner,setOwner]=useState("Student Welfare Officer");
 const [caseState,setCaseState]=useState<CaseState>("Open");
 const [confidentiality,setConfidentiality]=useState("Restricted");
 const [intake,setIntake]=useState("Named");
 const [resolution,setResolution]=useState("");
 const [caseReviewer,setCaseReviewer]=useState("");
 const [evidenceTitle,setEvidenceTitle]=useState("");
 const [evidenceReference,setEvidenceReference]=useState("");
 const [caseEvidence,setCaseEvidence]=useState<string[]>([]);
 const [caseHistory,setCaseHistory]=useState<string[]>(["Complaint received · local sample"]);
 const [appealReason,setAppealReason]=useState("");
 const startInvestigation=()=>{
  if(!caseId.trim()||!caseReason.trim()||!owner.trim()||!resolution.trim()||!confidentiality){setNotice("Case reference, concern, assigned investigator and triage note are required.");return;}
  setCaseState("Investigating");setCaseHistory(current=>[...current,"Investigation opened by "+owner+" · "+today]);setNotice("Case moved to restricted investigation locally.");
 };
 const addCaseEvidence=()=>{
  if(!evidenceTitle.trim()||!evidenceReference.trim()){setNotice("Evidence title and evidence reference are required.");return;}
  setCaseEvidence(current=>[...current,evidenceTitle.trim()+" · "+evidenceReference.trim()]);setCaseHistory(current=>[...current,"Evidence metadata added: "+evidenceTitle.trim()]);setEvidenceTitle("");setEvidenceReference("");setNotice("Evidence metadata added to the local case register.");
 };
 const resolveCase=()=>{
  if(caseState!=="Investigating"||!caseReviewer.trim()||resolution.trim().length<12||caseEvidence.length===0){setNotice("Resolution requires a named independent reviewer, a reasoned outcome and at least one evidence reference.");return;}
  setCaseState("Resolved");setCaseHistory(current=>[...current,"Resolved by "+caseReviewer+": "+resolution]);setNotice("Case resolved in local preview with evidence metadata.");
 };
 const submitAppeal=()=>{
  if(caseState!=="Resolved"||appealReason.trim().length<12){setNotice("Only a resolved case can be appealed, and the appeal reason must be documented.");return;}
  setCaseState("Appeal");setCaseHistory(current=>[...current,"Appeal lodged: "+appealReason]);setNotice("Appeal lodged in local preview.");
 };

 const [book,setBook]=useState("Introduction to Biology");
 const [borrower,setBorrower]=useState("STU-2026-014");
 const [available,setAvailable]=useState(3);
 const [loan,setLoan]=useState<LoanState>("Available");
 const [dueDate,setDueDate]=useState(dateInput(14));
 const [finePerDay,setFinePerDay]=useState("10");
 const [returnCondition,setReturnCondition]=useState("Good");
 const [renewals,setRenewals]=useState(0);
 const [fine,setFine]=useState(0);
 const [reservationQueue,setReservationQueue]=useState<string[]>([]);
 const [loanHistory,setLoanHistory]=useState<string[]>([]);
 const issueBook=()=>{
  if(!canIssueLibraryBook(book,borrower,available)||!validateDateRange(today,dueDate)||dueDate<today){setNotice("A book, borrower, available copy and valid future due date are required.");return;}
  setAvailable(current=>current-1);setLoan("Issued");setRenewals(0);setFine(0);setLoanHistory(current=>[...current,"Issued to "+borrower+" · due "+dueDate]);setNotice("Book issued in local preview.");
 };
 const renewBook=()=>{
  if((loan!=="Issued"&&loan!=="Renewed")||renewals>=2||!validateDateRange(today,dueDate)||dueDate<today){setNotice("This loan cannot be renewed; it may be overdue or at the renewal limit.");return;}
  const nextDue=dateInput(14);setDueDate(nextDue);setRenewals(current=>current+1);setLoan("Renewed");setLoanHistory(current=>[...current,"Renewed through "+nextDue]);setNotice("Loan renewal recorded locally.");
 };
 const returnBook=()=>{
  if(loan!=="Issued"&&loan!=="Renewed"){setNotice("Only an issued or renewed item can be returned.");return;}
  const overdue=daysBetween(dueDate,today);
  const totalFine=overdue*Number(finePerDay);
  if(!Number.isFinite(totalFine)||Number(finePerDay)<0){setNotice("Fine per day must be a non-negative amount.");return;}
  setAvailable(current=>current+1);setFine(totalFine);setLoan("Returned");setLoanHistory(current=>["Returned in "+returnCondition.toLowerCase()+" condition · "+overdue+" overdue day(s) · "+today,...current]);setNotice(totalFine>0?"Book returned locally. An indicative fine of "+totalFine+" is shown for review.":"Book returned in local preview.");
 };
 const markLost=()=>{
  if(loan!=="Issued"&&loan!=="Renewed"){setNotice("Only an active loan can be marked lost.");return;}
  setLoan("Lost");setLoanHistory(current=>["Marked lost by "+borrower+" · "+today,...current]);setNotice("Item marked lost in local preview; replacement charge requires finance review.");
 };

 if(module.code==="EDU-026")return <section className="panel domain-transaction-panel community-operations">
  <header><div><span className="eyebrow">ACADEMIC CALENDAR · LOCAL PREVIEW</span><h3><CalendarDays size={16}/> Academic calendar & event governance</h3><p>Prepare institution events with organizer, venue, date/time, audience and conflict checks before independent approval.</p></div><span className="community-state">{calendar}</span></header>
  <div className="domain-form-grid"><label>Event title<input value={title} onChange={e=>setTitle(e.target.value)}/></label><label>Event type<select value={eventType} onChange={e=>setEventType(e.target.value)}>{["Parent meeting","Examination","Holiday","Academic workshop","Institution event","Staff development"].map(value=><option key={value}>{value}</option>)}</select></label><label>Audience / cohort<input value={audience} onChange={e=>setAudience(e.target.value)}/></label><label>Organizer<input value={organizer} onChange={e=>setOrganizer(e.target.value)}/></label><label>Venue / room<input value={venue} onChange={e=>setVenue(e.target.value)}/></label><label>Start date<input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label>End date<input type="date" value={end} onChange={e=>setEnd(e.target.value)}/></label><label>Start time<input type="time" value={startTime} onChange={e=>setStartTime(e.target.value)}/></label><label>End time<input type="time" value={endTime} onChange={e=>setEndTime(e.target.value)}/></label></div>
  {calendarConflict&&<p className="community-warning" role="alert"><AlertTriangle size={14}/> Venue overlaps with {calendarConflict.title} at {calendarConflict.venue}.</p>}
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={calendar!=="Draft"} onClick={submitCalendarEvent}>Submit event for review</button><button type="button" className="domain-secondary-action" disabled={calendar!=="In review"} onClick={approveCalendarEvent}>Approve & publish</button><button type="button" className="domain-secondary-action" disabled={calendar!=="Published"||!cancelReason.trim()} onClick={()=>{setCalendar("Cancelled");setCalendarEvents(current=>current.map(item=>item.title===title?{...item,state:"Cancelled"}:item));setCalendarHistory(current=>[...current,"Cancelled: "+cancelReason]);setNotice("Published event cancelled locally with a recorded reason.");}}>Cancel event</button></div>
  <div className="domain-form-grid"><label>Calendar reviewer<input value={calendarReviewer} onChange={e=>setCalendarReviewer(e.target.value)}/></label><label>Approval rationale<textarea rows={2} value={calendarDecision} onChange={e=>setCalendarDecision(e.target.value)}/></label><label>Cancellation reason<textarea rows={2} value={cancelReason} onChange={e=>setCancelReason(e.target.value)}/></label></div>
  <div className="community-history"><h4><History size={14}/> Calendar review history</h4>{calendarHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <div className="domain-domain-table"><table><thead><tr><th>Event</th><th>Venue</th><th>Audience</th><th>Dates</th><th>State</th></tr></thead><tbody>{calendarEvents.map(item=><tr key={item.id}><td>{item.title}</td><td>{item.venue}</td><td>{item.audience}</td><td>{item.start} – {item.end}</td><td>{item.state}</td></tr>)}</tbody></table></div>
  <p className="domain-local-note">This is an approval preview, not a published institution calendar. Academic-year mapping, teacher/room availability, recurrence generation, timezone policy, cancellation notifications and subscriptions still need connected services.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-027")return <section className="panel domain-transaction-panel community-operations">
  <header><div><span className="eyebrow">STUDENT MOVEMENT · LOCAL PREVIEW</span><h3><ArrowLeftRight size={16}/> Student transfer & movement control</h3><p>Require transfer identity, destination, effective date and cross-functional clearance before an independent decision.</p></div><span className="community-state">{transfer}</span></header>
  <div className="domain-form-grid"><label>Student ID<input value={student} onChange={e=>setStudent(e.target.value)}/></label><label>Destination institution / campus<input value={destination} onChange={e=>setDestination(e.target.value)}/></label><label>Effective date<input type="date" value={transferEffective} onChange={e=>setTransferEffective(e.target.value)}/></label><label>Evidence / request reference<input value={transferEvidence} onChange={e=>setTransferEvidence(e.target.value)}/></label><label className="domain-wide-label">Transfer reason<textarea rows={2} value={reason} onChange={e=>setReason(e.target.value)}/></label></div>
  <div className="community-clearances"><strong>Transfer clearance checklist</strong><label><input type="checkbox" checked={financeClearance} onChange={e=>setFinanceClearance(e.target.checked)}/> Fee clearance</label><label><input type="checkbox" checked={libraryClearance} onChange={e=>setLibraryClearance(e.target.checked)}/> Library clearance</label><label><input type="checkbox" checked={guardianClearance} onChange={e=>setGuardianClearance(e.target.checked)}/> Guardian consent</label><label><input type="checkbox" checked={academicMapping} onChange={e=>setAcademicMapping(e.target.checked)}/> Academic equivalence mapped</label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={transfer!=="Draft"&&transfer!=="Rejected"} onClick={submitTransfer}>Submit transfer for review</button><button type="button" className="domain-secondary-action" disabled={transfer!=="Clearance review"} onClick={()=>decideTransfer("Approved")}>Approve transfer</button><button type="button" className="domain-secondary-action" disabled={transfer!=="Clearance review"} onClick={()=>decideTransfer("Rejected")}>Reject request</button><button type="button" className="domain-secondary-action" disabled={transfer!=="Approved"} onClick={applyTransfer}>Apply approved transfer</button></div>
  <div className="domain-form-grid"><label>Independent reviewer<input value={transferReviewer} onChange={e=>setTransferReviewer(e.target.value)}/></label><label>Decision rationale<textarea rows={2} value={transferDecision} onChange={e=>setTransferDecision(e.target.value)}/></label></div>
  <div className="community-history"><h4><History size={14}/> Transfer history</h4>{transferHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Transfer certificates, receiving institution acceptance, regulatory reporting, authenticated approvals, financial clearance records and official student migration remain backend-dependent.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-028")return <section className="panel domain-transaction-panel community-operations">
  <header><div><span className="eyebrow">ALUMNI RELATIONS · LOCAL PREVIEW</span><h3><GraduationCap size={16}/> Alumni engagement & consent lifecycle</h3><p>Maintain verified graduate contact context and honour communication and mentoring preferences.</p></div><span className="community-state">{alumniState}</span></header>
  <div className="domain-form-grid"><label>Alumni name<input value={alumni} onChange={e=>setAlumni(e.target.value)}/></label><label>Email<input type="email" value={contact} onChange={e=>setContact(e.target.value)}/></label><label>Graduation year<input type="number" min="1950" max="2100" value={graduationYear} onChange={e=>setGraduationYear(e.target.value)}/></label><label>Current employer<input value={employer} onChange={e=>setEmployer(e.target.value)}/></label><label>Career sector<select value={sector} onChange={e=>setSector(e.target.value)}>{["Technology","Finance","Healthcare","Education","Public sector","Entrepreneurship","Other"].map(value=><option key={value}>{value}</option>)}</select></label></div>
  <div className="community-clearances"><label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Consent to alumni communications</label><label><input type="checkbox" checked={mentorConsent} onChange={e=>setMentorConsent(e.target.checked)}/> Consent to mentoring participation</label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" onClick={recordAlumni}>Save consent-backed profile</button><button type="button" className="domain-secondary-action" disabled={alumniState!=="Active"||!consent||!mentorConsent} onClick={addMentoringRequest}>Record mentoring interest</button><button type="button" className="domain-secondary-action" disabled={alumniState==="Opted out"} onClick={withdrawAlumniConsent}>Withdraw consent</button></div>
  <div className="community-history"><h4>Profile and preference activity</h4>{alumniLog.map((item,index)=><p key={index}>{item}</p>)}{mentoringRequests.map((item,index)=><p key={"m"+index}>Mentoring interest · {item}</p>)}</div>
  <p className="domain-local-note">Identity verification, communication preference enforcement, consent receipts, erasure/retention, event delivery and fundraising integrations must be implemented on the server.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-029")return <section className="panel domain-transaction-panel community-operations">
  <header><div><span className="eyebrow">CONFIDENTIAL CASEWORK · LOCAL PREVIEW</span><h3><MessageSquareWarning size={16}/> Complaints, evidence & appeal</h3><p>Keep case assignment, evidence metadata and reasoned outcome history together. Real confidentiality is enforced server-side.</p></div><span className="community-state">{caseState}</span></header>
  <div className="domain-form-grid"><label>Case reference<input value={caseId} onChange={e=>setCaseId(e.target.value)}/></label><label>Intake type<select value={intake} onChange={e=>setIntake(e.target.value)}><option>Named</option><option>Anonymous</option></select></label><label>Confidentiality<select value={confidentiality} onChange={e=>setConfidentiality(e.target.value)}><option>Standard</option><option>Confidential</option><option>Restricted</option></select></label><label>Assigned investigator<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label className="domain-wide-label">Concern summary<input value={caseReason} onChange={e=>setCaseReason(e.target.value)}/></label><label className="domain-wide-label">Investigation / outcome note<textarea rows={3} value={resolution} onChange={e=>setResolution(e.target.value)}/></label></div>
  <section className="community-evidence"><h4><FilePlus2 size={14}/> Evidence register</h4><div className="domain-form-grid"><label>Evidence title<input value={evidenceTitle} onChange={e=>setEvidenceTitle(e.target.value)}/></label><label>Evidence reference<input value={evidenceReference} onChange={e=>setEvidenceReference(e.target.value)}/></label></div><button type="button" className="domain-secondary-action" onClick={addCaseEvidence}>Add evidence metadata</button>{caseEvidence.map((item,index)=><p key={index}><FileCheck2 size={13}/> {item}</p>)}</section>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={caseState!=="Open"&&caseState!=="Triage"} onClick={startInvestigation}>Start investigation</button><button type="button" className="domain-secondary-action" disabled={caseState!=="Investigating"} onClick={resolveCase}>Resolve case</button><button type="button" className="domain-secondary-action" disabled={caseState==="Closed"||caseState==="Escalated"} onClick={()=>{setCaseState("Escalated");setCaseHistory(current=>[...current,"Escalated to safeguarding lead · "+today]);setNotice("Case escalated locally.");}}>Escalate</button><button type="button" className="domain-secondary-action" disabled={caseState!=="Resolved"} onClick={submitAppeal}>Lodge appeal</button><button type="button" className="domain-secondary-action" disabled={caseState!=="Appeal"} onClick={()=>{setCaseState("Closed");setCaseHistory(current=>[...current,"Appeal review closed · "+today]);setNotice("Appeal closed in local preview.");}}>Close appeal</button></div>
  <div className="domain-form-grid"><label>Independent reviewer<input value={caseReviewer} onChange={e=>setCaseReviewer(e.target.value)}/></label><label className="domain-wide-label">Appeal reason<textarea rows={2} value={appealReason} onChange={e=>setAppealReason(e.target.value)}/></label></div>
  <div className="community-history"><h4><History size={14}/> Restricted case history</h4>{caseHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Anonymous intake protection, role-scoped case visibility, safeguarding escalation, secure evidence storage, chain of custody, SLA timers, reviewer separation and append-only audit require backend security controls.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-030")return <section className="panel domain-transaction-panel community-operations">
  <header><div><span className="eyebrow">LIBRARY CIRCULATION · LOCAL PREVIEW</span><h3><Library size={16}/> Catalogue, loan & renewal controls</h3><p>Track a sample copy, borrower, due date, renewal count, return condition and indicative overdue fine.</p></div><span className="community-state">{loan}</span></header>
  <div className="domain-form-grid"><label>Book title<input value={book} onChange={e=>setBook(e.target.value)}/></label><label>Borrower ID<input value={borrower} onChange={e=>setBorrower(e.target.value)}/></label><label>Available copies<input readOnly value={available}/></label><label>Loan state<input readOnly value={loan}/></label><label>Due date<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label><label>Renewals<input readOnly value={renewals+"/2"}/></label><label>Fine per overdue day<input type="number" min="0" value={finePerDay} onChange={e=>setFinePerDay(e.target.value)}/></label><label>Return condition<select value={returnCondition} onChange={e=>setReturnCondition(e.target.value)}><option>Good</option><option>Damaged</option><option>Lost</option></select></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={loan!=="Available"} onClick={issueBook}>Issue book</button><button type="button" className="domain-secondary-action" disabled={loan!=="Issued"&&loan!=="Renewed"||renewals>=2} onClick={renewBook}>Renew loan</button><button type="button" className="domain-secondary-action" disabled={loan!=="Issued"&&loan!=="Renewed"} onClick={returnBook}>Record return</button><button type="button" className="domain-secondary-action" disabled={loan!=="Issued"&&loan!=="Renewed"} onClick={markLost}>Mark lost</button><button type="button" className="domain-secondary-action" disabled={available>0||reservationQueue.includes(borrower)} onClick={()=>{if(!borrower.trim()){setNotice("Borrower ID is required for a reservation.");return;}setReservationQueue(current=>[...current,borrower]);setNotice("Borrower added to the local reservation queue.");}}>Join reservation queue</button></div>
  {fine>0&&<p className="community-warning"><AlertTriangle size={14}/> Indicative overdue fine: ₹{fine.toFixed(2)}. Finance approval and payment are not performed.</p>}
  <div className="community-history"><h4><History size={14}/> Loan history</h4>{loanHistory.map((item,index)=><p key={index}>{item}</p>)}{reservationQueue.map((item,index)=><p key={"q"+index}>Reservation queue · {index+1} · {item}</p>)}</div>
  <p className="domain-local-note">Barcode/RFID, copy-level catalogue, multi-branch stock, member eligibility, notices, fine posting, payment receipt and reservation priority remain disconnected.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;
 return null;
}
