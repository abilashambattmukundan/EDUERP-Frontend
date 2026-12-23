import {lazy,Suspense,type ReactNode} from "react";
import {Route,Routes} from "react-router-dom";
import {AppShell} from "./components/layout/AppShell";

const DashboardPage=lazy(()=>import("./pages/DashboardPage"));
const ModulePage=lazy(()=>import("./pages/ModulePage"));
const PortalPage=lazy(()=>import("./pages/PortalPage"));
const AuthExperiencePage=lazy(()=>import("./pages/AuthExperiencePage"));

function RouteLoading(){return <div role="status" aria-live="polite" style={{minHeight:"40vh",display:"grid",placeItems:"center",color:"#536078",fontSize:"14px"}}>Loading workspace…</div>}

function LazyPage({children}:{children:ReactNode}){return <Suspense fallback={<RouteLoading/>}>{children}</Suspense>}

export default function App(){return <Routes><Route path="/auth" element={<LazyPage><AuthExperiencePage/></LazyPage>}/><Route element={<AppShell/>}><Route index element={<LazyPage><DashboardPage/></LazyPage>}/><Route path="teacher" element={<LazyPage><PortalPage/></LazyPage>}/><Route path="student" element={<LazyPage><PortalPage/></LazyPage>}/><Route path="parent" element={<LazyPage><PortalPage/></LazyPage>}/><Route path="platform" element={<LazyPage><PortalPage/></LazyPage>}/><Route path="*" element={<LazyPage><ModulePage/></LazyPage>}/></Route></Routes>}