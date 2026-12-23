export type ThemePreference="light"|"dark"|"system";
export type ContrastPreference="standard"|"high";
export type ResolvedTheme="light"|"dark";
const THEME_KEY="forma-theme-preference";
const CONTRAST_KEY="forma-contrast-preference";
export function resolveTheme(preference:ThemePreference,systemPrefersDark:boolean):ResolvedTheme{return preference==="system"?(systemPrefersDark?"dark":"light"):preference;}
export function readThemePreference():ThemePreference{try{const value=window.localStorage.getItem(THEME_KEY);return value==="light"||value==="dark"||value==="system"?value:"system";}catch{return "system";}}
export function readContrastPreference():ContrastPreference{try{return window.localStorage.getItem(CONTRAST_KEY)==="high"?"high":"standard";}catch{return "standard";}}
export function persistAppearance(theme:ThemePreference,contrast:ContrastPreference):void{try{window.localStorage.setItem(THEME_KEY,theme);window.localStorage.setItem(CONTRAST_KEY,contrast);}catch{/* Storage restrictions must not block rendering. */}}
export function applyAppearance(root:Pick<HTMLElement,"dataset"|"style">,theme:ThemePreference,contrast:ContrastPreference,systemPrefersDark:boolean):void{const resolved=resolveTheme(theme,systemPrefersDark);root.dataset.theme=resolved;root.dataset.contrast=contrast;root.style.colorScheme=resolved;}
