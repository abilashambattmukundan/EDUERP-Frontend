import {useEffect,useMemo,useRef,useState} from "react";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {useForm} from "react-hook-form";
import {CheckCircle2,X} from "lucide-react";
import type {EducationModule} from "../../data/modules";
type Props={module:EducationModule;onClose:()=>void;onCreate:(values:Record<string,string>)=>void;initialValues?:Record<string,string>;mode?:"create"|"edit"};
export function RecordCreateForm({module,onClose,onCreate,initialValues,mode="create"}:Props){
 const schema=useMemo(()=>z.object(Object.fromEntries(module.fields.map(field=>{
  let value=z.string();
  if(field.type==="email")value=value.refine(input=>input===""||/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(input),field.label+" must be a valid email address");
  if(field.type==="number")value=value.refine(input=>input===""||Number.isFinite(Number(input)),field.label+" must be a valid number");
  if(field.type==="date")value=value.refine(input=>input===""||!Number.isNaN(Date.parse(input)),field.label+" must be a valid date");
  if(field.required)value=value.trim().min(1,field.label+" is required");
  return [field.name,value];
 }))).superRefine((values,context)=>{
  const start=module.fields.find(field=>/^(startDate|fromDate|sessionDate|publishDate)$/i.test(field.name));
  const end=module.fields.find(field=>/^(endDate|toDate|dueDate)$/i.test(field.name));
  if(start&&end&&values[start.name]&&values[end.name]&&Date.parse(values[end.name])<Date.parse(values[start.name])){
   context.addIssue({code:"custom",path:[end.name],message:end.label+" cannot be earlier than "+start.label.toLowerCase()});
  }
 }),[module]);
 const[success,setSuccess]=useState(false);
 const dialogRef=useRef<HTMLElement>(null);
 const closeRef=useRef(onClose);
 closeRef.current=onClose;
 useEffect(()=>{
  const previous=document.activeElement as HTMLElement|null;
  const dialog=dialogRef.current;
  const focusable=()=>Array.from(dialog?.querySelectorAll<HTMLElement>("button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex='-1'])")??[]);
  focusable()[0]?.focus();
  const onKeyDown=(event:KeyboardEvent)=>{
   if(event.key==="Escape"){event.preventDefault();closeRef.current();return;}
   if(event.key==="Tab"){
    const items=focusable();if(items.length===0)return;
    const first=items[0],last=items[items.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
   }
  };
  document.addEventListener("keydown",onKeyDown);
  return()=>{document.removeEventListener("keydown",onKeyDown);previous?.focus();};
 },[]);

 const{register,handleSubmit,formState:{errors,isSubmitting}}=useForm<Record<string,string>>({resolver:zodResolver(schema),defaultValues:Object.fromEntries(module.fields.map(field=>[field.name,initialValues?.[field.name]??""]))});
 const submit=handleSubmit(async values=>{onCreate(values);setSuccess(true)});
 return <div className="form-overlay" onMouseDown={onClose}><section ref={dialogRef} className="record-form panel" role="dialog" aria-modal="true" aria-labelledby="record-form-title" aria-describedby="record-form-description" onMouseDown={event=>event.stopPropagation()}><header><div><span className="eyebrow">{module.code} · NEW RECORD</span><h2 id="record-form-title">{mode==="edit"?"Update":"Create"} {module.name.toLowerCase()} record</h2><p id="record-form-description">Client-side validation is enabled. Server-side validation is required after API integration.</p></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close form"><X size={18}/></button></header>{success?<div className="form-success" role="status"><CheckCircle2 size={26}/><strong>{mode==="edit"?"Updated":"Added"} in this demo session</strong><p>This record is held in local page state only. It has not been saved to a server.</p><button type="button" className="button button-primary" onClick={onClose}>Done</button></div>:<form onSubmit={submit} noValidate><div className="record-fields">{module.fields.map(field=><label key={field.name} htmlFor={"field-"+field.name}>{field.label}{field.required&&<i aria-hidden="true">*</i>}{field.type==="select"?<select id={"field-"+field.name} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name]?"error-"+field.name:undefined} {...register(field.name)}><option value="" disabled>Select {field.label.toLowerCase()}</option>{(field.options??[]).map(option=><option key={option} value={option}>{option}</option>)}</select>:<input id={"field-"+field.name} type={field.type} required={field.required} {...register(field.name)} placeholder={"Enter "+field.label.toLowerCase()} aria-invalid={Boolean(errors[field.name])} aria-describedby={errors[field.name]?"error-"+field.name:undefined}/ >}{errors[field.name]&&<small id={"error-"+field.name} className="field-error" role="alert">{String(errors[field.name]?.message)}</small>}</label>)}</div><footer><button type="button" className="button button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button button-primary" disabled={isSubmitting}>{mode==="edit"?"Save changes":"Create record"}</button></footer></form>}</section></div>
}