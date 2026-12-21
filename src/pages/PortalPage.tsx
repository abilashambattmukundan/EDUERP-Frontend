import {useNavigate,useOutletContext} from "react-router-dom";
import {PortalHome} from "../components/portals/PortalHome";
import type {ShellContext} from "../components/layout/AppShell";
export default function PortalPage(){const{role}=useOutletContext<ShellContext>();const navigate=useNavigate();return <PortalHome role={role} onOpen={path=>navigate(path)}/>}