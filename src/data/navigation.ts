import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard, Users, GraduationCap, CalendarDays, ClipboardCheck,
  Wallet, BriefcaseBusiness, LibraryBig, BusFront, Boxes, FileCheck2,
  Workflow, ChartNoAxesCombined, ShieldCheck, Settings, MessageSquareText,
  BookOpenCheck, ClipboardList, Building2
} from "lucide-react";

export type NavItem = { label: string; icon: LucideIcon; path: string; group: string; description?: string };

export const navigation: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard, path: "/", group: "Workspace" },
  { label: "Admissions", icon: GraduationCap, path: "/admissions", group: "People" },
  { label: "Students", icon: Users, path: "/students", group: "People" },
  { label: "Employees", icon: BriefcaseBusiness, path: "/employees", group: "People" },
  { label: "Academics", icon: BookOpenCheck, path: "/academics", group: "Learning" },
  { label: "Timetable", icon: CalendarDays, path: "/timetable", group: "Learning" },
  { label: "Attendance", icon: ClipboardCheck, path: "/attendance", group: "Learning" },
  { label: "Examinations", icon: ClipboardList, path: "/examinations", group: "Learning" },
  { label: "Fees & Finance", icon: Wallet, path: "/finance", group: "Operations" },
  { label: "Library", icon: LibraryBig, path: "/library", group: "Operations" },
  { label: "Transport", icon: BusFront, path: "/transport", group: "Operations" },
  { label: "Inventory", icon: Boxes, path: "/inventory", group: "Operations" },
  { label: "Documents", icon: FileCheck2, path: "/documents", group: "Governance" },
  { label: "Approvals", icon: Workflow, path: "/approvals", group: "Governance" },
  { label: "Reports", icon: ChartNoAxesCombined, path: "/reports", group: "Governance" },
  { label: "Audit & Security", icon: ShieldCheck, path: "/audit", group: "Governance" },
  { label: "Communications", icon: MessageSquareText, path: "/communications", group: "Workspace" },
  { label: "Institution", icon: Building2, path: "/institution", group: "Settings" },
  { label: "Settings", icon: Settings, path: "/settings", group: "Settings" }
];

export const portalRoles = [
  "Institution Admin", "Branch Admin", "HOD", "Teacher",
  "Student", "Parent / Guardian", "Finance Officer", "HR Officer", "Auditor"
];