import {useNavigate} from "react-router-dom";
import {ArrowUpRight,Filter,Plus} from "lucide-react";
import {metrics} from "../data/dashboard";
import {ActivityFeed} from "../components/dashboard/ActivityFeed";
import {MetricCard} from "../components/dashboard/MetricCard";
import {ModulePulse} from "../components/dashboard/ModulePulse";
import {UpcomingList} from "../components/dashboard/UpcomingList";
import {WelcomePanel} from "../components/dashboard/WelcomePanel";
import {PhaseDeliveryCenter} from "../components/dashboard/PhaseDeliveryCenter";
import {Button} from "../components/ui/Button";
export default function DashboardPage(){
 const navigate=useNavigate();
 return <div className="dashboard-page"><div className="page-toolbar"><div><span className="eyebrow">INSTITUTION OVERVIEW</span><p className="muted">A little progress, every day.</p></div><div className="toolbar-buttons"><Button variant="secondary" onClick={()=>navigate("/edu-026")}><Filter size={15}/> Academic calendar</Button><Button onClick={()=>navigate("/edu-005")}><Plus size={15}/> New admission</Button></div></div><WelcomePanel onExplore={()=>navigate("/edu-037")}/><PhaseDeliveryCenter/><div className="metrics-grid">{metrics.map((item,index)=><MetricCard item={item} index={index} key={item.label}/>)}</div><div className="dashboard-grid"><div className="dashboard-main"><ActivityFeed onViewAll={()=>navigate("/edu-036")}/><ModulePulse onViewAll={()=>navigate("/edu-035")}/></div><div className="dashboard-side"><UpcomingList onOpenCalendar={()=>navigate("/edu-026")}/><section className="insight-card"><span className="insight-icon"><ArrowUpRight size={18}/></span><span className="eyebrow">WEEKLY INSIGHT</span><h3>Small steps.<br/><em>Big momentum.</em></h3><p>Review attendance and learner activity trends once live institution data is connected.</p><button onClick={()=>navigate("/edu-037")}>View full report <ArrowUpRight size={14}/></button><div className="insight-decoration"/></section></div></div><p className="demo-disclaimer">Illustrative dashboard data · Demo experience · Connect an institution API to display verified records.</p></div>;
}