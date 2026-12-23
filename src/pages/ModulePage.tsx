import {lazy,Suspense,useEffect,useMemo,useState,type KeyboardEvent} from "react";
import {ArrowDown,ArrowUp,ArrowUpRight,Download,Plus,Search,ShieldAlert,SlidersHorizontal,Pencil,Trash2,ChevronLeft,ChevronRight,X} from "lucide-react";
import {useLocation,useOutletContext} from "react-router-dom";
import {modules} from "../data/modules";
import {roleLabels} from "../domain/access";
import type {ShellContext} from "../components/layout/AppShell";

import {SectionHeading} from "../components/ui/SectionHeading";
import {Button} from "../components/ui/Button";
import {StatusBadge} from "../components/ui/StatusBadge";
import {downloadCsv} from "../lib/csv";
import {moduleHasWorkbench} from "../data/moduleWorkbenchRegistry";
type LocalRecord={id:string;values:Record<string,string>};

const RecordCreateForm=lazy(()=>import("../components/modules/RecordCreateForm").then(module=>({default:module.RecordCreateForm})));
const RecordDetailPanel=lazy(()=>import("../components/modules/RecordDetailPanel").then(module=>({default:module.RecordDetailPanel})));
const ApprovalQueueDemo=lazy(()=>import("../components/modules/ApprovalQueueDemo").then(module=>({default:module.ApprovalQueueDemo})));
const AuditTimeline=lazy(()=>import("../components/modules/AuditTimeline").then(module=>({default:module.AuditTimeline})));
const ModuleWorkspacePanel=lazy(()=>import("../components/modules/ModuleWorkspacePanel").then(module=>({default:module.ModuleWorkspacePanel})));
const DomainWorkflowWorkbench=lazy(()=>import("../components/modules/DomainWorkflowWorkbench").then(module=>({default:module.DomainWorkflowWorkbench})));
const ModuleRequirementAuditPanel=lazy(()=>import("../components/modules/ModuleRequirementAuditPanel").then(module=>({default:module.ModuleRequirementAuditPanel})));
const ModuleOperationsConsole=lazy(()=>import("../components/modules/ModuleOperationsConsole").then(module=>({default:module.ModuleOperationsConsole})));
const AcademicFinanceWorkbench=lazy(()=>import("../components/modules/AcademicFinanceWorkbench").then(module=>({default:module.AcademicFinanceWorkbench})));
const FinanceOperationsWorkbench=lazy(()=>import("../components/modules/FinanceOperationsWorkbench").then(module=>({default:module.FinanceOperationsWorkbench})));
const GovernanceReportingWorkbench=lazy(()=>import("../components/modules/GovernanceReportingWorkbench").then(module=>({default:module.GovernanceReportingWorkbench})));
const AdmissionsLifecycleWorkbench=lazy(()=>import("../components/modules/AdmissionsLifecycleWorkbench").then(module=>({default:module.AdmissionsLifecycleWorkbench})));
const AdmissionsStudentLifecycleWorkbench=lazy(()=>import("../components/modules/AdmissionsStudentLifecycleWorkbench").then(module=>({default:module.AdmissionsStudentLifecycleWorkbench})));
const AttendanceAssessmentWorkbench=lazy(()=>import("../components/modules/AttendanceAssessmentWorkbench").then(module=>({default:module.AttendanceAssessmentWorkbench})));
const LearningOperationsWorkbench=lazy(()=>import("../components/modules/LearningOperationsWorkbench").then(module=>({default:module.LearningOperationsWorkbench})));
const EngagementGovernanceWorkbench=lazy(()=>import("../components/modules/EngagementGovernanceWorkbench").then(module=>({default:module.EngagementGovernanceWorkbench})));
const AcademicCommunityWorkbench=lazy(()=>import("../components/modules/AcademicCommunityWorkbench").then(module=>({default:module.AcademicCommunityWorkbench})));
const OperationsInsightsWorkbench=lazy(()=>import("../components/modules/OperationsInsightsWorkbench").then(module=>({default:module.OperationsInsightsWorkbench})));
const PerformanceComplianceWorkbench=lazy(()=>import("../components/modules/PerformanceComplianceWorkbench").then(module=>({default:module.PerformanceComplianceWorkbench})));
const VisitsEngagementSupportWorkbench=lazy(()=>import("../components/modules/VisitsEngagementSupportWorkbench").then(module=>({default:module.VisitsEngagementSupportWorkbench})));
const InstitutionIdentityWorkbench=lazy(()=>import("../components/modules/InstitutionIdentityWorkbench").then(module=>({default:module.InstitutionIdentityWorkbench})));
const OperationsControlWorkbench=lazy(()=>import("../components/modules/OperationsControlWorkbench").then(module=>({default:module.OperationsControlWorkbench})));

function ModuleChunkFallback({label="Loading workspace tools"}:{label?:string}){
 return <div className="panel" role="status" aria-live="polite" aria-busy="true">{label}…</div>;
}
const PAGE_SIZE=10;
const moduleSections=[
 {id:"overview",label:"Overview"},
 {id:"workflows",label:"Workflows"},
 {id:"actions",label:"Actions & reports"},
 {id:"records",label:"Records"},
 {id:"requirements",label:"Requirements"}
] as const;
type ModuleSection=typeof moduleSections[number]["id"];
export default function ModulePage(){
 const location=useLocation();
 const{role,auditEvents,recordAudit}=useOutletContext<ShellContext>();
 const module=modules.find(item=>"/"+item.id===location.pathname);
 const[query,setQuery]=useState("");
 const[statusFilter,setStatusFilter]=useState("all");
 const[sortBy,setSortBy]=useState("");
 const[sortDirection,setSortDirection]=useState<"asc"|"desc">("asc");
 const[creating,setCreating]=useState(false);
 const[editing,setEditing]=useState<LocalRecord|null>(null);
 const[viewing,setViewing]=useState<LocalRecord|null>(null);
 const[records,setRecords]=useState<LocalRecord[]>([]);
 const[page,setPage]=useState(0);
 const[settingsOpen,setSettingsOpen]=useState(false);
 const[hiddenFields,setHiddenFields]=useState<string[]>([]);
 const[activeSection,setActiveSection]=useState<ModuleSection>("overview");
 const[visitedSections,setVisitedSections]=useState<Set<ModuleSection>>(()=>new Set(["overview"]));
 useEffect(()=>{
  setActiveSection("overview");
  setVisitedSections(new Set(["overview"]));
  setQuery("");
  setStatusFilter("all");
  setSortBy("");
  setSortDirection("asc");
  setPage(0);
  setSettingsOpen(false);
  setHiddenFields([]);
  setRecords([]);
 },[location.pathname]);
 const openSection=(section:ModuleSection)=>{
  setActiveSection(section);
  setVisitedSections(current=>current.has(section)?current:new Set(current).add(section));
 };
 const displayFields=module?.fields.filter(field=>!hiddenFields.includes(field.name))??[];
 const statusField=module?.fields.find(field=>/status|state|stage/i.test(field.name));
 const filterOptions=statusField?[...new Set(records.map(record=>record.values[statusField.name]).filter(Boolean))]:[];
 const visible=useMemo(()=>{
  if(!module)return [];
  const filtered=records.filter(record=>{
   const matchesQuery=Object.values(record.values).join(" ").toLowerCase().includes(query.trim().toLowerCase());
   const matchesStatus=!statusField||statusFilter==="all"||record.values[statusField.name]===statusFilter;
   return matchesQuery&&matchesStatus;
  });
  if(!sortBy)return filtered;
  return [...filtered].sort((a,b)=>{
   const left=a.values[sortBy]??"",right=b.values[sortBy]??"";
   const numeric=left!==""&&right!==""&&!Number.isNaN(Number(left))&&!Number.isNaN(Number(right));
   const compared=numeric?Number(left)-Number(right):left.localeCompare(right,undefined,{numeric:true,sensitivity:"base"});
   return sortDirection==="asc"?compared:-compared;
  });
 },[module,records,query,statusFilter,statusField,sortBy,sortDirection]);
 const pages=Math.max(1,Math.ceil(visible.length/PAGE_SIZE));
 const pageRecords=visible.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE);
 const handleSectionKeyDown=(event:KeyboardEvent<HTMLElement>)=>{
  const currentIndex=moduleSections.findIndex(item=>item.id===activeSection);
  let nextIndex=currentIndex;
  if(event.key==="ArrowRight")nextIndex=(currentIndex+1)%moduleSections.length;
  else if(event.key==="ArrowLeft")nextIndex=(currentIndex-1+moduleSections.length)%moduleSections.length;
  else if(event.key==="Home")nextIndex=0;
  else if(event.key==="End")nextIndex=moduleSections.length-1;
  else return;
  event.preventDefault();
  const next=moduleSections[nextIndex];
  if(!next)return;
  openSection(next.id);
  window.requestAnimationFrame(()=>document.getElementById("module-section-tab-"+next.id)?.focus());
 };
 if(!module)return <div className="panel"><h2>Workspace route not found</h2><p>Choose a module from the navigation.</p></div>;
 if(!module.roles.includes(role))return <section className="panel access-denied"><ShieldAlert size={28}/><h2>Access is not available in this demo role</h2><p>{roleLabels[role]} does not have this workspace in the current UI role map. This is only a presentation-level check; enforce authorization on the server for every request.</p></section>;
 const saveRecord=(values:Record<string,string>)=>{
  if(editing){setRecords(current=>current.map(record=>record.id===editing.id?{...record,values}:record));recordAudit({actor:roleLabels[role],action:"Updated demo record",module:module.name,reference:editing.id});}
  else{const id=crypto.randomUUID();setRecords(current=>[{id,values},...current]);recordAudit({actor:roleLabels[role],action:"Created demo record",module:module.name,reference:id});}
  setPage(0);
 };
 const exportCsv=()=>{
  const headings=module.fields.map(field=>field.label);
  const rows=visible.map(record=>module.fields.map(field=>record.values[field.name]??""));
  downloadCsv(module.code.toLowerCase()+"-demo-export.csv",[headings,...rows]);
 };
 const removeRecord=(record:LocalRecord)=>{
  if(!window.confirm("Delete this demo record? This only affects the current browser session."))return;
  setRecords(current=>current.filter(item=>item.id!==record.id));
  recordAudit({actor:roleLabels[role],action:"Deleted demo record",module:module.name,reference:record.id});
 };
 const toggleSort=(field:string)=>{if(sortBy===field)setSortDirection(current=>current==="asc"?"desc":"asc");else{setSortBy(field);setSortDirection("asc");}setPage(0);};
 return <div className="module-page">
  <div className="page-toolbar"><div><span className="eyebrow">{module.code} · {module.group.toUpperCase()}</span><p className="muted">Northstar Academy · North Campus</p></div><Button variant="secondary" onClick={()=>{openSection("records");setSettingsOpen(value=>!value);}}><SlidersHorizontal size={15}/> View settings</Button></div>
  <SectionHeading title={module.name} subtitle={module.description} action={<Button onClick={()=>setCreating(true)}><Plus size={15}/> Create record</Button>}/>
  <div className="module-stat-grid"><div className="panel"><small>VISIBLE RECORDS</small><strong>{visible.length}</strong><span>in this demo session</span></div><div className="panel"><small>MODULE FIELDS</small><strong>{module.fields.length}</strong><span>configured data fields</span></div><div className="panel"><small>RECORDS CREATED</small><strong>{records.length}</strong><span>local, non-persistent</span></div></div>
  <nav className="module-section-tabs" role="tablist" aria-label={module.name+" sections"} onKeyDown={handleSectionKeyDown}>
   {moduleSections.map(item=><button key={item.id} id={"module-section-tab-"+item.id} type="button" role="tab" aria-selected={activeSection===item.id} aria-controls={"module-section-panel-"+item.id} tabIndex={activeSection===item.id?0:-1} className={activeSection===item.id?"active":""} onClick={()=>openSection(item.id)}>{item.label}</button>)}
  </nav>
   <section hidden={activeSection!=="overview"} id="module-section-panel-overview" className="module-section-panel" role="tabpanel" aria-labelledby="module-section-tab-overview" tabIndex={0}>
    {visitedSections.has("overview")&&<Suspense fallback={<ModuleChunkFallback label="Loading overview"/>}>
     <ModuleWorkspacePanel module={module} onCreate={()=>setCreating(true)}/>
    </Suspense>}
   </section>
   <section hidden={activeSection!=="workflows"} id="module-section-panel-workflows" className="module-section-panel" role="tabpanel" aria-labelledby="module-section-tab-workflows" tabIndex={0}>
    {visitedSections.has("workflows")&&<Suspense fallback={<ModuleChunkFallback label="Loading workflow tools"/>}>
     <DomainWorkflowWorkbench module={module} onCreate={()=>setCreating(true)}/>
     {moduleHasWorkbench(module.code,"institution-identity")&&<InstitutionIdentityWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"academic-finance")&&<AcademicFinanceWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"finance-operations")&&<FinanceOperationsWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"admissions")&&<AdmissionsLifecycleWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"admissions-lifecycle")&&<AdmissionsStudentLifecycleWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"attendance-assessment")&&<AttendanceAssessmentWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"learning-operations")&&<LearningOperationsWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"engagement-governance")&&<EngagementGovernanceWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"academic-community")&&<AcademicCommunityWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"operations-insights")&&<OperationsInsightsWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"performance-compliance")&&<PerformanceComplianceWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"visits-engagement-support")&&<VisitsEngagementSupportWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"governance-reporting")&&<GovernanceReportingWorkbench module={module}/>}
     {moduleHasWorkbench(module.code,"operations-control")&&<OperationsControlWorkbench module={module}/>}
     {module.code==="EDU-025"&&<ApprovalQueueDemo onDecision={(request,decision,reason)=>recordAudit({actor:roleLabels[role],action:decision+" demo approval: "+reason,module:"Approval & Workflow Engine",reference:request.id})}/>}
     {module.code==="EDU-036"&&<AuditTimeline events={auditEvents}/>}
    </Suspense>}
   </section>
   <section hidden={activeSection!=="actions"} id="module-section-panel-actions" className="module-section-panel" role="tabpanel" aria-labelledby="module-section-tab-actions" tabIndex={0}>
    {visitedSections.has("actions")&&<Suspense fallback={<ModuleChunkFallback label="Loading module actions"/>}>
     <ModuleOperationsConsole module={module} recordCount={records.length} records={visible.map(record=>record.values)} onCreate={()=>setCreating(true)}/>
    </Suspense>}
   </section>
   <section hidden={activeSection!=="records"} id="module-section-panel-records" className="module-section-panel" role="tabpanel" aria-labelledby="module-section-tab-records" tabIndex={0}>
   <div className="module-records-heading"><div><span className="eyebrow">RECORD REGISTER · {module.code}</span><h3>{module.name} records</h3><p>Search, filter, sort, review and maintain local demo records for this module.</p></div><span className="module-record-count">{visible.length} visible</span></div>
  {settingsOpen&&<section className="panel table-settings"><div><div><span className="eyebrow">TABLE PREFERENCES</span><h3>Visible columns</h3><p>Choose which fields appear in this table. Export includes all fields.</p></div><button className="icon-button" onClick={()=>setSettingsOpen(false)} aria-label="Close table settings"><X size={17}/></button></div><div className="column-options">{module.fields.map(field=><label key={field.name}><input type="checkbox" checked={!hiddenFields.includes(field.name)} onChange={event=>setHiddenFields(current=>event.target.checked?current.filter(name=>name!==field.name):[...current,field.name])}/>{field.label}</label>)}</div><button className="text-link" onClick={()=>setHiddenFields([])}>Restore all columns</button></section>}
  <div className="panel data-panel">
   <div className="data-toolbar"><div className="data-search"><Search size={16}/><input aria-label={"Search "+module.name} placeholder={"Search "+module.name.toLowerCase()+"..."} value={query} onChange={event=>{setQuery(event.target.value);setPage(0)}}/></div>{statusField&&<select className="table-filter" aria-label={"Filter by "+statusField.label} value={statusFilter} onChange={event=>{setStatusFilter(event.target.value);setPage(0)}}><option value="all">All {statusField.label.toLowerCase()}s</option>{filterOptions.map(option=><option key={option} value={option}>{option}</option>)}</select>}<span className="data-count" aria-live="polite">{visible.length} local records</span><Button variant="secondary" onClick={exportCsv} disabled={visible.length===0}><Download size={14}/> Export CSV</Button></div>
   <div className="table-scroll"><table><caption className="sr-only">{module.name} records in the current browser demo session</caption><thead><tr>{displayFields.map(field=><th scope="col" aria-sort={sortBy===field.name?(sortDirection==="asc"?"ascending":"descending"):"none"} key={field.name}><button type="button" className="sort-heading" aria-label={"Sort by "+field.label+(sortBy===field.name?(sortDirection==="asc"?", descending":", ascending"):"")} onClick={()=>toggleSort(field.name)}>{field.label}{sortBy===field.name&&(sortDirection==="asc"?<ArrowUp size={12}/>:<ArrowDown size={12}/>)}</button></th>)}<th scope="col">Actions</th></tr></thead><tbody>{pageRecords.map(record=><tr key={record.id}>{displayFields.map(field=><td key={field.name}>{/status|state|stage/i.test(field.name)?<StatusBadge tone={record.values[field.name]==="Approved"||record.values[field.name]==="Active"||record.values[field.name]==="Present"||record.values[field.name]==="Published"?"success":record.values[field.name]==="Rejected"||record.values[field.name]==="Failed"?"danger":"info"}>{record.values[field.name]||"Draft"}</StatusBadge>:record.values[field.name]||"—"}</td>)}<td><div className="row-actions"><button className="row-action" aria-label={"Edit record "+record.id} title="Edit" onClick={()=>setEditing(record)}><Pencil size={14}/></button><button className="row-action danger" aria-label={"Delete record "+record.id} title="Delete" onClick={()=>removeRecord(record)}><Trash2 size={14}/></button><button className="row-action" aria-label={"View record "+record.id} title="View record" onClick={()=>setViewing(record)}><ArrowUpRight size={14}/></button></div></td></tr>)}{pageRecords.length===0&&<tr><td colSpan={displayFields.length+1} className="empty-cell">{query||statusFilter!=="all"?"No records match the current filters.":"No records yet. Create a record to explore this module's form and table experience."}</td></tr>}</tbody></table></div>
   <div className="table-footer"><span>Local demo session only · {module.code}</span><div className="table-pagination"><span>Page {page+1} of {pages}</span><button type="button" aria-label="Previous page" disabled={page===0} onClick={()=>setPage(value=>Math.max(0,value-1))}><ChevronLeft size={15}/></button><button type="button" aria-label="Next page" disabled={page+1>=pages} onClick={()=>setPage(value=>Math.min(pages-1,value+1))}><ChevronRight size={15}/></button></div></div>
  </div>
  <div className="module-guidance panel"><span className="eyebrow">IMPLEMENTATION CONTRACT</span><p>Records, edits, deletes and exports on this screen are browser-session demonstrations. Production acceptance requires the verified domain API, server-side authorization, tenant and branch scoping, concurrency handling, audit evidence, and integration and accessibility tests.</p></div>
  </section>
   <section hidden={activeSection!=="requirements"} id="module-section-panel-requirements" className="module-section-panel" role="tabpanel" aria-labelledby="module-section-tab-requirements" tabIndex={0}>
    {visitedSections.has("requirements")&&<Suspense fallback={<ModuleChunkFallback label="Loading requirements"/>}>
     <ModuleRequirementAuditPanel module={module}/>
    </Suspense>}
   </section>
   {viewing&&<Suspense fallback={<ModuleChunkFallback label="Loading record details"/>}>
   <RecordDetailPanel module={module} record={viewing} onClose={()=>setViewing(null)} onEdit={()=>{setEditing(viewing);setViewing(null)}}/>
  </Suspense>}
  {(creating||editing)&&<Suspense fallback={<ModuleChunkFallback label="Loading record form"/>}>
   <RecordCreateForm module={module} initialValues={editing?.values} mode={editing?"edit":"create"} onClose={()=>{setCreating(false);setEditing(null)}} onCreate={saveRecord}/>
  </Suspense>}
 </div>;
}