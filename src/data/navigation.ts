import type {LucideIcon} from "lucide-react";
import {
  Activity,ArrowLeftRight,Award,BarChart3,Bell,BookMarked,BookOpen,Boxes,
  BrainCircuit,Briefcase,BriefcaseBusiness,Building2,Bus,Calendar,CalendarDays,
  CalendarRange,ClipboardCheck,ClipboardList,Contact,Database,FileSearch,FileText,
  Fingerprint,FlaskConical,FolderOpen,Globe,GraduationCap,Handshake,HeartHandshake,
  LayoutDashboard,MapPin,MessageSquare,Notebook,Package,QrCode,Scroll,ShieldAlert,
  ShieldCheck,TrendingUp,Trophy,UserCheck,Users,Wallet,WalletCards,Workflow
} from "lucide-react";
import {modules} from "./modules";
import type {Role} from "../domain/access";

const moduleIcons:Record<string,LucideIcon>={
 "EDU-001":Building2,"EDU-002":Globe,"EDU-003":Fingerprint,"EDU-004":ShieldCheck,
 "EDU-005":ClipboardList,"EDU-006":GraduationCap,"EDU-007":Users,"EDU-008":BriefcaseBusiness,
 "EDU-009":Calendar,"EDU-010":BookOpen,"EDU-011":CalendarDays,"EDU-012":ClipboardCheck,
 "EDU-013":QrCode,"EDU-014":FileText,"EDU-015":Award,"EDU-016":Notebook,
 "EDU-017":FlaskConical,"EDU-018":Package,"EDU-019":WalletCards,"EDU-020":Wallet,
 "EDU-021":MessageSquare,"EDU-022":Bell,"EDU-023":Scroll,"EDU-024":FolderOpen,
 "EDU-025":Workflow,"EDU-026":CalendarRange,"EDU-027":ArrowLeftRight,"EDU-028":Contact,
 "EDU-029":ShieldAlert,"EDU-030":BookMarked,"EDU-031":Bus,"EDU-032":Boxes,
 "EDU-033":Briefcase,"EDU-034":Database,"EDU-035":BarChart3,"EDU-036":FileSearch,
 "EDU-037":BrainCircuit,"EDU-038":TrendingUp,"EDU-039":UserCheck,"EDU-040":Activity,
 "EDU-041":Trophy,"EDU-042":MapPin,"EDU-043":Handshake,"EDU-044":HeartHandshake
};
export const navigation=[
 {code:"HOME",label:"Overview",icon:LayoutDashboard,path:"/app",group:"Workspace",roles:["institution-owner","institution-admin","branch-admin","hod"] as Role[]},
 ...modules.map(item=>({code:item.code,label:item.name,icon:moduleIcons[item.code]??Building2,path:"/"+item.id,group:item.group,roles:item.roles}))
] as const;
export const missingModuleIcons=modules.filter(item=>!moduleIcons[item.code]).map(item=>item.code);
