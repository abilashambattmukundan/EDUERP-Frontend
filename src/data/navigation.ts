import {LayoutDashboard,Layers3} from "lucide-react";
import {modules} from "./modules";
import type {Role} from "../domain/access";
export const navigation=[
{label:"Overview",icon:LayoutDashboard,path:"/",group:"Workspace",roles:["institution-owner","institution-admin","branch-admin","hod"] as Role[]},
...modules.map(item=>({label:item.name,icon:Layers3,path:"/"+item.id,group:item.group,roles:item.roles}))
] as const;