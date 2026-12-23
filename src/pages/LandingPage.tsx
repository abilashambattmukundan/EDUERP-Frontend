import {ArrowRight,ArrowUpRight,BookOpenCheck,Building2,CalendarDays,ChartNoAxesCombined,GraduationCap,Layers3,ShieldCheck,Sparkles,Users,Wallet} from "lucide-react";
import {Link} from "react-router-dom";

const productAreas=[
 {icon:Building2,title:"Institution operations",detail:"A unified view of campuses, departments, people and day-to-day administration."},
 {icon:GraduationCap,title:"Academic excellence",detail:"Bring timetables, attendance, examinations and student progress together."},
 {icon:Wallet,title:"Finance & people",detail:"Connect fees, payroll, employee services and operational controls."},
 {icon:ShieldCheck,title:"Governance & trust",detail:"Clear approval paths, identity controls, document records and audit visibility."}
];
const highlights=[["44","Connected functional areas"],["17","Role-based demo identities"],["1","Unified institution workspace"]];

export default function LandingPage(){
 return <main className="public-landing">
  <header className="public-nav">
   <Link to="/" className="public-brand" aria-label="Forma Education OS home"><span className="public-brand-mark"><GraduationCap size={22}/></span><span><strong>forma<span>.</span></strong><small>EDUCATION OS</small></span></Link>
   <nav aria-label="Main website navigation"><a href="#platform">Platform</a><a href="#capabilities">Capabilities</a><a href="#experience">Experience</a></nav>
   <div className="public-nav-actions"><Link to="/login" className="public-sign-in">Sign in</Link><Link to="/login" className="public-nav-cta">Explore demo <ArrowUpRight size={16}/></Link></div>
  </header>
  <section className="landing-hero" id="platform">
   <div className="landing-hero-content">
    <span className="landing-eyebrow"><Sparkles size={15}/> THE CONNECTED EDUCATION PLATFORM</span>
    <h1>Every part of your institution.<br/><em>Moving as one.</em></h1>
    <p>Forma brings academic delivery, campus operations, finance and people into one considered experience—designed to make complex institutional work feel clear.</p>
    <div className="landing-actions"><Link to="/login" className="landing-primary">Explore the live demo <ArrowRight size={17}/></Link><a href="#capabilities" className="landing-secondary">Discover the platform</a></div>
    <div className="landing-trust-row"><span><ShieldCheck size={16}/> Role-aware experiences</span><span><Layers3 size={16}/> 44 connected modules</span><span><Users size={16}/> 17 demo personas</span></div>
   </div>
   <div className="landing-visual" id="experience" aria-label="Illustration of the Forma institution dashboard">
    <div className="visual-halo halo-a"/><div className="visual-halo halo-b"/>
    <div className="visual-float-card visual-float-top"><span className="visual-float-icon"><CalendarDays size={17}/></span><span><strong>Academic calendar</strong><small>One connected schedule</small></span><i>●</i></div>
    <div className="visual-dashboard">
     <div className="visual-dash-top"><span className="visual-mini-brand"><GraduationCap size={16}/></span><div><strong>Northstar Academy</strong><small>Institution overview</small></div><span className="visual-avatar">AM</span></div>
     <div className="visual-dash-welcome"><span>GOOD MORNING · WEDNESDAY</span><strong>A clearer view of<br/>everything that matters.</strong><div className="visual-dash-orb"><GraduationCap size={30}/></div></div>
     <div className="visual-dash-stats"><div><small>LEARNERS</small><strong>2,846</strong><i className="stat-line line-purple"/></div><div><small>ATTENDANCE</small><strong>94.6%</strong><i className="stat-line line-cyan"/></div><div><small>APPROVALS</small><strong>18</strong><i className="stat-line line-gold"/></div></div>
     <div className="visual-dash-bottom"><div><span className="visual-section-head">Institution pulse</span><span className="visual-bar"><i style={{width:"82%"}}/></span><span className="visual-bar cyan"><i style={{width:"68%"}}/></span><span className="visual-bar gold"><i style={{width:"74%"}}/></span></div><div className="visual-side-label"><ChartNoAxesCombined size={17}/><strong>Connected insights</strong><small>Across academic and campus operations</small></div></div>
    </div>
    <div className="visual-float-card visual-float-bottom"><span className="visual-float-icon cyan"><BookOpenCheck size={17}/></span><span><strong>Learning & outcomes</strong><small>Progress, people and purpose</small></span><span className="visual-float-check">✓</span></div>
   </div>
  </section>
  <section className="landing-proof" aria-label="Platform highlights">{highlights.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</section>
  <section className="landing-capabilities" id="capabilities">
   <div className="landing-section-heading"><span className="landing-eyebrow dark"><Sparkles size={14}/> A SINGLE, COHESIVE EXPERIENCE</span><h2>Less switching.<br/><em>More meaningful work.</em></h2><p>Bring your teams into a shared workspace, while giving every person the tools and information relevant to their role.</p></div>
   <div className="landing-capability-grid">{productAreas.map(({icon:Icon,title,detail},index)=><article className="landing-capability-card" key={title}><span className={"capability-icon capability-"+index}><Icon size={22}/></span><span className="capability-number">0{index+1}</span><h3>{title}</h3><p>{detail}</p><Link to="/login">Explore this experience <ArrowUpRight size={15}/></Link></article>)}</div>
  </section>
  <section className="landing-role-section">
   <div><span className="landing-eyebrow"><Users size={15}/> BUILT AROUND EVERY PERSON</span><h2>One platform.<br/><em>Every perspective.</em></h2><p>Explore dedicated experiences for institutional leaders, administrators, teachers, students, guardians and specialist teams.</p><Link to="/login" className="landing-role-cta">Choose a demo identity <ArrowRight size={17}/></Link></div>
   <div className="role-orbit-art"><div className="role-orbit orbit-x"/><div className="role-orbit orbit-y"/><div className="role-core"><GraduationCap size={42}/></div><span className="role-pill role-pill-a"><Building2 size={15}/> Leadership</span><span className="role-pill role-pill-b"><BookOpenCheck size={15}/> Teaching</span><span className="role-pill role-pill-c"><Users size={15}/> Families</span><span className="role-pill role-pill-d"><Wallet size={15}/> Operations</span></div>
  </section>
  <footer className="public-footer"><Link to="/" className="public-brand"><span className="public-brand-mark"><GraduationCap size={20}/></span><span><strong>forma<span>.</span></strong><small>EDUCATION OS</small></span></Link><span>Designed for connected institutions.</span><Link to="/login">Enter the demo <ArrowUpRight size={14}/></Link></footer>
 </main>;
}
