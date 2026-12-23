import type {Role} from "./access";

export type DemoAccount={id:string;displayName:string;email:string;role:Role;institution:string;initials:string;description:string};
export type DemoSession={accountId:string;createdAt:string};
export const DEMO_SESSION_KEY="forma.demo-session.v1";
export const DEMO_PASSWORD="FormaDemo@2026";

export const demoAccounts:DemoAccount[]=[
 {id:"platform-owner",displayName:"Jordan Blake",email:"platform.owner@demo.forma.edu",role:"platform-owner",institution:"Forma Platform",initials:"JB",description:"Platform operations and tenant oversight"},
 {id:"institution-owner",displayName:"Olivia Chen",email:"institution.owner@demo.forma.edu",role:"institution-owner",institution:"Northstar Academy",initials:"OC",description:"Institution leadership and governance"},
 {id:"institution-admin",displayName:"Avery Morgan",email:"institution.admin@demo.forma.edu",role:"institution-admin",institution:"Northstar Academy",initials:"AM",description:"Daily institution administration"},
 {id:"branch-admin",displayName:"Noah Williams",email:"branch.admin@demo.forma.edu",role:"branch-admin",institution:"Northstar Academy · North Campus",initials:"NW",description:"Branch operations and campus services"},
 {id:"hod",displayName:"Priya Nair",email:"department.head@demo.forma.edu",role:"hod",institution:"Northstar Academy · Science",initials:"PN",description:"Department leadership and academic delivery"},
 {id:"teacher",displayName:"Ethan Parker",email:"teacher@demo.forma.edu",role:"teacher",institution:"Northstar Academy",initials:"EP",description:"Teaching schedule, classes and assessments"},
 {id:"student",displayName:"Maya Thomas",email:"student@demo.forma.edu",role:"student",institution:"Northstar Academy",initials:"MT",description:"Personal learning and student services"},
 {id:"parent",displayName:"Sophia Wilson",email:"parent.guardian@demo.forma.edu",role:"parent",institution:"Northstar Academy",initials:"SW",description:"Family updates and guardian services"},
 {id:"finance-officer",displayName:"Lucas Martin",email:"finance@demo.forma.edu",role:"finance-officer",institution:"Northstar Academy · Finance",initials:"LM",description:"Fees, receivables and reconciliation"},
 {id:"hr-officer",displayName:"Amara Joseph",email:"hr@demo.forma.edu",role:"hr-officer",institution:"Northstar Academy · People",initials:"AJ",description:"Employee records and people operations"},
 {id:"exam-controller",displayName:"Daniel Kim",email:"exams@demo.forma.edu",role:"exam-controller",institution:"Northstar Academy · Examinations",initials:"DK",description:"Examination planning, moderation and results"},
 {id:"librarian",displayName:"Isabella Reed",email:"librarian@demo.forma.edu",role:"librarian",institution:"Northstar Academy · Library",initials:"IR",description:"Library catalogue and circulation"},
 {id:"transport-officer",displayName:"Arjun Menon",email:"transport@demo.forma.edu",role:"transport-officer",institution:"Northstar Academy · Transport",initials:"AM",description:"Routes, vehicles and student transport"},
 {id:"lab-manager",displayName:"Grace Lee",email:"lab.manager@demo.forma.edu",role:"lab-manager",institution:"Northstar Academy · Laboratories",initials:"GL",description:"Laboratory inventory and safety"},
 {id:"store-manager",displayName:"Henry Davis",email:"stores@demo.forma.edu",role:"store-manager",institution:"Northstar Academy · Stores",initials:"HD",description:"Procurement, stock and issue management"},
 {id:"auditor",displayName:"Emma Brooks",email:"auditor@demo.forma.edu",role:"auditor",institution:"Northstar Academy · Audit",initials:"EB",description:"Audit evidence and compliance review"},
 {id:"security-admin",displayName:"Samuel Carter",email:"security.admin@demo.forma.edu",role:"security-admin",institution:"Northstar Academy · Security",initials:"SC",description:"Identity policies and security operations"}
];

export function getDemoAccount(accountId:string|undefined|null){return demoAccounts.find(account=>account.id===accountId)??null}
export function findDemoAccountByEmail(email:string){return demoAccounts.find(account=>account.email.toLowerCase()===email.trim().toLowerCase())??null}
export function readDemoSession():DemoSession|null{
 try{
  const raw=localStorage.getItem(DEMO_SESSION_KEY);
  if(!raw)return null;
  const value=JSON.parse(raw) as Partial<DemoSession>;
  return typeof value.accountId==="string"&&getDemoAccount(value.accountId)?{accountId:value.accountId,createdAt:typeof value.createdAt==="string"?value.createdAt:""}:null;
 }catch{return null}
}
export function saveDemoSession(account:DemoAccount){
 const session:DemoSession={accountId:account.id,createdAt:new Date().toISOString()};
 localStorage.setItem(DEMO_SESSION_KEY,JSON.stringify(session));
 return session;
}
export function clearDemoSession(){localStorage.removeItem(DEMO_SESSION_KEY)}
