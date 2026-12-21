import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import DashboardPage from "./pages/DashboardPage";
import ModulePage from "./pages/ModulePage";

export default function App() {
  return <Routes><Route element={<AppShell />}><Route index element={<DashboardPage />} /><Route path="*" element={<ModulePage />} /></Route></Routes>;
}