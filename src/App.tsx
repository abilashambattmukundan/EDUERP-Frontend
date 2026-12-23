import {lazy,Suspense,type ReactNode} from "react";
import {Navigate,Route,Routes} from "react-router-dom";
import {AppShell} from "./components/layout/AppShell";
const LandingPage=lazy(()=>import("./pages/LandingPage"));
const LoginPage=lazy(()=>import("./pages/LoginPage"));
const DashboardPage=lazy(()=>import("./pages/DashboardPage"));
const ModulePage=lazy(()=>import("./pages/ModulePage"));
const PortalPage=lazy(()=>import("./pages/PortalPage"));
function RouteLoading(){return <div role="status" aria-live="polite" className="route-loading"><span className="route-loading-mark">F</span><strong>Preparing your workspace…</strong></div>}
function LazyPage({children}:{children:ReactNode}){return <Suspense fallback={<RouteLoading/>}>{children}</Suspense>}
export default function App(){
 return <Routes>
  <Route path="/" element={<LazyPage><LandingPage/></LazyPage>}/>
  <Route path="/login" element={<LazyPage><LoginPage/></LazyPage>}/>
  <Route path="/auth" element={<Navigate to="/login" replace/>}/>
  <Route element={<AppShell/>}>
   <Route path="/app" element={<LazyPage><DashboardPage/></LazyPage>}/>
   <Route path="/teacher" element={<LazyPage><PortalPage/></LazyPage>}/>
   <Route path="/student" element={<LazyPage><PortalPage/></LazyPage>}/>
   <Route path="/parent" element={<LazyPage><PortalPage/></LazyPage>}/>
   <Route path="/platform" element={<LazyPage><PortalPage/></LazyPage>}/>
   <Route path="/edu-:moduleId" element={<LazyPage><ModulePage/></LazyPage>}/>
  </Route>
 </Routes>;
}
