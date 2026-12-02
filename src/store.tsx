import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { initial } from "./data";
export type Kind = "text" | "stat" | "result" | "image" | "video";
export interface Block { id: string; kind: Kind; icon?: string; title: string; body: string; src?: string; badge?: string }
export interface Tab { id: string; title: string; blocks: Block[] }
export interface Page { id: string; title: string; course: string; status: string; intro: string; tabs: Tab[] }
export interface Member { id: string; name: string; role: string; bio: string; photo?: string }
export interface Site {
  hero: { title: string; sub: string; img: string };
  logos: { mak: string; bme: string; team: string };
  home: Block[]; team: Member[]; pages: Page[];
}
interface Ctx {
  site: Site; edit: boolean; authed: boolean;
  setEdit: (v: boolean) => void; mutate: (fn: (s: Site) => void) => void;
  login: (u: string, p: string) => boolean; logout: () => void;
  reset: () => void; replace: (s: Site) => void;
}
const KEY = "mv-site-v1", AUTH = "mv-auth";
const C = createContext<Ctx | null>(null);
export const uid = () => Math.random().toString(36).slice(2, 9);
export function useSite(): Ctx { const c = useContext(C); if (!c) throw new Error("SiteProvider missing"); return c; }
function load(): Site {
  try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r) as Site; } catch { /* ignore */ }
  return structuredClone(initial);
}
export function SiteProvider({ children }: { children: ReactNode }) {
  const [site, setSite] = useState<Site>(load);
  const [edit, setEdit] = useState(false);
  const [authed, setAuthed] = useState(() => Number(sessionStorage.getItem(AUTH) ?? 0) > Date.now());
  useEffect(() => {
    const t = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(site)); } catch { alert("Storage full: export your site data and use smaller images."); } }, 600);
    return () => clearTimeout(t);
  }, [site]);
  const mutate = (fn: (s: Site) => void) => setSite(p => { const n = structuredClone(p); fn(n); return n; });
  const login = (u: string, p: string) => {
    const U = import.meta.env.VITE_ADMIN_USERNAME ?? "mediverse-admin", P = import.meta.env.VITE_ADMIN_PASSWORD ?? "PASSWORD";
    if (u === U && p === P) { sessionStorage.setItem(AUTH, String(Date.now() + 8 * 3600e3)); setAuthed(true); return true; }
    return false;
  };
  const logout = () => { sessionStorage.removeItem(AUTH); setAuthed(false); setEdit(false); };
  const reset = () => { localStorage.removeItem(KEY); setSite(structuredClone(initial)); };
  return <C.Provider value={{ site, edit: edit && authed, authed, setEdit, mutate, login, logout, reset, replace: setSite }}>{children}</C.Provider>;
}
