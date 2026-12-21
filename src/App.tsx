import {Route,Routes} from "react-router-dom";
import {AppShell} from "./components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import ModulePage from "./pages/ModulePage";
import {PortalHome} from "./components/portals/PortalHome";
import {useNavigate} from "react-router-dom";
function PortalRoute(){const navigate=useNavigate();return <PortalHome role="teacher" onOpen={path=>navigate(path)}/>;}
export default function App(){return <Routes><Route element={<AppShell/>}><Route index element={<DashboardPage/>}/><Route path="teacher" element={<PortalRoute/>}/><Route path="student" element={<ModulePage/>}/><Route path="parent" element={<ModulePage/>}/><Route path="platform" element={<ModulePage/>}/><Route path="*" element={<ModulePage/>}/></Route></Routes>}