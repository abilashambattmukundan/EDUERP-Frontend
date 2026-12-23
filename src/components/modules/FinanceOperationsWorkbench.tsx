import {useMemo,useState} from "react";
import {CheckCircle2,Download,FileCheck2,Plus,RefreshCw,ShieldAlert} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {calculateProratedPayroll,validateRefund} from "../../domain/acceptanceRules";
import {downloadCsv} from "../../lib/csv";

type FeeKind="Charge"|"Payment"|"Refund";
type EntryState="Draft"|"Posted"|"Reconciled";
type FeeEntry={id:string;student:string;kind:FeeKind;description:string;amount:number;reference:string;invoiceReference:string;state:EntryState};
type PayrollState="Draft"|"Reviewed";
type PayrollRow={id:string;employee:string;period:string;basic:number;allowances:number;deductions:number;paidDays:number;periodDays:number;gross:number;net:number;state:PayrollState};
const money=(value:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(value);
const initialEntries:FeeEntry[]=[
 {id:"F-001",student:"STU-1001 · Asha",kind:"Charge",description:"Tuition · Term 1",amount:32000,reference:"INV-1001",invoiceReference:"",state:"Posted"},
 {id:"F-002",student:"STU-1001 · Asha",kind:"Payment",description:"Fee allocation",amount:20000,reference:"PAY-8841",invoiceReference:"INV-1001",state:"Reconciled"},
 {id:"F-003",student:"STU-1002 · Rohan",kind:"Charge",description:"Tuition · Term 1",amount:18000,reference:"INV-1002",invoiceReference:"",state:"Posted"},
 {id:"F-004",student:"STU-1002 · Rohan",kind:"Payment",description:"Fee allocation",amount:5000,reference:"PAY-8850",invoiceReference:"INV-1002",state:"Posted"}
];
const initialPayroll:PayrollRow[]=[
 {id:"PR-001",employee:"EMP-0101",period:"2026-12",basic:42000,allowances:8000,deductions:3500,paidDays:30,periodDays:30,gross:50000,net:46500,state:"Draft"},
 {id:"PR-002",employee:"EMP-0102",period:"2026-12",basic:36000,allowances:6000,deductions:2500,paidDays:28,periodDays:30,gross:39200,net:36866.67,state:"Draft"}
];
const students=["STU-1001 · Asha","STU-1002 · Rohan"];

export function FinanceOperationsWorkbench({module}:{module:EducationModule}){
 const isFees=module.code==="EDU-019";
 const [entries,setEntries]=useState<FeeEntry[]>(initialEntries);
 const [chargeStudent,setChargeStudent]=useState(students[0]);
 const [chargeDescription,setChargeDescription]=useState("Tuition · Term 2");
 const [chargeAmount,setChargeAmount]=useState("12000");
 const [paymentStudent,setPaymentStudent]=useState(students[0]);
 const [paymentInvoice,setPaymentInvoice]=useState("INV-1001");
 const [paymentAmount,setPaymentAmount]=useState("5000");
 const [refundReference,setRefundReference]=useState("PAY-8841");
 const [refundAmount,setRefundAmount]=useState("2500");
 const [settlementReference,setSettlementReference]=useState("PAY-8850");
 const [settlementAmount,setSettlementAmount]=useState("5000");
 const [feeNotice,setFeeNotice]=useState("");
 const [pay,setPay]=useState({employee:"EMP-0103",period:"2026-12",basic:"38000",allowances:"6500",deductions:"2800",paidDays:"30",periodDays:"30"});
 const [payrollRows,setPayrollRows]=useState<PayrollRow[]>(initialPayroll);
 const [payrollNotice,setPayrollNotice]=useState("");
 const numericPay={basic:Number(pay.basic),allowances:Number(pay.allowances),deductions:Number(pay.deductions),paidDays:Number(pay.paidDays),periodDays:Number(pay.periodDays)};
 const calculation=calculateProratedPayroll(numericPay);
 const validPayroll=calculation.valid&&Boolean(pay.employee.trim())&&/^\d{4}-\d{2}$/.test(pay.period)&&Number.isInteger(numericPay.paidDays)&&Number.isInteger(numericPay.periodDays)&&Number(pay.period.slice(5,7))>=1&&Number(pay.period.slice(5,7))<=12;

 const postedEntries=useMemo(()=>entries.filter(entry=>entry.state!=="Draft"),[entries]);
 const balanceFor=(student:string,source:FeeEntry[]=postedEntries)=>source.filter(entry=>entry.student===student).reduce((total,entry)=>total+(entry.kind==="Charge"?entry.amount:entry.kind==="Payment"?-entry.amount:entry.amount),0);
 const invoiceBalanceFor=(invoiceReference:string,source:FeeEntry[]=postedEntries)=>{const invoice=source.find(entry=>entry.kind==="Charge"&&entry.reference===invoiceReference);if(!invoice)return 0;const payments=source.filter(entry=>entry.kind==="Payment"&&entry.invoiceReference===invoiceReference);const paymentRefs=payments.map(entry=>entry.reference);const refunds=source.filter(entry=>entry.kind==="Refund"&&paymentRefs.includes(entry.invoiceReference)).reduce((sum,entry)=>sum+entry.amount,0);return invoice.amount-payments.reduce((sum,entry)=>sum+entry.amount,0)+refunds;};
 const feeSummary=useMemo(()=>{
  const posted=postedEntries;
  return {
   billed:posted.filter(entry=>entry.kind==="Charge").reduce((sum,entry)=>sum+entry.amount,0),
   allocated:posted.filter(entry=>entry.kind==="Payment").reduce((sum,entry)=>sum+entry.amount,0),
   refunded:posted.filter(entry=>entry.kind==="Refund").reduce((sum,entry)=>sum+entry.amount,0),
   outstanding:students.reduce((sum,student)=>sum+balanceFor(student,posted),0)
  };
 },[postedEntries,balanceFor]);

 const addCharge=()=>{
  const amount=Number(chargeAmount);
  if(!chargeDescription.trim()||!Number.isFinite(amount)||amount<=0){setFeeNotice("Enter a charge description and a positive amount.");return;}
  const sequence=entries.length+1;
  setEntries(current=>[{id:"F-"+String(sequence).padStart(3,"0"),student:chargeStudent,kind:"Charge",description:chargeDescription.trim(),amount,reference:"INV-DRAFT-"+sequence,invoiceReference:"",state:"Draft"},...current]);
  setFeeNotice("Invoice draft created locally. Review and post it in this preview; no invoice was issued or emailed.");
 };
 const addPayment=()=>{
  const amount=Number(paymentAmount);
  const invoice=entries.find(entry=>entry.kind==="Charge"&&entry.reference===paymentInvoice&&entry.student===paymentStudent&&entry.state!=="Draft");
  const available=invoice?invoiceBalanceFor(invoice.reference):0;
  if(!invoice||!Number.isFinite(amount)||amount<=0||amount>available){setFeeNotice("Choose a posted invoice for this student and enter an allocation within the outstanding balance.");return;}
  const sequence=entries.length+1;
  setEntries(current=>[{id:"F-"+String(sequence).padStart(3,"0"),student:paymentStudent,kind:"Payment",description:"Payment allocation draft",amount,reference:"PAY-DRAFT-"+sequence,invoiceReference:paymentInvoice,state:"Draft"},...current]);
  setFeeNotice("Payment allocation draft created. No payment was collected or gateway settlement initiated.");
 };
 const addRefund=()=>{
  const payment=entries.find(entry=>entry.kind==="Payment"&&entry.reference===refundReference&&entry.state!=="Draft");
  const alreadyRefunded=entries.filter(entry=>entry.kind==="Refund"&&entry.invoiceReference===refundReference&&entry.state!=="Draft").reduce((sum,entry)=>sum+entry.amount,0);
  const pendingRefunds=entries.filter(entry=>entry.kind==="Refund"&&entry.invoiceReference===refundReference&&entry.state==="Draft").reduce((sum,entry)=>sum+entry.amount,0);
  const amount=Number(refundAmount);
  if(!payment||!validateRefund(amount,payment.amount,alreadyRefunded+pendingRefunds)){setFeeNotice("Refund must reference a posted payment and cumulative refund drafts cannot exceed that payment.");return;}
  const sequence=entries.length+1;
  setEntries(current=>[{id:"F-"+String(sequence).padStart(3,"0"),student:payment.student,kind:"Refund",description:"Refund request draft",amount,reference:"REF-DRAFT-"+sequence,invoiceReference:refundReference,state:"Draft"},...current]);
  setFeeNotice("Refund request drafted locally. No gateway refund or bank transfer was made.");
 };
 const postEntry=(id:string)=>{
  const entry=entries.find(item=>item.id===id);
  if(!entry)return;
  if(entry.kind==="Payment"){
   const outstanding=invoiceBalanceFor(entry.invoiceReference);
   if(entry.amount>outstanding){setFeeNotice("This allocation exceeds the current outstanding balance. Rework the draft before posting.");return;}
  }
  if(entry.kind==="Refund"){
   const payment=entries.find(item=>item.kind==="Payment"&&item.reference===entry.invoiceReference&&item.state!=="Draft");
   const refunded=entries.filter(item=>item.kind==="Refund"&&item.invoiceReference===entry.invoiceReference&&item.state!=="Draft").reduce((sum,item)=>sum+item.amount,0);
   if(!payment||!validateRefund(entry.amount,payment.amount,refunded)){setFeeNotice("This refund draft no longer passes the captured-payment limit.");return;}
  }
  setEntries(current=>current.map(item=>item.id===id?{...item,state:"Posted"}:item));
  setFeeNotice(entry.kind==="Charge"?"Invoice draft marked posted in this local preview.":entry.kind==="Payment"?"Allocation marked posted in this local preview.":"Refund request marked posted in this local preview. No external settlement occurred.");
 };
 const reconcilePayment=()=>{
  const payment=entries.find(entry=>entry.kind==="Payment"&&entry.reference===settlementReference&&entry.state==="Posted");
  const amount=Number(settlementAmount);
  if(!payment||!Number.isFinite(amount)||amount<=0||Math.abs(payment.amount-amount)>0.009){setFeeNotice("No exact posted payment match. Check the external reference and amount; no automatic adjustment is made.");return;}
  setEntries(current=>current.map(entry=>entry.id===payment.id?{...entry,state:"Reconciled"}:entry));
  setFeeNotice("Exact reference and amount matched in the local reconciliation preview. No bank or gateway feed was queried.");
 };

 const addPayrollDraft=()=>{
  if(!validPayroll){setPayrollNotice("Check employee ID, pay period, integer paid days and non-negative amounts. Deductions cannot exceed prorated gross pay.");return;}
  if(payrollRows.some(row=>row.employee===pay.employee.trim()&&row.period===pay.period)){setPayrollNotice("A payroll row already exists for this employee and period.");return;}
  const sequence=payrollRows.length+1;
  setPayrollRows(current=>[{id:"PR-"+String(sequence).padStart(3,"0"),employee:pay.employee.trim(),period:pay.period,basic:numericPay.basic,allowances:numericPay.allowances,deductions:calculation.deductions,paidDays:numericPay.paidDays,periodDays:numericPay.periodDays,gross:calculation.gross,net:calculation.net,state:"Draft"},...current]);
  setPayrollNotice("Payroll calculation added to the local review batch. No payslip or payment was issued.");
 };
 const markPayrollReviewed=(id:string)=>{
  setPayrollRows(current=>current.map(row=>row.id===id?{...row,state:"Reviewed"}:row));
  setPayrollNotice("Payroll row marked reviewed locally. Statutory checks, segregation of duties and disbursement remain external.");
 };
 const exportPayroll=()=>{
  if(payrollRows.length===0){setPayrollNotice("There are no payroll rows to export.");return;}
  downloadCsv("education-erp-payroll-review-register.csv",[
   ["Employee","Period","Basic","Allowances","Prorated deductions","Paid days","Period days","Gross preview","Net preview","Review state"],
   ...payrollRows.map(row=>[row.employee,row.period,row.basic,row.allowances,row.deductions,row.paidDays,row.periodDays,row.gross,row.net,row.state])
  ]);
  setPayrollNotice("Payroll review register exported as CSV. This is not a bank instruction or payment file.");
 };

 if(!isFees&&module.code!=="EDU-020")return null;

 if(isFees)return <section className="panel domain-transaction-panel finance-operations">
  <header><div><span className="eyebrow">FEES & STUDENT FINANCE · LOCAL PREVIEW</span><h3>Fee plans, invoices & payment controls</h3><p>Prepare fee charges, allocate recorded payments, validate refunds and compare settlement references.</p></div></header>
  <div className="finance-summary-grid"><article><small>POSTED CHARGES</small><strong>{money(feeSummary.billed)}</strong></article><article><small>PAYMENT ALLOCATIONS</small><strong>{money(feeSummary.allocated)}</strong></article><article><small>REFUNDS</small><strong>{money(feeSummary.refunded)}</strong></article><article><small>OUTSTANDING</small><strong>{money(feeSummary.outstanding)}</strong></article></div>
  <div className="finance-two-column">
   <section><h4><Plus size={15}/> Create fee charge</h4><div className="domain-form-grid"><label>Student<select value={chargeStudent} onChange={event=>setChargeStudent(event.target.value)}>{students.map(student=><option key={student}>{student}</option>)}</select></label><label>Charge description<input value={chargeDescription} onChange={event=>setChargeDescription(event.target.value)}/></label><label>Amount (INR)<input type="number" min="0.01" step="0.01" value={chargeAmount} onChange={event=>setChargeAmount(event.target.value)}/></label></div><button type="button" className="domain-primary-action" onClick={addCharge}>Prepare invoice draft</button></section>
   <section><h4><FileCheck2 size={15}/> Allocate a payment</h4><div className="domain-form-grid"><label>Student<select value={paymentStudent} onChange={event=>{const nextStudent=event.target.value;setPaymentStudent(nextStudent);const firstInvoice=entries.find(entry=>entry.kind==="Charge"&&entry.student===nextStudent&&entry.state!=="Draft");if(firstInvoice)setPaymentInvoice(firstInvoice.reference);}}>{students.map(student=><option key={student}>{student}</option>)}</select></label><label>Invoice<select value={paymentInvoice} onChange={event=>setPaymentInvoice(event.target.value)}>{entries.filter(entry=>entry.kind==="Charge"&&entry.student===paymentStudent&&entry.state!=="Draft").map(entry=><option key={entry.id} value={entry.reference}>{entry.reference} · {entry.student}</option>)}</select></label><label>Allocation amount (INR)<input type="number" min="0.01" step="0.01" value={paymentAmount} onChange={event=>setPaymentAmount(event.target.value)}/></label></div><button type="button" className="domain-primary-action" onClick={addPayment}>Prepare allocation draft</button></section>
  </div>
  <div className="finance-two-column">
   <section><h4><RefreshCw size={15}/> Refund request</h4><div className="domain-form-grid"><label>Payment reference<select value={refundReference} onChange={event=>setRefundReference(event.target.value)}>{entries.filter(entry=>entry.kind==="Payment"&&entry.state!=="Draft").map(entry=><option key={entry.id} value={entry.reference}>{entry.reference} · {money(entry.amount)}</option>)}</select></label><label>Refund amount (INR)<input type="number" min="0.01" step="0.01" value={refundAmount} onChange={event=>setRefundAmount(event.target.value)}/></label></div><button type="button" className="domain-secondary-action" onClick={addRefund}>Prepare refund draft</button></section>
   <section><h4><CheckCircle2 size={15}/> Settlement reconciliation</h4><div className="domain-form-grid"><label>External reference<input value={settlementReference} onChange={event=>setSettlementReference(event.target.value)}/></label><label>External amount (INR)<input type="number" min="0.01" step="0.01" value={settlementAmount} onChange={event=>setSettlementAmount(event.target.value)}/></label></div><button type="button" className="domain-secondary-action" onClick={reconcilePayment}>Compare reference and amount</button></section>
  </div>
  <section className="finance-ledger"><h4>Fee transaction register</h4><div className="domain-domain-table"><table><thead><tr><th>Student</th><th>Type</th><th>Description</th><th>Amount</th><th>Reference</th><th>State</th><th>Action</th></tr></thead><tbody>{entries.map(entry=><tr key={entry.id}><td>{entry.student}</td><td>{entry.kind}</td><td>{entry.description}</td><td>{money(entry.amount)}</td><td>{entry.reference}</td><td>{entry.state}</td><td>{entry.state==="Draft"?<button type="button" onClick={()=>postEntry(entry.id)}>Review / post</button>:<span>—</span>}</td></tr>)}</tbody></table></div></section>
  <p className="domain-local-note">All students, invoices and entries are sample data held in this browser session. Fee-plan configuration, discounts, scholarships, tax policy, gateway capture, receipt issuance, refund settlement and official reconciliation require verified backend contracts and finance approval.</p>
  {feeNotice&&<p role="status">{feeNotice}</p>}
 </section>;

 return <section className="panel domain-transaction-panel finance-operations">
  <header><div><span className="eyebrow">PAYROLL · LOCAL PREVIEW</span><h3>Payroll calculation & review batch</h3><p>Prepare prorated salary estimates, check duplicate periods, review rows and export a payroll register.</p></div></header>
  <div className="finance-two-column payroll-input-panel">
   <section><h4>Payroll calculation inputs</h4><div className="domain-form-grid">
    <label>Employee ID<input value={pay.employee} onChange={event=>setPay(current=>({...current,employee:event.target.value}))}/></label>
    <label>Payroll period<input type="month" value={pay.period} onChange={event=>setPay(current=>({...current,period:event.target.value}))}/></label>
    <label>Basic pay (INR)<input type="number" min="0" step="0.01" value={pay.basic} onChange={event=>setPay(current=>({...current,basic:event.target.value}))}/></label>
    <label>Allowances (INR)<input type="number" min="0" step="0.01" value={pay.allowances} onChange={event=>setPay(current=>({...current,allowances:event.target.value}))}/></label>
    <label>Deductions (INR)<input type="number" min="0" step="0.01" value={pay.deductions} onChange={event=>setPay(current=>({...current,deductions:event.target.value}))}/></label>
    <label>Paid days<input type="number" min="0" step="1" value={pay.paidDays} onChange={event=>setPay(current=>({...current,paidDays:event.target.value}))}/></label>
    <label>Period days<input type="number" min="1" step="1" value={pay.periodDays} onChange={event=>setPay(current=>({...current,periodDays:event.target.value}))}/></label>
   </div><button type="button" className="domain-primary-action" disabled={!validPayroll} onClick={addPayrollDraft}>Add calculation to review batch</button></section>
   <section><h4>Current calculation</h4><div className="domain-pay-summary"><span>Prorated gross</span><strong>{validPayroll?money(calculation.gross):"Invalid inputs"}</strong><span>Prorated deductions</span><strong>{validPayroll?money(calculation.deductions):"—"}</strong><span>Estimated net</span><strong>{validPayroll?money(calculation.net):"—"}</strong></div>{!validPayroll&&<p className="domain-local-note" role="alert">Paid days cannot exceed the period. Check integer day counts, employee ID, payroll month and non-negative amounts.</p>}<p className="domain-local-note"><ShieldAlert size={14}/> This is arithmetic only; it does not calculate statutory PF, ESI, TDS, professional tax, gratuity, leave encashment, arrears, loans or benefits.</p></section>
  </div>
  <section className="finance-ledger"><div className="finance-table-heading"><h4>Payroll review register</h4><button type="button" className="domain-secondary-action" onClick={exportPayroll}><Download size={14}/> Export review CSV</button></div><div className="domain-domain-table"><table><thead><tr><th>Employee</th><th>Period</th><th>Gross preview</th><th>Deductions</th><th>Net preview</th><th>State</th><th>Action</th></tr></thead><tbody>{payrollRows.map(row=><tr key={row.id}><td>{row.employee}</td><td>{row.period}</td><td>{money(row.gross)}</td><td>{money(row.deductions)}</td><td>{money(row.net)}</td><td>{row.state}</td><td>{row.state==="Draft"?<button type="button" onClick={()=>markPayrollReviewed(row.id)}>Mark reviewed</button>:<span>—</span>}</td></tr>)}</tbody></table></div></section>
  <p className="domain-local-note">Payroll rows and review states are local sample data. Approved salary structures, statutory calculations, maker-checker controls, payslip generation, accounting posting and bank disbursement are not performed.</p>
  {payrollNotice&&<p role="status">{payrollNotice}</p>}
 </section>;
}
