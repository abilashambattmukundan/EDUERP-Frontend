import {ArrowUpRight,BookOpenCheck,CalendarDays,ClipboardCheck,GraduationCap,Wallet,Users,FileText,MessageSquare,Bus,ChartNoAxesCombined,HeartHandshake,Building2,ShieldCheck,Database,Activity} from "lucide-react";
import {roleLabels, type Role} from "../../domain/access";
import {modules} from "../../data/modules";
import {PersonalPortalOverview} from "./PersonalPortalOverview";
type Props={role:Role;onOpen:(path:string)=>void};
const tiles=[
 {title:"My learning",detail:"Courses, resources and assignments",icon:BookOpenCheck,path:"/edu-016"},
 {title:"Today's timetable",detail:"Upcoming sessions and room details",icon:CalendarDays,path:"/edu-011"},
 {title:"Attendance",detail:"Sessions, presence and corrections",icon:ClipboardCheck,path:"/edu-012"},
 {title:"Student records",detail:"Learner profile and enrolment",icon:Users,path:"/edu-006"},
 {title:"Fees & payments",detail:"Demands, receipts and balances",icon:Wallet,path:"/edu-019"},
 {title:"Documents",detail:"Certificates and shared records",icon:FileText,path:"/edu-024"},
 {title:"Results",detail:"Examination outcomes and progress",icon:ChartNoAxesCombined,path:"/edu-015"},
 {title:"Messages",detail:"Institution announcements and messages",icon:MessageSquare,path:"/edu-021"},
 {title:"Transport",detail:"Routes, stops and travel information",icon:Bus,path:"/edu-031"},
 {title:"Student development",detail:"Progress, goals and support plans",icon:HeartHandshake,path:"/edu-038"},
 {title:"Academic support",detail:"Interventions, referrals and follow-up",icon:HeartHandshake,path:"/edu-044"}
];
const platformTiles=[
 {title:"Institution registry",detail:"Tenant directory and institution lifecycle",icon:Building2,metric:"128",caption:"registered institutions"},
 {title:"Platform access",detail:"Control-plane identity and operator policies",icon:ShieldCheck,metric:"99.98%",caption:"identity service availability"},
 {title:"Service health",detail:"API, jobs, storage and integration status",icon:Activity,metric:"All systems",caption:"demo health overview"},
 {title:"Recovery posture",detail:"Backup policy and restore evidence",icon:Database,metric:"24 h",caption:"illustrative recovery target"}
];
export function PortalHome({role,onOpen}:Props){
 const personal=role==="student"||role==="parent"||role==="teacher";
 const platform=role==="platform-owner";
 const visible=modules.filter(item=>item.roles.includes(role)).slice(0,8);
 const personalTiles=tiles.filter(tile=>modules.find(item=>"/"+item.id===tile.path)?.roles.includes(role));
 return <div className="portal-home">
  <div className="portal-welcome"><div><span className="eyebrow">{platform?"VENDOR CONTROL PLANE":"YOUR EDUCATION WORKSPACE"}</span><h1>{platform?"Every institution. One platform.":role==="student"?"Your learning journey.":role==="parent"?"Your family, in focus.":role==="teacher"?"Teaching, made clearer.":"Your institution, in sync."}</h1><p>{roleLabels[role]} portal · {platform?"Platform-wide operations and service oversight.":"Select a workspace to continue with your daily work."}</p></div><div className="portal-orb"><GraduationCap size={36}/></div></div>
  {platform?<><div className="platform-summary">{platformTiles.map(tile=>{const Icon=tile.icon;return <article className="panel platform-stat" key={tile.title}><span><Icon size={18}/></span><small>{tile.title}</small><strong>{tile.metric}</strong><p>{tile.caption}</p></article>})}</div><section className="panel platform-directory"><div className="panel-heading"><div><h3>Institution directory</h3><p>Illustrative platform tenant records · not connected to a live registry</p></div><span className="eyebrow">CONTROL PLANE</span></div><div className="platform-tenant-row"><span className="tenant-mark">N</span><div><strong>Northstar Academy</strong><small>EDU-NORTH-001 · Multi-campus institution</small></div><span className="tenant-state">Demo tenant</span><button className="row-action" disabled title="Tenant switching requires platform API integration" aria-label="Tenant switching unavailable in preview"><ArrowUpRight size={15}/></button></div><div className="platform-tenant-row"><span className="tenant-mark tenant-mark-alt">A</span><div><strong>Atlas Learning Group</strong><small>EDU-ATLAS-002 · Independent group</small></div><span className="tenant-state">Sample data</span><button className="row-action" disabled title="Tenant switching requires platform API integration" aria-label="Tenant switching unavailable in preview"><ArrowUpRight size={15}/></button></div></section><p className="demo-disclaimer">Platform control-plane preview · Tenant counts, availability and institution entries are illustrative demo data.</p></>:personal?<><PersonalPortalOverview role={role} onOpen={onOpen}/><div className="portal-tiles">{personalTiles.map(tile=>{const Icon=tile.icon;return <button className="portal-tile panel" key={tile.title} onClick={()=>onOpen(tile.path)}><span><Icon size={19}/></span><strong>{tile.title}</strong><small>{tile.detail}</small><ArrowUpRight size={15}/></button>})}</div><p className="demo-disclaimer">Personal portal preview · Data and activity require a connected institution API.</p></>:<><div className="portal-summary"><div className="panel"><small>AVAILABLE WORKSPACES</small><strong>{visible.length}</strong><span>within your current demo role</span></div><div className="panel"><small>REQUIREMENTS CATALOGUE</small><strong>44</strong><span>functional modules in baseline</span></div><div className="panel"><small>ACCESS MODEL</small><strong>Scoped</strong><span>role and context aware UI</span></div></div><div className="portal-module-grid">{visible.map(item=><button className="portal-module panel" key={item.code} onClick={()=>onOpen("/"+item.id)}><span>{item.code}</span><strong>{item.name}</strong><small>{item.description}</small><ArrowUpRight size={15}/></button>)}</div></>}
 </div>;
}