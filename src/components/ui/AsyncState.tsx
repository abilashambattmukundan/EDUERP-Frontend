import{AlertCircle,CheckCircle2,Inbox,LoaderCircle,LockKeyhole,RefreshCw}from"lucide-react";
import type{ReactNode}from"react";
export type AsyncStateKind="loading"|"error"|"empty"|"denied"|"success";
type Props={state:AsyncStateKind;title:string;description?:string;onRetry?:()=>void;retryLabel?:string;retrying?:boolean;errorCode?:string;correlationId?:string;actionLabel?:string;onAction?:()=>void;children?:ReactNode};
const icons={loading:LoaderCircle,error:AlertCircle,empty:Inbox,denied:LockKeyhole,success:CheckCircle2};
export function AsyncState({state,title,description,onRetry,retryLabel="Retry",retrying=false,errorCode,correlationId,actionLabel,onAction,children}:Props){
 const Icon=icons[state];const urgent=state==="error"||state==="denied";
 return <section className={"async-state async-state-"+state} role={urgent?"alert":"status"} aria-live={urgent?"assertive":"polite"} aria-atomic="true" aria-busy={state==="loading"||retrying}>
  <span className="async-state-icon" aria-hidden="true"><Icon size={19}/></span>
  <div><strong>{title}</strong>{description&&<p>{description}</p>}{errorCode&&<small className="async-state-code">Code: {errorCode}</small>}{correlationId&&<small className="async-state-correlation">Reference: {correlationId}</small>}{children}</div>
  {state==="error"&&onRetry&&<button type="button" onClick={onRetry} disabled={retrying}><RefreshCw size={13} aria-hidden="true"/> {retrying?"Retrying…":retryLabel}</button>}
  {actionLabel&&onAction&&<button type="button" className="async-state-secondary" onClick={onAction}>{actionLabel}</button>}
 </section>;
}
