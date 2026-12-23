import React from "react";
import ReactDOM from "react-dom/client";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter} from "react-router-dom";
import App from "./App";
import "./styles.css";
import "./styles/premium-experience.css";
import "./styles/public-entry.css";
import {registerServiceWorker} from "./lib/registerServiceWorker";
import {applyAppearance,readContrastPreference,readThemePreference} from "./lib/theme";
const applyInitialAppearance=()=>{
 const theme=readThemePreference(),contrast=readContrastPreference(),media=window.matchMedia("(prefers-color-scheme: dark)");
 const apply=()=>applyAppearance(document.documentElement,theme,contrast,media.matches);
 apply();media.addEventListener("change",apply);
};
applyInitialAppearance();
registerServiceWorker();
const queryClient=new QueryClient({defaultOptions:{queries:{staleTime:30000,retry:1,refetchOnWindowFocus:false},mutations:{retry:0}}});
ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><QueryClientProvider client={queryClient}><BrowserRouter><App/></BrowserRouter></QueryClientProvider></React.StrictMode>);
