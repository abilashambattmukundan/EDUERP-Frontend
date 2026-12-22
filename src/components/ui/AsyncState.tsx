import {AlertCircle,CheckCircle2,Inbox,LoaderCircle,LockKeyhole,RefreshCw} from "lucide-react";
import type {ReactNode} from "react";
type State="loading"|"error"|"empty"|"denied"|"success";
type Props={state:State;title:string;description?:string;onRetry?:()=>void;children?:ReactNode;};
const icons={loading:LoaderCircle,error:AlertCircle,empty:Inbox,denied:LockKeyhole,success:CheckCircle2};
export function AsyncState({state,title,description,onRetry,children}:Props){
 const Icon=icons[state];
 return <section className={"async-state async-state-"+state} role={state==="error"?"alert":"status"} aria-live={state==="error"?"assertive":"polite"}>
  <span className="async-state-icon" aria-hidden="true"><Icon size={19}/></span>
  <div><strong>{title}</strong>{description&&<p>{description}</p>}{children}</div>
  {state==="error"&&onRetry&&<button type="button" onClick={onRetry}><RefreshCw size={13}/> Retry</button>}
 </section>;
}
