import {useState} from "react";
import {Activity,ClipboardCheck,FileText,GitBranch,ShieldCheck,Workflow} from "lucide-react";
import type {EducationModule} from "../../data/modules";
import {commonRequirementCoverage,moduleRequirementCoverage} from "../../data/requirementCoverage";

type Props={module:EducationModule};
const sections=[
  {key:"screens",label:"Screens",icon:FileText,description:"Screen inventory to cover the module scope."},
  {key:"actions",label:"Actions",icon:Activity,description:"User actions and commands expected in the UI."},
  {key:"validations",label:"Validations",icon:ClipboardCheck,description:"Client feedback plus server-enforced business rules."},
  {key:"workflow",label:"Workflow",icon:Workflow,description:"Lifecycle stages and approval checkpoints."},
  {key:"reports",label:"Reports",icon:GitBranch,description:"Operational reports and exports implied by the module scope."}
] as const;

export function ModuleRequirementAuditPanel({module}:Props){
  const [expanded,setExpanded]=useState(false);
  const coverage=moduleRequirementCoverage[module.code];
  if(!coverage)return null;
  return <section className="panel requirement-audit" aria-labelledby="requirement-audit-title">
    <div className="requirement-audit-heading">
      <div><span className="eyebrow">SRS TRACEABILITY · {module.code}</span><h3 id="requirement-audit-title">Functional requirement audit</h3><p>Mapped from the Education ERP SRS v1.0 module scope. This is a UI coverage plan, not proof that each workflow is implemented or connected to a server.</p></div>
      <span className="requirement-status"><ShieldCheck size={13}/> Scope mapped</span>
    </div>
    <div className="requirement-audit-summary">
      <div><strong>{coverage.screens.length}</strong><span>screen areas</span></div>
      <div><strong>{coverage.actions.length}</strong><span>actions</span></div>
      <div><strong>{coverage.validations.length}</strong><span>validation rules</span></div>
      <div><strong>{coverage.reports.length}</strong><span>reports</span></div>
    </div>
    <button className="requirement-expand" aria-expanded={expanded} onClick={()=>setExpanded(value=>!value)}>{expanded?"Hide":"Review"} detailed requirement breakdown <span>{expanded?"−":"+"}</span></button>
    {expanded&&<div className="requirement-audit-grid">{sections.map(section=>{const Icon=section.icon;const items=coverage[section.key];return <article key={section.key}><header><Icon size={15}/><div><strong>{section.label}</strong><small>{section.description}</small></div></header><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>})}</div>}
    <div className="requirement-common">
      <strong>Cross-cutting controls applied to every module</strong>
      <div>{commonRequirementCoverage.map(item=><span key={item.id} title={item.ui}>{item.id}</span>)}</div>
    </div>
    <p className="requirement-audit-note">SRS v1.0 specifies module-level functional scope and common controls. Detailed field dictionaries, state machines, permission matrices, API/event contracts and executable acceptance tests are mandatory design deliverables still requiring institution and backend agreement.</p>
  </section>;
}
