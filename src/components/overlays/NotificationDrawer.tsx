import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Check,ChevronRight,X} from "lucide-react";
import {StatusBadge} from "../ui/StatusBadge";
import {useDialogFocus} from "../../lib/useDialogFocus";
type Notice={title:string;body:string;time:string;urgent:boolean;path:string;read:boolean};
const initialNotices:Notice[]=[
 {title:"Approval needs your attention",body:"Fee concession request · STU-2048",time:"12 min ago",urgent:true,path:"/edu-025",read:false},
 {title:"Attendance sync completed",body:"North Campus · 42 classes updated",time:"38 min ago",urgent:false,path:"/edu-012",read:false},
 {title:"New application received",body:"Admissions · 2026–27 intake",time:"1 hour ago",urgent:false,path:"/edu-005",read:false}
];
type Props={open:boolean;onClose:()=>void};
export function NotificationDrawer({open,onClose}:Props){
 const[notices,setNotices]=useState(initialNotices);
 const dialogRef=useDialogFocus<HTMLElement>(open);
 const navigate=useNavigate();
 if(!open)return null;
 const unread=notices.filter(item=>!item.read).length;
 const openNotice=(notice:Notice)=>{onClose();navigate(notice.path);};
 return <div className="drawer-backdrop" onMouseDown={onClose}><aside ref={dialogRef} tabIndex={-1} className="notification-drawer" role="dialog" aria-modal="true" aria-labelledby="notifications-title" onMouseDown={event=>event.stopPropagation()}><div className="drawer-heading"><div><span className="eyebrow">YOUR INBOX</span><h2 id="notifications-title">Notifications</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close notifications"><X size={18}/></button></div><div className="notice-toolbar"><span>Recent <b>{unread} unread</b></span><button type="button" onClick={()=>setNotices(current=>current.map(item=>({...item,read:true})))} disabled={unread===0}><Check size={14}/> Mark all read</button></div>{notices.map(notice=><button type="button" className={`notice-item ${notice.read?"notice-read":""}`} key={notice.title} onClick={()=>openNotice(notice)}><span className={`notice-dot ${notice.urgent&&!notice.read?"urgent":""}`}/><span className="notice-content"><span className="notice-title">{notice.title} {notice.urgent&&!notice.read&&<StatusBadge tone="warning">Action</StatusBadge>}</span><span className="notice-body">{notice.body}</span><small>{notice.time}</small></span><ChevronRight size={16}/></button>)}<button type="button" className="drawer-footer" onClick={()=>{onClose();navigate("/edu-022")}}>Open notification settings <ChevronRight size={15}/></button></aside></div>;
}