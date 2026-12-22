import {Route,Routes} from "react-router-dom";
import {AppShell} from "./components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import ModulePage from "./pages/ModulePage";
import PortalPage from "./pages/PortalPage";
import AuthExperiencePage from "./pages/AuthExperiencePage";
export default function App(){return <Routes><Route path="/auth" element={<AuthExperiencePage/>}/><Route element={<AppShell/>}><Route index element={<DashboardPage/>}/><Route path="teacher" element={<PortalPage/>}/><Route path="student" element={<PortalPage/>}/><Route path="parent" element={<PortalPage/>}/><Route path="platform" element={<PortalPage/>}/><Route path="*" element={<ModulePage/>}/></Route></Routes>}