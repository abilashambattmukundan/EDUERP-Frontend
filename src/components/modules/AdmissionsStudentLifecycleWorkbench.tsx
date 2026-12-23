import {useMemo,useState} from "react";
import {ClipboardCheck,FileCheck2,History,UserRoundPlus} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {getLocalDateInputValue} from "../../lib/date";
import {canAdvanceAdmission,canMoveStudent,validateDateRange} from "../../domain/acceptanceRules";

type Stage="Enquiry"|"Application"|"Documents"|"Eligibility"|"Review"|"Offer"|"Accepted"|"Enrolled"|"Declined";
type StudentStatus="Active"|"On leave"|"Transferred"|"Withdrawn"|"Graduated";
type DocumentLabel="Identity proof"|"Previous marksheet"|"Transfer certificate"|"Guardian consent";
type Admission={
 id:string;name:string;email:string;guardianName:string;guardianContact:string;programme:string;campus:string;
 stage:Stage;documentRefs:Record<DocumentLabel,string>;verifiedDocs:DocumentLabel[];
 score:number|null;minimumScore:number;eligible:boolean;reviewer:string;reviewReason:string;reviewApproved:boolean;
 offerExpiry:string;offerAccepted:boolean;declineReason:string;history:string[];
};
type Student={
 id:string;admissionId:string;name:string;programme:string;className:string;guardian:string;enrolledAt:string;
 status:StudentStatus;history:string[];
};
type Movement={
 id:string;studentId:string;target:StudentStatus;effectiveDate:string;reason:string;destination:string;
 evidenceRef:string;feeCleared:boolean;libraryCleared:boolean;guardianConsent:boolean;academicReviewed:boolean;
 reviewer:string;decisionReason:string;state:"Pending review"|"Approved"|"Rejected"|"Applied";history:string[];
};
const documentLabels:DocumentLabel[]=["Identity proof","Previous marksheet","Transfer certificate","Guardian consent"];
const seedAdmissions:Admission[]=[
 {id:"ADM-26041",name:"Ananya Menon",email:"ananya@example.test",guardianName:"Lakshmi Menon",guardianContact:"+91 98XXXXXX12",programme:"B.Sc. Computer Science",campus:"North Campus",stage:"Documents",documentRefs:{"Identity proof":"ID-AN-041","Previous marksheet":"","Transfer certificate":"","Guardian consent":"CONSENT-AN-041"},verifiedDocs:["Identity proof","Guardian consent"],score:null,minimumScore:60,eligible:false,reviewer:"",reviewReason:"",reviewApproved:false,offerExpiry:"",offerAccepted:false,declineReason:"",history:["Application received · sample preview","Document review opened"]},
 {id:"ADM-26042",name:"Irfan P.",email:"irfan@example.test",guardianName:"Rashid P.",guardianContact:"+91 97XXXXXX34",programme:"B.Com Finance",campus:"North Campus",stage:"Review",documentRefs:{"Identity proof":"ID-IR-042","Previous marksheet":"MARKS-IR-042","Transfer certificate":"TC-IR-042","Guardian consent":"CONSENT-IR-042"},verifiedDocs:[...documentLabels],score:82,minimumScore:60,eligible:true,reviewer:"Admissions Officer",reviewReason:"Eligibility and supporting evidence reviewed.",reviewApproved:true,offerExpiry:"2027-01-31",offerAccepted:false,declineReason:"",history:["Application received","Documents verified","Eligibility passed"]},
 {id:"ADM-26043",name:"Diya Thomas",email:"diya@example.test",guardianName:"Anita Thomas",guardianContact:"+91 96XXXXXX56",programme:"B.A. Economics",campus:"South Campus",stage:"Offer",documentRefs:{"Identity proof":"ID-DI-043","Previous marksheet":"MARKS-DI-043","Transfer certificate":"TC-DI-043","Guardian consent":"CONSENT-DI-043"},verifiedDocs:[...documentLabels],score:91,minimumScore:60,eligible:true,reviewer:"Admissions Panel",reviewReason:"Approved for admission.",reviewApproved:true,offerExpiry:"2027-01-15",offerAccepted:false,declineReason:"",history:["Application received","Documents verified","Eligibility passed","Offer prepared"]}
];
const seedStudents:Student[]=[
 {id:"STU-2026-001",admissionId:"ADM-25001",name:"Asha Nair",programme:"B.Sc. Mathematics",className:"Grade 8 · A",guardian:"asha.guardian@example.test",enrolledAt:"2026-06-01",status:"Active",history:["Enrolled · 2026-06-01","Class assigned · Grade 8 · A"]},
 {id:"STU-2026-002",admissionId:"ADM-25002",name:"Rohan Das",programme:"B.Com Finance",className:"Grade 10 · B",guardian:"rohan.guardian@example.test",enrolledAt:"2026-06-01",status:"Active",history:["Enrolled · 2026-06-01","Class assigned · Grade 10 · B"]}
];
let admittedStudentQueue:Student[]=[];
const emptyRefs=():Record<DocumentLabel,string>=>({"Identity proof":"","Previous marksheet":"","Transfer certificate":"","Guardian consent":""});
const addHistory=(items:string[],entry:string)=>[...items,entry];
const nextApplicationId=(count:number)=>"ADM-27"+String(count+1).padStart(3,"0");
const nextStudentId=(count:number)=>"STU-2027-"+String(count+1).padStart(3,"0");
const today=getLocalDateInputValue();

export function AdmissionsStudentLifecycleWorkbench({module}:{module:EducationModule}){
 const isAdmissions=module.code==="EDU-005";
 const [admissions,setAdmissions]=useState(seedAdmissions);
 const [selectedAdmissionId,setSelectedAdmissionId]=useState(seedAdmissions[0].id);
 const [applicantName,setApplicantName]=useState("");
 const [applicantEmail,setApplicantEmail]=useState("");
 const [guardianName,setGuardianName]=useState("");
 const [guardianContact,setGuardianContact]=useState("");
 const [programme,setProgramme]=useState("");
 const [campus,setCampus]=useState("North Campus");
 const [admissionNotice,setAdmissionNotice]=useState("");
 const [students,setStudents]=useState(()=>[...seedStudents,...admittedStudentQueue.filter(item=>!seedStudents.some(seed=>seed.id===item.id))]);
 const [selectedStudentId,setSelectedStudentId]=useState(seedStudents[0].id);
 const [targetStatus,setTargetStatus]=useState<StudentStatus>("Transferred");
 const [effectiveDate,setEffectiveDate]=useState(getLocalDateInputValue(7));
 const [movementReason,setMovementReason]=useState("");
 const [destination,setDestination]=useState("");
 const [evidenceRef,setEvidenceRef]=useState("");
 const [feeCleared,setFeeCleared]=useState(false);
 const [libraryCleared,setLibraryCleared]=useState(false);
 const [guardianConsent,setGuardianConsent]=useState(false);
 const [academicReviewed,setAcademicReviewed]=useState(false);
 const [reviewer,setReviewer]=useState("");
 const [decisionReason,setDecisionReason]=useState("");
 const [movement,setMovement]=useState<Movement|null>(null);
 const [studentNotice,setStudentNotice]=useState("");

 const selectedAdmission=admissions.find(item=>item.id===selectedAdmissionId)??admissions[0];
 const selectedStudent=students.find(item=>item.id===selectedStudentId)??students[0];
 const pipeline=useMemo(()=>["Enquiry","Application","Documents","Eligibility","Review","Offer","Accepted","Enrolled","Declined"].map(stage=>({stage,count:admissions.filter(item=>item.stage===stage).length})),[admissions]);
 const allDocumentsVerified=documentLabels.every(label=>selectedAdmission.verifiedDocs.includes(label)&&selectedAdmission.documentRefs[label].trim());
 const updateAdmission=(patch:Partial<Admission>,history?:string)=>{
  setAdmissions(current=>current.map(item=>item.id===selectedAdmission.id?{...item,...patch,history:history?addHistory(item.history,history):item.history}:item));
 };
 const createApplication=()=>{
  const email=applicantEmail.trim().toLowerCase();
  if(!applicantName.trim()||!/^\S+@\S+\.\S+$/.test(email)||!guardianName.trim()||guardianContact.trim().length<7||!programme.trim()){
   setAdmissionNotice("Enter the applicant, valid email, guardian contact and programme before creating an application.");return;
  }
  if(admissions.some(item=>item.email.toLowerCase()===email)){
   setAdmissionNotice("An application already exists for this guardian/applicant email in this local register.");return;
  }
  const id=nextApplicationId(admissions.length);
  const record:Admission={id,name:applicantName.trim(),email,guardianName:guardianName.trim(),guardianContact:guardianContact.trim(),programme:programme.trim(),campus,stage:"Enquiry",documentRefs:emptyRefs(),verifiedDocs:[],score:null,minimumScore:60,eligible:false,reviewer:"",reviewReason:"",reviewApproved:false,offerExpiry:"",offerAccepted:false,declineReason:"",history:["Enquiry captured · local preview"]};
  setAdmissions(current=>[record,...current]);setSelectedAdmissionId(id);
  setApplicantName("");setApplicantEmail("");setGuardianName("");setGuardianContact("");setProgramme("");
  setAdmissionNotice(id+" created in the local admissions register.");
 };
 const moveAdmission=(next:Stage)=>{
  if(next==="Declined"){
   if(!selectedAdmission.declineReason.trim()){setAdmissionNotice("A decline reason is required before recording a decision.");return;}
   setAdmissions(current=>current.map(item=>item.id===selectedAdmission.id?{...item,stage:next,history:addHistory(item.history,"Declined: "+item.declineReason)}:item));
   setAdmissionNotice(selectedAdmission.id+" marked declined in the local preview.");return;
  }
  if(next==="Eligibility"&&!allDocumentsVerified){setAdmissionNotice("Verify all four required documents and enter their evidence references before eligibility assessment.");return;}
  if(next==="Review"&&!selectedAdmission.eligible){setAdmissionNotice("A passing eligibility assessment is required before review.");return;}
  if(next==="Offer"&&(!selectedAdmission.reviewApproved||!selectedAdmission.reviewer.trim()||!selectedAdmission.reviewReason.trim())){setAdmissionNotice("Record an independent reviewer and reasoned approval before preparing an offer.");return;}
  if(next==="Accepted"&&(!selectedAdmission.offerAccepted||!validateDateRange(today,selectedAdmission.offerExpiry))){setAdmissionNotice("Record offer acceptance and confirm the offer has not expired.");return;}
  if(!canAdvanceAdmission(selectedAdmission.stage,next,{applicantName:selectedAdmission.name,guardianContact:selectedAdmission.guardianContact,documentsVerified:allDocumentsVerified,eligible:selectedAdmission.eligible,offerAccepted:selectedAdmission.offerAccepted})){
   setAdmissionNotice("This transition is not permitted from the current stage or its prerequisites are incomplete.");return;
  }
  setAdmissions(current=>current.map(item=>item.id===selectedAdmission.id?{...item,stage:next,history:addHistory(item.history,"Moved to "+next+" · "+today)}:item));
  if(next==="Enrolled"&&!students.some(item=>item.admissionId===selectedAdmission.id)){
   const studentId=nextStudentId(students.length+admittedStudentQueue.length);
   const enrolledStudent:Student={id:studentId,admissionId:selectedAdmission.id,name:selectedAdmission.name,programme:selectedAdmission.programme,className:"Unassigned",guardian:selectedAdmission.email,enrolledAt:today,status:"Active",history:["Created from admission "+selectedAdmission.id,"Awaiting class and section allocation"]};
   admittedStudentQueue=[enrolledStudent,...admittedStudentQueue.filter(item=>item.admissionId!==selectedAdmission.id)];
   setStudents(current=>[enrolledStudent,...current.filter(item=>item.admissionId!==selectedAdmission.id)]);
   setSelectedStudentId(studentId);
  }
  setAdmissionNotice(selectedAdmission.id+" moved to "+next+" in the local preview.");
 };
 const assessEligibility=()=>{
  const score=selectedAdmission.score,minimum=selectedAdmission.minimumScore;
  if(!allDocumentsVerified||score===null||!Number.isFinite(score)||!Number.isFinite(minimum)||minimum<0||score<0){setAdmissionNotice("Eligibility requires all verified documents and valid assessment and minimum scores.");return;}
  const passed=score>=minimum;
  updateAdmission({eligible:passed,reviewApproved:false},passed?"Eligibility passed · "+score+"/"+minimum+" · "+today:"Eligibility not met · "+score+"/"+minimum+" · "+today);
  setAdmissionNotice(passed?"Eligibility passed in the local preview.":"Eligibility threshold not met; keep the application out of the offer queue.");
 };
 const approveReview=()=>{
  if(!selectedAdmission.reviewer.trim()||selectedAdmission.reviewReason.trim().length<12){setAdmissionNotice("Reviewer identity and a meaningful review reason are required.");return;}
  updateAdmission({reviewApproved:true},"Reviewed by "+selectedAdmission.reviewer+": "+selectedAdmission.reviewReason);
  setAdmissionNotice("Application review approved locally; no offer was issued.");
 };
 const markOfferAccepted=()=>{
  if(!selectedAdmission.offerExpiry||!validateDateRange(today,selectedAdmission.offerExpiry)){setAdmissionNotice("Set a valid offer expiry date that is today or later.");return;}
  updateAdmission({offerAccepted:true},"Offer acceptance recorded · "+today);
  setAdmissionNotice("Offer acceptance recorded locally; enrolment remains a separate step.");
 };
 const submitMovement=()=>{
  if(movement&&movement.state!=="Rejected"&&movement.state!=="Applied"){setStudentNotice("Resolve the current lifecycle request before creating another.");return;}
  const activeOrReactivation=selectedStudent.status==="Active"||selectedStudent.status==="On leave"&&targetStatus==="Active";
  const destinationRequired=targetStatus==="Transferred";
  if(!activeOrReactivation||targetStatus===selectedStudent.status||!movementReason.trim()||!evidenceRef.trim()||!validateDateRange(today,effectiveDate)||effectiveDate<today){
   setStudentNotice("Choose an allowed lifecycle transition, a future or current effective date, reason and evidence reference.");return;
  }
  if(targetStatus==="Transferred"&&(!destination.trim()||!feeCleared||!libraryCleared||!guardianConsent)){
   setStudentNotice("Transfers require a receiving institution, fee clearance, library clearance and guardian consent.");return;
  }
  if(targetStatus==="Withdrawn"&&(!feeCleared||!libraryCleared||!guardianConsent)){
   setStudentNotice("Withdrawal requires fee and library clearance and guardian consent.");return;
  }
  if(targetStatus==="Graduated"&&(!feeCleared||!academicReviewed)){
   setStudentNotice("Graduation requires final fee clearance and academic completion review.");return;
  }
  if(targetStatus==="On leave"&&!guardianConsent){setStudentNotice("Leave requests require guardian consent in this preview.");return;}
  if(selectedStudent.status==="Active"&&!canMoveStudent(selectedStudent.status,targetStatus,movementReason,!destinationRequired||!!destination.trim())){
   setStudentNotice("The selected student cannot make this lifecycle transition.");return;
  }
  const request:Movement={id:"MOV-"+String(Date.now()).slice(-6),studentId:selectedStudent.id,target:targetStatus,effectiveDate,reason:movementReason.trim(),destination:destination.trim(),evidenceRef:evidenceRef.trim(),feeCleared,libraryCleared,guardianConsent,academicReviewed,reviewer:"",decisionReason:"",state:"Pending review",history:["Submitted for registrar review · "+today]};
  setMovement(request);setReviewer("");setDecisionReason("");setStudentNotice(request.id+" submitted for review locally.");
 };
 const decideMovement=(decision:"Approved"|"Rejected")=>{
  if(!movement||movement.state!=="Pending review"||!reviewer.trim()||decisionReason.trim().length<8){setStudentNotice("A pending request, named reviewer and reasoned decision are required.");return;}
  if(reviewer.trim().toLowerCase()==="requesting student"){setStudentNotice("The student requester cannot approve their own lifecycle request.");return;}
  setMovement(current=>current?{...current,state:decision,reviewer:reviewer.trim(),decisionReason:decisionReason.trim(),history:addHistory(current.history,decision+" by "+reviewer.trim()+": "+decisionReason.trim())}:current);
  setStudentNotice("Lifecycle request "+decision.toLowerCase()+" locally.");
 };
 const applyMovement=()=>{
  if(!movement||movement.state!=="Approved"){setStudentNotice("Only an approved lifecycle request can be applied.");return;}
  setStudents(current=>current.map(student=>student.id===movement.studentId?{...student,status:movement.target,className:movement.target==="Transferred"?movement.destination:student.className,history:addHistory(student.history,movement.target+(movement.target==="Transferred"?" to "+movement.destination:"")+" effective "+movement.effectiveDate+" · "+movement.id)}:student));
  setMovement(current=>current?{...current,state:"Applied",history:addHistory(current.history,"Applied to student record · "+today)}:current);
  setStudentNotice(movement.id+" applied to the local student register.");
 };
 if(isAdmissions)return <section className="panel domain-transaction-panel admission-lifecycle">
  <header><div><span className="eyebrow">ADMISSIONS · LOCAL PREVIEW</span><h3>Applicant pipeline & enrolment control</h3><p>Capture complete applications, verify each document, assess eligibility, record review and accept offers before enrolment.</p></div><span className="admission-count">{admissions.length} applications</span></header>
  <div className="admission-pipeline">{pipeline.map(item=><article key={item.stage}><small>{item.stage.toUpperCase()}</small><strong>{item.count}</strong></article>)}</div>
  <div className="admission-columns">
   <section className="admission-card"><h4><UserRoundPlus size={15}/> New applicant intake</h4><div className="domain-form-grid">
    <label>Applicant full name<input value={applicantName} onChange={event=>setApplicantName(event.target.value)}/></label>
    <label>Applicant / guardian email<input type="email" value={applicantEmail} onChange={event=>setApplicantEmail(event.target.value)}/></label>
    <label>Guardian full name<input value={guardianName} onChange={event=>setGuardianName(event.target.value)}/></label>
    <label>Guardian contact<input value={guardianContact} onChange={event=>setGuardianContact(event.target.value)}/></label>
    <label>Programme applied for<input value={programme} onChange={event=>setProgramme(event.target.value)}/></label>
    <label>Requested campus<select value={campus} onChange={event=>setCampus(event.target.value)}><option>North Campus</option><option>South Campus</option><option>City Campus</option></select></label>
   </div><button type="button" className="domain-primary-action" onClick={createApplication}>Create application</button></section>
   <section className="admission-card"><h4><ClipboardCheck size={15}/> Application record</h4><div className="domain-form-grid"><label>Applicant<select value={selectedAdmissionId} onChange={event=>setSelectedAdmissionId(event.target.value)}>{admissions.map(item=><option key={item.id} value={item.id}>{item.id} · {item.name}</option>)}</select></label><label>Current stage<input readOnly value={selectedAdmission.stage}/></label><label>Programme<input readOnly value={selectedAdmission.programme}/></label><label>Campus<input readOnly value={selectedAdmission.campus}/></label></div>
    <div className="admission-details"><span><strong>Guardian</strong>{selectedAdmission.guardianName} · {selectedAdmission.guardianContact}</span><span><strong>Contact</strong>{selectedAdmission.email}</span></div>
    <div className="admission-documents"><h5>Required document verification</h5>{documentLabels.map(label=><div className="admission-document" key={label}><label>{label}<input value={selectedAdmission.documentRefs[label]} placeholder="Evidence reference" onChange={event=>updateAdmission({documentRefs:{...selectedAdmission.documentRefs,[label]:event.target.value},verifiedDocs:selectedAdmission.verifiedDocs.filter(item=>item!==label)})}/></label><label className="admission-check"><input type="checkbox" checked={selectedAdmission.verifiedDocs.includes(label)} disabled={!selectedAdmission.documentRefs[label].trim()} onChange={event=>updateAdmission({verifiedDocs:event.target.checked?[...selectedAdmission.verifiedDocs,label]:selectedAdmission.verifiedDocs.filter(item=>item!==label)})}/> Verified</label></div>)}</div>
    <div className="domain-form-grid"><label>Assessment score<input type="number" min="0" value={selectedAdmission.score??""} onChange={event=>updateAdmission({score:event.target.value===""?null:Number(event.target.value),eligible:false})}/></label><label>Minimum score<input type="number" min="0" value={selectedAdmission.minimumScore} onChange={event=>updateAdmission({minimumScore:Number(event.target.value),eligible:false})}/></label><label>Reviewer<input value={selectedAdmission.reviewer} onChange={event=>updateAdmission({reviewer:event.target.value,reviewApproved:false})}/></label><label>Offer expiry<input type="date" min={today} value={selectedAdmission.offerExpiry} onChange={event=>updateAdmission({offerExpiry:event.target.value,offerAccepted:false})}/></label><label className="admission-wide">Review rationale<textarea rows={2} value={selectedAdmission.reviewReason} onChange={event=>updateAdmission({reviewReason:event.target.value,reviewApproved:false})}/></label></div>
    <div className="admission-offer"><label><input type="checkbox" checked={selectedAdmission.offerAccepted} onChange={event=>updateAdmission({offerAccepted:event.target.checked})}/> Applicant has accepted the offer</label><button type="button" className="domain-secondary-action" onClick={markOfferAccepted}>Record offer acceptance</button></div>
    <label className="admission-wide">Decline reason<textarea rows={2} value={selectedAdmission.declineReason} onChange={event=>updateAdmission({declineReason:event.target.value})} placeholder="Required only when declining an application"/></label>
    <div className="admission-actions"><button type="button" className="domain-secondary-action" onClick={assessEligibility}>Assess eligibility</button><button type="button" className="domain-secondary-action" onClick={approveReview}>Approve review</button>
     {(["Application","Documents","Eligibility","Review","Offer","Accepted","Enrolled","Declined"] as Stage[]).map(stage=><button type="button" key={stage} disabled={selectedAdmission.stage===stage||selectedAdmission.stage==="Enrolled"||selectedAdmission.stage==="Declined"} className="domain-secondary-action" onClick={()=>moveAdmission(stage)}>Move to {stage}</button>)}
    </div>
    <div className="admission-history"><h5><History size={14}/> Application history</h5>{selectedAdmission.history.map((item,index)=><p key={index}><span>{String(index+1).padStart(2,"0")}</span>{item}</p>)}</div>
   </section>
  </div>
  <div className="domain-domain-table"><table><caption>Admissions register · sample preview</caption><thead><tr><th>Application</th><th>Applicant</th><th>Programme</th><th>Stage</th><th>Documents</th><th>Eligibility</th></tr></thead><tbody>{admissions.map(item=><tr key={item.id}><td>{item.id}</td><td>{item.name}</td><td>{item.programme}</td><td>{item.stage}</td><td>{item.verifiedDocs.length}/{documentLabels.length}</td><td>{item.eligible?"Eligible":"Pending"}</td></tr>)}</tbody></table></div>
  <p className="domain-local-note">No real application is submitted, document file is uploaded, official eligibility rule is executed, offer is issued, or student record is persisted. Replace this preview with verified admission APIs and institution policy.</p>
  {admissionNotice&&<p role="status">{admissionNotice}</p>}
 </section>;

 if(module.code==="EDU-006")return <section className="panel domain-transaction-panel admission-lifecycle student-lifecycle">
  <header><div><span className="eyebrow">STUDENT MASTER · LOCAL PREVIEW</span><h3>Student profile & lifecycle requests</h3><p>Review enrolment identity and academic history. Submit reasoned leave, transfer, withdrawal or graduation changes for independent review.</p></div><span className="admission-count">{students.length} students</span></header>
  <div className="admission-columns">
   <section className="admission-card"><h4>Student profile</h4><div className="domain-form-grid"><label>Student<select value={selectedStudentId} onChange={event=>{setSelectedStudentId(event.target.value);setMovement(null);setReviewer("");setDecisionReason("");}}>{students.map(item=><option key={item.id} value={item.id}>{item.id} · {item.name}</option>)}</select></label><label>Current status<input readOnly value={selectedStudent.status}/></label><label>Admission reference<input readOnly value={selectedStudent.admissionId}/></label><label>Programme<input readOnly value={selectedStudent.programme}/></label><label>Class / section<input readOnly value={selectedStudent.className}/></label><label>Guardian contact<input readOnly value={selectedStudent.guardian}/></label></div>
    <div className="admission-history"><h5><History size={14}/> Student academic & lifecycle history</h5>{selectedStudent.history.map((item,index)=><p key={index}><span>{String(index+1).padStart(2,"0")}</span>{item}</p>)}</div>
   </section>
   <section className="admission-card"><h4><FileCheck2 size={15}/> New lifecycle request</h4><div className="domain-form-grid">
    <label>Requested change<select value={targetStatus} onChange={event=>setTargetStatus(event.target.value as StudentStatus)}>{(selectedStudent.status==="On leave"?["Active"]:["On leave","Transferred","Withdrawn","Graduated"]).map(status=><option key={status}>{status}</option>)}</select></label>
    <label>Effective date<input type="date" min={today} value={effectiveDate} onChange={event=>setEffectiveDate(event.target.value)}/></label>
    <label>Destination institution / class<input value={destination} onChange={event=>setDestination(event.target.value)} placeholder="Required for transfers"/></label>
    <label>Evidence reference<input value={evidenceRef} onChange={event=>setEvidenceRef(event.target.value)} placeholder="Document / clearance reference"/></label>
    <label className="admission-wide">Reason<textarea rows={2} value={movementReason} onChange={event=>setMovementReason(event.target.value)} placeholder="Reason for lifecycle change"/></label>
   </div>
   <div className="admission-clearances"><strong>Required clearance checklist</strong>
    <label><input type="checkbox" checked={feeCleared} onChange={event=>setFeeCleared(event.target.checked)}/> Finance clearance</label>
    <label><input type="checkbox" checked={libraryCleared} onChange={event=>setLibraryCleared(event.target.checked)}/> Library clearance</label>
    <label><input type="checkbox" checked={guardianConsent} onChange={event=>setGuardianConsent(event.target.checked)}/> Guardian consent</label>
    <label><input type="checkbox" checked={academicReviewed} onChange={event=>setAcademicReviewed(event.target.checked)}/> Academic completion / history reviewed</label>
   </div>
   <button type="button" className="domain-primary-action" onClick={submitMovement} disabled={!!movement&&movement.state!=="Applied"&&movement.state!=="Rejected"}>Submit lifecycle request</button>
   {movement&&<div className="admission-review"><h5>Request {movement.id} · {movement.state}</h5><p>{movement.target} · effective {movement.effectiveDate} · {movement.reason}</p><div className="domain-form-grid"><label>Independent reviewer<input value={reviewer} onChange={event=>setReviewer(event.target.value)}/></label><label>Decision reason<textarea rows={2} value={decisionReason} onChange={event=>setDecisionReason(event.target.value)}/></label></div><div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={movement.state!=="Pending review"} onClick={()=>decideMovement("Approved")}>Approve request</button><button type="button" className="domain-secondary-action" disabled={movement.state!=="Pending review"} onClick={()=>decideMovement("Rejected")}>Reject request</button><button type="button" className="domain-primary-action" disabled={movement.state!=="Approved"} onClick={applyMovement}>Apply approved change</button></div>{movement.history.map((item,index)=><p key={index}>{item}</p>)}</div>}
   </section>
  </div>
  <div className="domain-domain-table"><table><caption>Student master register · sample preview</caption><thead><tr><th>Student</th><th>Admission</th><th>Programme</th><th>Class</th><th>Status</th><th>Guardian</th></tr></thead><tbody>{students.map(item=><tr key={item.id}><td>{item.id} · {item.name}</td><td>{item.admissionId}</td><td>{item.programme}</td><td>{item.className}</td><td>{item.status}</td><td>{item.guardian}</td></tr>)}</tbody></table></div>
  <p className="domain-local-note">This workbench does not change official student records. Fee, library, guardian, academic and document clearances, reviewer identity, movement effective date and durable audit must be verified on the server.</p>
  {studentNotice&&<p role="status">{studentNotice}</p>}
 </section>;
 return null;
}
