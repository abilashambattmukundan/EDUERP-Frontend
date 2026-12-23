import {useMemo,useState} from "react";
import {getLocalDateInputValue} from "../../lib/date";
import {BookOpenCheck,FlaskConical,PackageCheck,ShieldAlert,History,ClipboardCheck,CheckCircle2,FileCheck2} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {canPublishAssignment,canStartLabSession,validateDateRange,validateStockMovement} from "../../domain/acceptanceRules";
type Props={module:EducationModule};
type SubmissionState="Submitted"|"Under review"|"Revision requested"|"Graded"|"Returned";
type Submission={id:string;student:string;submittedAt:string;score:number|null;feedback:string;state:SubmissionState;attempt:number};
type Criterion={id:string;name:string;weight:number;score:number};
type LabEquipment={id:string;name:string;available:number;checkedOut:number;unit:string};
type RequisitionState="Draft"|"Submitted"|"Approved"|"Received"|"Rejected";
type IssueState="Draft"|"Manager review"|"Approved"|"Issued"|"Rejected";
type Stock={sku:string;name:string;quantity:number;reorder:number;unit:string};
const today=getLocalDateInputValue();
const submissionsSeed:Submission[]=[
 {id:"SUB-101",student:"Asha Nair",submittedAt:today,score:null,feedback:"",state:"Submitted",attempt:1},
 {id:"SUB-102",student:"Rohan Das",submittedAt:today,score:16,feedback:"Good reasoning; show the final step.",state:"Graded",attempt:1},
 {id:"SUB-103",student:"Diya Thomas",submittedAt:today,score:null,feedback:"",state:"Submitted",attempt:1}
];
const criterionSeed:Criterion[]=[
 {id:"C-01",name:"Method and reasoning",weight:40,score:0},
 {id:"C-02",name:"Accuracy",weight:40,score:0},
 {id:"C-03",name:"Explanation and presentation",weight:20,score:0}
];
const equipmentSeed:LabEquipment[]=[
 {id:"EQ-01",name:"Safety goggles",available:30,checkedOut:0,unit:"Pair"},
 {id:"EQ-02",name:"Digital balance",available:12,checkedOut:0,unit:"Unit"},
 {id:"EQ-03",name:"Glassware kit",available:20,checkedOut:0,unit:"Kit"}
];
const stockSeed:Stock[]=[
 {sku:"LAB-CHEM-01",name:"Chemistry reagent kit",quantity:24,reorder:8,unit:"Box"},
 {sku:"PAPER-A4-80",name:"A4 paper (80 GSM)",quantity:6,reorder:10,unit:"Pack"},
 {sku:"PPE-GLOVE-M",name:"Safety gloves · medium",quantity:42,reorder:15,unit:"Pack"}
];
export function LearningOperationsWorkbench({module}:Props){
 const [notice,setNotice]=useState("");

 const [assignmentTitle,setAssignmentTitle]=useState("Algebra problem set · Unit 4");
 const [subject,setSubject]=useState("Mathematics");
 const [dueDate,setDueDate]=useState(getLocalDateInputValue(7));
 const [maximum,setMaximum]=useState("20");
 const [assignmentState,setAssignmentState]=useState<"Draft"|"Published"|"Closed">("Draft");
 const [criteria,setCriteria]=useState(criterionSeed);
 const [submissions,setSubmissions]=useState(submissionsSeed);
 const [selectedSubmission,setSelectedSubmission]=useState("SUB-101");
 const [evaluator,setEvaluator]=useState("TCH-014");
 const [feedback,setFeedback]=useState("");
 const [revisionReason,setRevisionReason]=useState("");
 const [assignmentHistory,setAssignmentHistory]=useState<string[]>([]);
 const [selectedRubricScore,setSelectedRubricScore]=useState("0");
 const selectedSubmissionRow=submissions.find(item=>item.id===selectedSubmission)??submissions[0];
 const rubricWeight=useMemo(()=>criteria.reduce((sum,item)=>sum+item.weight,0),[criteria]);
 const rubricScore=useMemo(()=>criteria.reduce((sum,item)=>sum+item.score,0),[criteria]);
 const pendingSubmissions=useMemo(()=>submissions.filter(item=>item.state==="Submitted"||item.state==="Under review").length,[submissions]);
 const publishAssignment=()=>{
  if(!canPublishAssignment(assignmentTitle,subject,dueDate,Number(maximum),today)||!Number.isInteger(Number(maximum))||Number(maximum)<=0||!criteria.every(item=>item.name.trim()&&Number.isInteger(item.weight)&&item.weight>=0)||rubricWeight!==100){
   setNotice("Assignment needs a title, subject, future due date, positive maximum score and a complete rubric totaling exactly 100%.");return;
  }
  setAssignmentState("Published");setAssignmentHistory(current=>["Published · "+today+" · rubric total "+rubricWeight+"%",...current]);setNotice("Assignment published in local preview only.");
 };
 const evaluateSubmission=()=>{
  if(!selectedSubmissionRow||!selectedSubmissionRow.state||!["Submitted","Under review","Revision requested"].includes(selectedSubmissionRow.state)||!evaluator.trim()||!feedback.trim()||!Number.isFinite(Number(maximum))||!Number.isFinite(Number(selectedRubricScore))||Number(selectedRubricScore)<0||Number(selectedRubricScore)>Number(maximum)||rubricWeight!==100){
   setNotice("Evaluation needs a submitted attempt, evaluator identity, feedback, a valid score and a complete rubric.");return;
  }
  setSubmissions(current=>current.map(item=>item.id===selectedSubmission?{...item,score:Number(selectedRubricScore),feedback,state:"Graded"}:item));
  setAssignmentHistory(current=>["Graded "+selectedSubmission+" by "+evaluator+" · "+selectedRubricScore+"/"+maximum,...current]);setNotice("Evaluation saved in local preview.");
 };
 const requestRevision=()=>{
  if(selectedSubmissionRow.state!=="Graded"||revisionReason.trim().length<12){setNotice("Revision request needs a graded submission and a reasoned improvement note.");return;}
  setSubmissions(current=>current.map(item=>item.id===selectedSubmission?{...item,state:"Revision requested",feedback:revisionReason}:item));
  setAssignmentHistory(current=>["Revision requested for "+selectedSubmission+": "+revisionReason,...current]);setNotice("Revision requested in local preview.");
 };

 const [labName,setLabName]=useState("Chemistry · Practical 06");
 const [capacity,setCapacity]=useState("24");
 const [booked,setBooked]=useState("18");
 const [supervisor,setSupervisor]=useState("Dr. N. Varma");
 const [sessionDate,setSessionDate]=useState(getLocalDateInputValue(2));
 const [safety,setSafety]=useState({ppe:false,equipment:false,chemical:false,firstAid:false,emergency:false});
 const [labState,setLabState]=useState<"Draft"|"Ready"|"In progress"|"Completed"|"Incident hold">("Draft");
 const [equipment,setEquipment]=useState(equipmentSeed);
 const [selectedEquipment,setSelectedEquipment]=useState(equipmentSeed[0].id);
 const [equipmentQuantity,setEquipmentQuantity]=useState("1");
 const [issuedTo,setIssuedTo]=useState("STU-2026-001");
 const [labLog,setLabLog]=useState<string[]>([]);
 const [incident,setIncident]=useState("");
 const [incidentResolved,setIncidentResolved]=useState(false);
 const safetyComplete=Object.values(safety).every(Boolean);
 const readyLab=()=>{
  if(!labName.trim()||!canStartLabSession(Number(capacity),Number(booked),safetyComplete?"Passed":safety.chemical?"Pending":"Failed",supervisor)||!validateDateRange(today,sessionDate)||sessionDate<today||!safetyComplete){
   setNotice("Lab needs a valid future date, name, supervisor, capacity, booking count and all five safety checks.");return;
  }
  setLabState("Ready");setLabLog(current=>["Safety and capacity checks passed · "+today,...current]);setNotice("Lab session marked ready locally.");
 };
 const issueEquipment=()=>{
  const amount=Number(equipmentQuantity),item=equipment.find(row=>row.id===selectedEquipment);
  if(!item||!issuedTo.trim()||!Number.isInteger(amount)||amount<=0||amount>item.available||labState!=="In progress"){setNotice("Equipment issue requires an active lab session, named borrower and quantity within available stock.");return;}
  setEquipment(current=>current.map(row=>row.id===selectedEquipment?{...row,available:row.available-amount,checkedOut:row.checkedOut+amount}:row));
  setLabLog(current=>["Issued "+amount+" "+item.unit+" of "+item.name+" to "+issuedTo,...current]);setNotice("Equipment issued in local preview.");
 };
 const returnEquipment=()=>{
  const amount=Number(equipmentQuantity),item=equipment.find(row=>row.id===selectedEquipment);
  if(!item||!Number.isInteger(amount)||amount<=0||amount>item.checkedOut){setNotice("Return quantity cannot exceed the checked-out count.");return;}
  setEquipment(current=>current.map(row=>row.id===selectedEquipment?{...row,available:row.available+amount,checkedOut:row.checkedOut-amount}:row));
  setLabLog(current=>["Returned "+amount+" "+item.unit+" of "+item.name,...current]);setNotice("Equipment return recorded locally.");
 };
 const completeLab=()=>{
  if(labState!=="In progress"||equipment.some(item=>item.checkedOut>0)){setNotice("Return or reconcile all equipment before completing the laboratory session.");return;}
  if(incident.trim()&&!incidentResolved){setNotice("Resolve the recorded lab incident before completing the session.");return;}
  setLabState("Completed");setLabLog(current=>["Practical session completed · "+today,...current]);setNotice("Lab session completed locally.");
 };

 const [stocks,setStocks]=useState(stockSeed);
 const [stockSku,setStockSku]=useState(stockSeed[0].sku);
 const [supplier,setSupplier]=useState("Northstar Scientific Supplies");
 const [purchaseOrder,setPurchaseOrder]=useState("PO-26018");
 const [deliveryNote,setDeliveryNote]=useState("");
 const [receivedQuantity,setReceivedQuantity]=useState("12");
 const [requisition,setRequisition]=useState<RequisitionState>("Draft");
 const [stockMovement,setStockMovement]=useState<"Receive"|"Issue">("Receive");
 const [movementQuantity,setMovementQuantity]=useState("2");
 const [requester,setRequester]=useState("STORE-01");
 const [department,setDepartment]=useState("Science");
 const [movementReason,setMovementReason]=useState("");
 const [manager,setManager]=useState("");
 const [approvalReason,setApprovalReason]=useState("");
 const [issueState,setIssueState]=useState<IssueState>("Draft");
 const [stockHistory,setStockHistory]=useState<string[]>([]);
 const selectedStock=stocks.find(item=>item.sku===stockSku)??stocks[0];
 const reorderItems=stocks.filter(item=>item.quantity<=item.reorder);
 const submitRequisition=()=>{
  if(requisition!=="Draft"||!supplier.trim()||!purchaseOrder.trim()||!Number.isInteger(Number(receivedQuantity))||Number(receivedQuantity)<=0){setNotice("Goods receipt requires supplier, purchase order and a positive whole quantity.");return;}
  setRequisition("Submitted");setStockHistory(current=>["Goods receipt submitted · "+purchaseOrder+" · "+supplier,...current]);setNotice("Goods receipt submitted for approval locally.");
 };
 const approveRequisition=()=>{
  if(requisition!=="Submitted"||!manager.trim()||approvalReason.trim().length<8){setNotice("Goods receipt needs an independent store manager and reasoned approval.");return;}
  setRequisition("Approved");setStockHistory(current=>["Goods receipt approved by "+manager+": "+approvalReason,...current]);setNotice("Goods receipt approved locally.");
 };
 const receiveStock=()=>{
  const amount=Number(receivedQuantity);
  if(requisition!=="Approved"||!deliveryNote.trim()||!Number.isInteger(amount)||amount<=0){setNotice("Only an approved goods receipt with delivery note can increase stock.");return;}
  setStocks(current=>current.map(item=>item.sku===stockSku?{...item,quantity:item.quantity+amount}:item));
  setRequisition("Received");setStockHistory(current=>["Received "+amount+" "+selectedStock.unit+" · "+deliveryNote,...current]);setNotice("Goods receipt recorded in local stock preview.");
 };
 const submitIssue=()=>{
  const amount=Number(movementQuantity);
  if(stockMovement!=="Issue"||!requester.trim()||!department.trim()||movementReason.trim().length<8||!validateStockMovement(selectedStock.quantity,amount,"Issue")){setNotice("Stock issue needs a requester, department, reason and positive quantity within available stock.");return;}
  setIssueState("Manager review");setStockHistory(current=>["Stock issue requested · "+requester+" · "+selectedStock.sku+" · "+amount,...current]);setNotice("Stock issue submitted for manager review locally.");
 };
 const decideIssue=(decision:"approve"|"reject")=>{
  if(issueState!=="Manager review"||!manager.trim()||approvalReason.trim().length<8||manager.trim().toLowerCase()===requester.trim().toLowerCase()){setNotice("A different manager and a reasoned stock issue decision are required.");return;}
  setIssueState(decision==="approve"?"Approved":"Rejected");setStockHistory(current=>[(decision==="approve"?"Approved":"Rejected")+" by "+manager+": "+approvalReason,...current]);setNotice(decision==="approve"?"Stock issue approved locally.":"Stock issue rejected locally.");
 };
 const issueStock=()=>{
  const amount=Number(movementQuantity);
  if(issueState!=="Approved"||!validateStockMovement(selectedStock.quantity,amount,"Issue")){setNotice("Only an approved stock request can be issued against available stock.");return;}
  setStocks(current=>current.map(item=>item.sku===stockSku?{...item,quantity:item.quantity-amount}:item));
  setIssueState("Issued");setStockHistory(current=>["Issued "+amount+" "+selectedStock.unit+" to "+requester,...current]);setNotice("Stock issue recorded locally.");
 };

 if(module.code==="EDU-016")return <section className="panel domain-transaction-panel learning-operations">
  <header><div><span className="eyebrow">ASSIGNMENTS & LEARNING · LOCAL PREVIEW</span><h3><BookOpenCheck size={16}/> Assignment publishing, rubric & evaluation</h3><p>Publish a dated assignment with a weighted rubric, review each attempt, record feedback and request improvements.</p></div><strong className="learning-state">{assignmentState}</strong></header>
  <div className="domain-form-grid"><label>Assignment title<input value={assignmentTitle} onChange={e=>setAssignmentTitle(e.target.value)}/></label><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)}/></label><label>Due date<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label><label>Maximum score<input type="number" min="1" value={maximum} onChange={e=>setMaximum(e.target.value)}/></label></div>
  <section className="learning-register"><h4><ClipboardCheck size={14}/> Evaluation rubric · {rubricWeight}% total</h4>{criteria.map(item=><div className="learning-rubric-row" key={item.id}><label>{item.name}<input value={item.name} onChange={e=>setCriteria(current=>current.map(row=>row.id===item.id?{...row,name:e.target.value}:row))}/></label><label>Weight %<input type="number" min="0" max="100" value={item.weight} onChange={e=>setCriteria(current=>current.map(row=>row.id===item.id?{...row,weight:Number(e.target.value)}:row))}/></label></div>)}</section>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={assignmentState!=="Draft"} onClick={publishAssignment}>Publish assignment</button><button type="button" className="domain-secondary-action" disabled={assignmentState!=="Published"} onClick={()=>{setAssignmentState("Closed");setAssignmentHistory(current=>["Submissions closed · "+today,...current]);setNotice("Assignment closed in local preview.");}}>Close submissions</button></div>
  <div className="domain-form-grid"><label>Submission<select value={selectedSubmission} onChange={e=>{setSelectedSubmission(e.target.value);setFeedback("");}}>{submissions.map(item=><option key={item.id} value={item.id}>{item.id} · {item.student}</option>)}</select></label><label>Attempt<input readOnly value={selectedSubmissionRow.attempt}/></label><label>Evaluation score<input type="number" min="0" max={maximum} value={selectedRubricScore} onChange={e=>setSelectedRubricScore(e.target.value)}/></label><label>Evaluator<input value={evaluator} onChange={e=>setEvaluator(e.target.value)}/></label><label className="learning-wide">Feedback<textarea rows={2} value={feedback} onChange={e=>setFeedback(e.target.value)}/></label></div>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={assignmentState!=="Published"} onClick={evaluateSubmission}>Save evaluation</button></div>
  <div className="domain-form-grid"><label className="learning-wide">Revision request<textarea rows={2} value={revisionReason} onChange={e=>setRevisionReason(e.target.value)}/></label><button type="button" className="domain-secondary-action" onClick={requestRevision}>Request revision</button></div>
  <div className="domain-domain-table"><table><caption>Assignment submission register · local preview</caption><thead><tr><th>Submission</th><th>Learner</th><th>Attempt</th><th>Status</th><th>Score</th></tr></thead><tbody>{submissions.map(item=><tr key={item.id}><td>{item.id}</td><td>{item.student}</td><td>{item.attempt}</td><td>{item.state}</td><td>{item.score??"Pending"}</td></tr>)}</tbody></table></div>
  <div className="learning-history">{assignmentHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">No file storage, plagiarism service, late penalty engine, signed rubric, official grading record or student notification is connected.</p>{notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-017")return <section className="panel domain-transaction-panel learning-operations">
  <header><div><span className="eyebrow">LABORATORY OPERATIONS · LOCAL PREVIEW</span><h3><FlaskConical size={16}/> Laboratory safety, equipment custody & session closure</h3><p>Complete five safety controls, issue/return equipment and close the practical only after all items and incidents are reconciled.</p></div><strong className="learning-state">{labState}</strong></header>
  <div className="domain-form-grid"><label>Practical session<input value={labName} onChange={e=>setLabName(e.target.value)}/></label><label>Session date<input type="date" value={sessionDate} onChange={e=>setSessionDate(e.target.value)}/></label><label>Capacity<input type="number" min="1" value={capacity} onChange={e=>setCapacity(e.target.value)}/></label><label>Students booked<input type="number" min="1" value={booked} onChange={e=>setBooked(e.target.value)}/></label><label>Lab supervisor<input value={supervisor} onChange={e=>setSupervisor(e.target.value)}/></label></div>
  <section className="learning-register"><h4><ShieldAlert size={14}/> Safety readiness checklist</h4>{([["ppe","PPE and student briefing checked"],["equipment","Equipment calibration and inspection checked"],["chemical","Chemical handling / SDS controls checked"],["firstAid","First-aid and eyewash available"],["emergency","Emergency and evacuation plan briefed"]] as const).map(([key,label])=><label key={key}><input type="checkbox" checked={safety[key]} onChange={e=>setSafety(current=>({...current,[key]:e.target.checked}))}/>{label}</label>)}</section>
  <div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={labState!=="Draft"} onClick={readyLab}>Validate lab readiness</button><button type="button" className="domain-secondary-action" disabled={labState!=="Ready"} onClick={()=>{setLabState("In progress");setLabLog(current=>["Session started · "+today,...current]);setNotice("Lab session started in local preview.");}}>Start session</button><button type="button" className="domain-secondary-action" disabled={labState!=="In progress"} onClick={completeLab}>Complete practical session</button></div>
  <section className="learning-register"><h4><PackageCheck size={14}/> Equipment custody</h4><div className="domain-form-grid"><label>Equipment<select value={selectedEquipment} onChange={e=>setSelectedEquipment(e.target.value)}>{equipment.map(item=><option key={item.id} value={item.id}>{item.name} · {item.available} available</option>)}</select></label><label>Quantity<input type="number" min="1" value={equipmentQuantity} onChange={e=>setEquipmentQuantity(e.target.value)}/></label><label>Student / custodian<input value={issuedTo} onChange={e=>setIssuedTo(e.target.value)}/></label></div><div className="domain-workbench-actions"><button type="button" className="domain-secondary-action" disabled={labState!=="In progress"} onClick={issueEquipment}>Issue equipment</button><button type="button" className="domain-secondary-action" onClick={returnEquipment}>Record return</button></div><div className="domain-domain-table"><table><thead><tr><th>Equipment</th><th>Available</th><th>Checked out</th></tr></thead><tbody>{equipment.map(item=><tr key={item.id}><td>{item.name}</td><td>{item.available}</td><td>{item.checkedOut}</td></tr>)}</tbody></table></div></section>
  <div className="domain-form-grid"><label className="learning-wide">Incident note<textarea rows={2} value={incident} onChange={e=>setIncident(e.target.value)}/></label><label><input type="checkbox" checked={incidentResolved} onChange={e=>setIncidentResolved(e.target.checked)}/> Incident reviewed and resolved</label></div>
  <div className="learning-history">{labLog.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Chemical inventory, medical/emergency records, lab bookings, live equipment calibration and incident storage require institution-controlled backend services.</p>{notice&&<p role="status">{notice}</p>}
 </section>;

 if(module.code==="EDU-018")return <section className="panel domain-transaction-panel learning-operations">
  <header><div><span className="eyebrow">INVENTORY & STORES · LOCAL PREVIEW</span><h3><PackageCheck size={16}/> Goods receipt, stock issue & reorder governance</h3><p>Approve purchase receipts and department issue requests before stock balances change.</p></div><strong className="learning-state">{requisition==="Draft"?"Goods receipt · Draft":"Goods receipt · "+requisition}</strong></header>
  <div className="domain-domain-table"><table><caption>Store register · local preview</caption><thead><tr><th>SKU</th><th>Item</th><th>On hand</th><th>Reorder at</th><th>Signal</th></tr></thead><tbody>{stocks.map(item=><tr key={item.sku}><td>{item.sku}</td><td>{item.name}</td><td>{item.quantity} {item.unit}</td><td>{item.reorder}</td><td>{item.quantity<=item.reorder?"Reorder":"Healthy"}</td></tr>)}</tbody></table></div>
  {reorderItems.length>0&&<div className="learning-alert"><AlertTriangle size={14}/>{reorderItems.length} stock item(s) are at or below their reorder threshold.</div>}
  <section className="learning-register"><h4><FileCheck2 size={14}/> Purchase receipt approval</h4><div className="domain-form-grid"><label>Stock item<select value={stockSku} onChange={e=>setStockSku(e.target.value)}>{stocks.map(item=><option key={item.sku} value={item.sku}>{item.sku} · {item.name}</option>)}</select></label><label>Supplier<input value={supplier} onChange={e=>setSupplier(e.target.value)}/></label><label>Purchase order<input value={purchaseOrder} onChange={e=>setPurchaseOrder(e.target.value)}/></label><label>Expected / received quantity<input type="number" min="1" value={receivedQuantity} onChange={e=>setReceivedQuantity(e.target.value)}/></label><label>Delivery note<input value={deliveryNote} onChange={e=>setDeliveryNote(e.target.value)}/></label></div><div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={requisition!=="Draft"} onClick={submitRequisition}>Submit goods receipt</button><button type="button" className="domain-secondary-action" disabled={requisition!=="Submitted"} onClick={approveRequisition}>Approve receipt</button><button type="button" className="domain-secondary-action" disabled={requisition!=="Approved"} onClick={receiveStock}>Post received quantity</button></div></section>
  <section className="learning-register"><h4><ClipboardCheck size={14}/> Department stock issue</h4><div className="domain-form-grid"><label>Issue item<select value={stockSku} onChange={e=>setStockSku(e.target.value)}>{stocks.map(item=><option key={item.sku} value={item.sku}>{item.sku} · {item.name}</option>)}</select></label><label>Requester ID<input value={requester} onChange={e=>setRequester(e.target.value)}/></label><label>Department<input value={department} onChange={e=>setDepartment(e.target.value)}/></label><label>Issue quantity<input type="number" min="1" value={movementQuantity} onChange={e=>setMovementQuantity(e.target.value)}/></label><label className="learning-wide">Purpose / reason<textarea rows={2} value={movementReason} onChange={e=>setMovementReason(e.target.value)}/></label><label>Issue state<input readOnly value={issueState}/></label></div><div className="domain-workbench-actions"><button type="button" className="domain-primary-action" disabled={issueState!=="Draft"&&issueState!=="Rejected"} onClick={submitIssue}>Submit stock issue</button><button type="button" className="domain-secondary-action" disabled={issueState!=="Manager review"} onClick={()=>decideIssue("approve")}>Approve stock issue</button><button type="button" className="domain-secondary-action" disabled={issueState!=="Manager review"} onClick={()=>decideIssue("reject")}>Reject stock issue</button><button type="button" className="domain-secondary-action" disabled={issueState!=="Approved"} onClick={issueStock}>Issue approved stock</button></div><div className="domain-form-grid"><label>Independent manager<input value={manager} onChange={e=>setManager(e.target.value)}/></label><label>Decision reason<textarea rows={2} value={approvalReason} onChange={e=>setApprovalReason(e.target.value)}/></label></div></section>
  <div className="learning-history"><h4><History size={14}/> Inventory movement history</h4>{stockHistory.map((item,index)=><p key={index}>{item}</p>)}</div>
  <p className="domain-local-note">Purchase orders, supplier invoices, batch/expiry/lot tracking, warehouse valuation, asset capitalization, accounting journals and immutable stock ledger require verified backend workflows.</p>{notice&&<p role="status">{notice}</p>}
 </section>;
 return null;
}
