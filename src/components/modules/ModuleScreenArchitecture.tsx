import {useMemo,useState} from "react";
import {Activity,ArrowRight,CheckCircle2,ClipboardCheck,FileText,Layers3,LockKeyhole,Plus} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {domainWorkflowSpecs} from "./DomainWorkflowWorkbench";

type Props={module:EducationModule;recordCount:number;onCreate:()=>void};
type Screen={id:string;label:string;kind:"overview"|"area"|"lifecycle"|"evidence"};
export function ModuleScreenArchitecture({module,recordCount,onCreate}:Props){
 const spec=domainWorkflowSpecs[module.code];
 const screens=useMemo<Screen[]>(()=>[
  {id:"overview",label:"Overview",kind:"overview"},
  ...(spec?.areas??[]).map((label,index)=>({id:"area-"+index,label,kind:"area" as const})),
  {id:"lifecycle",label:"Lifecycle",kind:"lifecycle"},
  {id:"evidence",label:"Evidence & controls",kind:"evidence"}
 ],[spec]);
 const[active,setActive]=useState("overview");
 const[completed,setCompleted]=useState<string[]>([]);
 const current=screens.find(screen=>screen.id===active)??screens[0];
 const actions=spec?.actions??["Review module requirements","Prepare required information","Complete authorized review"];
 const states=spec?.states??["Draft","In review","Approved","Completed"];
 const areas=spec?.areas??["Workspace","Records","Reports"];
 const toggle=(item:string)=>setCompleted(value=>value.includes(item)?value.filter(x=>x!==item):[...value,item]);
 return <section className="panel module-screen-architecture" aria-labelledby="module-screen-title">
  <header className="domain-workbench-header"><div><span className="eyebrow">MODULE SCREEN ARCHITECTURE · {module.code}</span><h3 id="module-screen-title">{module.name} workspace</h3><p>Dedicated navigation and operational views for this domain. Shared presentation components are reused; domain content is module-configured.</p></div><span className="domain-ui-label"><Layers3 size={13}/> {screens.length} screens</span></header>
  <div className="domain-area-nav" role="navigation" aria-label={module.name+" workspace screens"}>
   {screens.map((screen,index)=><button type="button" key={screen.id} aria-current={active===screen.id?"page":undefined} className={active===screen.id?"active":""} onClick={()=>setActive(screen.id)}><small>{String(index+1).padStart(2,"0")}</small>{screen.label}<ArrowRight size={13}/></button>)}
  </div>
  <div className="module-screen-content" aria-live="polite">
   {current.kind==="overview"&&<div className="module-screen-overview">
    <div className="module-screen-metrics"><article><span><Activity size={16}/></span><small>LOCAL RECORDS</small><strong>{recordCount}</strong><p>Current browser session</p></article><article><span><ClipboardCheck size={16}/></span><small>WORK AREAS</small><strong>{areas.length}</strong><p>Configured for this domain</p></article><article><span><Layers3 size={16}/></span><small>LIFECYCLE STATES</small><strong>{states.length}</strong><p>Defined workflow states</p></article><article><span><FileText size={16}/></span><small>DATA FIELDS</small><strong>{module.fields.length}</strong><p>Configured record fields</p></article></div>
    <div className="module-screen-overview-lower"><div><span className="eyebrow">PRIMARY OPERATION</span><h4>{spec?.primary??"Manage module operations"}</h4><p>{module.description}</p><button className="domain-primary-action" type="button" onClick={onCreate}><Plus size={14}/> Create {module.recordsLabel.toLowerCase()} <ArrowRight size={14}/></button></div><div><span className="eyebrow">DOMAIN WORK AREAS</span><ul>{areas.slice(0,5).map(area=><li key={area}><CheckCircle2 size={14}/>{area}</li>)}</ul></div></div>
   </div>}
   {current.kind==="area"&&<div className="module-screen-area"><span className="eyebrow">DOMAIN WORK AREA</span><h4>{current.label}</h4><p>{module.description}</p><div className="module-screen-action-list"><h5>Relevant operational actions</h5>{actions.map((action,index)=><label key={action}><input type="checkbox" checked={completed.includes(action)} onChange={()=>toggle(action)}/><span><CheckCircle2 size={15}/></span>{action}<small>{completed.includes(action)?"Reviewed":"Pending review"}</small></label>)}</div><p className="module-screen-note">Checklist progress is a local planning aid only. It does not execute a workflow or update an institutional record.</p><button type="button" className="domain-primary-action" onClick={onCreate}><Plus size={14}/> Open record form <ArrowRight size={14}/></button></div>}
   {current.kind==="lifecycle"&&<div className="module-screen-lifecycle"><span className="eyebrow">DOMAIN LIFECYCLE</span><h4>Lifecycle stages</h4><div className="module-lifecycle-track">{states.map((state,index)=><div key={state}><span>{String(index+1).padStart(2,"0")}</span><strong>{state}</strong>{index<states.length-1&&<ArrowRight size={14}/>}</div>)}</div><p className="module-screen-note">These are configured lifecycle labels, not persisted status transitions. The server must validate every transition and its authorization.</p></div>}
   {current.kind==="evidence"&&<div className="module-screen-evidence"><span className="eyebrow">GOVERNANCE & ACCEPTANCE</span><h4>Evidence required</h4><div><LockKeyhole size={18}/><p>{spec?.evidence??"Module-specific audit and operational evidence must be defined."}</p></div><ul><li>Tenant and branch scope verified by the API</li><li>Role and resource authorization enforced server-side</li><li>Concurrency and idempotency handled for mutations</li><li>Audit event and correlation reference returned</li><li>Loading, empty, error and permission-denied states tested</li></ul></div>}
  </div>
  <footer className="domain-workbench-footer"><span><CheckCircle2 size={13}/> Module-configured UI preview</span><span>{completed.length}/{actions.length} planning actions reviewed</span></footer>
 </section>;
}
