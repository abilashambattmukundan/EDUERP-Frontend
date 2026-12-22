import {useMemo,useState} from "react";
import type {FormEvent} from "react";
import {Activity,ArrowLeft,ArrowRight,CheckCircle2,ClipboardCheck,Download,FileText,GitBranch,Play,Plus,Save,ShieldCheck,Workflow} from "lucide-react";
import type {EducationModule,ModuleField} from "../../data/modules";
import {AsyncState} from "../ui/AsyncState";
import {moduleRequirementCoverage} from "../../data/requirementCoverage";

type Props={module:EducationModule;onCreate:()=>void;recordCount:number;records:Array<Record<string,string>>};
type Tab="screens"|"actions"|"validations"|"workflow"|"reports";
type WorkItem={id:string;action:string;values:Record<string,string>;status:"Draft"|"In progress"|"Completed"};
const tabs:Array<{id:Tab;label:string;icon:typeof FileText}>=[
 {id:"screens",label:"Screens",icon:FileText},
 {id:"actions",label:"Actions",icon:Activity},
 {id:"validations",label:"Validations",icon:ClipboardCheck},
 {id:"workflow",label:"Workflow",icon:Workflow},
 {id:"reports",label:"Reports",icon:GitBranch}
];
function matchingFields(fields:ModuleField[],phrase:string,fallbackIndex:number){
 const tokens=phrase.toLowerCase().split(/[^a-z0-9]+/).filter(token=>token.length>3);
 const ranked=fields.map((field,index)=>({field,index,score:tokens.reduce((score,token)=>score+((field.name+" "+field.label).toLowerCase().includes(token)?1:0),0)})).sort((a,b)=>b.score-a.score||a.index-b.index);
 const matched=ranked.filter(item=>item.score>0).slice(0,4).map(item=>item.field);
 const required=fields.filter(field=>field.required);
 const chosen=[...matched,...required,...ranked.map(item=>item.field)];
 return chosen.filter((field,index)=>chosen.findIndex(candidate=>candidate.name===field.name)===index).slice(0,4);
}
export function ModuleOperationsConsole({module,onCreate,recordCount,records}:Props){
 const spec=moduleRequirementCoverage[module.code];
 const [tab,setTab]=useState<Tab>("screens");
 const [selectedScreen,setSelectedScreen]=useState(0);
 const [completed,setCompleted]=useState<string[]>([]);
 const [stage,setStage]=useState(0);
 const [lastReport,setLastReport]=useState("");
 const [lastReportCount,setLastReportCount]=useState(0);
 const [activeAction,setActiveAction]=useState<number|null>(null);
 const [actionValues,setActionValues]=useState<Record<string,string>>({});
 const [workItems,setWorkItems]=useState<WorkItem[]>([]);
 const [formMessage,setFormMessage]=useState("");
 const activeFields=useMemo(()=>activeAction===null?[]:matchingFields(module.fields,spec.actions[activeAction],activeAction),[module.fields,activeAction]);
 if(!spec)return null;
 const toggle=(item:string)=>setCompleted(current=>current.includes(item)?current.filter(x=>x!==item):[...current,item]);
 const downloadReport=(name:string)=>{
  const rows=[
   ["module", "module_code", "report", "generated_at", "data_scope", "record_count"],
   [module.name, module.code, name, new Date().toISOString(), "Visible local demo records only", String(records.length)],
   [],
   module.fields.map(field=>field.label),
   ...records.map(record=>module.fields.map(field=>record[field.name]??""))
  ];
  const csv=rows.map(row=>row.map(value=>'"'+String(value??"").replace(/"/g,'""')+'"').join(",")).join("\\r\\n");
  const url=URL.createObjectURL(new Blob(["\\uFEFF",csv],{type:"text/csv;charset=utf-8"}));
  const anchor=document.createElement("a");anchor.href=url;anchor.download=module.code.toLowerCase()+"-"+name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".csv";anchor.click();URL.revokeObjectURL(url);
  setLastReport(name);setLastReportCount(records.length);
 };
 const nextStage=()=>setStage(value=>Math.min(value+1,spec.workflow.length-1));
 const previousStage=()=>setStage(value=>Math.max(0,value-1));
 const openAction=(index:number)=>{setActiveAction(index);setActionValues({});setFormMessage("");};
 const saveAction=(event:FormEvent<HTMLFormElement>)=>{
  event.preventDefault();
  if(activeAction===null)return;
  const invalid=activeFields.find(field=>{
   const value=actionValues[field.name]?.trim()??"";
   if(field.required&&!value)return field.label+" is required.";
   if(!value)return "";
   if(field.type==="number"&&(!Number.isFinite(Number(value))||Number(value)<0))return field.label+" must be a non-negative number.";
   if(field.type==="email"&&!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value))return field.label+" must be a valid email address.";
   if(field.type==="date"&&Number.isNaN(Date.parse(value)))return field.label+" must be a valid date.";
   return "";
  });
  if(invalid){setFormMessage(typeof invalid==="string"?invalid:"Review the action fields.");return;}
  setWorkItems(current=>[{id:crypto.randomUUID(),action:spec.actions[activeAction],values:actionValues,status:"Draft"},...current]);
  setCompleted(current=>current.includes(spec.actions[activeAction])?current:[...current,spec.actions[activeAction]]);
  setActiveAction(null);setFormMessage("Planning item added to this browser session.");
 };
 const updateWorkItem=(id:string,status:WorkItem["status"])=>setWorkItems(current=>current.map(item=>item.id===id?{...item,status}:item));
 return <section className="panel module-operations" aria-label={module.name+" operational workspace"}>
  <div className="module-operations-heading"><div><span className="eyebrow">OPERATIONAL WORKSPACE · {module.code}</span><h3>{module.name} work areas & controls</h3><p>Module-specific screens, actions, validation rules, lifecycle stages and report definitions. UI changes remain local demo state.</p></div><span className="module-demo-tag"><ShieldCheck size={13}/> UI demo</span></div>
  <nav className="module-operations-tabs" aria-label={module.name+" workspace views"}>
   {tabs.map(item=>{const Icon=item.icon;return <button type="button" aria-pressed={tab===item.id} className={tab===item.id?"active":""} key={item.id} onClick={()=>setTab(item.id)}><Icon size={14}/>{item.label}</button>})}
  </nav>
  <div className="module-operations-body" aria-live="polite">
   {tab==="screens"&&<div className="module-screen-browser"><div className="module-screen-list" aria-label={module.name+" screens"}>{spec.screens.map((item,index)=><button type="button" aria-current={selectedScreen===index?"page":undefined} className={selectedScreen===index?"selected":""} key={item} onClick={()=>setSelectedScreen(index)}><span>{String(index+1).padStart(2,"0")}</span>{item}<ArrowRight size={13}/></button>)}</div><article className="module-screen-detail"><span className="eyebrow">WORK AREA {String(selectedScreen+1).padStart(2,"0")}</span><h4>{spec.screens[selectedScreen]}</h4><p>{module.description} This work area supports the module actions, validations and lifecycle controls defined below.</p><div className="module-screen-fields"><strong>Relevant record fields</strong><ul>{matchingFields(module.fields,spec.screens[selectedScreen],selectedScreen).map(field=><li key={field.name}><span>{field.label}</span><small>{field.type}{field.required?" · required":""}</small></li>)}</ul></div><div className="module-screen-detail-meta"><span>{spec.actions.length} configured actions</span><span>{spec.validations.length} validation rules</span></div><button className="module-console-primary" type="button" onClick={onCreate}>Open {module.name.toLowerCase()} form <ArrowRight size={14}/></button></article></div>}
   {tab==="actions"&&<div className="module-action-list"><div className="module-console-intro"><strong>Operational actions</strong><span>{completed.filter(item=>spec.actions.includes(item)).length} / {spec.actions.length} reviewed</span></div><div className="module-action-cards">{spec.actions.map((item,index)=><article className="module-action-card" key={item}><label className="module-action-row"><input type="checkbox" checked={completed.includes(item)} onChange={()=>toggle(item)}/><span className="module-action-number">{String(index+1).padStart(2,"0")}</span><span>{item}</span><small>{completed.includes(item)?"Prepared":"Pending"}</small></label><button type="button" className="module-action-prepare" onClick={()=>openAction(index)}><Plus size={13}/> Prepare action</button></article>)}</div>
    {activeAction!==null&&<form className="module-action-form" onSubmit={saveAction}><div className="module-console-intro"><strong>{spec.actions[activeAction]}</strong><button type="button" className="text-link" onClick={()=>setActiveAction(null)}>Cancel</button></div><p>Prepare a local work item using fields configured for {module.name}. This does not submit a server command.</p><div className="module-action-fields">{activeFields.map(field=><label key={field.name}>{field.label}{field.required&&<span aria-hidden="true"> *</span>}{field.type==="select"?<select value={actionValues[field.name]??""} onChange={event=>setActionValues(current=>({...current,[field.name]:event.target.value}))} required={field.required}><option value="">Select {field.label.toLowerCase()}</option>{(field.options??[]).map(option=><option key={option}>{option}</option>)}</select>:<input type={field.type==="number"?"number":field.type==="date"?"date":field.type==="email"?"email":"text"} value={actionValues[field.name]??""} onChange={event=>setActionValues(current=>({...current,[field.name]:event.target.value}))} required={field.required}/>}</label>)}</div><button type="submit" className="module-console-primary"><Save size={13}/> Add local work item</button>{formMessage&&<p role="status" className="module-action-feedback">{formMessage}</p>}</form>}
    <section className="module-action-queue" aria-label="Prepared local work items"><div className="module-console-intro"><strong>Prepared work items</strong><span>{workItems.length} items</span></div>{workItems.length===0?<AsyncState state="empty" title="No prepared work items" description="Choose Prepare action to open a module-specific form for this module."/>:workItems.map(item=><article className="module-action-queue-item" key={item.id}><div><strong>{item.action}</strong><small>{Object.entries(item.values).filter(([,value])=>value).map(([key,value])=>key+": "+value).join(" · ")||"No optional details"}</small></div><label><span className="sr-only">Work item status</span><select value={item.status} onChange={event=>updateWorkItem(item.id,event.target.value as WorkItem["status"])}><option>Draft</option><option>In progress</option><option>Completed</option></select></label></article>)}</section><p className="module-console-footnote">All work items and status changes are held in browser memory only. No payment, approval, attendance, identity, publication or other institutional transaction is executed.</p>
   </div>}
   {tab==="validations"&&<div className="module-validation-list"><div className="module-console-intro"><strong>Business validation catalogue</strong><span>{spec.validations.length} rules</span></div>{spec.validations.map((item,index)=><div className="module-validation-row" key={item}><span>{String(index+1).padStart(2,"0")}</span><div><strong>{item}</strong><small>Required UI feedback and authoritative server validation</small></div><CheckCircle2 size={15}/></div>)}<div className="module-validation-callout"><ShieldCheck size={17}/><p>These rules are mapped from the SRS scope. Runtime validation must be implemented with the relevant field schema and enforced again by the backend.</p></div></div>}
   {tab==="workflow"&&<div className="module-workflow-console"><div className="module-console-intro"><strong>{module.name} lifecycle</strong><span>Demo stage {stage+1} of {spec.workflow.length}</span></div><div className="module-stage-track">{spec.workflow.map((item,index)=><button type="button" key={item} aria-current={index===stage?"step":undefined} className={index===stage?"current":index<stage?"passed":""} onClick={()=>setStage(index)}><span>{index<stage?<CheckCircle2 size={13}/>:index+1}</span><small>{item}</small></button>)}</div><article className="module-stage-detail"><span className="eyebrow">CURRENT DEMO STAGE</span><h4>{spec.workflow[stage]}</h4><p>Review the applicable business rules and required approvals before moving to the next lifecycle stage. This preview does not approve or persist a real transaction.</p><div><button type="button" className="module-console-secondary" onClick={previousStage} disabled={stage===0}><ArrowLeft size={13}/> Previous</button><button type="button" className="module-console-primary" onClick={nextStage} disabled={stage===spec.workflow.length-1}>Next stage <ArrowRight size={14}/></button></div></article></div>}
   {tab==="reports"&&<div className="module-report-list"><div className="module-console-intro"><strong>Report catalogue</strong><span>{spec.reports.length} report definitions</span></div>{spec.reports.map(item=><article className="module-report-row" key={item}><div className="module-report-icon"><FileText size={16}/></div><div><strong>{item}</strong><small>CSV export · {records.length} visible local demo records</small></div><button type="button" onClick={()=>downloadReport(item)}><Download size={13}/> Export</button></article>)}{lastReport&&<p className="module-report-feedback" role="status">Exported {lastReport} with {lastReportCount} local demo records.</p>}<p className="module-console-footnote">Exports now include the visible browser-session records and selected module fields. Server-side data scope, privacy filtering, authorized export approval, durable history and audit remain backend requirements.</p></div>}
  </div>
  <div className="module-operations-footer"><span><Play size={12}/> {recordCount} local demo records available</span><button type="button" onClick={()=>{setTab("screens");setSelectedScreen(0);setStage(0);setCompleted([]);setLastReport("");setActiveAction(null);setWorkItems([]);}}>Reset workspace preview</button></div>
 </section>;
}
