import { useEffect, useState, type FormEvent } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import * as I from "lucide-react";
import { uid, useSite, type Block, type Kind, type Site } from "./store";

const ADMIN_SLUG = "/author-studio-portal";
const KINDS: Kind[] = ["text", "stat", "result", "image", "video"];
const ICONS: Record<string, I.LucideIcon> = { Wind: I.Wind, Activity: I.Activity, Shield: I.ShieldAlert, Flask: I.FlaskConical, Gauge: I.Gauge, Users: I.Users, Target: I.Target, Wrench: I.Wrench };

function badgeCls(t = ""): string {
  const s = t.toLowerCase();
  if (s.includes("fail")) return "bad"; if (s.includes("pass") || s.includes("complete")) return "good";
  if (s.includes("plan") || s.includes("upcoming")) return "mute"; return "warm";
}
function pick(cb: (d: string) => void) {
  const i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
  i.onchange = () => {
    const f = i.files?.[0]; if (!f) return; const img = new Image(), u = URL.createObjectURL(f);
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height); cb(c.toDataURL("image/jpeg", 0.82)); URL.revokeObjectURL(u);
    };
    img.src = u;
  };
  i.click();
}
function embed(u: string): { t: "f" | "v"; s: string } | null {
  const y = u.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); if (y) return { t: "f", s: `https://www.youtube-nocookie.com/embed/${y[1]}` };
  const v = u.match(/vimeo\.com\/(\d+)/); if (v) return { t: "f", s: `https://player.vimeo.com/video/${v[1]}` };
  return /\.(mp4|webm)(\?|$)/i.test(u) ? { t: "v", s: u } : null;
}
function Ed({ v, on, multi, cls }: { v: string; on: (s: string) => void; multi?: boolean; cls?: string }) {
  const { edit } = useSite();
  if (!edit) return v ? <span className={cls}>{v}</span> : null;
  return multi ? <textarea className={`ed ${cls ?? ""}`} rows={4} value={v} onChange={e => on(e.target.value)} /> : <input className={`ed ${cls ?? ""}`} value={v} onChange={e => on(e.target.value)} />;
}
function Logo({ k, label }: { k: "mak" | "bme" | "team"; label: string }) {
  const { site, edit, mutate } = useSite(); const [bad, setBad] = useState(false); const s = site.logos[k];
  return <div className={`logo ${edit ? "clk" : ""}`} title={label} onClick={() => edit && pick(d => { setBad(false); mutate(x => { x.logos[k] = d; }); })}>
    {s && !bad ? <img src={s} alt={label} onError={() => setBad(true)} /> : <span>{label}</span>}</div>;
}
function Media({ b, set }: { b: Block; set: (p: Partial<Block>) => void }) {
  const { edit } = useSite(); const src = b.src ?? ""; const em = b.kind === "video" ? embed(src) : null;
  return <div className="media">
    {b.kind === "image" && src ? <img src={src} alt={b.title} loading="lazy" />
      : em ? (em.t === "f" ? <iframe src={em.s} title={b.title} allowFullScreen loading="lazy" /> : <video src={em.s} controls playsInline preload="metadata" />)
      : <div className="slot"><I.ImagePlus size={28} /><span>{b.kind === "video" ? "Video" : "Image"}: awaiting upload</span></div>}
    {edit && <div className="mctl"><input placeholder="Paste URL (YouTube, Vimeo, mp4 or image)" value={src.startsWith("data:") ? "" : src} onChange={e => set({ src: e.target.value })} />
      {b.kind === "image" && <button className="btn sm" onClick={() => pick(d => set({ src: d }))}><I.Upload size={14} /> Upload</button>}</div>}
  </div>;
}
function BlockView({ b, set, del, mv }: { b: Block; set: (p: Partial<Block>) => void; del: () => void; mv: (d: -1 | 1) => void }) {
  const { edit } = useSite(); const Ic = ICONS[b.icon ?? ""];
  return <motion.div className={`card k-${b.kind}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, ease: "easeOut" }} whileHover={{ y: -5 }}>
    {edit && <div className="ctl"><button onClick={() => mv(-1)}><I.ArrowUp size={14} /></button><button onClick={() => mv(1)}><I.ArrowDown size={14} /></button><button onClick={del}><I.Trash2 size={14} /></button>
      <select value={b.kind} onChange={e => set({ kind: e.target.value as Kind })}>{KINDS.map(k => <option key={k}>{k}</option>)}</select>
      <select value={b.icon ?? ""} onChange={e => set({ icon: e.target.value })}><option value="">no icon</option>{Object.keys(ICONS).map(k => <option key={k}>{k}</option>)}</select></div>}
    {Ic && <Ic className="ico" size={26} />}
    {(b.kind === "image" || b.kind === "video") && <Media b={b} set={set} />}
    {b.kind === "stat" && <div className="big"><Ed v={b.badge ?? ""} on={v => set({ badge: v })} /></div>}
    {(b.kind === "result" || b.kind === "text") && (b.badge || edit) && <span className={`badge ${badgeCls(b.badge)}`}><Ed v={b.badge ?? ""} on={v => set({ badge: v })} /></span>}
    <h3><Ed v={b.title} on={v => set({ title: v })} /></h3>
    {(b.body || edit) && <p className="body"><Ed multi v={b.body} on={v => set({ body: v })} /></p>}
  </motion.div>;
}
function BlockList({ get }: { get: (s: Site) => Block[] }) {
  const { site, mutate, edit } = useSite(); const bl = get(site);
  return <><div className="grid">{bl.map((b, i) => <BlockView key={b.id} b={b}
    set={p => mutate(s => { Object.assign(get(s)[i], p); })} del={() => mutate(s => { get(s).splice(i, 1); })}
    mv={d => mutate(s => { const l = get(s), j = i + d; if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; })} />)}</div>
    {edit && <button className="btn add" onClick={() => mutate(s => { get(s).push({ id: uid(), kind: "text", title: "New block", body: "" }); })}><I.Plus size={16} /> Add block</button>}</>;
}
function Row({ title, items }: { title: string; items: { to: string; t: string; s: string; badge: string }[] }) {
  return <section className="rowS"><h2>{title}</h2><div className="row">{items.map(x => <Link key={x.to} to={x.to}>
    <motion.div className="tile" whileHover={{ scale: 1.07, zIndex: 3 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
      <span className={`badge ${badgeCls(x.badge)}`}>{x.badge}</span><h3>{x.t}</h3><p>{x.s}</p></motion.div></Link>)}</div></section>;
}
function Home() {
  const { site, edit, mutate } = useSite();
  return <>
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(61,43,31,.96),rgba(31,46,46,.6) 55%,rgba(31,46,46,.15)),linear-gradient(0deg,#1F2E2E,transparent 35%),url(${site.hero.img})` }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow">Makerere University · BSc. Biomedical Engineering · Team Mediverse</p>
        <h1><Ed v={site.hero.title} on={v => mutate(s => { s.hero.title = v; })} /></h1>
        <p className="lead"><Ed multi v={site.hero.sub} on={v => mutate(s => { s.hero.sub = v; })} /></p>
        <div className="cta"><Link className="btn pri" to="/design-1"><I.Play size={16} /> Explore the journey</Link><Link className="btn" to="/design-3/separation"><I.Info size={16} /> Latest results</Link>
          {edit && <button className="btn" onClick={() => pick(d => mutate(s => { s.hero.img = d; }))}><I.ImagePlus size={16} /> Change team photo</button>}</div>
      </motion.div></section>
    <div className="wrap">
      <Row title="The Design Journey" items={site.pages.map(p => ({ to: `/${p.id}`, t: p.title, s: p.course, badge: p.status }))} />
      <Row title="Design III · What testing told us" items={(site.pages.find(p => p.id === "design-3")?.tabs ?? []).map(t => ({ to: `/design-3/${t.id}`, t: t.title, s: t.blocks[0]?.title ?? "", badge: t.blocks.find(b => b.kind === "result")?.badge ?? "Info" }))} />
      <h2 className="sec">The problem and our answer</h2><BlockList get={s => s.home} />
      <h2 className="sec">Team Mediverse</h2>
      <div className="team">{site.team.map((m, i) => <motion.div key={m.id} className="card member" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
        <div className={`avatar ${edit ? "clk" : ""}`} style={m.photo ? { backgroundImage: `url(${m.photo})` } : undefined} onClick={() => edit && pick(d => mutate(s => { s.team[i].photo = d; }))}>{!m.photo && m.name.split(" ").map(w => w[0]).slice(0, 2).join("")}</div>
        <h3><Ed v={m.name} on={v => mutate(s => { s.team[i].name = v; })} /></h3><p className="role"><Ed v={m.role} on={v => mutate(s => { s.team[i].role = v; })} /></p>
        <p className="body"><Ed multi v={m.bio} on={v => mutate(s => { s.team[i].bio = v; })} /></p>
        {edit && <button className="btn sm" onClick={() => mutate(s => { s.team.splice(i, 1); })}><I.Trash2 size={14} /> Remove</button>}</motion.div>)}</div>
      {edit && <button className="btn add" onClick={() => mutate(s => { s.team.push({ id: uid(), name: "New member", role: "Role", bio: "" }); })}><I.Plus size={16} /> Add member</button>}
      <p className="cred">Academic Supervisor: Dr. Robert Ssekitoleko · Mentors: Racheal Nalwoga, Jackline Winfred Baluka, Vivian Arinaitwe · With thanks to Eng. Solomon Piwun, Eng. Henry Kigenyi and Enid Obura.</p>
    </div></>;
}
function PageRoute() {
  const { id, tab } = useParams(); const { site, edit, mutate } = useSite();
  const pi = site.pages.findIndex(p => p.id === id), p = site.pages[pi];
  if (!p || !p.tabs.length) return <Navigate to="/" replace />;
  const t = p.tabs.find(x => x.id === tab);
  if (!t) return <Navigate to={`/${p.id}/${p.tabs[0].id}`} replace />;
  const ti = p.tabs.indexOf(t);
  return <div className="wrap page">
    <p className="eyebrow">{p.course}</p>
    <h1><Ed v={p.title} on={v => mutate(s => { s.pages[pi].title = v; })} /> <span className={`badge ${badgeCls(p.status)}`}><Ed v={p.status} on={v => mutate(s => { s.pages[pi].status = v; })} /></span></h1>
    <p className="intro"><Ed multi v={p.intro} on={v => mutate(s => { s.pages[pi].intro = v; })} /></p>
    <div className="tabs">{p.tabs.map(x => <Link key={x.id} to={`/${p.id}/${x.id}`} className={x.id === t.id ? "on" : ""}>{x.title}{x.id === t.id && <motion.i layoutId="u" className="under" />}</Link>)}
      {edit && <button className="btn sm" onClick={() => mutate(s => { const n = uid(); s.pages[pi].tabs.push({ id: n, title: "New tab", blocks: [] }); })}><I.Plus size={14} /> Tab</button>}</div>
    {edit && <div className="tabed"><input className="ed" value={t.title} onChange={e => mutate(s => { s.pages[pi].tabs[ti].title = e.target.value; })} />
      {p.tabs.length > 1 && <button className="btn sm" onClick={() => mutate(s => { s.pages[pi].tabs.splice(ti, 1); })}><I.Trash2 size={14} /> Delete tab</button>}</div>}
    <BlockList key={t.id} get={s => s.pages[pi].tabs[ti].blocks} />
    <div className="pn">{ti > 0 && <Link className="btn" to={`/${p.id}/${p.tabs[ti - 1].id}`}><I.ChevronLeft size={16} /> Previous</Link>}{ti < p.tabs.length - 1 && <Link className="btn pri" to={`/${p.id}/${p.tabs[ti + 1].id}`}>Next <I.ChevronRight size={16} /></Link>}</div>
  </div>;
}
function Login() {
  const { login } = useSite(); const nav = useNavigate(); const [u, setU] = useState(""), [pw, setPw] = useState(""), [err, setErr] = useState(""), [n, setN] = useState(0), [show, setShow] = useState(false);
  useEffect(() => { const m = document.createElement("meta"); m.name = "robots"; m.content = "noindex,nofollow"; document.head.appendChild(m); return () => { m.remove(); }; }, []);
  const go = (e: FormEvent) => { e.preventDefault(); if (n >= 5) { setErr("Locked. Try again later."); return; } if (login(u, pw)) nav("/"); else { setN(n + 1); setErr("Access Denied"); } };
  return <form className="login card" onSubmit={go}><h2>Administrator Authentication</h2>
    <input placeholder="Admin username / email" value={u} onChange={e => setU(e.target.value)} autoComplete="username" />
    <input placeholder="Admin password" type={show ? "text" : "password"} value={pw} onChange={e => setPw(e.target.value)} autoComplete="current-password" />
    <label className="chk"><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> Show password</label>
    {err && <p className="err">{err}</p>}<button className="btn pri">Sign in</button></form>;
}
function Toolbar() {
  const { authed, edit, setEdit, site, replace, reset, logout } = useSite();
  if (!authed) return null;
  const dl = (name: string, text: string) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" })); a.download = name; a.click(); };
  const imp = () => { const i = document.createElement("input"); i.type = "file"; i.accept = ".json"; i.onchange = async () => { const f = i.files?.[0]; if (!f) return; try { replace(JSON.parse(await f.text()) as Site); } catch { alert("Invalid JSON file"); } }; i.click(); };
  return <div className="tb"><button className={`btn sm ${edit ? "pri" : ""}`} onClick={() => setEdit(!edit)}>{edit ? <><I.Eye size={14} /> Preview</> : <><I.Pencil size={14} /> Edit</>}</button>
    <button className="btn sm" onClick={() => dl("data.ts", `import type { Site } from "./store";\nexport const initial: Site = ${JSON.stringify(site, null, 2)};\n`)}><I.Download size={14} /> Export .ts</button>
    <button className="btn sm" onClick={() => dl("site.json", JSON.stringify(site, null, 2))}><I.FileJson size={14} /> JSON</button>
    <button className="btn sm" onClick={imp}><I.Upload size={14} /> Import</button>
    <button className="btn sm" onClick={() => { if (confirm("Reset all content to defaults?")) reset(); }}><I.RotateCcw size={14} /> Reset</button>
    <button className="btn sm" onClick={logout}><I.LogOut size={14} /> Logout</button>
    <small>Autosaved in this browser. Export → replace src/data.ts → push to publish for everyone.</small></div>;
}
export default function App() {
  const loc = useLocation(); const { site } = useSite();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [loc.pathname]);
  return <><nav className="nav"><Link to="/" className="brand"><Logo k="team" label="Mediverse" /><b>Centripack</b></Link>
    <div className="links">{site.pages.map(p => <NavLink key={p.id} to={`/${p.id}`}>{p.title}</NavLink>)}</div>
    <div className="partners"><Logo k="mak" label="Makerere University" /><Logo k="bme" label="MakBME" /></div></nav>
    <AnimatePresence mode="wait"><motion.main key={loc.pathname.split("/").slice(0, 2).join("/")} initial={{ opacity: 0, y: 18, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
      <Routes location={loc}><Route path="/" element={<Home />} /><Route path={ADMIN_SLUG} element={<Login />} />
        <Route path="/:id" element={<RedirectFirst />} /><Route path="/:id/:tab" element={<PageRoute />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>
    </motion.main></AnimatePresence>
    <footer><div className="partners"><Logo k="mak" label="Makerere University" /><Logo k="bme" label="MakBME" /><Logo k="team" label="Mediverse" /></div>
      <p>Team Mediverse · Dept. of Physiology, School of Biomedical Sciences, College of Health Sciences, Makerere University, Kampala</p>
      <p>Student engineering research prototype. Not a certified medical device. Not for clinical use. © {new Date().getFullYear()}</p></footer><Toolbar /></>;
}
function RedirectFirst() { const { id } = useParams(); const { site } = useSite(); const p = site.pages.find(x => x.id === id); return <Navigate to={p?.tabs[0] ? `/${p.id}/${p.tabs[0].id}` : "/"} replace />; }
