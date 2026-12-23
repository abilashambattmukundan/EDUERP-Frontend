import {useMemo,useState} from "react";
import {BriefcaseBusiness,CalendarCheck,CheckCircle2,ClipboardCheck,History,ShieldCheck} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {getLocalDateInputValue} from "../../lib/date";
import {validateDateRange,validateEmployeeOnboarding} from "../../domain/acceptanceRules";

type Props={module:EducationModule};
type EmployeeStatus="Candidate"|"HR review"|"Ready"|"Active"|"Separation review"|"Separated";
type EmployeeEvidence={label:string;reference:string;verified:boolean};
type Employee={id:string;name:string;email:string;department:string;designation:string;employeeType:string;joiningDate:string;status:EmployeeStatus;offerAccepted:boolean;evidence:EmployeeEvidence[];reviewer:string;reviewReason:string;history:string[]};
type RequestType="Leave"|"Shift change"|"Attendance correction";
type RequestState="Manager review"|"HR review"|"Approved"|"Rejected"|"Closed";
type HrRequest={id:string;employeeId:string;type:RequestType;start:string;end:string;reason:string;reference:string;shiftStart:string;shiftEnd:string;days:number;manager:string;managerReason:string;hrReviewer:string;hrReason:string;state:RequestState;history:string[]};
const requiredEvidence=["Identity proof","Qualification records","Background verification","Signed offer","Emergency contact"];
const today=getLocalDateInputValue();
const nextWeek=getLocalDateInputValue(7);
const baseEmployees:Employee[]=[
 {id:"EMP-2026-041",name:"Meera Nair",email:"meera.nair@example.test",department:"Science",designation:"Assistant Professor",employeeType:"Teaching",joiningDate:today,status:"Candidate",offerAccepted:false,evidence:requiredEvidence.map(label=>({label,reference:"",verified:false})),reviewer:"",reviewReason:"",history:["Candidate record created · local preview"]},
 {id:"EMP-2026-012",name:"Arun Das",email:"arun.das@example.test",department:"Administration",designation:"Office Manager",employeeType:"Non-teaching",joiningDate:"2025-06-01",status:"Active",offerAccepted:true,evidence:requiredEvidence.map(label=>({label,reference:"HR-FILE-"+label.toUpperCase().replace(/[^A-Z]/g,"-"),verified:true})),reviewer:"HR Manager",reviewReason:"Onboarding evidence verified.",history:["Onboarding approved","Employment activated · 2025-06-01"]}
];
const addHistory=(history:string[],entry:string)=>[...history,entry];
const dayCount=(from:string,to:string)=>Math.max(1,Math.floor((new Date(to+"T00:00:00Z").getTime()-new Date(from+"T00:00:00Z").getTime())/86400000)+1);
export function EmployeeLifecycleWorkbench({module}:Props){
 const isEmployee=module.code==="EDU-008";
 const [employees,setEmployees]=useState(baseEmployees);
 const [selectedEmployeeId,setSelectedEmployeeId]=useState(baseEmployees[0].id);
 const [newName,setNewName]=useState("");
 const [newEmail,setNewEmail]=useState("");
 const [newDepartment,setNewDepartment]=useState("Academic");
 const [newDesignation,setNewDesignation]=useState("");
 const [newType,setNewType]=useState("Teaching");
 const [newJoiningDate,setNewJoiningDate]=useState(getLocalDateInputValue(7));
 const [offerAccepted,setOfferAccepted]=useState(false);
 const [reviewer,setReviewer]=useState("");
 const [reviewReason,setReviewReason]=useState("");
 const [notice,setNotice]=useState("");
 const [selectedRequestId,setSelectedRequestId]=useState("");
 const [requestEmployee,setRequestEmployee]=useState("EMP-2026-012");
 const [requestType,setRequestType]=useState<RequestType>("Leave");
 const [requestStart,setRequestStart]=useState(nextWeek);
 const [requestEnd,setRequestEnd]=useState(getLocalDateInputValue(9));
 const [requestReason,setRequestReason]=useState("");
 const [requestReference,setRequestReference]=useState("");
 const [shiftStart,setShiftStart]=useState("09:00");
 const [shiftEnd,setShiftEnd]=useState("17:00");
 const [leaveBalance,setLeaveBalance]=useState(18);
 const [manager,setManager]=useState("");
 const [managerReason,setManagerReason]=useState("");
 const [hrReviewer,setHrReviewer]=useState("");
 const [hrReason,setHrReason]=useState("");
 const [requests,setRequests]=useState<HrRequest[]>([]);
 const [separationDate,setSeparationDate]=useState(getLocalDateInputValue(30));
 const [separationReason,setSeparationReason]=useState("");
 const [financeClearance,setFinanceClearance]=useState(false);
 const [assetClearance,setAssetClearance]=useState(false);
 const [accessRevoked,setAccessRevoked]=useState(false);

 const selected=employees.find(item=>item.id===selectedEmployeeId)??employees[0];
 const activeEmployees=useMemo(()=>employees.filter(item=>item.status==="Active"),[employees]);
 const selectedRequest=requests.find(item=>item.id===selectedRequestId);
 const employeeHistory=selected.history;
 const allEvidence=selected.evidence.every(item=>item.reference.trim()&&item.verified);
 const updateSelected=(patch:Partial<Employee>,history?:string)=>{
  setEmployees(current=>current.map(item=>item.id===selected.id?{...item,...patch,history:history?addHistory(item.history,history):item.history}:item));
 };
 const createCandidate=()=>{
  const email=newEmail.trim().toLowerCase();
  if(!newName.trim()||!/^\S+@\S+\.\S+$/.test(email)||!newDepartment.trim()||!newDesignation.trim()||!validateDateRange(today,newJoiningDate)||newJoiningDate<today){setNotice("Enter a valid employee name, email, department, designation and current/future joining date.");return;}
  if(employees.some(item=>item.email.toLowerCase()===email)){setNotice("An employee record already uses this email address.");return;}
  const sequence=employees.length+42;
  const id="EMP-2027-"+String(sequence).padStart(3,"0");
  const employee:Employee={id,name:newName.trim(),email,department:newDepartment.trim(),designation:newDesignation.trim(),employeeType:newType,joiningDate:newJoiningDate,status:"Candidate",offerAccepted:false,evidence:requiredEvidence.map(label=>({label,reference:"",verified:false})),reviewer:"",reviewReason:"",history:["Candidate record created · "+today]};
  setEmployees(current=>[employee,...current]);setSelectedEmployeeId(id);setNewName("");setNewEmail("");setNewDesignation("");setOfferAccepted(false);setNotice(id+" added to the candidate register.");
 };
 const submitOnboarding=()=>{
  if(selected.status!=="Candidate"){setNotice("Only a candidate can be submitted for onboarding review.");return;}
  const verifiedDocuments=selected.evidence.filter(item=>item.verified).map(item=>item.label);
  const onboardingValid=validateEmployeeOnboarding({employeeCode:selected.id,joiningDate:selected.joiningDate,requiredDocuments,verifiedDocuments});
  if(!selected.name.trim()||!/^\S+@\S+\.\S+$/.test(selected.email)||!selected.department.trim()||!selected.designation.trim()||!onboardingValid||!allEvidence||!selected.offerAccepted||!validateDateRange(today,selected.joiningDate)){
   setNotice("Onboarding requires valid employee details, all five verified evidence references, accepted offer and a valid joining date.");return;
  }
  setEmployees(current=>current.map(item=>item.id===selected.id?{...item,status:"HR review",history:addHistory(item.history,"Submitted for HR review · "+today)}:item));
  setNotice("Onboarding packet submitted to HR review locally.");
 };
 const approveOnboarding=()=>{
  if(selected.status!=="HR review"||!reviewer.trim()||reviewReason.trim().length<12){setNotice("A named HR reviewer and reasoned onboarding approval are required.");return;}
  if(reviewer.trim().toLowerCase()===selected.name.toLowerCase()){setNotice("The candidate cannot approve their own onboarding.");return;}
  setEmployees(current=>current.map(item=>item.id===selected.id?{...item,status:"Ready",reviewer:reviewer.trim(),reviewReason:reviewReason.trim(),history:addHistory(item.history,"Approved by "+reviewer.trim()+": "+reviewReason.trim())}:item));
  setNotice("Employee onboarding approved locally; employment is not active yet.");
 };
 const activateEmployee=()=>{
  if(selected.status!=="Ready"){setNotice("Only an HR-approved employee can be activated.");return;}
  setEmployees(current=>current.map(item=>item.id===selected.id?{...item,status:"Active",history:addHistory(item.history,"Employment activated · "+today)}:item));
  setNotice("Employee marked active in the local register.");
 };
 const submitSeparation=()=>{
  if(selected.status!=="Active"||!validateDateRange(today,separationDate)||separationDate<today||separationReason.trim().length<12||!financeClearance||!assetClearance||!accessRevoked){
   setNotice("Separation requires an active employee, valid effective date, reason and finance, asset and access clearances.");return;
  }
  updateSelected({status:"Separation review"},"Separation submitted for review · "+separationDate);
  setNotice("Separation submitted for HR review locally.");
 };
 const approveSeparation=()=>{
  if(selected.status!=="Separation review"||!reviewer.trim()||reviewReason.trim().length<12){setNotice("A named HR reviewer and separation decision reason are required.");return;}
  updateSelected({status:"Separated",reviewer:reviewer.trim(),reviewReason:reviewReason.trim()},"Separation approved by "+reviewer.trim()+": "+reviewReason.trim());
  setNotice("Employee marked separated in the local register.");
 };
 const submitHrRequest=()=>{
  if(!activeEmployees.some(item=>item.id===requestEmployee)||!requestReason.trim()||requestReason.trim().length<8||!validateDateRange(today,requestStart)||!validateDateRange(requestStart,requestEnd)){setNotice("Choose an active employee, valid dates and a meaningful request reason.");return;}
  const days=dayCount(requestStart,requestEnd);
  if(requestType==="Leave"&&(days>leaveBalance||days>30)){setNotice("Requested leave exceeds the available balance or policy preview limit.");return;}
  if(requestType==="Shift change"&&(!/^\d{2}:\d{2}$/.test(shiftStart)||!/^\d{2}:\d{2}$/.test(shiftEnd)||shiftStart>=shiftEnd)){setNotice("Shift end time must be later than the shift start time.");return;}
  if(requestType==="Attendance correction"&&!requestReference.trim()){setNotice("Attendance correction requires an evidence reference.");return;}
  const id="HR-"+String(requests.length+1).padStart(4,"0");
  const record:HrRequest={id,employeeId:requestEmployee,type:requestType,start:requestStart,end:requestEnd,reason:requestReason.trim(),reference:requestReference.trim(),shiftStart,shiftEnd,days,manager:"",managerReason:"",hrReviewer:"",hrReason:"",state:"Manager review",history:["Submitted by employee · "+today]};
  setRequests(current=>[record,...current]);setSelectedRequestId(id);setManager("");setManagerReason("");setHrReviewer("");setHrReason("");setNotice(id+" submitted for manager review locally.");
 };
 const decideManager=(decision:"approve"|"reject")=>{
  if(!selectedRequest||selectedRequest.state!=="Manager review"||!manager.trim()||managerReason.trim().length<8){setNotice("A named manager and reasoned first-stage decision are required.");return;}
  setRequests(current=>current.map(item=>item.id===selectedRequest.id?{...item,state:decision==="approve"?"HR review":"Rejected",manager:manager.trim(),managerReason:managerReason.trim(),history:addHistory(item.history,decision==="approve"?"Manager approved by "+manager+": "+managerReason:"Rejected by "+manager+": "+managerReason)}:item));
  setNotice(decision==="approve"?"Manager review completed; HR review is now required.":"HR request rejected at manager review.");
 };
 const decideHr=(decision:"approve"|"reject")=>{
  if(!selectedRequest||selectedRequest.state!=="HR review"||!hrReviewer.trim()||hrReason.trim().length<8){setNotice("A named HR reviewer and reasoned second-stage decision are required.");return;}
  if(hrReviewer.trim().toLowerCase()===selectedRequest.manager.trim().toLowerCase()){setNotice("The HR reviewer must be different from the manager reviewer.");return;}
  setRequests(current=>current.map(item=>item.id===selectedRequest.id?{...item,state:decision==="approve"?"Approved":"Rejected",hrReviewer:hrReviewer.trim(),hrReason:hrReason.trim(),history:addHistory(item.history,decision==="approve"?"HR approved by "+hrReviewer+": "+hrReason:"HR rejected by "+hrReviewer+": "+hrReason)}:item));
  setNotice(decision==="approve"?"HR request approved locally.":"HR request rejected.");
 };
 const closeHrRequest=()=>{
  if(!selectedRequest||selectedRequest.state!=="Approved"){setNotice("Only a fully approved HR request can be closed.");return;}
  setRequests(current=>current.map(item=>item.id===selectedRequest.id?{...item,state:"Closed",history:addHistory(item.history,"Request closed · "+today)}:item));
  if(selectedRequest.type==="Leave")setLeaveBalance(current=>Math.max(0,current-selectedRequest.days));
  setNotice("HR request closed in the local preview.");
 };

 if(isEmployee)return <section className="panel domain-transaction-panel employee-operations">
  <header><div><span className="eyebrow">EMPLOYEE LIFECYCLE · LOCAL PREVIEW</span><h3><BriefcaseBusiness size={16}/> Employee onboarding & separation control</h3><p>Track candidate identity, evidence verification, offer acceptance, HR review, activation and separation clearances.</p></div><strong className="employee-state">{selected.status}</strong></header>
  <div className="employee-grid">
   <section className="employee-card"><h4>Candidate intake</h4><div className="domain-form-grid"><label>Candidate name<input value={newName} onChange={e=>setNewName(e.target.value)}/></label><label>Work email<input type="email" value={newEmail} onChange={e=>setNewEmail(e.target.value)}/></label><label>Department<input value={newDepartment} onChange={e=>setNewDepartment(e.target.value)}/></label><label>Designation<input value={newDesignation} onChange={e=>setNewDesignation(e.target.value)}/></label><label>Employee type<select value={newType} onChange={e=>setNewType(e.target.value)}><option>Teaching</option><option>Non-teaching</option><option>Contract</option></select></label><label>Joining date<input type="date" value={newJoiningDate} onChange={e=>setNewJoiningDate(e.target.value)}/></label></div><button type="button" className="domain-primary-action" onClick={createCandidate}>Add candidate</button></section>
   <section className="employee-card"><h4><ClipboardCheck size={15}/> Employee record</h4><div className="domain-form-grid"><label>Employee<select value={selectedEmployeeId} onChange={e=>{setSelectedEmployeeId(e.target.value);setReviewer("");setReviewReason("");}}>{employees.map(item=><option key={item.id} value={item.id}>{item.id} · {item.name}</option>)}</select></label><label>Employee code<input readOnly value={selected.id}/></label><label>Name<input readOnly value={selected.name}/></label><label>Email<input readOnly value={selected.email}/></label><label>Department<input readOnly value={selected.department}/></label><label>Designation<input readOnly value={selected.designation}/></label><label>Joining date<input readOnly value={selected.joiningDate}/></label></div>
    <div className="employee-evidence"><h5>Mandatory onboarding evidence</h5>{selected.evidence.map(item=><div key={item.label} className="employee-evidence-row"><label>{item.label}<input value={item.reference} placeholder="Evidence reference" onChange={e=>setEmployees(current=>current.map(employee=>employee.id===selected.id?{...employee,evidence:employee.evidence.map(record=>record.label===item.label?{...record,reference:e.target.value,verified:false}:record)}:employee))}/></label><label className="employee-check"><input type="checkbox" checked={item.verified} disabled={!item.reference.trim()} onChange={e=>updateSelected({evidence:selected.evidence.map(record=>record.label===item.label?{...record,verified:e.target.checked}:record)})}/> Verified</label></div>)}</div>
    <label className="employee-offer"><input type="checkbox" checked={selected.offerAccepted} onChange={e=>updateSelected({offerAccepted:e.target.checked})}/> Signed employment offer accepted</label>
    <div className="domain-form-grid"><label>HR reviewer<input value={reviewer} onChange={e=>setReviewer(e.target.value)}/></label><label>Decision reason<textarea rows={2} value={reviewReason} onChange={e=>setReviewReason(e.target.value)}/></label></div>
    <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={selected.status!=="Candidate"} onClick={submitOnboarding}>Submit onboarding</button><button type="button" className="domain-secondary-action" disabled={selected.status!=="HR review"} onClick={approveOnboarding}>Approve onboarding</button><button type="button" className="domain-secondary-action" disabled={selected.status!=="Ready"} onClick={activateEmployee}>Activate employment</button></div>
    <div className="employee-history"><h5><History size={14}/> Employment history</h5>{employeeHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
   </section>
  </div>
  {selected.status==="Active"||selected.status==="Separation review"?<section className="employee-card"><h4>Separation & exit clearance</h4><div className="domain-form-grid"><label>Effective date<input type="date" value={separationDate} onChange={e=>setSeparationDate(e.target.value)}/></label><label>Reason<textarea rows={2} value={separationReason} onChange={e=>setSeparationReason(e.target.value)}/></label></div><div className="employee-clearances"><label><input type="checkbox" checked={financeClearance} onChange={e=>setFinanceClearance(e.target.checked)}/> Finance settlement reviewed</label><label><input type="checkbox" checked={assetClearance} onChange={e=>setAssetClearance(e.target.checked)}/> Institution assets returned</label><label><input type="checkbox" checked={accessRevoked} onChange={e=>setAccessRevoked(e.target.checked)}/> Access revocation prepared</label></div><div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={selected.status!=="Active"} onClick={submitSeparation}>Submit separation</button><button type="button" className="domain-secondary-action" disabled={selected.status!=="Separation review"} onClick={approveSeparation}>Approve separation</button></div></section>:null}
  <p className="domain-local-note">No identity, qualification, background check, offer signature, payroll, tax, access provisioning or separation transaction is executed. Evidence, authorization and employment changes must be persisted and verified by backend services.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-009")return <section className="panel domain-transaction-panel employee-operations">
  <header><div><span className="eyebrow">HR SELF-SERVICE · LOCAL PREVIEW</span><h3><CalendarCheck size={16}/> Leave, shift & attendance requests</h3><p>Submit an employee request for sequential manager and HR decisions with a reason, dates and supporting reference.</p></div><strong className="employee-state">{selectedRequest?.state??"New request"}</strong></header>
  <div className="employee-grid">
   <section className="employee-card"><h4>New employee request</h4><div className="domain-form-grid"><label>Employee<select value={requestEmployee} onChange={e=>setRequestEmployee(e.target.value)}>{activeEmployees.map(item=><option key={item.id} value={item.id}>{item.id} · {item.name}</option>)}</select></label><label>Request type<select value={requestType} onChange={e=>setRequestType(e.target.value as RequestType)}><option>Leave</option><option>Shift change</option><option>Attendance correction</option></select></label><label>From date<input type="date" value={requestStart} onChange={e=>setRequestStart(e.target.value)}/></label><label>To date<input type="date" value={requestEnd} onChange={e=>setRequestEnd(e.target.value)}/></label>{requestType==="Shift change"?<><label>Shift starts<input type="time" value={shiftStart} onChange={e=>setShiftStart(e.target.value)}/></label><label>Shift ends<input type="time" value={shiftEnd} onChange={e=>setShiftEnd(e.target.value)}/></label></>:null}<label>Evidence reference<input value={requestReference} onChange={e=>setRequestReference(e.target.value)}/></label><label className="employee-wide">Reason<textarea rows={2} value={requestReason} onChange={e=>setRequestReason(e.target.value)}/></label></div><p className="employee-balance">Available leave balance preview: <strong>{leaveBalance} days</strong></p><button type="button" className="domain-primary-action" onClick={submitHrRequest}>Submit employee request</button></section>
   <section className="employee-card"><h4><ShieldCheck size={15}/> Request review</h4><div className="domain-form-grid"><label>Request<select value={selectedRequestId} onChange={e=>setSelectedRequestId(e.target.value)}>{requests.map(item=><option key={item.id} value={item.id}>{item.id} · {item.type} · {item.employeeId}</option>)}</select></label><label>Manager reviewer<input value={manager} onChange={e=>setManager(e.target.value)}/></label><label>Manager decision reason<textarea rows={2} value={managerReason} onChange={e=>setManagerReason(e.target.value)}/></label><label>HR reviewer<input value={hrReviewer} onChange={e=>setHrReviewer(e.target.value)}/></label><label>HR decision reason<textarea rows={2} value={hrReason} onChange={e=>setHrReason(e.target.value)}/></label></div><div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={selectedRequest?.state!=="Manager review"} onClick={()=>decideManager("approve")}>Manager approve</button><button type="button" className="domain-secondary-action" disabled={selectedRequest?.state!=="Manager review"} onClick={()=>decideManager("reject")}>Manager reject</button><button type="button" className="domain-secondary-action" disabled={selectedRequest?.state!=="HR review"} onClick={()=>decideHr("approve")}>HR approve</button><button type="button" className="domain-secondary-action" disabled={selectedRequest?.state!=="HR review"} onClick={()=>decideHr("reject")}>HR reject</button><button type="button" className="domain-primary-action" disabled={selectedRequest?.state!=="Approved"} onClick={closeHrRequest}>Close approved request</button></div>
    {selectedRequest&&<div className="employee-history"><h5>Request {selectedRequest.id} · {selectedRequest.days} day(s)</h5>{selectedRequest.history.map((item,index)=><p key={index}>{item}</p>)}</div>}
   </section>
  </div>
  <div className="domain-domain-table"><table><caption>Employee request register · local preview</caption><thead><tr><th>Request</th><th>Employee</th><th>Type</th><th>Dates</th><th>State</th></tr></thead><tbody>{requests.map(item=><tr key={item.id}><td>{item.id}</td><td>{item.employeeId}</td><td>{item.type}</td><td>{item.start} – {item.end}</td><td>{item.state}</td></tr>)}</tbody></table></div>
  <p className="domain-local-note">Leave balances, shift calendars, payroll, attendance correction evidence, reviewer permissions, overlap checks, employee notifications and durable HR audit require backend contracts.</p>
  {notice&&<p role="status">{notice}</p>}
 </section>;
 return null;
}
