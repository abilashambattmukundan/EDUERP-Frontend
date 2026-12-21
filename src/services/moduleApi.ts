import {api,type PageRequest,type PageResult} from "../lib/api";
export type ModuleRecord={id:string;version?:string;createdAt?:string;updatedAt?:string;[key:string]:unknown};
const resources:Record<string,string>={
"EDU-001":"institutions","EDU-002":"website/pages","EDU-003":"users","EDU-004":"roles","EDU-005":"admissions","EDU-006":"students","EDU-007":"guardians","EDU-008":"employees","EDU-009":"hrms","EDU-010":"academics","EDU-011":"timetables","EDU-012":"attendance","EDU-013":"attendance/qr-tokens","EDU-014":"exams","EDU-015":"results","EDU-016":"assignments","EDU-017":"laboratories","EDU-018":"inventory","EDU-019":"fees","EDU-020":"payroll","EDU-021":"communications","EDU-022":"notifications","EDU-023":"certificates","EDU-024":"documents","EDU-025":"workflows","EDU-026":"academic-calendar","EDU-027":"student-transfers","EDU-028":"alumni","EDU-029":"complaints","EDU-030":"library","EDU-031":"transport","EDU-032":"assets","EDU-033":"placements","EDU-034":"backup/jobs","EDU-035":"reports","EDU-036":"audit/events","EDU-037":"analytics","EDU-038":"student-development","EDU-039":"teacher-evaluations","EDU-040":"physical-education","EDU-041":"sports","EDU-042":"educational-visits","EDU-043":"industry-visits","EDU-044":"interventions"
};
export const moduleApi={
 resourceFor(code:string){const resource=resources[code];if(!resource)throw new Error("No API resource mapping exists for "+code);return "/"+resource},
 async list<T extends ModuleRecord=ModuleRecord>(code:string,params:PageRequest){const response=await api.get<PageResult<T>>(moduleApi.resourceFor(code),{params});return response.data},
 async create<T extends ModuleRecord=ModuleRecord>(code:string,payload:Record<string,unknown>,idempotencyKey?:string){const response=await api.post<T>(moduleApi.resourceFor(code),payload,idempotencyKey?{headers:{"Idempotency-Key":idempotencyKey}}:undefined);return response.data}
};
