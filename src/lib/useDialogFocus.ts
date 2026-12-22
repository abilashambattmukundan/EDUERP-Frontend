import {useEffect,useRef} from "react";

const FOCUSABLE_SELECTOR = [
 "a[href]",
 "area[href]",
 "button:not([disabled])",
 "input:not([disabled])",
 "select:not([disabled])",
 "textarea:not([disabled])",
 "iframe",
 "object",
 "embed",
 '[contenteditable="true"]',
 '[tabindex]:not([tabindex="-1"])'
].join(",");

/**
 * Keeps keyboard focus inside an open modal dialog and restores focus to its opener.
 * Call unconditionally from the dialog component and attach the returned ref to its root.
 */
export function useDialogFocus<T extends HTMLElement>(open:boolean){
 const dialogRef=useRef<T>(null);
 useEffect(()=>{
  if(!open)return;
  const previouslyFocused=document.activeElement instanceof HTMLElement?document.activeElement:null;
  const initialFocusFrame=window.requestAnimationFrame(()=>{
   const dialog=dialogRef.current;
   if(!dialog)return;
   const first=dialog.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
   (first??dialog).focus();
  });
  const containTabFocus=(event:KeyboardEvent)=>{
   if(event.key!=="Tab")return;
   const dialog=dialogRef.current;
   if(!dialog)return;
   const focusable=Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(element=>
    element.getClientRects().length>0 &&
    element.getAttribute("aria-hidden")!=="true" &&
    !element.closest('[aria-hidden="true"]')
   );
   if(focusable.length===0){
    event.preventDefault();
    dialog.focus();
    return;
   }
   const first=focusable[0];
   const last=focusable[focusable.length-1];
   if(!first||!last)return;
   const active=document.activeElement;
   if(event.shiftKey&&(active===first||!dialog.contains(active))){
    event.preventDefault();
    last.focus();
   }else if(!event.shiftKey&&(active===last||!dialog.contains(active))){
    event.preventDefault();
    first.focus();
   }
  };
  document.addEventListener("keydown",containTabFocus);
  return()=>{
   window.cancelAnimationFrame(initialFocusFrame);
   document.removeEventListener("keydown",containTabFocus);
   if(previouslyFocused?.isConnected)previouslyFocused.focus();
  };
 },[open]);
 return dialogRef;
}
