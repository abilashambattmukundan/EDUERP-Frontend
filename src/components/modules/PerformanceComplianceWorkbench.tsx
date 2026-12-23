import {useMemo,useState} from "react";
import {ClipboardCheck,ChartNoAxesCombined,TrendingUp,GraduationCap,HeartPulse,History,ShieldCheck,AlertTriangle} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {canCloseAuditFinding,canPrepareEducationAnalytics,canUpdateStudentDevelopment,canSubmitTeacherEvaluation,canStartPhysicalEducationSession,validateDateRange} from "../../domain/acceptanceRules";
type Props={module:EducationModule};
type FindingState="Open"|"Remediation"|"Verification"|"Closed";
type GoalTask={id:string;label:string;owner:string;due:string;done:boolean};
function dateInput(offset=0){const date=new Date();date.setDate(date.getDate()+offset);return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
const today=dateInput();
const monthStart=today.slice(0,7)+"-01";
const addHistory=(items:string[],value:string)=>[...items,value];

export function PerformanceComplianceWorkbench({module}:Props){
 const [notice,setNotice]=useState("");

 const [control,setControl]=useState("AC-2026-014 · Access review");
 const [findingTitle,setFindingTitle]=useState("Quarterly access recertification evidence incomplete");
 const [severity,setSeverity]=useState("High");
 const [evidence,setEvidence]=useState("EV-2026-118");
 const [owner,setOwner]=useState("SEC-014");
 const [remediation,setRemediation]=useState("Complete branch-level access review and document exceptions");
 const [dueDate,setDueDate]=useState(dateInput(14));
 const [remediationEvidence,setRemediationEvidence]=useState("");
 const [verifier,setVerifier]=useState("");
 const [verificationNote,setVerificationNote]=useState("");
 const [finding,setFinding]=useState<FindingState>("Open");
 const [findingHistory,setFindingHistory]=useState<string[]>(["Finding opened · local sample"]);
 const submitRemediation=()=>{
  if(finding!=="Open"||!canCloseAuditFinding(control,evidence,owner,remediation)||!findingTitle.trim()||!validateDateRange(today,dueDate)||dueDate<today){
   setNotice("A control, finding title, evidence reference, accountable owner, remediation and valid due date are required.");return;
  }
  setFinding("Remediation");setFindingHistory(current=>addHistory(current,"Remediation started by "+owner+" · due "+dueDate));setNotice("Remediation started in local preview.");
 };
 const submitFindingVerification=()=>{
  if(finding!=="Remediation"||!remediationEvidence.trim()){setNotice("Attach a remediation evidence reference before independent verification.");return;}
  setFinding("Verification");setFindingHistory(current=>addHistory(current,"Submitted for independent verification · "+remediationEvidence));setNotice("Finding submitted for independent verification locally.");
 };
 const closeFinding=()=>{
  if(finding!=="Verification"||!verifier.trim()||verifier.trim().toLowerCase()===owner.trim().toLowerCase()||verificationNote.trim().length<12||!canCloseAuditFinding(control,evidence,owner,remediation)||!remediationEvidence.trim()){
   setNotice("Closure requires a different verifier, meaningful verification note and complete remediation evidence.");return;
  }
  setFinding("Closed");setFindingHistory(current=>addHistory(current,"Closed by "+verifier+": "+verificationNote));setNotice("Finding closed in local preview; no immutable audit record was written.");
 };

 const [metric,setMetric]=useState("Attendance rate");
 const [cohort,setCohort]=useState("Grade 8 · North Campus");
 const [dimension,setDimension]=useState("Programme");
 const [from,setFrom]=useState(monthStart);
 const [to,setTo]=useState(today);
 const [comparison,setComparison]=useState("Previous equivalent period");
 const [privacyThreshold,setPrivacyThreshold]=useState("10");
 const [privacySuppression,setPrivacySuppression]=useState(true);
 const [analytics,setAnalytics]=useState<"Draft"|"Prepared">("Draft");
 const [analyticsHistory,setAnalyticsHistory]=useState<string[]>([]);
 const [analyticsNotice,setAnalyticsNotice]=useState("");

 const [student,setStudent]=useState("STU-2026-041");
 const [goalTitle,setGoalTitle]=useState("Improve assignment completion");
 const [goalOwner,setGoalOwner]=useState("Academic Mentor");
 const [baseline,setBaseline]=useState("55");
 const [current,setCurrent]=useState("68");
 const [target,setTarget]=useState("80");
 const [review,setReview]=useState(dateInput(14));
 const [development,setDevelopment]=useState<"Draft"|"Active"|"Review"|"Closed">("Draft");
 const [developmentConsent,setDevelopmentConsent]=useState(false);
 const [goalTasks,setGoalTasks]=useState<GoalTask[]>([{id:"GOAL-01",label:"Weekly mentoring check-in",owner:"Academic Mentor",due:dateInput(7),done:false},{id:"GOAL-02",label:"Assignment planning review",owner:"Class Tutor",due:dateInput(10),done:false}]);
 const [progressNote,setProgressNote]=useState("");
 const [goalOutcome,setGoalOutcome]=useState("");
 const [goalHistory,setGoalHistory]=useState<string[]>([]);

 const [teacher,setTeacher]=useState("TCH-014");
 const [evaluator,setEvaluator]=useState("HOD-003");
 const [periodFrom,setPeriodFrom]=useState(monthStart);
 const [periodTo,setPeriodTo]=useState(today);
 const [rating,setRating]=useState("4");
 const [teacherEvidence,setTeacherEvidence]=useState("Class observation and lesson plan review");
 const [selfReflection,setSelfReflection]=useState("Learner engagement improved after structured feedback cycles.");
 const [evaluation,setEvaluation]=useState<"Draft"|"Submitted"|"Response received"|"Appeal">("Draft");
 const [teacherResponse,setTeacherResponse]=useState("");
 const [appealReason,setAppealReason]=useState("");
 const [evaluationHistory,setEvaluationHistory]=useState<string[]>([]);

 const [activity,setActivity]=useState("Athletics · Track fundamentals");
 const [coach,setCoach]=useState("COACH-08");
 const [coachCertified,setCoachCertified]=useState(false);
 const [safe,setSafe]=useState(false);
 const [firstAid,setFirstAid]=useState(false);
 const [emergencyPlan,setEmergencyPlan]=useState(false);
 const [inclusiveReady,setInclusiveReady]=useState(false);
 const [capacity,setCapacity]=useState("30");
 const [participants,setParticipants]=useState("24");
 const [session,setSession]=useState<"Draft"|"Ready"|"In progress"|"Completed">("Draft");
 const [sessionDate,setSessionDate]=useState(dateInput(1));
 const [attended,setAttended]=useState("24");
 const [incidentNote,setIncidentNote]=useState("");
 const [peHistory,setPeHistory]=useState<string[]>([]);
 const completedGoalTasks=useMemo(()=>goalTasks.filter(task=>task.done).length,[goalTasks]);

 if(module.code==="EDU-036")return <section className="panel domain-transaction-panel performance-operations">
  <header><div><span className="eyebrow">AUDIT & COMPLIANCE · LOCAL PREVIEW</span><h3><ClipboardCheck size={16}/> Audit finding, remediation & independent closure</h3><p>Record a control finding, assign remediation, attach closure evidence and require independent verification.</p></div><strong className="performance-state">{finding}</strong></header>
  <div className="domain-form-grid"><label>Control / finding ID<input value={control} onChange={e=>setControl(e.target.value)}/></label><label>Finding title<input value={findingTitle} onChange={e=>setFindingTitle(e.target.value)}/></label><label>Severity<select value={severity} onChange={e=>setSeverity(e.target.value)}><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label><label>Initial evidence reference<input value={evidence} onChange={e=>setEvidence(e.target.value)}/></label><label>Accountable owner<input value={owner} onChange={e=>setOwner(e.target.value)}/></label><label>Remediation due date<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label><label className="domain-wide-label">Remediation action<textarea rows={2} value={remediation} onChange={e=>setRemediation(e.target.value)}/></label><label>Remediation evidence<input value={remediationEvidence} onChange={e=>setRemediationEvidence(e.target.value)}/></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={finding!=="Open"} onClick={submitRemediation}>Start remediation</button><button type="button" className="domain-secondary-action" disabled={finding!=="Remediation"} onClick={submitFindingVerification}>Submit for independent verification</button><button type="button" className="domain-secondary-action" disabled={finding!=="Verification"} onClick={closeFinding}>Close finding</button></div>
  <div className="domain-form-grid"><label>Independent verifier<input value={verifier} onChange={e=>setVerifier(e.target.value)}/></label><label>Verification note<textarea rows={2} value={verificationNote} onChange={e=>setVerificationNote(e.target.value)}/></label></div>
  <div className="performance-history"><h4><History size={14}/> Finding history</h4>{findingHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">This is not an append-only audit ledger. Security event ingestion, evidence storage and hashing, verifier authorization, immutable retention and regulatory control mapping remain backend requirements.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-037")return <section className="panel domain-transaction-panel performance-operations">
  <header><div><span className="eyebrow">EDUCATION ANALYTICS · LOCAL PREVIEW</span><h3><ChartNoAxesCombined size={16}/> Metric, cohort & privacy-aware analysis definition</h3><p>Prepare a reproducible analysis definition with period, dimensions, comparison and small-group suppression threshold.</p></div><strong className="performance-state">{analytics}</strong></header>
  <div className="domain-form-grid"><label>Metric<select value={metric} onChange={e=>{setMetric(e.target.value);setAnalytics("Draft");}}>{["Attendance rate","Assessment growth","Fee collection ratio","Retention rate","Learning resource engagement","Student progression"].map(x=><option key={x}>{x}</option>)}</select></label><label>Cohort / population<input value={cohort} onChange={e=>{setCohort(e.target.value);setAnalytics("Draft");}}/></label><label>Breakdown dimension<select value={dimension} onChange={e=>{setDimension(e.target.value);setAnalytics("Draft");}}>{["Programme","Branch","Class / section","Academic year","Age band","Teaching department"].map(x=><option key={x}>{x}</option>)}</select></label><label>Comparison<select value={comparison} onChange={e=>{setComparison(e.target.value);setAnalytics("Draft");}}>{["Previous equivalent period","Same period last year","Institution target","No comparison"].map(x=><option key={x}>{x}</option>)}</select></label><label>From<input type="date" value={from} onChange={e=>{setFrom(e.target.value);setAnalytics("Draft");}}/></label><label>To<input type="date" value={to} onChange={e=>{setTo(e.target.value);setAnalytics("Draft");}}/></label><label>Minimum group size<input type="number" min="5" value={privacyThreshold} onChange={e=>{setPrivacyThreshold(e.target.value);setAnalytics("Draft");}}/></label></div>
  <div className="performance-privacy"><label><input type="checkbox" checked={privacySuppression} onChange={e=>setPrivacySuppression(e.target.checked)}/> Suppress small groups and potentially identifying breakdowns</label><span><ShieldCheck size={14}/> Small-cell privacy suppression {privacySuppression?"enabled":"disabled"}</span></div>
  <button type="button" className="domain-primary-action" disabled={analytics==="Prepared"} onClick={()=>{const threshold=Number(privacyThreshold);if(!canPrepareEducationAnalytics(metric,cohort,from,to)||!Number.isInteger(threshold)||threshold<5||!privacySuppression){setAnalyticsNotice("Use a valid metric, cohort, date range, minimum group size of at least five and enabled small-cell suppression.");return;}setAnalytics("Prepared");setAnalyticsHistory(current=>["Prepared "+metric+" by "+dimension+" · "+from+" to "+to+" · threshold "+threshold,...current]);setAnalyticsNotice("Analysis definition prepared locally. No data was queried or calculated.");}}>Prepare analysis definition</button>
  {analyticsHistory.length>0&&<div className="performance-history"><h4>Definition history</h4>{analyticsHistory.map((item,index)=><p key={index}>{item}</p>)}</div>}
  <p className="domain-local-note">No student-level data, live warehouse, totals or statistical conclusions are produced by this preview. Production must enforce row-level access, privacy thresholds, cohort suppression, metric definitions and freshness indicators.</p>
  {analyticsNotice&&<p role="status">{analyticsNotice}</p>}
 </section>;

 if(module.code==="EDU-038")return <section className="panel domain-transaction-panel performance-operations">
  <header><div><span className="eyebrow">STUDENT DEVELOPMENT · LOCAL PREVIEW</span><h3><TrendingUp size={16}/> Measurable goal, support actions & progress review</h3><p>Track an agreed improvement goal and follow-up tasks without storing diagnoses or unnecessary sensitive details.</p></div><strong className="performance-state">{development}</strong></header>
  <div className="domain-form-grid"><label>Student ID<input value={student} onChange={e=>setStudent(e.target.value)}/></label><label>Goal title<input value={goalTitle} onChange={e=>setGoalTitle(e.target.value)}/></label><label>Goal owner<input value={goalOwner} onChange={e=>setGoalOwner(e.target.value)}/></label><label>Baseline (0–100)<input type="number" min="0" max="100" value={baseline} onChange={e=>setBaseline(e.target.value)}/></label><label>Current (0–100)<input type="number" min="0" max="100" value={current} onChange={e=>setCurrent(e.target.value)}/></label><label>Target (0–100)<input type="number" min="0" max="100" value={target} onChange={e=>setTarget(e.target.value)}/></label><label>Review date<input type="date" value={review} onChange={e=>setReview(e.target.value)}/></label></div>
  <label className="performance-consent"><input type="checkbox" checked={developmentConsent} onChange={e=>setDevelopmentConsent(e.target.checked)}/> Appropriate student / guardian consent has been recorded for this support goal.</label>
  <button type="button" className="domain-primary-action" disabled={development!=="Draft"} onClick={()=>{if(!goalTitle.trim()||!goalOwner.trim()||!developmentConsent||!canUpdateStudentDevelopment(student,Number(baseline),Number(current),Number(target),review,today)){setNotice("Goal needs student, title, owner, consent, valid measures and a future review date.");return;}setDevelopment("Active");setGoalHistory(current=>["Goal activated · "+today,...current]);setNotice("Development goal saved in local preview.");}}>Save development goal</button>
  {development!=="Draft"&&<section className="performance-followups"><h4>Follow-up actions · {completedGoalTasks}/{goalTasks.length} complete</h4>{goalTasks.map(task=><label key={task.id}><input type="checkbox" checked={task.done} disabled={development==="Closed"} onChange={e=>setGoalTasks(items=>items.map(row=>row.id===task.id?{...row,done:e.target.checked}:row))}/>{task.label} · {task.owner} · {task.due}</label>)}<label className="domain-wide-label">Progress note<textarea rows={2} value={progressNote} onChange={e=>setProgressNote(e.target.value)} placeholder="Record a factual progress note"/></label><button type="button" className="domain-secondary-action" disabled={development==="Closed"} onClick={()=>{if(progressNote.trim().length<8){setNotice("A meaningful progress note is required.");return;}setGoalHistory(items=>addHistory(items,progressNote.trim()+" · "+today));setProgressNote("");setDevelopment("Review");setNotice("Progress note recorded; goal moved to review.");}}>Record progress</button><div className="domain-form-grid"><label>Review outcome<textarea rows={2} value={goalOutcome} onChange={e=>setGoalOutcome(e.target.value)}/></label></div><button type="button" className="domain-primary-action" disabled={development!=="Review"||goalTasks.some(task=>!task.done)} onClick={()=>{if(goalOutcome.trim().length<12){setNotice("A reasoned outcome is required to close the goal.");return;}setDevelopment("Closed");setGoalHistory(items=>addHistory(items,"Goal closed: "+goalOutcome));setNotice("Development goal closed locally.");}}>Close development goal</button></section>}
  <div className="performance-history"><h4><History size={14}/> Goal history</h4>{goalHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Use minimum-necessary records only. Consent, accommodations, professional review, parent visibility, data minimization and protected student notes require server policy and access control.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-039")return <section className="panel domain-transaction-panel performance-operations">
  <header><div><span className="eyebrow">TEACHER EVALUATION · LOCAL PREVIEW</span><h3><GraduationCap size={16}/> Observation, review, teacher response & appeal</h3><p>Record evidence-based evaluation, require an independent evaluator and preserve the teacher response/appeal stage.</p></div><strong className="performance-state">{evaluation}</strong></header>
  <div className="domain-form-grid"><label>Teacher ID<input value={teacher} onChange={e=>setTeacher(e.target.value)}/></label><label>Evaluator ID<input value={evaluator} onChange={e=>setEvaluator(e.target.value)}/></label><label>Period from<input type="date" value={periodFrom} onChange={e=>setPeriodFrom(e.target.value)}/></label><label>Period to<input type="date" value={periodTo} onChange={e=>setPeriodTo(e.target.value)}/></label><label>Rating (1–5)<input type="number" min="1" max="5" value={rating} onChange={e=>setRating(e.target.value)}/></label><label>Evidence summary<input value={teacherEvidence} onChange={e=>setTeacherEvidence(e.target.value)}/></label><label className="domain-wide-label">Teacher self-reflection<textarea rows={2} value={selfReflection} onChange={e=>setSelfReflection(e.target.value)}/></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={evaluation!=="Draft"} onClick={()=>{if(!selfReflection.trim()||!canSubmitTeacherEvaluation(teacher,evaluator,periodFrom,periodTo,Number(rating),teacherEvidence)){setNotice("Use an independent evaluator, valid period, 1–5 rating, evidence and teacher self-reflection.");return;}setEvaluation("Submitted");setEvaluationHistory(current=>["Evaluation submitted by "+evaluator+" · rating "+rating,...current]);setNotice("Evaluation submitted in local preview.");}}>Submit evaluation</button><button type="button" className="domain-secondary-action" disabled={evaluation!=="Submitted"} onClick={()=>{if(teacherResponse.trim().length<12){setNotice("Teacher response must be recorded before acknowledging feedback.");return;}setEvaluation("Response received");setEvaluationHistory(current=>["Teacher response recorded: "+teacherResponse,...current]);setNotice("Teacher response recorded locally.");}}>Record teacher response</button><button type="button" className="domain-secondary-action" disabled={evaluation!=="Response received"} onClick={()=>{if(appealReason.trim().length<12){setNotice("Appeal must include a reasoned statement.");return;}setEvaluation("Appeal");setEvaluationHistory(current=>["Appeal lodged: "+appealReason,...current]);setNotice("Evaluation appeal lodged locally.");}}>Lodge appeal</button></div>
  <div className="domain-form-grid"><label className="domain-wide-label">Teacher response<textarea rows={2} value={teacherResponse} onChange={e=>setTeacherResponse(e.target.value)}/></label><label className="domain-wide-label">Appeal reason<textarea rows={2} value={appealReason} onChange={e=>setAppealReason(e.target.value)}/></label></div>
  <div className="performance-history"><h4><History size={14}/> Evaluation history</h4>{evaluationHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Workload normalization, multi-rater feedback, calibration, professional development plans, confidentiality, manager delegation and formal HR appeal policy require backend workflows.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-040")return <section className="panel domain-transaction-panel performance-operations">
  <header><div><span className="eyebrow">PHYSICAL EDUCATION · LOCAL PREVIEW</span><h3><HeartPulse size={16}/> Inclusive activity, safety readiness & attendance</h3><p>Validate supervision, first aid, emergency plan and accessibility preparation before starting a session. Do not collect clinical information here.</p></div><strong className="performance-state">{session}</strong></header>
  <div className="domain-form-grid"><label>Activity<input value={activity} onChange={e=>setActivity(e.target.value)}/></label><label>Coach ID<input value={coach} onChange={e=>setCoach(e.target.value)}/></label><label>Session date<input type="date" value={sessionDate} onChange={e=>setSessionDate(e.target.value)}/></label><label>Capacity<input type="number" min="1" value={capacity} onChange={e=>setCapacity(e.target.value)}/></label><label>Participants planned<input type="number" min="1" value={participants} onChange={e=>setParticipants(e.target.value)}/></label><label>Actual attendance<input type="number" min="0" value={attended} onChange={e=>setAttended(e.target.value)}/></label></div>
  <div className="performance-safety"><strong>Safety & inclusion checklist</strong><label><input type="checkbox" checked={coachCertified} onChange={e=>setCoachCertified(e.target.checked)}/> Coach qualification checked</label><label><input type="checkbox" checked={safe} onChange={e=>setSafe(e.target.checked)}/> Venue and equipment inspection passed</label><label><input type="checkbox" checked={firstAid} onChange={e=>setFirstAid(e.target.checked)}/> First-aid support available</label><label><input type="checkbox" checked={emergencyPlan} onChange={e=>setEmergencyPlan(e.target.checked)}/> Emergency procedure briefed</label><label><input type="checkbox" checked={inclusiveReady} onChange={e=>setInclusiveReady(e.target.checked)}/> Required accessibility/adaptive arrangements prepared</label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={session!=="Draft"} onClick={()=>{if(!coachCertified||!firstAid||!emergencyPlan||!inclusiveReady||!validateDateRange(today,sessionDate)||sessionDate<today||!canStartPhysicalEducationSession(activity,coach,safe,Number(capacity),Number(participants))){setNotice("Session needs valid schedule, qualified coach, passed venue check, first aid, emergency and accessibility preparation, and valid capacity.");return;}setSession("Ready");setPeHistory(current=>["Session readiness approved locally · "+today,...current]);setNotice("Physical education session marked ready locally.");}}>Validate session</button><button type="button" className="domain-secondary-action" disabled={session!=="Ready"} onClick={()=>{setSession("In progress");setNotice("Session started in local preview.");}}>Start session</button><button type="button" className="domain-secondary-action" disabled={session!=="In progress"} onClick={()=>{const count=Number(attended);if(!Number.isInteger(count)||count<0||count>Number(capacity)||count>Number(participants)){setNotice("Attendance must be a whole number within the planned participant and facility capacity.");return;}setSession("Completed");setPeHistory(current=>["Session completed · "+count+" attended · "+today,...current]);setNotice("Physical education session completed locally.");}}>Complete session</button></div>
  <div className="domain-form-grid"><label className="domain-wide-label">Incident / operational note<textarea rows={2} value={incidentNote} onChange={e=>setIncidentNote(e.target.value)} placeholder="Record a safety or operational note without personal health details"/></label></div>
  <div className="performance-history"><h4><History size={14}/> Session history</h4>{peHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">No diagnoses, medical details or biometric data are stored. Accommodation, emergency contacts, guardian consent and incident escalation require secure institution-controlled services.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;
 return null;
}
