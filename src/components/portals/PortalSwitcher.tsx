import {useEffect,useId,useRef,useState,type KeyboardEvent} from "react";
import {ChevronDown,ShieldCheck} from "lucide-react";
import {roleLabels,roles,type Role} from "../../domain/access";
type Props={role:Role;onChange:(role:Role)=>void};
type MenuItem=HTMLButtonElement;

export function PortalSwitcher({role,onChange}:Props){
 const[open,setOpen]=useState(false);
 const rootRef=useRef<HTMLDivElement>(null);
 const triggerRef=useRef<HTMLButtonElement>(null);
 const menuRef=useRef<HTMLDivElement>(null);
 const initialFocusRef=useRef<"first"|"last">("first");
 const menuId=useId();

 useEffect(()=>{
  if(!open)return;
  const frame=window.requestAnimationFrame(()=>{
   const items=menuRef.current?.querySelectorAll<MenuItem>('[role="menuitemradio"]');
   if(!items?.length)return;
   const target=initialFocusRef.current==="last"?items[items.length-1]:items[0];
   target?.focus();
  });
  const closeOnOutsidePointer=(event:PointerEvent)=>{
   if(event.target instanceof Node&&!rootRef.current?.contains(event.target))setOpen(false);
  };
  document.addEventListener("pointerdown",closeOnOutsidePointer);
  return()=>{
   window.cancelAnimationFrame(frame);
   document.removeEventListener("pointerdown",closeOnOutsidePointer);
  };
 },[open]);

 const close=(restoreFocus:boolean)=>{
  setOpen(false);
  if(restoreFocus)window.requestAnimationFrame(()=>triggerRef.current?.focus());
 };
 const moveFocus=(event:KeyboardEvent<HTMLDivElement>)=>{
  if(!["ArrowDown","ArrowUp","Home","End"].includes(event.key))return;
  event.preventDefault();
  const items=Array.from(menuRef.current?.querySelectorAll<MenuItem>('[role="menuitemradio"]')??[]);
  if(!items.length)return;
  const activeIndex=items.indexOf(document.activeElement as MenuItem);
  let nextIndex=activeIndex;
  if(event.key==="Home")nextIndex=0;
  else if(event.key==="End")nextIndex=items.length-1;
  else if(event.key==="ArrowDown")nextIndex=activeIndex<0?0:(activeIndex+1)%items.length;
  else nextIndex=activeIndex<0?items.length-1:(activeIndex-1+items.length)%items.length;
  items[nextIndex]?.focus();
 };
 const onTriggerKeyDown=(event:KeyboardEvent<HTMLButtonElement>)=>{
  if(event.key==="ArrowDown"||event.key==="ArrowUp"){
   event.preventDefault();
   initialFocusRef.current=event.key==="ArrowUp"?"last":"first";
   setOpen(true);
  }else if(event.key==="Escape"&&open){
   event.preventDefault();
   close(true);
  }
 };
 const onMenuKeyDown=(event:KeyboardEvent<HTMLDivElement>)=>{
  if(event.key==="Escape"){
   event.preventDefault();
   event.stopPropagation();
   close(true);
  }else if(event.key==="Tab"){
   setOpen(false);
  }else{
   moveFocus(event);
  }
 };

 return <div ref={rootRef} className="portal-switcher">
  <button ref={triggerRef} type="button" className="portal-switch-trigger" aria-haspopup="menu" aria-expanded={open} aria-controls={menuId} onKeyDown={onTriggerKeyDown} onClick={()=>{initialFocusRef.current="first";setOpen(value=>!value);}}>
   <ShieldCheck size={15}/>
   <span><small>DEMO PORTAL</small><strong>{roleLabels[role]}</strong></span>
   <ChevronDown size={14}/>
  </button>
  {open&&<div ref={menuRef} id={menuId} className="portal-menu" role="menu" aria-label="Choose demo portal" onKeyDown={onMenuKeyDown}>
   {roles.map(item=><button key={item} type="button" role="menuitemradio" aria-checked={item===role} className={item===role?"selected":""} onClick={()=>{onChange(item);close(true);}}>{roleLabels[item]}</button>)}
  </div>}
 </div>;
}
