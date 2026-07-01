import { useState, useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, Cell } from "recharts";

// ─── WRISTR Brand Colors ───────────────────────────────────────────────
const C = {
  lemon: "#D0ED00",
  smokey: "#122022",
  cloud: "#EFEFEF",
  iceIceBaby: "#A3C0C5",
  bubbleGum: "#EFD0F7",
  granny: "#CCC7B4",
  berry: "#4C4CC3",
  apple: "#19C8AA",
  white: "#FFFFFF",
};

// ─── DATA ──────────────────────────────────────────────────────────────
const platformData = [
  { name: "Instagram", followers: 56690, impressions: 197080, interactions: 158, posts: 19 },
  { name: "TikTok", followers: 12650, impressions: 546, interactions: 8, posts: 9 },
];

const tiktokTop = [
  { title: "Schmerzen als Kind", views: 98000 },
  { title: "Meet Senna", views: 89200 },
  { title: "pov: die Kollegin", views: 82000 },
  { title: "Wrist-Vorhersage", views: 69000 },
  { title: "Motus Armband", views: 65200 },
  { title: "Wrist entdecken", views: 55100 },
];

const hashtagData = [
  { tag: "#elegant", views: 22260 },
  { tag: "#outfitinspo", views: 12900 },
  { tag: "#watchstyle", views: 12270 },
  { tag: "#uhrenarmband", views: 9224 },
  { tag: "#wriststyle", views: 8451 },
  { tag: "#style", views: 8273 },
  { tag: "#armband", views: 8273 },
  { tag: "#smartwatch", views: 8273 },
];

const geoData = [
  { country: "Germany", pct: 89.25 },
  { country: "Austria", pct: 6.47 },
  { country: "Switzerland", pct: 2.33 },
  { country: "Italy", pct: 0.34 },
  { country: "Luxembourg", pct: 0.25 },
  { country: "Other", pct: 1.36 },
];

const seasonalMoods = [
  { q: "Q1 Jan–Mar", mood: "Anthrazit, Nebel", hex: "#6B7B82" },
  { q: "Q2 Apr–Jun", mood: "Moosgrün", hex: "#4A6741" },
  { q: "Q3 Jul–Sep", mood: "Sand, Golden Hour", hex: "#C8A96E" },
  { q: "Q4 Oct–Dec", mood: "Warmes Licht, Schichten", hex: "#B5734A" },
];

const contentFormats = [
  { label: "ASMR Unboxing", desc: "Material-Haptik als sensorisches Erlebnis", icon: "◎" },
  { label: "Macro Shot", desc: "Extreme Nahaufnahme — Textur, Nähte, Oberfläche", icon: "⊕" },
  { label: "Lifestyle POV", desc: "Alltagsmomente mit WRISTR am Handgelenk", icon: "◈" },
  { label: "B2B Visual", desc: "Corporate-Look — minimalistisch, professionell", icon: "◧" },
];

const logoNogos = [
  "Identische Farbkombinationen",
  "Einfarbig (nur Bildmarke)",
  "Beliebige Farbkombinationen",
  "Schatten",
  "Verringerte Deckkraft",
  "Stauchen",
  "Strecken",
  "Drehen",
  "Falsche Proportionen",
  "Nur Wortmarke",
  "Outlines",
  "3D Effekte",
];

const doList = [
  "Makro-Detail-Shots der Materialien",
  "ASMR-Qualität bei Video — Klang des Bandes, Haptik zeigen",
  "Apple Watch Lifestyle — Hände, Handgelenk, alltäglich elegant",
  "Sensorisches Storytelling — Materialqualität spürbar machen",
  "Ruhige Schnitte & Sound-Design",
  "9:16 Videoformat mit Subtitles",
];

const dontList = [
  "Kein Visual Noise / überladene Grafiken",
  "Keine lauten Farben oder Schriften",
  "Kein Trend-Chasing",
  "Keine lauten Claims — Eleganz durch Zurückhaltung",
  "Kein Produkt ohne Watch",
  "Apple Watch / Apple Logo im Fokus",
  "Produkte mit apfelband-Logo",
  "Unscharfe oder niedrigauflösende Bilder",
];

const fonts = [
  { name: "WRISTR-Nord Bold", role: "Display / Headlines", sample: "MAKE IT YOURS", style: { fontWeight: 900, letterSpacing: "-0.02em" } },
  { name: "California Freestyle", role: "Accent / Decorative", sample: "Yours", style: { fontStyle: "italic", fontWeight: 400 } },
  { name: "Montserrat Regular", role: "Body / UI Text", sample: "Armbänder für alle Smartwatches", style: { fontWeight: 400 } },
  { name: "Saira 400–700", role: "Digital / Web UI", sample: "D2C + B2B Corporate", style: { fontWeight: 500 } },
];

const usps = [
  { label: "1M+", sub: "Armbänder verschickt" },
  { label: "500K+", sub: "Kunden" },
  { label: "69.3K", sub: "Social Follower" },
  { label: "20+", sub: "Team Members" },
];

// ─── NAV TABS ─────────────────────────────────────────────────────────
const TABS = ["Overview", "Brand", "Visual System", "Analytics", "Content"];

// ─── CUSTOM TOOLTIP ───────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: C.smokey, border: `1px solid ${C.lemon}30`, borderRadius: 8, padding: "8px 12px" }}>
        <p style={{ color: C.lemon, fontSize: 11, fontWeight: 600, marginBottom: 2 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: C.cloud, fontSize: 12 }}>
            {p.name}: <span style={{ color: C.white }}>{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// ─── STAT CARD ────────────────────────────────────────────────────────
function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{
      background: C.smokey,
      border: `1px solid ${accent || C.lemon}20`,
      borderRadius: 16,
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      transition: "border-color 200ms cubic-bezier(0.23,1,0.32,1)",
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = `${accent || C.lemon}60`}
      onMouseLeave={e => e.currentTarget.style.borderColor = `${accent || C.lemon}20`}
    >
      <span style={{ color: C.iceIceBaby, fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</span>
      <span style={{ color: accent || C.lemon, fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}>{value}</span>
      {sub && <span style={{ color: C.granny, fontSize: 12 }}>{sub}</span>}
    </div>
  );
}

// ─── COLOR SWATCH ─────────────────────────────────────────────────────
function ColorSwatch({ name, hex, usage }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(hex);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div onClick={copy} style={{ cursor: "pointer", borderRadius: 12, overflow: "hidden", border: `1px solid #FFFFFF12` }}>
      <div style={{ background: hex, height: 64, transition: "height 200ms cubic-bezier(0.23,1,0.32,1)" }}
        onMouseEnter={e => e.currentTarget.style.height = "80px"}
        onMouseLeave={e => e.currentTarget.style.height = "64px"}
      />
      <div style={{ background: "#1a2e30", padding: "10px 12px" }}>
        <div style={{ color: C.white, fontSize: 12, fontWeight: 600 }}>{name}</div>
        <div style={{ color: copied ? C.lemon : C.granny, fontSize: 11, fontFamily: "monospace", marginTop: 2, transition: "color 150ms" }}>
          {copied ? "Copied!" : hex}
        </div>
        {usage && <div style={{ color: C.iceIceBaby, fontSize: 10, marginTop: 4 }}>{usage}</div>}
      </div>
    </div>
  );
}

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────
function AnimCounter({ target, suffix = "", duration = 1200 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const start = Date.now();
        const tick = () => {
          const elapsed = Date.now() - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setVal(Math.round(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>;
}

// ─── SECTION HEADER ───────────────────────────────────────────────────
function SectionHeader({ label, title, accent = C.lemon }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <div style={{ width: 24, height: 2, background: accent }} />
        <span style={{ color: accent, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</span>
      </div>
      <h2 style={{ color: C.white, fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", margin: 0 }}>{title}</h2>
    </div>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────
export default function WRISTRDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [hoveredTab, setHoveredTab] = useState(null);

  return (
    <div style={{
      background: "#0d1a1b",
      minHeight: "100vh",
      fontFamily: "'Outfit', 'Satoshi', system-ui, sans-serif",
      color: C.white,
    }}>

      {/* ── TOP NAV ── */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "#0d1a1bdd",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid #FFFFFF0A`,
        padding: "0 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 56,
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="32" height="20" viewBox="0 0 32 20" fill="none">
            <path d="M0 10 L6 3 L12 14 L18 3 L24 14 L30 7" stroke={C.lemon} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <span style={{ color: C.white, fontWeight: 800, fontSize: 15, letterSpacing: "0.1em" }}>WRISTR</span>
          <span style={{ color: C.lemon, fontSize: 9, fontWeight: 700, letterSpacing: "0.08em", background: `${C.lemon}18`, padding: "2px 7px", borderRadius: 4, marginLeft: 4 }}>BRAND OS</span>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2 }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab;
            return (
              <button key={tab} onClick={() => setActiveTab(tab)}
                onMouseEnter={() => setHoveredTab(tab)}
                onMouseLeave={() => setHoveredTab(null)}
                style={{
                  background: isActive ? `${C.lemon}15` : hoveredTab === tab ? `${C.white}06` : "transparent",
                  border: isActive ? `1px solid ${C.lemon}40` : "1px solid transparent",
                  color: isActive ? C.lemon : C.granny,
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: isActive ? 700 : 500,
                  cursor: "pointer",
                  transition: "all 180ms cubic-bezier(0.23,1,0.32,1)",
                  letterSpacing: "0.01em",
                }}
              >{tab}</button>
            );
          })}
        </div>

        {/* Badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.apple, boxShadow: `0 0 6px ${C.apple}80` }} />
          <span style={{ color: C.iceIceBaby, fontSize: 12 }}>2026 · Rebranded Jul 2024</span>
        </div>
      </nav>

      {/* ── CONTENT ── */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "40px 24px" }}>

        {/* ═══════════════════════════════════════════ OVERVIEW ═══ */}
        {activeTab === "Overview" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>

            {/* Hero */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
              <div>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 16 }}>
                  Dein Brand am Handgelenk
                </div>
                <h1 style={{ fontSize: 52, fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.0, margin: "0 0 20px" }}>
                  WRISTR<br />
                  <span style={{ color: C.lemon }}>Brand OS</span>
                </h1>
                <p style={{ color: C.iceIceBaby, fontSize: 15, lineHeight: 1.7, maxWidth: "52ch", margin: "0 0 28px" }}>
                  Smarte, nachhaltige Smartwatch-Armbänder. Minimal, zeitlos, sensorisch. D2C + B2B Corporate. Ursprünglich gegründet 2019 als <em>apfelband</em> — rebranded zu WRISTR im Juli 2024.
                </p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {["Minimal", "Zeitlos", "Sensorisch", "D2C + B2B"].map(tag => (
                    <span key={tag} style={{ color: C.lemon, fontSize: 12, fontWeight: 600, border: `1px solid ${C.lemon}40`, borderRadius: 100, padding: "4px 12px" }}>{tag}</span>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div style={{ background: `${C.smokey}80`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.iceIceBaby, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Brand Timeline</div>
                {[
                  { year: "2019", event: "Nathanael kauft erste Apple Watch — Instagram-Blog entsteht" },
                  { year: "2021", event: "apfelband.de startet — Umzug ins erste Büro in Rheinzabern, 20+ Mitarbeiter" },
                  { year: "2024 Feb", event: "Umzug nach Zeiskam — größeres Büro & Lager" },
                  { year: "2024 Jul", event: "Rebranding: apfelband → WRISTR. Alle Smartwatches, nicht nur Apple Watch" },
                  { year: "Now", event: "1M+ Armbänder, 500K+ Kunden, 69.3K Social Follower" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, marginBottom: 16, position: "relative" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 20 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: i === 4 ? C.lemon : C.iceIceBaby, flexShrink: 0, marginTop: 4 }} />
                      {i < 4 && <div style={{ width: 1, flex: 1, background: "#FFFFFF18", marginTop: 4 }} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: i === 4 ? C.lemon : C.granny, fontSize: 11, fontWeight: 700, marginBottom: 2 }}>{item.year}</div>
                      <div style={{ color: C.cloud, fontSize: 13, lineHeight: 1.5 }}>{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KPI Strip */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {usps.map((u, i) => (
                <div key={i} style={{
                  background: i === 0 ? `${C.lemon}10` : `${C.smokey}60`,
                  border: `1px solid ${i === 0 ? C.lemon + "40" : "#FFFFFF0A"}`,
                  borderRadius: 16, padding: "24px 20px",
                  textAlign: "center",
                }}>
                  <div style={{ color: i === 0 ? C.lemon : C.white, fontSize: 36, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>
                    <AnimCounter target={parseInt(u.label.replace(/[^0-9]/g, ""))} suffix={u.label.replace(/[0-9.]/g, "")} />
                  </div>
                  <div style={{ color: C.granny, fontSize: 12, marginTop: 6 }}>{u.sub}</div>
                </div>
              ))}
            </div>

            {/* Positioning */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.apple, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Do's</div>
                {doList.map((d, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: C.apple, flexShrink: 0, marginTop: 6 }} />
                    <span style={{ color: C.cloud, fontSize: 13, lineHeight: 1.5 }}>{d}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: "#FF6B6B", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Don'ts</div>
                {dontList.map((d, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#FF6B6B", flexShrink: 0, marginTop: 6 }} />
                    <span style={{ color: C.granny, fontSize: 13, lineHeight: 1.5 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* USPs */}
            <div style={{ background: `${C.lemon}08`, border: `1px solid ${C.lemon}20`, borderRadius: 20, padding: 28 }}>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Unique Selling Points</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {[
                  { label: "Universal Fit", detail: "Apple Watch kompatibel (alle Größen) + alle Smartwatch-Modelle" },
                  { label: "Nachhaltig", detail: "Nachhaltige Materialien — vegane Optionen verfügbar" },
                  { label: "D2C + B2B", detail: "Direktverkauf UND Corporate Gifting für Unternehmen" },
                  { label: "58.1K+", detail: "Instagram-Follower — große, reaktivierbare Audience-Base" },
                ].map((u, i) => (
                  <div key={i}>
                    <div style={{ color: C.lemon, fontWeight: 800, fontSize: 16, marginBottom: 6 }}>{u.label}</div>
                    <div style={{ color: C.iceIceBaby, fontSize: 12, lineHeight: 1.6 }}>{u.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════ BRAND ═══ */}
        {activeTab === "Brand" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>

            <SectionHeader label="Brand Identity" title="Werte & Persönlichkeit" />

            {/* Voice pillars */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[
                { label: "Minimal", desc: "Eleganz durch Zurückhaltung. Keine lauten Claims. Design, das atmet.", accent: C.lemon },
                { label: "Sensorisch", desc: "Materialqualität spürbar machen. ASMR-Storytelling. Haptik zeigen, nicht beschreiben.", accent: C.apple },
                { label: "Zeitlos", desc: "Kein Trend-Chasing. Nachhaltiger Stil. Die Uhr ist ein Werkzeug — das Band ist Ausdruck.", accent: C.iceIceBaby },
              ].map((p, i) => (
                <div key={i} style={{
                  background: `${C.smokey}60`,
                  border: `1px solid ${p.accent}25`,
                  borderRadius: 20, padding: 28,
                  transition: "border-color 200ms",
                }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = `${p.accent}60`}
                  onMouseLeave={e => e.currentTarget.style.borderColor = `${p.accent}25`}
                >
                  <div style={{ color: p.accent, fontSize: 22, fontWeight: 900, letterSpacing: "-0.02em", marginBottom: 12 }}>{p.label}</div>
                  <div style={{ color: C.iceIceBaby, fontSize: 14, lineHeight: 1.7 }}>{p.desc}</div>
                </div>
              ))}
            </div>

            {/* Tonality */}
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 32 }}>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Brand Tonalität</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  {[
                    { label: "Ruhig & Klar", bar: 95 },
                    { label: "Ästhetisch", bar: 90 },
                    { label: "Authentisch", bar: 85 },
                    { label: "Innovativ", bar: 80 },
                    { label: "Zugänglich", bar: 70 },
                  ].map((t, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span style={{ color: C.cloud, fontSize: 13 }}>{t.label}</span>
                        <span style={{ color: C.granny, fontSize: 12 }}>{t.bar}%</span>
                      </div>
                      <div style={{ height: 4, background: "#FFFFFF12", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${t.bar}%`, background: `linear-gradient(90deg, ${C.lemon}, ${C.apple})`, borderRadius: 2, transition: "width 800ms cubic-bezier(0.23,1,0.32,1)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: `${C.lemon}10`, border: `1px solid ${C.lemon}30`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Positioning Statement</div>
                <div style={{ color: C.white, fontSize: 22, fontWeight: 800, lineHeight: 1.4, marginBottom: 16 }}>
                  "Dein Brand am Handgelenk."
                </div>
                <div style={{ color: C.iceIceBaby, fontSize: 13, lineHeight: 1.7 }}>
                  Smarte, nachhaltige Armbänder für alle Smartwatches. Minimal, zeitlos, sensorisch.
                </div>
                <div style={{ marginTop: 20, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {["D2C", "B2B Corporate", "DACH Market", "Sustainable"].map(t => (
                    <span key={t} style={{ color: C.lemon, fontSize: 11, fontWeight: 600, background: `${C.lemon}15`, padding: "3px 10px", borderRadius: 100 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Seasonal Moods */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Saisonale Content-Palette</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {seasonalMoods.map((s, i) => (
                  <div key={i} style={{ borderRadius: 16, overflow: "hidden", border: `1px solid #FFFFFF0A` }}>
                    <div style={{ height: 80, background: `linear-gradient(135deg, ${s.hex}, ${s.hex}80)`, position: "relative" }}>
                      <div style={{ position: "absolute", bottom: 10, left: 12, color: "rgba(255,255,255,0.7)", fontSize: 10, fontWeight: 700, letterSpacing: "0.06em" }}>{s.q}</div>
                    </div>
                    <div style={{ background: "#1a2e30", padding: "12px 14px" }}>
                      <div style={{ color: C.white, fontSize: 13, fontWeight: 600 }}>{s.mood}</div>
                      <div style={{ color: C.granny, fontSize: 11, fontFamily: "monospace", marginTop: 4 }}>{s.hex}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content Formats */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Content-Formate</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                {contentFormats.map((f, i) => (
                  <div key={i} style={{
                    background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 16, padding: 20,
                    transition: "transform 200ms cubic-bezier(0.23,1,0.32,1), border-color 200ms",
                  }}
                    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.borderColor = `${C.lemon}30`; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "#FFFFFF0A"; }}
                  >
                    <div style={{ color: C.lemon, fontSize: 22, marginBottom: 10 }}>{f.icon}</div>
                    <div style={{ color: C.white, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{f.label}</div>
                    <div style={{ color: C.granny, fontSize: 12, lineHeight: 1.6 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Video rules */}
            <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28, display: "flex", gap: 40 }}>
              <div>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 12 }}>Video-Regeln</div>
                <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
                  {[
                    { label: "Format", val: "9:16" },
                    { label: "Schnitte", val: "Ruhig" },
                    { label: "Sound", val: "ASMR-Qualität" },
                    { label: "Subtitles", val: "Immer an" },
                  ].map((r, i) => (
                    <div key={i} style={{ textAlign: "center" }}>
                      <div style={{ color: C.lemon, fontSize: 18, fontWeight: 800 }}>{r.val}</div>
                      <div style={{ color: C.granny, fontSize: 11, marginTop: 2 }}>{r.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════ VISUAL SYSTEM ═══ */}
        {activeTab === "Visual System" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>

            <SectionHeader label="Visual System" title="Logo, Farben & Typographie" />

            {/* Logo */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: C.cloud, borderRadius: 20, padding: 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <svg width="180" height="50" viewBox="0 0 180 50" fill="none">
                  <path d="M0 25 L14 8 L28 36 L42 8 L56 36 L70 18" stroke={C.lemon} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                  <text x="85" y="36" fill={C.smokey} fontWeight="900" fontSize="30" fontFamily="system-ui" letterSpacing="-1">WRISTR</text>
                </svg>
                <span style={{ color: C.granny, fontSize: 12 }}>Positiv / Hell</span>
              </div>
              <div style={{ background: C.smokey, borderRadius: 20, padding: 40, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, border: `1px solid #FFFFFF0A` }}>
                <svg width="180" height="50" viewBox="0 0 180 50" fill="none">
                  <path d="M0 25 L14 8 L28 36 L42 8 L56 36 L70 18" stroke={C.lemon} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
                  <text x="85" y="36" fill={C.white} fontWeight="900" fontSize="30" fontFamily="system-ui" letterSpacing="-1">WRISTR</text>
                </svg>
                <span style={{ color: C.granny, fontSize: 12 }}>Negativ / Dunkel</span>
              </div>
            </div>

            {/* Logo origin story */}
            <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Logo-Entstehung</div>
              <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
                {["Armband", "+", "Shaka-Geste (Wrist)", "+", "W-Buchstabe", "=", "Bildmarke"].map((item, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    {item === "+" || item === "=" ? (
                      <span style={{ color: C.granny, fontSize: 20 }}>{item}</span>
                    ) : item === "Bildmarke" ? (
                      <div>
                        <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
                          <path d="M0 14 L9 5 L18 22 L27 5 L36 22 L44 11" stroke={C.lemon} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <div style={{ color: C.lemon, fontSize: 11, marginTop: 4 }}>{item}</div>
                      </div>
                    ) : (
                      <div style={{ color: C.cloud, fontSize: 13, padding: "6px 14px", background: "#FFFFFF0A", borderRadius: 8 }}>{item}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Logo NO-GOs */}
            <div>
              <div style={{ color: "#FF6B6B", fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Logo NO-GOs</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {logoNogos.map((n, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#FF6B6B0A", border: "1px solid #FF6B6B20", borderRadius: 8 }}>
                    <span style={{ color: "#FF6B6B", fontSize: 12 }}>✕</span>
                    <span style={{ color: C.granny, fontSize: 12 }}>{n}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Firmenfarben — Klick zum Kopieren</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 12 }}>
                {[
                  { name: "Lemon", hex: C.lemon, usage: "CTA, Akzente, Logo-Mark" },
                  { name: "Smokey", hex: C.smokey, usage: "Header, Footer, Hintergrund" },
                  { name: "Cloud", hex: C.cloud, usage: "Seitenhintergrund, Text" },
                  { name: "White", hex: C.white, usage: "Karten, Inhalte" },
                ].map((c) => <ColorSwatch key={c.name} {...c} />)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { name: "Ice Ice Baby", hex: C.iceIceBaby, usage: "Sekundäre Elemente" },
                  { name: "Bubble-Gum", hex: C.bubbleGum, usage: "Saisonale Akzente" },
                  { name: "Granny", hex: C.granny, usage: "Neutrale Flächen" },
                  { name: "Berry", hex: C.berry, usage: "Highlight-Farbe" },
                ].map((c) => <ColorSwatch key={c.name} {...c} />)}
              </div>
            </div>

            {/* Typography */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Schriftarten</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {fonts.map((f, i) => (
                  <div key={i} style={{
                    background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 16,
                    padding: "20px 24px", display: "grid", gridTemplateColumns: "160px 1fr auto", alignItems: "center", gap: 24
                  }}>
                    <div>
                      <div style={{ color: C.white, fontSize: 13, fontWeight: 700 }}>{f.name}</div>
                      <div style={{ color: C.granny, fontSize: 11, marginTop: 2 }}>{f.role}</div>
                    </div>
                    <div style={{ color: C.cloud, fontSize: i === 0 ? 22 : i === 1 ? 20 : 16, ...f.style, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {f.sample}
                    </div>
                    <div style={{ color: C.iceIceBaby, fontSize: 10, fontFamily: "monospace", background: "#FFFFFF0A", padding: "3px 8px", borderRadius: 4, whiteSpace: "nowrap" }}>
                      {i === 0 ? "Headlines" : i === 1 ? "Accent" : i === 2 ? "Body" : "Web UI"}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography system */}
            <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Schriftsystem</div>
              <div style={{ borderBottom: `1px solid #FFFFFF10`, paddingBottom: 20, marginBottom: 20 }}>
                <div style={{ color: C.iceIceBaby, fontSize: 11, marginBottom: 6 }}>Display / H1 — WRISTR-Nord Bold, VA -20</div>
                <div style={{ color: C.white, fontSize: 42, fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1 }}>MAKE IT YOURS</div>
              </div>
              <div style={{ borderBottom: `1px solid #FFFFFF10`, paddingBottom: 20, marginBottom: 20 }}>
                <div style={{ color: C.iceIceBaby, fontSize: 11, marginBottom: 6 }}>Subheading — WRISTR-Nord Bold, VA -100</div>
                <div style={{ color: C.white, fontSize: 26, fontWeight: 900, letterSpacing: "-0.04em" }}>ARMBÄNDER FÜR ALLE</div>
              </div>
              <div>
                <div style={{ color: C.iceIceBaby, fontSize: 11, marginBottom: 6 }}>Body — Montserrat Regular</div>
                <div style={{ color: C.cloud, fontSize: 14, lineHeight: 1.7, maxWidth: "60ch" }}>
                  WRISTR bietet Armbänder für alle Smartwatches — Apple Watch, Samsung, Garmin und mehr. Zeitlos, nachhaltig, sensorisch gestaltet.
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Dekorationssystem</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                {[
                  { name: "W-Muster", desc: "Repetitives Zickzack-Muster als Hintergrund-Texture", preview: "zigzag" },
                  { name: "Ripped Paper", desc: "Abgerissener Rand für kreative Übergänge (Lemon / Smokey)", preview: "ripped" },
                  { name: "Tape Elements", desc: "Washi-Tape-Ästhetik für handgemachtes Gefühl", preview: "tape" },
                  { name: "Glass Effekt", desc: "Transparente Tiefe — sparsam einsetzen", preview: "glass" },
                  { name: "Foto-Rahmen", desc: "Polaroid-artige Rahmen um Bilder — leicht geneigt", preview: "frame" },
                  { name: "Pfeile", desc: "Handgezeichnete, minimale Richtungspfeile in Ice Blue", preview: "arrows" },
                ].map((el, i) => (
                  <div key={i} style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 14, overflow: "hidden" }}>
                    <div style={{ height: 60, background: "#1a2e30", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {el.preview === "zigzag" && (
                        <svg width="100" height="30" viewBox="0 0 100 30"><path d="M0 15 L10 5 L20 25 L30 5 L40 25 L50 5 L60 25 L70 5 L80 25 L90 5 L100 25" stroke={C.lemon} strokeWidth="1.5" fill="none" opacity="0.6"/></svg>
                      )}
                      {el.preview === "ripped" && (
                        <svg width="100" height="30" viewBox="0 0 100 30">
                          <path d="M0 20 Q10 15 20 18 Q30 22 40 16 Q50 12 60 19 Q70 24 80 17 Q90 13 100 20 L100 30 L0 30Z" fill={C.lemon} opacity="0.7"/>
                        </svg>
                      )}
                      {el.preview === "tape" && (
                        <div style={{ width: 80, height: 20, background: "#EFEFEF60", borderRadius: 2, transform: "rotate(-2deg)" }}/>
                      )}
                      {el.preview === "glass" && (
                        <div style={{ width: 60, height: 36, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, backdropFilter: "blur(8px)" }}/>
                      )}
                      {el.preview === "frame" && (
                        <div style={{ width: 36, height: 44, background: "#EFEFEF20", border: "2px solid #EFEFEF40", borderRadius: 2, transform: "rotate(3deg)" }}/>
                      )}
                      {el.preview === "arrows" && (
                        <svg width="60" height="30" viewBox="0 0 60 30"><path d="M5 10 Q20 2 35 15" stroke={C.iceIceBaby} strokeWidth="1.5" fill="none"/><path d="M30 10 L35 15 L28 18" stroke={C.iceIceBaby} strokeWidth="1.5" fill="none"/></svg>
                      )}
                    </div>
                    <div style={{ padding: "12px 14px" }}>
                      <div style={{ color: C.white, fontSize: 13, fontWeight: 600 }}>{el.name}</div>
                      <div style={{ color: C.granny, fontSize: 11, marginTop: 4, lineHeight: 1.5 }}>{el.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════ ANALYTICS ═══ */}
        {activeTab === "Analytics" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>

            <SectionHeader label="H1 2026 · Metricool" title="Social Media Analytics" />

            {/* Platform KPIs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              <StatCard label="Total Follower" value="69.3K" sub="+Instagram & TikTok" accent={C.lemon} />
              <StatCard label="Total Impressions" value="197.6K" sub="H1 2026" accent={C.apple} />
              <StatCard label="Instagram Follower" value="56.7K" sub="81.7% des Totals" accent={C.iceIceBaby} />
              <StatCard label="TikTok Follower" value="12.6K" sub="Stark wachsend" accent={C.bubbleGum} />
            </div>

            {/* IG vs TT */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>Instagram</div>
                <div style={{ color: C.granny, fontSize: 12, marginBottom: 24 }}>19 Posts · 0.40% Engagement</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                  {[
                    { l: "Impressions", v: "197.1K" },
                    { l: "Interactions", v: "158" },
                    { l: "Top Post Views", v: "19.2K" },
                    { l: "Engagement Rate", v: "0.40%" },
                  ].map((s, i) => (
                    <div key={i}>
                      <div style={{ color: C.lemon, fontWeight: 800, fontSize: 20 }}>{s.v}</div>
                      <div style={{ color: C.granny, fontSize: 11, marginTop: 2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#FF6B6B12", border: "1px solid #FF6B6B25", borderRadius: 10, padding: "10px 14px" }}>
                  <span style={{ color: "#FF8C8C", fontSize: 12 }}>Warnsignal: 197K Impressions bei nur 158 Interactions ist eine sehr niedrige Aktivierungsrate. Der Content wird gesehen, aber nicht genutzt.</span>
                </div>
              </div>

              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.bubbleGum, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>TikTok</div>
                <div style={{ color: C.granny, fontSize: 12, marginBottom: 24 }}>9 Posts · Algorithmische Reichweite</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                  {[
                    { l: "Top Video Views", v: "98K" },
                    { l: "Avg Top-6 Views", v: "76.6K" },
                    { l: "Posts (6 Monate)", v: "9" },
                    { l: "Max Engagement", v: "11.11%" },
                  ].map((s, i) => (
                    <div key={i}>
                      <div style={{ color: C.bubbleGum, fontWeight: 800, fontSize: 20 }}>{s.v}</div>
                      <div style={{ color: C.granny, fontSize: 11, marginTop: 2 }}>{s.l}</div>
                    </div>
                  ))}
                </div>
                <div style={{ background: `${C.apple}12`, border: `1px solid ${C.apple}25`, borderRadius: 10, padding: "10px 14px" }}>
                  <span style={{ color: C.apple, fontSize: 12 }}>Große Chance: Videos holen 55K–98K Views ohne viele Follower. Nur 9 Posts in 6 Monaten = 1x alle 3 Wochen. Viel ungenutztes Potenzial.</span>
                </div>
              </div>
            </div>

            {/* TikTok Top Videos */}
            <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>TikTok Top Videos</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {tiktokTop.map((v, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ color: C.granny, fontSize: 12, width: 18, textAlign: "right" }}>#{i + 1}</span>
                    <span style={{ color: C.cloud, fontSize: 13, flex: 1 }}>{v.title}</span>
                    <div style={{ flex: 2, height: 6, background: "#FFFFFF0A", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${(v.views / 98000) * 100}%`, background: i === 0 ? C.lemon : C.iceIceBaby, borderRadius: 3 }} />
                    </div>
                    <span style={{ color: i === 0 ? C.lemon : C.white, fontWeight: 700, fontSize: 13, width: 60, textAlign: "right" }}>{(v.views / 1000).toFixed(0)}K</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hashtags + Geo */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Top Hashtags (Views)</div>
                <div style={{ height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hashtagData} layout="vertical" margin={{ left: 0, right: 10 }}>
                      <XAxis type="number" tick={{ fill: C.granny, fontSize: 10 }} axisLine={false} tickLine={false} />
                      <YAxis type="category" dataKey="tag" tick={{ fill: C.cloud, fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="views" radius={[0, 4, 4, 0]}>
                        {hashtagData.map((_, i) => <Cell key={i} fill={i === 0 ? C.lemon : i < 3 ? C.iceIceBaby : "#FFFFFF25"} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
                <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Geo-Distribution</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {geoData.map((g, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ color: C.cloud, fontSize: 12, width: 100 }}>{g.country}</span>
                      <div style={{ flex: 1, height: 6, background: "#FFFFFF0A", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${g.pct}%`, background: i === 0 ? C.lemon : C.iceIceBaby, borderRadius: 3 }} />
                      </div>
                      <span style={{ color: i === 0 ? C.lemon : C.granny, fontWeight: i === 0 ? 700 : 400, fontSize: 12, width: 48, textAlign: "right" }}>{g.pct}%</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16, padding: "10px 14px", background: `${C.lemon}08`, border: `1px solid ${C.lemon}20`, borderRadius: 10 }}>
                  <span style={{ color: C.lemon, fontSize: 12 }}>89.25% DACH-Markt. Stark deutschsprachig konzentriert — passt zur D2C-Strategie.</span>
                </div>
              </div>
            </div>

            {/* Posting frequency insight */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              {[
                { title: "Instagram Posts/Monat", val: "~3.2", note: "19 Posts in 6 Monaten — zu wenig für Wachstum", warn: true },
                { title: "TikTok Posts/Monat", val: "~1.5", note: "9 Posts in 6 Monaten — deutlich zu wenig bei diesen Zahlen", warn: true },
                { title: "Optimales Posting-Ziel", val: "5–7x/Woche", note: "Kombiniert IG Reels + TikTok für maximale Reichweite", warn: false },
              ].map((item, i) => (
                <div key={i} style={{
                  background: `${C.smokey}60`,
                  border: `1px solid ${item.warn ? "#FF6B6B25" : `${C.lemon}25`}`,
                  borderRadius: 16, padding: 20
                }}>
                  <div style={{ color: item.warn ? "#FF8C8C" : C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>{item.title}</div>
                  <div style={{ color: C.white, fontSize: 28, fontWeight: 900, letterSpacing: "-0.03em", marginBottom: 6 }}>{item.val}</div>
                  <div style={{ color: C.granny, fontSize: 12, lineHeight: 1.5 }}>{item.note}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════════════════════════════════ CONTENT ═══ */}
        {activeTab === "Content" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 48 }}>

            <SectionHeader label="Content Strategy" title="Was funktioniert & Empfehlungen" />

            {/* Top performers */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Top Performing Content-Typen</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { type: "Conversational / Self-aware", example: '"du sagst dir jedes Mal das ist das letzte"', platform: "TikTok + IG", result: "Höchste Saves + Engagement", color: C.lemon },
                  { type: "Relatable POV-Hooks", example: '"pov: du bist die Kollegin mit dem Armband das alle fragen"', platform: "TikTok", result: "82K Views organic", color: C.apple },
                  { type: "Produkt + Humor", example: '"Formelles Outfit. Neon-Armband. Wir kennen das all..."', platform: "Instagram", result: "6 Comments — höchste IG Interaktion", color: C.iceIceBaby },
                  { type: "One Watch, Multi-Look", example: '"ein Watch. drei Looks. unendlich viele Möglichkeiten"', platform: "TikTok + IG", result: "210 IG Views + 46 TT", color: C.bubbleGum },
                ].map((t, i) => (
                  <div key={i} style={{
                    background: `${C.smokey}60`, border: `1px solid ${t.color}25`,
                    borderRadius: 16, padding: 22,
                    borderLeft: `3px solid ${t.color}`,
                  }}>
                    <div style={{ color: t.color, fontWeight: 700, fontSize: 14, marginBottom: 6 }}>{t.type}</div>
                    <div style={{ color: C.cloud, fontSize: 12, fontStyle: "italic", marginBottom: 10 }}>{t.example}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span style={{ color: t.color, fontSize: 11, background: `${t.color}15`, padding: "2px 8px", borderRadius: 100 }}>{t.platform}</span>
                      <span style={{ color: C.granny, fontSize: 11 }}>{t.result}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Posting time insight */}
            <div style={{ background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 20, padding: 28 }}>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>Beste Posting-Zeiten (aus Daten)</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 8 }}>
                {["06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"].map((t, i) => {
                  const hot = ["10:00", "19:00", "20:00", "21:00"].includes(t);
                  const warm = ["18:00", "22:00"].includes(t);
                  return (
                    <div key={i} style={{
                      background: hot ? `${C.lemon}20` : warm ? `${C.apple}10` : "#FFFFFF05",
                      border: `1px solid ${hot ? C.lemon + "50" : warm ? C.apple + "30" : "#FFFFFF0A"}`,
                      borderRadius: 8, padding: "10px 8px", textAlign: "center"
                    }}>
                      <div style={{ color: hot ? C.lemon : warm ? C.apple : C.granny, fontWeight: hot ? 700 : 400, fontSize: 12 }}>{t}</div>
                      {hot && <div style={{ color: C.lemon, fontSize: 9, marginTop: 2 }}>Best</div>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Strategic recommendations */}
            <div>
              <div style={{ color: C.lemon, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>Strategische Empfehlungen</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { priority: "Kritisch", title: "TikTok-Frequenz erhöhen", detail: "Von 1.5x/Monat auf 5–7x/Woche. Videos holen organisch 55K–98K Views — das ist zu gut um es zu ignorieren.", color: C.lemon },
                  { priority: "Kritisch", title: "Instagram Engagement aktivieren", detail: "0.40% Engagement Rate ist zu niedrig. CTAs stärken: Fragen stellen, Saves triggern, Produkt-Links in Bio nutzen.", color: "#FF8C8C" },
                  { priority: "Hoch", title: "Brand Voice konsistent halten", detail: "Conversational & self-aware Content performt besser als Marken-Statements. Mehr POV, weniger Produktbeschreibungen.", color: C.apple },
                  { priority: "Hoch", title: "#elegant als Primär-Hashtag pushen", detail: "22.26K Views aus einem einzigen Post. Dieser Hashtag holt ein breiteres Mode-Publikum weit über die Watch-Community hinaus.", color: C.iceIceBaby },
                  { priority: "Mittel", title: "B2B Content-Linie starten", detail: "Corporate Gifting ist ein USP — aber unsichtbar im Social Content. Separate Inhaltsreihe für Büro/Corporate-Kontext.", color: C.bubbleGum },
                  { priority: "Mittel", title: "Cross-Posting optimieren", detail: '"ein Watch. drei Looks." posted auf IG + TT gleichzeitig. Nicht alle Posts landen auf beiden Kanälen — systematisieren.', color: C.granny },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "16px 20px", background: `${C.smokey}60`, border: `1px solid #FFFFFF0A`, borderRadius: 14 }}>
                    <div style={{ flexShrink: 0, marginTop: 2 }}>
                      <span style={{ color: r.color, fontSize: 10, fontWeight: 700, background: `${r.color}15`, padding: "2px 8px", borderRadius: 100, whiteSpace: "nowrap" }}>{r.priority}</span>
                    </div>
                    <div>
                      <div style={{ color: C.white, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{r.title}</div>
                      <div style={{ color: C.granny, fontSize: 13, lineHeight: 1.6 }}>{r.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Content conflict note */}
            <div style={{ background: `${C.berry}12`, border: `1px solid ${C.berry}30`, borderRadius: 16, padding: 24 }}>
              <div style={{ color: C.bubbleGum, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>Brand Voice Konflikt — Wichtig</div>
              <div style={{ color: C.cloud, fontSize: 14, lineHeight: 1.7 }}>
                Das <strong style={{ color: C.lemon }}>Playbook PDF</strong> (laut, bold, Blackletter, Lemon-Kontrast, Tape/Ripped Paper) steht im Kontrast zur <strong style={{ color: C.iceIceBaby }}>Notion CI-Guideline</strong> (minimal, ASMR, ruhig, Eleganz durch Zurückhaltung). Die <strong style={{ color: C.apple }}>Analytics zeigen</strong> dass der conversational-laute Stil besser performt als der zurückhaltende. Eine bewusste Entscheidung ist nötig: Welche Richtung ist WRISTR?
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid #FFFFFF08`, padding: "20px 24px", textAlign: "center", marginTop: 40 }}>
        <span style={{ color: C.granny, fontSize: 12 }}>WRISTR Brand OS · Stand 08/2024 (Playbook) + H1 2026 (Analytics) · House of Sustainable Brands GmbH</span>
      </div>
    </div>
  );
}
