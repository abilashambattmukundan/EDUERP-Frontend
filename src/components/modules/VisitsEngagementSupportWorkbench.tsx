import {useMemo,useState} from "react";
import {Trophy,MapPinned,Factory,HandHeart,CheckCircle2,ClipboardCheck,History,ShieldAlert} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {canPublishCompetition,canApproveEducationalVisit,canConfirmIndustryVisit,canActivateStudentSupport,validateDateRange} from "../../domain/acceptanceRules";
type Props={module:EducationModule};
function dateInput(offset=0){const date=new Date();date.setDate(date.getDate()+offset);return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
type RosterMember={id:string;name:string;eligible:boolean;guardianConsent:boolean;attendance:"Not recorded"|"Present"|"Absent"};
type SupportTask={id:string;title:string;owner:string;due:string;done:boolean};
const today=dateInput();
const nextWeek=dateInput(7);
const twoWeeks=dateInput(14);
const fourWeeks=dateInput(28);
export function VisitsEngagementSupportWorkbench({module}:Props){
 const [notice,setNotice]=useState("");

 const [competition,setCompetition]=useState("Annual Sports Meet");
 const [sport,setSport]=useState("Athletics");
 const [coach,setCoach]=useState("COACH-08");
 const [registration,setRegistration]=useState(nextWeek);
 const [eventDate,setEventDate]=useState(fourWeeks);
 const [venue,setVenue]=useState("Main Sports Ground");
 const [safetyCleared,setSafetyCleared]=useState(false);
 const [teamName,setTeamName]=useState("North Campus Falcons");
 const [roster,setRoster]=useState<RosterMember[]>([{id:"ATH-001",name:"Asha Nair",eligible:true,guardianConsent:true,attendance:"Not recorded"},{id:"ATH-002",name:"Rohan Das",eligible:true,guardianConsent:false,attendance:"Not recorded"}]);
 const [newAthlete,setNewAthlete]=useState("");
 const [competitionState,setCompetitionState]=useState<"Draft"|"Registration open"|"Fixtures ready"|"Completed">("Draft");
 const [fixtureOpponent,setFixtureOpponent]=useState("South Campus Tigers");
 const [fixtureScore,setFixtureScore]=useState("");
 const [competitionHistory,setCompetitionHistory]=useState<string[]>([]);

 const [visitTitle,setVisitTitle]=useState("Science museum learning visit");
 const [organizer,setOrganizer]=useState("TCH-014");
 const [visitStart,setVisitStart]=useState(twoWeeks);
 const [visitEnd,setVisitEnd]=useState(twoWeeks);
 const [visitLocation,setVisitLocation]=useState("City Science Museum");
 const [transportPlan,setTransportPlan]=useState("Institution bus · BUS-12");
 const [emergencyContact,setEmergencyContact]=useState("+91 9876543210");
 const [consentRequired,setConsentRequired]=useState(true);
 const [visitRoster,setVisitRoster]=useState<RosterMember[]>([{id:"STU-2026-001",name:"Asha Nair",eligible:true,guardianConsent:false,attendance:"Not recorded"},{id:"STU-2026-002",name:"Rohan Das",eligible:true,guardianConsent:false,attendance:"Not recorded"}]);
 const [risk,setRisk]=useState({transport:false,venue:false,supervision:false,firstAid:false,emergency:false});
 const [visitReviewer,setVisitReviewer]=useState("");
 const [visitDecision,setVisitDecision]=useState("");
 const [visitOutcome,setVisitOutcome]=useState("");
 const [visitState,setVisitState]=useState<"Draft"|"In review"|"Approved"|"Completed"|"Cancelled">("Draft");
 const riskComplete=Object.values(risk).every(Boolean);
 const consentComplete=!consentRequired||visitRoster.length>0&&visitRoster.every(item=>item.guardianConsent);

 const [partner,setPartner]=useState("Northstar Manufacturing");
 const [objective,setObjective]=useState("Observe production safety and quality processes");
 const [supervisor,setSupervisor]=useState("TCH-021");
 const [capacity,setCapacity]=useState("40");
 const [participants,setParticipants]=useState("32");
 const [partnerVerified,setPartnerVerified]=useState(false);
 const [insurance,setInsurance]=useState(false);
 const [siteInduction,setSiteInduction]=useState(false);
 const [industryReviewer,setIndustryReviewer]=useState("");
 const [industryState,setIndustryState]=useState<"Proposed"|"Due diligence"|"Confirmed"|"Completed">("Proposed");
 const [industryFeedback,setIndustryFeedback]=useState("");
 const [industryHistory,setIndustryHistory]=useState<string[]>([]);

 const [student,setStudent]=useState("STU-2026-041");
 const [concern,setConcern]=useState("Attendance and assignment completion");
 const [owner,setOwner]=useState("SUPPORT-03");
 const [plan,setPlan]=useState("Weekly mentoring and fortnightly progress review");
 const [review,setReview]=useState(twoWeeks);
 const [consent,setConsent]=useState(false);
 const [baseline,setBaseline]=useState("45");
 const [target,setTarget]=useState("75");
 const [supportState,setSupportState]=useState<"Draft"|"Active"|"Under review"|"Closed">("Draft");
 const [supportTasks,setSupportTasks]=useState<SupportTask[]>([{id:"SUP-T1",title:"Mentor check-in",owner:"SUPPORT-03",due:nextWeek,done:false},{id:"SUP-T2",title:"Assignment completion review",owner:"Class tutor",due:twoWeeks,done:false}]);
 const [progressNote,setProgressNote]=useState("");
 const [progressLog,setProgressLog]=useState<string[]>([]);
 const [outcome,setOutcome]=useState("");

 const attendanceSummary=useMemo(()=>({present:visitRoster.filter(item=>item.attendance==="Present").length,absent:visitRoster.filter(item=>item.attendance==="Absent").length}),[visitRoster]);
 const publishCompetition=()=>{
  if(!canPublishCompetition(competition,sport,coach,registration,eventDate,today)||!venue.trim()||!safetyCleared||roster.length<2||roster.some(item=>!item.eligible||!item.guardianConsent)){
   setNotice("Competition needs a coach, valid dates, venue, safety clearance, at least two eligible athletes and consent for every athlete.");return;
  }
  setCompetitionState("Registration open");setCompetitionHistory(current=>[...current,"Competition published and registration opened · "+today]);setNotice("Competition published in local preview; no public registration was opened.");
 };
 const addAthlete=()=>{
  if(!newAthlete.trim()||roster.some(item=>item.name.toLowerCase()===newAthlete.trim().toLowerCase())){setNotice("Enter a unique athlete name.");return;}
  setRoster(current=>[...current,{id:"ATH-"+String(current.length+1).padStart(3,"0"),name:newAthlete.trim(),eligible:false,guardianConsent:false,attendance:"Not recorded"}]);setNewAthlete("");setNotice("Athlete added to the local roster. Verify eligibility and consent.");
 };
 const publishFixture=()=>{
  if(competitionState!=="Registration open"||!fixtureOpponent.trim()){setNotice("Open registration and enter an opposing team before preparing fixtures.");return;}
  setCompetitionState("Fixtures ready");setCompetitionHistory(current=>[...current,"Fixture prepared: "+teamName+" vs "+fixtureOpponent+" · "+eventDate]);setNotice("Fixture prepared locally.");
 };
 const completeCompetition=()=>{
  if(competitionState!=="Fixtures ready"||!/^\d+\s*[-:]\s*\d+$/.test(fixtureScore)){setNotice("A fixture and a valid final score are required before closing the competition.");return;}
  setCompetitionState("Completed");setCompetitionHistory(current=>[...current,"Result recorded: "+fixtureScore]);setNotice("Competition result recorded in the local preview.");
 };

 const submitVisit=()=>{
  if(!canApproveEducationalVisit(visitTitle,organizer,visitStart,visitEnd,consentRequired,consentComplete)||!visitLocation.trim()||!transportPlan.trim()||!/^\+?[0-9 ]{8,16}$/.test(emergencyContact)||!riskComplete||visitRoster.length===0||visitRoster.some(item=>!item.eligible)){
   setNotice("Visit needs valid dates, organizer, location, transport, emergency contact, cleared risk checklist, eligible roster and every required guardian consent.");return;
  }
  setVisitState("In review");setNotice("Visit submitted for safeguarding and administration review locally.");
 };
 const approveVisit=()=>{
  if(visitState!=="In review"||!visitReviewer.trim()||visitDecision.trim().length<10){setNotice("A named visit reviewer and reasoned approval are required.");return;}
  setVisitState("Approved");setNotice("Educational visit approved in local preview.");
 };
 const completeVisit=()=>{
  if(visitState!=="Approved"||!visitOutcome.trim()||visitRoster.some(item=>item.attendance==="Not recorded")){setNotice("Record attendance for every participant and a visit outcome before completion.");return;}
  setVisitState("Completed");setNotice("Visit completion recorded locally. No travel arrangement or notification was sent.");
 };

 const confirmIndustry=()=>{
  if(!canConfirmIndustryVisit(partner,objective,supervisor,Number(capacity),Number(participants))||!partnerVerified||!insurance||!siteInduction){setNotice("Partner due diligence, insurance, site induction, learning objective and valid capacity must be confirmed.");return;}
  setIndustryState("Due diligence");setIndustryHistory(current=>[...current,"Partner, insurance and site checks prepared · "+today]);setNotice("Industry visit passed local readiness checks and is awaiting approval.");
 };
 const approveIndustry=()=>{
  if(industryState!=="Due diligence"||!industryReviewer.trim()){setNotice("A named staff reviewer is required before confirming the industry visit.");return;}
  setIndustryState("Confirmed");setIndustryHistory(current=>[...current,"Confirmed by "+industryReviewer]);setNotice("Industry visit confirmed locally.");
 };
 const completeIndustry=()=>{
  if(industryState!=="Confirmed"||industryFeedback.trim().length<12){setNotice("A confirmed visit and meaningful learning feedback are required for closure.");return;}
  setIndustryState("Completed");setIndustryHistory(current=>[...current,"Visit completed: "+industryFeedback]);setNotice("Industry engagement outcome recorded locally.");
 };

 const activateSupport=()=>{
  if(!canActivateStudentSupport(student,concern,owner,plan,review,today,consent)||!Number.isFinite(Number(baseline))||!Number.isFinite(Number(target))||Number(baseline)<0||Number(target)>100||Number(target)<=Number(baseline)||supportTasks.length===0){setNotice("Support plan needs student, concern, owner, actionable plan, consent, valid review date, achievable progress target and follow-up tasks.");return;}
  setSupportState("Active");setProgressLog(current=>["Support plan activated · "+today,...current]);setNotice("Support plan activated locally.");
 };
 const addProgress=()=>{
  if(supportState!=="Active"||progressNote.trim().length<8){setNotice("An active support plan and a meaningful progress note are required.");return;}
  setProgressLog(current=>[progressNote.trim()+" · "+today,...current]);setProgressNote("");setSupportState("Under review");setNotice("Progress update recorded. Review the plan before continuing.");
 };
 const resumeSupport=()=>{
  if(supportState!=="Under review"||supportTasks.some(task=>!task.done)){setNotice("Complete or reassign outstanding follow-up tasks before resuming the plan.");return;}
  setSupportState("Active");setNotice("Support plan returned to active follow-up.");
 };
 const closeSupport=()=>{
  if((supportState!=="Active"&&supportState!=="Under review")||outcome.trim().length<12||supportTasks.some(task=>!task.done)){setNotice("Close only after all support tasks are completed and a documented outcome is recorded.");return;}
  setSupportState("Closed");setProgressLog(current=>["Plan closed: "+outcome,...current]);setNotice("Support plan closed in local preview.");
 };

 if(module.code==="EDU-041")return <section className="panel domain-transaction-panel visits-operations">
  <header><div><span className="eyebrow">SPORTS & COMPETITIONS · LOCAL PREVIEW</span><h3><Trophy size={16}/> Competition, roster & result management</h3><p>Validate coaching, safety, athlete eligibility and consent before opening registration or preparing fixtures.</p></div><strong className="visit-state">{competitionState}</strong></header>
  <div className="domain-form-grid"><label>Competition<input value={competition} onChange={e=>setCompetition(e.target.value)}/></label><label>Sport<input value={sport} onChange={e=>setSport(e.target.value)}/></label><label>Coach ID<input value={coach} onChange={e=>setCoach(e.target.value)}/></label><label>Venue<input value={venue} onChange={e=>setVenue(e.target.value)}/></label><label>Registration deadline<input type="date" value={registration} onChange={e=>setRegistration(e.target.value)}/></label><label>Event date<input type="date" value={eventDate} onChange={e=>setEventDate(e.target.value)}/></label><label>Safety clearance<select value={safetyCleared?"Passed":"Pending"} onChange={e=>setSafetyCleared(e.target.value==="Passed")}><option>Pending</option><option>Passed</option></select></label></div>
  <div className="visit-roster"><h4>Team roster · {teamName}</h4><div className="visit-add-roster"><label>New athlete<input value={newAthlete} onChange={e=>setNewAthlete(e.target.value)} placeholder="Athlete name"/></label><button type="button" className="domain-secondary-action" onClick={addAthlete}>Add athlete</button></div><div className="domain-domain-table"><table><thead><tr><th>Athlete</th><th>Eligible</th><th>Guardian consent</th></tr></thead><tbody>{roster.map(item=><tr key={item.id}><td>{item.name}</td><td><input type="checkbox" aria-label={"Eligibility for "+item.name} checked={item.eligible} onChange={e=>setRoster(current=>current.map(row=>row.id===item.id?{...row,eligible:e.target.checked}:row))}/></td><td><input type="checkbox" aria-label={"Consent for "+item.name} checked={item.guardianConsent} onChange={e=>setRoster(current=>current.map(row=>row.id===item.id?{...row,guardianConsent:e.target.checked}:row))}/></td></tr>)}</tbody></table></div></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={competitionState!=="Draft"} onClick={publishCompetition}>Publish competition & open registration</button></div>
  <div className="domain-form-grid"><label>Opposing team<input value={fixtureOpponent} onChange={e=>setFixtureOpponent(e.target.value)}/></label><label>Final score<input value={fixtureScore} onChange={e=>setFixtureScore(e.target.value)} placeholder="e.g. 3-1"/></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={competitionState!=="Registration open"} onClick={publishFixture}>Prepare fixture</button><button type="button" className="domain-secondary-action" disabled={competitionState!=="Fixtures ready"} onClick={completeCompetition}>Record final result</button></div>
  <div className="visit-history"><h4><History size={14}/> Competition history</h4>{competitionHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Medical safeguards, age/category eligibility, team selection policy, officials, fixtures beyond this one preview, scoring verification, awards and live result distribution need backend implementation.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-042")return <section className="panel domain-transaction-panel visits-operations">
  <header><div><span className="eyebrow">EDUCATIONAL VISITS · LOCAL PREVIEW</span><h3><MapPinned size={16}/> Visit itinerary, risk & consent approval</h3><p>Collect visit logistics, risk controls and per-student guardian consent before independent approval.</p></div><strong className="visit-state">{visitState}</strong></header>
  <div className="domain-form-grid"><label>Visit title<input value={visitTitle} onChange={e=>setVisitTitle(e.target.value)}/></label><label>Organizer ID<input value={organizer} onChange={e=>setOrganizer(e.target.value)}/></label><label>Destination / venue<input value={visitLocation} onChange={e=>setVisitLocation(e.target.value)}/></label><label>Transport plan<input value={transportPlan} onChange={e=>setTransportPlan(e.target.value)}/></label><label>Emergency contact<input value={emergencyContact} onChange={e=>setEmergencyContact(e.target.value)}/></label><label>Start date<input type="date" value={visitStart} onChange={e=>setVisitStart(e.target.value)}/></label><label>End date<input type="date" value={visitEnd} onChange={e=>setVisitEnd(e.target.value)}/></label><label>Guardian consent required<select value={consentRequired?"Yes":"No"} onChange={e=>setConsentRequired(e.target.value==="Yes")}><option>Yes</option><option>No</option></select></label></div>
  <div className="visit-risk"><h4><ShieldAlert size={14}/> Risk assessment checklist</h4>{([["transport","Transport plan verified"],["venue","Venue safety reviewed"],["supervision","Staff supervision ratio checked"],["firstAid","First-aid arrangement confirmed"],["emergency","Emergency procedure briefed"]] as const).map(([key,label])=><label key={key}><input type="checkbox" checked={risk[key]} onChange={e=>setRisk(current=>({...current,[key]:e.target.checked}))}/>{label}</label>)}</div>
  <div className="visit-roster"><h4>Student roster & individual consent</h4><div className="domain-domain-table"><table><thead><tr><th>Student</th><th>Eligibility</th><th>Guardian consent</th><th>Attendance</th></tr></thead><tbody>{visitRoster.map(item=><tr key={item.id}><td>{item.name}</td><td><input type="checkbox" aria-label={"Eligibility for "+item.name} checked={item.eligible} onChange={e=>setVisitRoster(current=>current.map(row=>row.id===item.id?{...row,eligible:e.target.checked}:row))}/></td><td><input type="checkbox" aria-label={"Guardian consent for "+item.name} checked={item.guardianConsent} onChange={e=>setVisitRoster(current=>current.map(row=>row.id===item.id?{...row,guardianConsent:e.target.checked}:row))}/></td><td><select aria-label={"Attendance for "+item.name} disabled={visitState!=="Approved"} value={item.attendance} onChange={e=>setVisitRoster(current=>current.map(row=>row.id===item.id?{...row,attendance:e.target.value as RosterMember["attendance"]}:row))}><option>Not recorded</option><option>Present</option><option>Absent</option></select></td></tr>)}</tbody></table></div><small>{consentComplete?"All required participant consent is recorded in this preview.":"One or more participant consent records are still outstanding."}</small></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={visitState!=="Draft"} onClick={submitVisit}>Submit visit for approval</button><button type="button" className="domain-secondary-action" disabled={visitState!=="In review"} onClick={approveVisit}>Approve visit</button><button type="button" className="domain-secondary-action" disabled={visitState!=="Approved"} onClick={completeVisit}>Complete visit</button></div>
  <div className="domain-form-grid"><label>Visit reviewer<input value={visitReviewer} onChange={e=>setVisitReviewer(e.target.value)}/></label><label>Approval rationale<textarea rows={2} value={visitDecision} onChange={e=>setVisitDecision(e.target.value)}/></label><label className="domain-wide-label">Visit outcome<textarea rows={2} value={visitOutcome} onChange={e=>setVisitOutcome(e.target.value)}/></label></div>
  <div className="visit-history"><p><strong>Attendance:</strong> {attendanceSummary.present} present · {attendanceSummary.absent} absent</p><p><strong>Risk controls:</strong> {Object.values(risk).filter(Boolean).length}/5 completed</p></div>
  <p className="domain-local-note">Per-student consent receipts, guardian identity, signed risk assessment, vendor/transport verification, emergency messaging and attendance sync need backend services.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-043")return <section className="panel domain-transaction-panel visits-operations">
  <header><div><span className="eyebrow">INDUSTRY ENGAGEMENT · LOCAL PREVIEW</span><h3><Factory size={16}/> Partner due diligence & learning outcomes</h3><p>Validate partner safeguards and capacity, obtain review and record participant learning outcomes.</p></div><strong className="visit-state">{industryState}</strong></header>
  <div className="domain-form-grid"><label>Industry partner<input value={partner} onChange={e=>setPartner(e.target.value)}/></label><label>Learning objective<input value={objective} onChange={e=>setObjective(e.target.value)}/></label><label>Staff supervisor<input value={supervisor} onChange={e=>setSupervisor(e.target.value)}/></label><label>Capacity<input type="number" min="1" value={capacity} onChange={e=>setCapacity(e.target.value)}/></label><label>Participants<input type="number" min="1" value={participants} onChange={e=>setParticipants(e.target.value)}/></label><label>Partner verified<select value={partnerVerified?"Yes":"No"} onChange={e=>setPartnerVerified(e.target.value==="Yes")}><option>No</option><option>Yes</option></select></label><label>Insurance evidence verified<select value={insurance?"Yes":"No"} onChange={e=>setInsurance(e.target.value==="Yes")}><option>No</option><option>Yes</option></select></label><label>Site induction ready<select value={siteInduction?"Yes":"No"} onChange={e=>setSiteInduction(e.target.value==="Yes")}><option>No</option><option>Yes</option></select></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={industryState!=="Proposed"} onClick={confirmIndustry}>Validate partner readiness</button><button type="button" className="domain-secondary-action" disabled={industryState!=="Due diligence"} onClick={approveIndustry}>Confirm visit</button><button type="button" className="domain-secondary-action" disabled={industryState!=="Confirmed"} onClick={completeIndustry}>Complete & record outcome</button></div>
  <div className="domain-form-grid"><label>Visit reviewer<input value={industryReviewer} onChange={e=>setIndustryReviewer(e.target.value)}/></label><label className="domain-wide-label">Learning outcome / feedback<textarea rows={2} value={industryFeedback} onChange={e=>setIndustryFeedback(e.target.value)}/></label></div>
  <div className="visit-history"><h4><History size={14}/> Engagement history</h4>{industryHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Partner agreement, insurance documents, background checks, consent, travel attendance, placements and verified employer feedback require production integrations.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-044")return <section className="panel domain-transaction-panel visits-operations">
  <header><div><span className="eyebrow">STUDENT SUPPORT · LOCAL PREVIEW</span><h3><HandHeart size={16}/> Intervention plan & follow-up review</h3><p>Build consented support actions, track follow-up completion and document progress before closing an intervention.</p></div><strong className="visit-state">{supportState}</strong></header>
  <div className="domain-form-grid"><label>Student ID<input value={student} onChange={e=>setStudent(e.target.value)}/></label><label>Support concern<input value={concern} onChange={e=>setConcern(e.target.value)}/></label><label>Plan owner<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label>Review date<input type="date" value={review} onChange={e=>setReview(e.target.value)}/></label><label>Baseline measure<input type="number" min="0" max="100" value={baseline} onChange={e=>setBaseline(e.target.value)}/></label><label>Target measure<input type="number" min="0" max="100" value={target} onChange={e=>setTarget(e.target.value)}/></label><label className="domain-wide-label">Support action plan<textarea rows={2} value={plan} onChange={e=>setPlan(e.target.value)}/></label><label>Guardian / student consent<select value={consent?"Yes":"No"} onChange={e=>setConsent(e.target.value==="Yes")}><option>No</option><option>Yes</option></select></label></div>
  <button type="button" className="domain-primary-action" disabled={supportState!=="Draft"} onClick={activateSupport}>Activate support plan</button>
  {supportState!=="Draft"&&<section className="visit-support-tasks"><h4><ClipboardCheck size={14}/> Follow-up actions</h4>{supportTasks.map(task=><label key={task.id}><input type="checkbox" checked={task.done} disabled={supportState==="Closed"} onChange={e=>setSupportTasks(current=>current.map(item=>item.id===task.id?{...item,done:e.target.checked}:item))}/>{task.title} · {task.owner} · due {task.due}</label>)}<label className="domain-wide-label">Progress note<textarea rows={2} value={progressNote} onChange={e=>setProgressNote(e.target.value)} placeholder="Record a factual progress update without unnecessary sensitive detail"/></label><div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={supportState!=="Active"} onClick={addProgress}>Record progress</button><button type="button" className="domain-secondary-action" disabled={supportState!=="Under review"} onClick={resumeSupport}>Resume follow-up</button></div><label className="domain-wide-label">Outcome / closure summary<textarea rows={2} value={outcome} onChange={e=>setOutcome(e.target.value)}/></label><button type="button" className="domain-primary-action" disabled={supportState==="Closed"} onClick={closeSupport}>Close support plan</button>{progressLog.map((item,index)=><p key={index}>{item}</p>)}</section>}
  <p className="domain-local-note">Do not store clinical records or sensitive case notes in this preview. Production requires minimum-necessary data, consent policy, safeguarding escalation, referral pathways, access logging and outcome monitoring.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;
 return null;
}
