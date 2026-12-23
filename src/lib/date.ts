/**
 * Format local calendar dates for HTML date inputs without UTC day shifts.
 */
export function getLocalDateInputValue(offsetDays=0,now:Date=new Date()):string{
 const date=new Date(now.getTime());
 date.setDate(date.getDate()+offsetDays);
 const year=date.getFullYear();
 const month=String(date.getMonth()+1).padStart(2,"0");
 const day=String(date.getDate()).padStart(2,"0");
 return year+"-"+month+"-"+day;
}

export function getLocalMonthStartInputValue(now:Date=new Date()):string{
 const date=new Date(now.getFullYear(),now.getMonth(),1);
 return getLocalDateInputValue(0,date);
}

export function getLocalYearStartInputValue(now:Date=new Date()):string{
 const date=new Date(now.getFullYear(),0,1);
 return getLocalDateInputValue(0,date);
}
