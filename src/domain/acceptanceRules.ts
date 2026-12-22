export type TimetableSlotRule={id:string;day:string;start:number;end:number;teacher:string;room:string};
export type TimetableConflict={firstId:string;secondId:string;resource:"teacher"|"room"};
export function findTimetableConflicts(slots:TimetableSlotRule[]):TimetableConflict[]{
 const conflicts:TimetableConflict[]=[];
 for(let i=0;i<slots.length;i++)for(let j=i+1;j<slots.length;j++){
  const a=slots[i],b=slots[j];
  if(a.day!==b.day||!(a.start<b.end&&b.start<a.end))continue;
  if(a.teacher.trim()&&a.teacher.trim().toLowerCase()===b.teacher.trim().toLowerCase())conflicts.push({firstId:a.id,secondId:b.id,resource:"teacher"});
  if(a.room.trim()&&a.room.trim().toLowerCase()===b.room.trim().toLowerCase())conflicts.push({firstId:a.id,secondId:b.id,resource:"room"});
 }
 return conflicts;
}
export function calculateProratedPayroll(input:{basic:number;allowances:number;deductions:number;paidDays:number;periodDays:number}){
 const values=[input.basic,input.allowances,input.deductions,input.paidDays,input.periodDays];
 if(values.some(value=>!Number.isFinite(value))||input.basic<0||input.allowances<0||input.deductions<0||input.paidDays<0||input.periodDays<=0||input.paidDays>input.periodDays) return {valid:false,gross:0,deductions:0,net:0};
 const factor=input.paidDays/input.periodDays;
 const gross=(input.basic+input.allowances)*factor;
 const deductions=input.deductions*factor;
 return {valid:deductions<=gross,gross,deductions,net:Math.max(0,gross-deductions)};
}
export function validateRefund(amount:number,capturedPayment:number,alreadyRefunded=0){
 return [amount,capturedPayment,alreadyRefunded].every(Number.isFinite)&&amount>0&&capturedPayment>0&&alreadyRefunded>=0&&alreadyRefunded<=capturedPayment&&amount<=capturedPayment-alreadyRefunded;
}
export function validateMark(score:number,maximum:number){
 return Number.isFinite(score)&&Number.isFinite(maximum)&&maximum>0&&score>=0&&score<=maximum;
}
export function validateDateRange(from:string,to:string){
 const isRealDate=(value:string)=>{if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;const [year,month,day]=value.split("-").map(Number);const date=new Date(Date.UTC(year,month-1,day));return date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day;};
 return isRealDate(from)&&isRealDate(to)&&from<=to;
}
