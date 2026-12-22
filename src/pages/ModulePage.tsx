import {useMemo,useState} from "react";
import {ArrowUpRight,Download,Plus,Search,ShieldAlert,SlidersHorizontal,Pencil,Trash2,ChevronLeft,ChevronRight} from "lucide-react";
import {useLocation,useOutletContext} from "react-router-dom";
import {modules} from "../data/modules";
import {roleLabels} from "../domain/access";
import type {ShellContext} from "../components/layout/AppShell";
import {RecordCreateForm} from "../components/modules/RecordCreateForm";
import {ApprovalQueueDemo} from "../components/modules/ApprovalQueueDemo";
import {AuditTimeline} from "../components/modules/AuditTimeline";
import {ModuleWorkspacePanel} from "../components/modules/ModuleWorkspacePanel";
import {SectionHeading} from "../components/ui/SectionHeading";
import {Button} from "../components/ui/Button";
import {StatusBadge} from "../components/ui/StatusBadge";
type LocalRecord={id:string;values:Record<string,string>};
const PAGE_SIZE=10;
function csvCell(value:string){return '"'+String(value??"").replace(/"/g,'""')+'"'}
export default function ModulePage(){
 const location=useLocation();
 const{role,auditEvents,recordAudit}=useOutletContext<ShellContext>();
 const module=modules.find(item=>"/"+item.id===location.pathname);
 const[query,setQuery]=useState("");
 const[creating,setCreating]=useState(false);
 const[editing,setEditing]=useState<LocalRecord|null>(null);
 const[records,setRecords]=useState<LocalRecord[]>([]);
 const[page,setPage]=useState(0);
 const visible=useMemo(()=>records.filter(record=>Object.values(record.values).join(" ").toLowerCase().includes(query.trim().toLowerCase())),[records,query]);
 const pages=Math.max(1,Math.ceil(visible.length/PAGE_SIZE));
 const pageRecords=visible.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE);
 if(!module)return <div className="panel"><h2>Workspace route not found</h2><p>Choose a module from the navigation.</p></div>;
 if(!module.roles.includes(role))return <section className="panel access-denied"><ShieldAlert size={28}/><h2>Access is not available in this demo role</h2><p>{roleLabels[role]} does not have this workspace in the current UI role map. This is only a presentation-level check; enforce authorization on the server for every request.</p></section>;
 const saveRecord=(values:Record<string,string>)=>{
  if(editing){setRecords(current=>current.map(record=>record.id===editing.id?{...record,values}:record));recordAudit({actor:roleLabels[role],action:"Updated demo record",module:module.name,reference:editing.id});setEditing(null);}
  else{const id=crypto.randomUUID();setRecords(current=>[{id,values},...current]);recordAudit({actor:roleLabels[role],action:"Created demo record",module:module.name,reference:id});setCreating(false);}
 };
 const exportCsv=()=>{
  const headings=module.fields.map(field=>field.label);
  const rows=visible.map(record=>module.fields.map(field=>record.values[field.name]??""));
  const csv=[headings,...rows].map(row=>row.map(value=>csvCell(String(value))).join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  const anchor=document.createElement("a");anchor.href=url;anchor.download=module.code.toLowerCase()+"-demo-export.csv";anchor.click();URL.revokeObjectURL(url);
 };
 const removeRecord=(record:LocalRecord)=>{
  if(!window.confirm("Delete this demo record? This only affects the current browser session."))return;
  setRecords(current=>current.filter(item=>item.id!==record.id));
  recordAudit({actor:roleLabels[role],action:"Deleted demo record",module:module.name,reference:record.id});
 };
 return <div className="module-page">
  <div className="page-toolbar"><div><span className="eyebrow">{module.code} · {module.group.toUpperCase()}</span><p className="muted">Northstar Academy · North Campus</p></div><Button variant="secondary"><SlidersHorizontal size={15}/> View settings</Button></div>
  <SectionHeading title={module.name} subtitle={module.description} action={<Button onClick={()=>setCreating(true)}><Plus size={15}/> Create record</Button>}/>
  <div className="module-stat-grid"><div className="panel"><small>VISIBLE RECORDS</small><strong>{visible.length}</strong><span>in this demo session</span></div><div className="panel"><small>MODULE FIELDS</small><strong>{module.fields.length}</strong><span>configured data fields</span></div><div className="panel"><small>RECORDS CREATED</small><strong>{records.length}</strong><span>local, non-persistent</span></div></div>
  <ModuleWorkspacePanel module={module} onCreate={()=>setCreating(true)}/>
  <div className="panel data-panel">
   <div className="data-toolbar"><div className="data-search"><Search size={16}/><input aria-label={"Search "+module.name} placeholder={"Search "+module.name.toLowerCase()+"..."} value={query} onChange={event=>{setQuery(event.target.value);setPage(0)}}/></div><span className="data-count">{visible.length} local records</span><Button variant="secondary" onClick={exportCsv} disabled={visible.length===0}><Download size={14}/> Export CSV</Button></div>
   <div className="table-scroll"><table><thead><tr>{module.fields.map(field=><th key={field.name}>{field.label}</th>)}<th>Actions</th></tr></thead><tbody>{pageRecords.map(record=><tr key={record.id}>{module.fields.map(field=><td key={field.name}>{field.name.toLowerCase().includes("status")?<StatusBadge tone={record.values[field.name]==="Approved"||record.values[field.name]==="Active"||record.values[field.name]==="Present"?"success":"info"}>{record.values[field.name]||"Draft"}</StatusBadge>:record.values[field.name]||"—"}</td>)}<td><div className="row-actions"><button className="row-action" aria-label={"Edit record "+record.id} title="Edit" onClick={()=>setEditing(record)}><Pencil size={14}/></button><button className="row-action danger" aria-label={"Delete record "+record.id} title="Delete" onClick={()=>removeRecord(record)}><Trash2 size={14}/></button><button className="row-action" aria-label={"View record "+record.id} title="View record" onClick={()=>setEditing(record)}><ArrowUpRight size={14}/></button></div></td></tr>)}{pageRecords.length===0&&<tr><td colSpan={module.fields.length+1} className="empty-cell">{query?"No records match your search.":"No records yet. Create a record to explore this module's form and table experience."}</td></tr>}</tbody></table></div>
   <div className="table-footer"><span>Local demo session only · {module.code}</span><div className="table-pagination"><span>Page {page+1} of {pages}</span><button aria-label="Previous page" disabled={page===0} onClick={()=>setPage(value=>Math.max(0,value-1))}><ChevronLeft size={15}/></button><button aria-label="Next page" disabled={page+1>=pages} onClick={()=>setPage(value=>Math.min(pages-1,value+1))}><ChevronRight size={15}/></button></div></div>
  </div>
  {module.code==="EDU-025"&&<ApprovalQueueDemo onDecision={(request,decision,reason)=>recordAudit({actor:roleLabels[role],action:decision+" demo approval: "+reason,module:"Approval & Workflow Engine",reference:request.id})}/>}
  {module.code==="EDU-036"&&<AuditTimeline events={auditEvents}/>}
  <div className="module-guidance panel"><span className="eyebrow">IMPLEMENTATION CONTRACT</span><p>Records, edits, deletes and exports on this screen are browser-session demonstrations. Production acceptance requires the verified domain API, server-side authorization, tenant and branch scoping, concurrency handling, audit evidence, and integration and accessibility tests.</p></div>
  {(creating||editing)&&<RecordCreateForm module={module} initialValues={editing?.values} mode={editing?"edit":"create"} onClose={()=>{setCreating(false);setEditing(null)}} onCreate={saveRecord}/>}
 </div>;
}