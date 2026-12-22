import {useMemo,useState} from "react";
import {Activity,ArrowLeft,ArrowRight,CheckCircle2,ClipboardCheck,Download,FileText,GitBranch,Play,ShieldCheck,Workflow} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {moduleRequirementCoverage} from "../../data/requirementCoverage";

type Props={module:EducationModule;onCreate:()=>void;recordCount:number};
type Tab="screens"|"actions"|"validations"|"workflow"|"reports";
const tabs:Array<{id:Tab;label:string;icon:typeof FileText}>=[
 {id:"screens",label:"Screens",icon:FileText},
 {id:"actions",label:"Actions",icon:Activity},
 {id:"validations",label:"Validations",icon:ClipboardCheck},
 {id:"workflow",label:"Workflow",icon:Workflow},
 {id:"reports",label:"Reports",icon:GitBranch}
];
export function ModuleOperationsConsole({module,onCreate,recordCount}:Props){
 const spec=moduleRequirementCoverage[module.code];
 const [tab,setTab]=useState<Tab>("screens");
 const [selectedScreen,setSelectedScreen]=useState(0);
 const [completed,setCompleted]=useState<string[]>([]);
 const [stage,setStage]=useState(0);
 const [checked,setChecked]=useState(false);
 const [lastReport,setLastReport]=useState("");
 const [showAll,setShowAll]=useState(false);
 const currentItems=useMemo(()=>spec?.[tab]??[],[spec,tab]);
 if(!spec)return null;
 const toggle=(item:string)=>setCompleted(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item]);
 const downloadReport=(name:string)=>{
  const rows=[["module","module_code","report","generated_at","local_demo_records"],[module.name,module.code,name,new Date().toISOString(),String(recordCount)]];
  const csv=rows.map(row=>row.map(value=>'"'+value.replace(/"/g,'""')+'"').join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  const anchor=document.createElement("a");anchor.href=url;anchor.download=module.code.toLowerCase()+"-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".csv";anchor.click();URL.revokeObjectURL(url);setLastReport(name);
 };
 const nextStage=()=>setStage(value=>Math.min(value+1,spec.workflow.length-1));
 const previousStage=()=>setStage(value=>Math.max(0,value-1));
 return <section className="panel module-operations" aria-label={module.name+" operational workspace"}>
  <div className="module-operations-heading"><div><span className="eyebrow">OPERATIONAL WORKSPACE</span><h3>Work areas & controls</h3><p>Use the module work areas below to inspect the SRS scope and exercise available UI interactions. Changes are local demo state only.</p></div><span className="module-demo-tag"><ShieldCheck size={13}/> UI demo</span></div>
  <div className="module-operations-tabs" role="tablist" aria-label="Module work areas">
   {tabs.map(item=>{const Icon=item.icon;return <button type="button" role="tab" aria-selected={tab===item.id} className={tab===item.id?"active":""} key={item.id} onClick={()=>setTab(item.id)}><Icon size={14}/>{item.label}</button>})}
  </div>
  <div className="module-operations-body">
   {tab==="screens"&&<div className="module-screen-browser"><div className="module-screen-list">{spec.screens.map((item,index)=><button type="button" className={selectedScreen===index?"selected":""} key={item} onClick={()=>setSelectedScreen(index)}><span>{String(index+1).padStart(2,"0")}</span>{item}<ArrowRight size={13}/></button>)}</div><article className="module-screen-detail"><span className="eyebrow">WORK AREA {String(selectedScreen+1).padStart(2,"0")}</span><h4>{spec.screens[selectedScreen]}</h4><p>This area belongs to the {module.name} functional scope. Use the module's configured record form and the related actions, validation and workflow controls in this workspace.</p><button className="module-console-primary" type="button" onClick={onCreate}>Open create form <ArrowRight size={14}/></button></article></div>}
   {tab==="actions"&&<div className="module-action-list"><div className="module-console-intro"><strong>Operational action checklist</strong><span>{completed.filter(item=>spec.actions.includes(item)).length} / {spec.actions.length} reviewed</span></div>{spec.actions.map((item,index)=><label className="module-action-row" key={item}><input type="checkbox" checked={completed.includes(item)} onChange={()=>toggle(item)}/><span className="module-action-number">{String(index+1).padStart(2,"0")}</span><span>{item}</span><small>{completed.includes(item)?"Reviewed":"Pending"}</small></label>)}<p className="module-console-footnote">Checklist state is held in this page session; it does not execute a server command or complete a real business transaction.</p></div>}
   {tab==="validations"&&<div className="module-validation-list"><div className="module-console-intro"><strong>Business validation catalogue</strong><span>{spec.validations.length} rules</span></div>{spec.validations.map((item,index)=><div className="module-validation-row" key={item}><span>{String(index+1).padStart(2,"0")}</span><div><strong>{item}</strong><small>Required UI feedback and authoritative server validation</small></div><CheckCircle2 size={15}/></div>)}<div className="module-validation-callout"><ShieldCheck size={17}/><p>These rules are mapped from the SRS scope. Runtime validation must be implemented with the relevant field schema and enforced again by the backend.</p></div></div>}
   {tab==="workflow"&&<div className="module-workflow-console"><div className="module-console-intro"><strong>{module.name} lifecycle</strong><span>Demo stage {stage+1} of {spec.workflow.length}</span></div><div className="module-stage-track">{spec.workflow.map((item,index)=><button type="button" key={item} className={index===stage?"current":index<stage?"passed":""} onClick={()=>setStage(index)}><span>{index<stage?<CheckCircle2 size={13}/>:index+1}</span><small>{item}</small></button>)}</div><article className="module-stage-detail"><span className="eyebrow">CURRENT DEMO STAGE</span><h4>{spec.workflow[stage]}</h4><p>Review the applicable business rules and required approvals before moving to the next lifecycle stage. This preview does not approve or persist a real transaction.</p><div><button type="button" className="module-console-secondary" onClick={previousStage} disabled={stage===0}><ArrowLeft size={13}/> Previous</button><button type="button" className="module-console-primary" onClick={nextStage} disabled={stage===spec.workflow.length-1}>Next stage <ArrowRight size={13}/></button></div></article></div>}
   {tab==="reports"&&<div className="module-report-list"><div className="module-console-intro"><strong>Report catalogue</strong><span>{spec.reports.length} report definitions</span></div>{spec.reports.map((item,index)=><article className="module-report-row" key={item}><div className="module-report-icon"><FileText size={16}/></div><div><strong>{item}</strong><small>CSV preview metadata · local demo scope</small></div><button type="button" onClick={()=>downloadReport(item)}><Download size={13}/> Export</button></article>)}{lastReport&&<p className="module-report-feedback" role="status">Generated demo export: {lastReport}</p>}<p className="module-console-footnote">Exports contain module/report metadata and the local demo record count only. Live report data, privacy filtering, approval and audit logging require backend integration.</p></div>}
  </div>
  <div className="module-operations-footer"><span><Play size={12}/> {recordCount} local demo records available</span><button type="button" onClick={()=>{setTab("screens");setSelectedScreen(0);setStage(0);setCompleted([]);setLastReport("");}}>Reset workspace preview</button></div>
 </section>;
}
