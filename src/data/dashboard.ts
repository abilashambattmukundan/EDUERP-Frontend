export const metrics = [
  { label: "Total learners", value: "2,846", change: "+8.2%", note: "vs. previous term", color: "violet", points: "0,28 18,23 36,25 54,14 72,18 90,8 108,12 126,2" },
  { label: "Attendance today", value: "94.6%", change: "+1.4%", note: "vs. last Monday", color: "mint", points: "0,21 18,24 36,15 54,19 72,9 90,12 108,5 126,7" },
  { label: "Fee collection", value: "₹42.8L", change: "+12.6%", note: "of ₹51.2L due", color: "amber", points: "0,28 18,25 36,18 54,21 72,12 90,14 108,5 126,2" },
  { label: "Open approvals", value: "18", change: "6 urgent", note: "across 5 modules", color: "blue", points: "0,10 18,12 36,6 54,18 72,11 90,22 108,16 126,25" }
] as const;

export const activity = [
  { title: "Grade 8 timetable published", detail: "Academic Management · North Campus", time: "10:42 AM", initials: "AM", tone: "violet" },
  { title: "Fee concession awaiting review", detail: "Finance · Student STU-2048", time: "10:18 AM", initials: "FN", tone: "amber" },
  { title: "New admission application received", detail: "Admissions · 2026–27 intake", time: "09:56 AM", initials: "AD", tone: "mint" },
  { title: "Payroll batch submitted", detail: "HRMS · December payroll", time: "09:32 AM", initials: "HR", tone: "blue" }
];

export const upcoming = [
  { day: "23", month: "DEC", title: "Semester examination review", meta: "Academic council · 10:00 AM", tag: "Meeting", color: "violet" },
  { day: "24", month: "DEC", title: "Payroll approval deadline", meta: "Finance office · 04:00 PM", tag: "Due soon", color: "amber" },
  { day: "26", month: "DEC", title: "Winter break begins", meta: "All departments · All day", tag: "Holiday", color: "mint" }
];

export const modules = [
  { name: "Student lifecycle", count: "8 modules", value: 82, icon: "users", color: "violet" },
  { name: "Academic delivery", count: "9 modules", value: 68, icon: "book", color: "blue" },
  { name: "Finance & procurement", count: "7 modules", value: 74, icon: "wallet", color: "amber" },
  { name: "People operations", count: "5 modules", value: 57, icon: "people", color: "mint" }
] as const;