import {ArrowUpRight,GraduationCap,Sparkles} from "lucide-react";
type Props={onExplore:()=>void};
export function WelcomePanel({onExplore}:Props){
 const now=new Date();
 const dateLabel=now.toLocaleDateString("en-GB",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).toUpperCase();
 const hour=now.getHours();
 const greeting=hour<12?"GOOD MORNING":hour<18?"GOOD AFTERNOON":"GOOD EVENING";
 return <section className="welcome-panel"><div className="welcome-copy"><span className="welcome-kicker"><Sparkles size={13}/> {dateLabel} <i>•</i> {greeting}</span><h1>A clearer view of<br/><em>everything that matters.</em></h1><p>This dashboard brings together learning, teaching and campus administration in one place. Explore institution insights to review the available information.</p><button className="welcome-cta" onClick={onExplore}>Explore institution insights <ArrowUpRight size={15}/></button></div><div className="welcome-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-glass"><GraduationCap size={48} strokeWidth={1.2}/></div><span className="art-chip chip-one">✦ Learning</span><span className="art-chip chip-two">↗ Growth</span><span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✧</span></div></section>;
}