import { useState } from "react";

const components = [
  {
    id: "navbar",
    name: "Navbar",
    icon: "🔝",
    color: "#38BDF8",
    preview: (active, setActive) => (
      <div style={{ background: "#1a1a2e", borderRadius: 10, padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
        onClick={() => setActive(active === "nav-root" ? null : "nav-root")}>
        <div style={{ fontWeight: 800, color: "#38BDF8", fontSize: 16, outline: active === "nav-root" ? "2px dashed #38BDF8" : "2px dashed transparent", borderRadius: 4, padding: "2px 6px" }}>Logo</div>
        <div style={{ display: "flex", gap: 16, outline: active === "nav-links" ? "2px dashed #F472B6" : "2px dashed transparent", borderRadius: 4, padding: "2px 6px", cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "nav-links" ? null : "nav-links"); }}>
          {["Home", "About", "Projects", "Contact"].map(l => (
            <span key={l} style={{ color: "#aaa", fontSize: 13 }}>{l}</span>
          ))}
        </div>
        <div style={{ outline: active === "nav-btn" ? "2px dashed #34D399" : "2px dashed transparent", borderRadius: 6, cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "nav-btn" ? null : "nav-btn"); }}>
          <button style={{ background: "#38BDF8", border: "none", borderRadius: 6, padding: "6px 14px", color: "#000", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>Hire Me</button>
        </div>
      </div>
    ),
    structure: [
      {
        id: "nav-root",
        label: '<nav class="navbar">',
        color: "#38BDF8",
        job: "CONTAINER",
        why: "Controls the entire navbar layout. Sets display:flex, justify-content:space-between so logo goes left, links go center, button goes right.",
        css: `nav.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 16px 40px;\n  background: #fff;\n  /* Responsive: on mobile, hide links */\n}`,
        children: ["nav-links", "nav-btn"]
      },
      {
        id: "nav-links",
        label: '<div class="nav-links">',
        color: "#F472B6",
        job: "CONTAINER",
        why: "Groups the links together so they behave as one unit. You can hide all links with one class on mobile instead of hiding each individually.",
        css: `.nav-links {\n  display: flex;\n  gap: 32px;\n  list-style: none;\n}\n\n/* Mobile: hide all links at once */\n@media (max-width: 768px) {\n  .nav-links { display: none; }\n}`,
      },
      {
        id: "nav-btn",
        label: '<div class="nav-cta">',
        color: "#34D399",
        job: "COMPONENT",
        why: "Wraps the button so you can add spacing/positioning around it independently without affecting the button's own styles.",
        css: `.nav-cta {\n  /* Add margin or positioning here\n     without touching the button itself */\n}`,
      },
    ]
  },
  {
    id: "card",
    name: "Project Card",
    icon: "🃏",
    color: "#A78BFA",
    preview: (active, setActive) => (
      <div style={{ background: "#1a1a2e", borderRadius: 12, overflow: "hidden", maxWidth: 260, margin: "0 auto", outline: active === "card-root" ? "2px dashed #A78BFA" : "2px dashed transparent", cursor: "pointer" }}
        onClick={() => setActive(active === "card-root" ? null : "card-root")}>
        <div style={{ height: 130, background: "linear-gradient(135deg,#1e3a5f,#2d1b69)", display: "flex", alignItems: "center", justifyContent: "center", outline: active === "card-img" ? "2px dashed #FB923C" : "2px dashed transparent", cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "card-img" ? null : "card-img"); }}>
          <span style={{ fontSize: 36 }}>🖼️</span>
        </div>
        <div style={{ padding: 14, outline: active === "card-body" ? "2px dashed #34D399" : "2px dashed transparent", cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "card-body" ? null : "card-body"); }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#E2E8F0", marginBottom: 4 }}>Project Title</div>
          <div style={{ fontSize: 11, color: "#718096", marginBottom: 10 }}>Short description of what this project does and what tech was used.</div>
          <div style={{ display: "flex", gap: 8, outline: active === "card-btns" ? "2px dashed #F472B6" : "2px dashed transparent", borderRadius: 4, padding: "2px 0", cursor: "pointer" }}
            onClick={e => { e.stopPropagation(); setActive(active === "card-btns" ? null : "card-btns"); }}>
            <button style={{ flex: 1, background: "#A78BFA", border: "none", borderRadius: 6, padding: "6px 0", color: "#fff", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>Live ↗</button>
            <button style={{ flex: 1, background: "#2d2d4e", border: "none", borderRadius: 6, padding: "6px 0", color: "#aaa", fontSize: 11, fontWeight: 700, cursor: "pointer" }}>GitHub</button>
          </div>
        </div>
      </div>
    ),
    structure: [
      {
        id: "card-root",
        label: '<div class="card">',
        color: "#A78BFA",
        job: "COMPONENT",
        why: "The entire card is one self-contained unit. Border, shadow, border-radius, overflow:hidden (so image corners are rounded) all go here.",
        css: `.card {\n  border-radius: 12px;\n  overflow: hidden;  /* clips image corners */\n  box-shadow: 0 4px 20px rgba(0,0,0,0.1);\n  background: #fff;\n  /* On mobile: full width. On desktop: fixed width */\n  width: 100%;\n  max-width: 320px;\n}`,
      },
      {
        id: "card-img",
        label: '<div class="card-image">',
        color: "#FB923C",
        job: "CONTENT",
        why: "Controls the image dimensions. The img inside is set to width:100% height:100% object-fit:cover. Without this wrapper, the image has no fixed height.",
        css: `.card-image {\n  width: 100%;\n  height: 180px;  /* fixed height */\n  overflow: hidden;\n}\n.card-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover; /* no stretch/squish */\n}`,
      },
      {
        id: "card-body",
        label: '<div class="card-body">',
        color: "#34D399",
        job: "CONTAINER",
        why: "Adds padding around all the text content. Without this div, you'd have to add padding to every individual element (title, desc, buttons) separately.",
        css: `.card-body {\n  padding: 16px;\n  /* All content inside gets\n     the same padding automatically */\n}`,
      },
      {
        id: "card-btns",
        label: '<div class="card-actions">',
        color: "#F472B6",
        job: "CONTAINER",
        why: "Groups both buttons so they sit side by side with flex. Adds margin-top to push buttons away from description.",
        css: `.card-actions {\n  display: flex;\n  gap: 8px;\n  margin-top: 12px;\n}\n.card-actions button {\n  flex: 1; /* both buttons equal width */\n}`,
      },
    ]
  },
  {
    id: "hero",
    name: "Hero Section",
    icon: "🦸",
    color: "#F59E0B",
    preview: (active, setActive) => (
      <div style={{ background: "linear-gradient(135deg,#0f0c29,#302b63)", borderRadius: 12, padding: "30px 24px", outline: active === "hero-root" ? "2px dashed #F59E0B" : "2px dashed transparent", cursor: "pointer" }}
        onClick={() => setActive(active === "hero-root" ? null : "hero-root")}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div style={{ outline: active === "hero-text" ? "2px dashed #38BDF8" : "2px dashed transparent", borderRadius: 6, padding: 8, cursor: "pointer" }}
            onClick={e => { e.stopPropagation(); setActive(active === "hero-text" ? null : "hero-text"); }}>
            <div style={{ fontSize: 10, color: "#F59E0B", letterSpacing: 3, marginBottom: 6 }}>HELLO WORLD</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: "#fff", lineHeight: 1.2 }}>I Build Cool<br />Web Things</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 8, maxWidth: 200 }}>Full stack developer focused on clean UI and fast backends.</div>
            <div style={{ display: "flex", gap: 8, marginTop: 12, outline: active === "hero-btns" ? "2px dashed #34D399" : "2px dashed transparent", borderRadius: 4, padding: "2px 0", cursor: "pointer" }}
              onClick={e => { e.stopPropagation(); setActive(active === "hero-btns" ? null : "hero-btns"); }}>
              <button style={{ background: "#F59E0B", border: "none", borderRadius: 8, padding: "7px 16px", fontWeight: 700, fontSize: 11, cursor: "pointer" }}>My Work</button>
              <button style={{ background: "transparent", border: "1px solid #555", borderRadius: 8, padding: "7px 16px", color: "#aaa", fontSize: 11, cursor: "pointer" }}>Resume</button>
            </div>
          </div>
          <div style={{ outline: active === "hero-img" ? "2px dashed #A78BFA" : "2px dashed transparent", borderRadius: "50%", cursor: "pointer" }}
            onClick={e => { e.stopPropagation(); setActive(active === "hero-img" ? null : "hero-img"); }}>
            <div style={{ width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg,#A78BFA,#F472B6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>👨‍💻</div>
          </div>
        </div>
      </div>
    ),
    structure: [
      {
        id: "hero-root",
        label: '<section class="hero">',
        color: "#F59E0B",
        job: "CONTAINER",
        why: "Full-width section. Uses display:flex to put text on left, image on right. On mobile, switches to flex-direction:column so text stacks above image.",
        css: `.hero {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 80px 10%;\n  min-height: 90vh;\n}\n\n/* KEY responsive rule */\n@media (max-width: 768px) {\n  .hero {\n    flex-direction: column;\n    text-align: center;\n    padding: 60px 5%;\n  }\n}`,
      },
      {
        id: "hero-text",
        label: '<div class="hero-content">',
        color: "#38BDF8",
        job: "CONTAINER",
        why: "Groups all text so you can control its max-width and flex-grow independently from the image. Without this, you can't stop the text from stretching too wide.",
        css: `.hero-content {\n  flex: 1;          /* take available space */\n  max-width: 500px; /* don't stretch too wide */\n}\n\n@media (max-width: 768px) {\n  .hero-content { max-width: 100%; }\n}`,
      },
      {
        id: "hero-btns",
        label: '<div class="hero-actions">',
        color: "#34D399",
        job: "CONTAINER",
        why: "Groups the two CTA buttons. On mobile, you can center them with justify-content:center when the parent becomes text-align:center.",
        css: `.hero-actions {\n  display: flex;\n  gap: 12px;\n  margin-top: 24px;\n}\n\n@media (max-width: 768px) {\n  .hero-actions { justify-content: center; }\n}`,
      },
      {
        id: "hero-img",
        label: '<div class="hero-avatar">',
        color: "#A78BFA",
        job: "COMPONENT",
        why: "Controls the image/avatar size and keeps it circular. flex-shrink:0 prevents it from squishing when the text side needs more room.",
        css: `.hero-avatar {\n  flex-shrink: 0;  /* never shrink this */\n  width: 300px;\n  height: 300px;\n  border-radius: 50%;\n  overflow: hidden;\n}\n\n@media (max-width: 768px) {\n  .hero-avatar { width: 150px; height: 150px; }\n}`,
      },
    ]
  },
  {
    id: "grid",
    name: "Cards Grid Section",
    icon: "⚡",
    color: "#34D399",
    preview: (active, setActive) => (
      <div style={{ outline: active === "grid-section" ? "2px dashed #34D399" : "2px dashed transparent", borderRadius: 10, padding: 12, cursor: "pointer" }}
        onClick={() => setActive(active === "grid-section" ? null : "grid-section")}>
        <div style={{ textAlign: "center", marginBottom: 16, outline: active === "grid-header" ? "2px dashed #F59E0B" : "2px dashed transparent", borderRadius: 6, padding: 8, cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "grid-header" ? null : "grid-header"); }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: "#fff" }}>My Projects</div>
          <div style={{ fontSize: 11, color: "#666", marginTop: 4 }}>Things I've built</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, outline: active === "grid-container" ? "2px dashed #F472B6" : "2px dashed transparent", borderRadius: 6, padding: 6, cursor: "pointer" }}
          onClick={e => { e.stopPropagation(); setActive(active === "grid-container" ? null : "grid-container"); }}>
          {[1,2,3].map(i => (
            <div key={i} style={{ background: "#1a1a2e", borderRadius: 8, padding: 10, outline: active === "grid-card" ? "2px dashed #A78BFA" : "2px dashed transparent" }}>
              <div style={{ height: 40, background: "#2d1b69", borderRadius: 6, marginBottom: 6 }} />
              <div style={{ fontSize: 10, color: "#aaa", fontWeight: 700 }}>Project {i}</div>
              <div style={{ fontSize: 9, color: "#555", marginTop: 2 }}>React · Node.js</div>
            </div>
          ))}
        </div>
      </div>
    ),
    structure: [
      {
        id: "grid-section",
        label: '<section class="projects">',
        color: "#34D399",
        job: "COMPONENT",
        why: "The entire projects section. Controls vertical padding so it has breathing room above and below. Nothing else — it's a wrapper.",
        css: `.projects {\n  padding: 80px 10%;\n  background: #f9f9f9;\n}`,
      },
      {
        id: "grid-header",
        label: '<div class="section-header">',
        color: "#F59E0B",
        job: "COMPONENT",
        why: "Separate div for the heading + subtitle so you can center them independently from the cards grid below.",
        css: `.section-header {\n  text-align: center;\n  margin-bottom: 48px;\n}\n.section-header h2 { font-size: 36px; }\n.section-header p  { color: #666; }`,
      },
      {
        id: "grid-container",
        label: '<div class="cards-grid">',
        color: "#F472B6",
        job: "CONTAINER",
        why: "THIS is the magic div. display:grid with auto-fill makes it automatically go from 3 columns on desktop → 2 on tablet → 1 on mobile. No media queries needed!",
        css: `.cards-grid {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fill, minmax(280px, 1fr));\n  gap: 24px;\n  /* auto-fill = fill as many columns as fit */\n  /* minmax(280px, 1fr) = min 280px wide */\n  /* Result: 3col→2col→1col automatically */\n}`,
      },
      {
        id: "grid-card",
        label: '<div class="card"> × N',
        color: "#A78BFA",
        job: "COMPONENT",
        why: "Each card is self-contained. The grid handles positioning — the card just handles its own internal layout. This separation is KEY.",
        css: `.card {\n  /* Card doesn't set its own width */\n  /* The grid controls that */\n  border-radius: 12px;\n  overflow: hidden;\n  background: #fff;\n  box-shadow: 0 2px 12px rgba(0,0,0,0.08);\n}`,
      },
    ]
  },
];

const JOB_COLOR = { CONTAINER: "#38BDF8", COMPONENT: "#F59E0B", CONTENT: "#34D399" };
const JOB_DESC = {
  CONTAINER: "Controls layout of children (flex/grid)",
  COMPONENT: "Self-contained UI block",
  CONTENT: "Holds actual content"
};

const rule = [
  { q: "Do I need to control layout of multiple things?", a: "→ Make a CONTAINER div (flex/grid parent)" },
  { q: "Is this a self-contained repeating piece of UI?", a: "→ Make a COMPONENT div (card, modal, nav)" },
  { q: "Does this piece of content need its own spacing/sizing?", a: "→ Make a CONTENT div (image wrapper, text block)" },
  { q: "Can I style this with the parent's CSS?", a: "→ DON'T make a div. Less is more." },
];

export default function DivGuide() {
  const [activeComp, setActiveComp] = useState("card");
  const [activeEl, setActiveEl] = useState(null);
  const [tab, setTab] = useState("visual");

  const comp = components.find(c => c.id === activeComp);
  const activeInfo = comp?.structure.find(s => s.id === activeEl);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#07070F",
      color: "#E2E2F0",
      fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
    }}>
      {/* Header */}
      <div style={{ background: "#0C0C1A", borderBottom: "1px solid #1E1E32", padding: "20px 20px 16px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <div style={{ fontSize: 10, color: "#6366F1", letterSpacing: 4, marginBottom: 4 }}>VISUAL GUIDE</div>
          <h1 style={{ margin: 0, fontSize: "clamp(18px,4vw,28px)", fontWeight: 900, color: "#fff", letterSpacing: -0.5 }}>
            How Many Divs Do I Need? <span style={{ color: "#6366F1" }}>Answered.</span>
          </h1>
          <p style={{ margin: "6px 0 0", color: "#555", fontSize: 12 }}>
            Click any highlighted element in the preview → see why that div exists
          </p>
        </div>
      </div>

      {/* The 3 Jobs */}
      <div style={{ background: "#0A0A16", borderBottom: "1px solid #1E1E32", padding: "12px 20px" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(JOB_COLOR).map(([job, color]) => (
            <div key={job} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", background: `${color}15`, border: `1px solid ${color}33`, borderRadius: 20 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
              <span style={{ color, fontSize: 11, fontWeight: 700 }}>{job}</span>
              <span style={{ color: "#555", fontSize: 11 }}>— {JOB_DESC[job]}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "20px" }}>

        {/* Component selector */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {components.map(c => (
            <button key={c.id} onClick={() => { setActiveComp(c.id); setActiveEl(null); }} style={{
              padding: "8px 16px", borderRadius: 20, border: "none", cursor: "pointer",
              fontFamily: "inherit", fontSize: 12, fontWeight: 700,
              background: activeComp === c.id ? c.color : "#1A1A2E",
              color: activeComp === c.id ? "#000" : "#888",
              transition: "all 0.15s",
            }}>{c.icon} {c.name}</button>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", borderBottom: "1px solid #1E1E32", marginBottom: 20 }}>
          {[["visual", "👁 Visual + Click"], ["structure", "🌳 Div Tree"], ["rules", "📏 The Rules"]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{
              padding: "10px 16px", background: "none", border: "none",
              borderBottom: tab === key ? `2px solid ${comp.color}` : "2px solid transparent",
              color: tab === key ? comp.color : "#555", cursor: "pointer",
              fontFamily: "inherit", fontSize: 12, fontWeight: 600,
            }}>{label}</button>
          ))}
        </div>

        {tab === "visual" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {/* Preview */}
            <div>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 3, marginBottom: 10, textTransform: "uppercase" }}>
                Preview — click the glowing boxes
              </div>
              <div style={{ background: "#0C0C1A", border: "1px solid #1E1E32", borderRadius: 12, padding: 16 }}>
                {comp.preview(activeEl, setActiveEl)}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#444", textAlign: "center" }}>
                Dashed border = clickable div
              </div>
            </div>

            {/* Info panel */}
            <div>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 3, marginBottom: 10, textTransform: "uppercase" }}>
                Div Info
              </div>
              {!activeEl ? (
                <div style={{ background: "#0C0C1A", border: "1px dashed #2A2A3E", borderRadius: 12, padding: 24, textAlign: "center", color: "#444", fontSize: 13 }}>
                  ← Click any element in the preview
                </div>
              ) : activeInfo ? (
                <div style={{ background: "#0C0C1A", border: `1px solid ${activeInfo.color}44`, borderRadius: 12, padding: 18 }}>
                  <div style={{ display: "inline-block", padding: "3px 10px", background: `${JOB_COLOR[activeInfo.job]}22`, borderRadius: 10, marginBottom: 12 }}>
                    <span style={{ color: JOB_COLOR[activeInfo.job], fontSize: 11, fontWeight: 800 }}>{activeInfo.job}</span>
                  </div>
                  <div style={{ fontFamily: "monospace", fontSize: 13, color: activeInfo.color, marginBottom: 12, background: "#13131F", padding: "8px 12px", borderRadius: 8 }}>
                    {activeInfo.label}
                  </div>
                  <div style={{ fontSize: 12, color: "#888", lineHeight: 1.7, marginBottom: 14 }}>
                    <span style={{ color: "#aaa", fontWeight: 700 }}>Why this div exists: </span>
                    {activeInfo.why}
                  </div>
                  <div style={{ fontSize: 10, color: "#555", letterSpacing: 2, marginBottom: 8, textTransform: "uppercase" }}>CSS</div>
                  <pre style={{ margin: 0, background: "#13131F", borderRadius: 8, padding: "10px 14px", fontSize: 11, color: "#C8D3F5", overflowX: "auto", lineHeight: 1.7 }}>
                    {activeInfo.css}
                  </pre>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {tab === "structure" && (
          <div>
            <div style={{ fontSize: 11, color: "#555", marginBottom: 16 }}>
              Every div in <span style={{ color: comp.color }}>{comp.name}</span> — what it does and why it exists
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {comp.structure.map((s, i) => (
                <div key={s.id} style={{
                  display: "flex", gap: 12,
                  paddingLeft: i * 20,
                }}>
                  {i > 0 && <div style={{ width: 2, background: "#2A2A3E", borderRadius: 2, flexShrink: 0 }} />}
                  <div style={{ flex: 1, background: "#0C0C1A", border: `1px solid ${s.color}33`, borderRadius: 10, padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                      <code style={{ color: s.color, fontSize: 13, fontWeight: 700 }}>{s.label}</code>
                      <span style={{ fontSize: 10, padding: "2px 8px", background: `${JOB_COLOR[s.job]}22`, color: JOB_COLOR[s.job], borderRadius: 8, fontWeight: 800 }}>{s.job}</span>
                    </div>
                    <p style={{ margin: "8px 0 0", fontSize: 12, color: "#777", lineHeight: 1.6 }}>{s.why}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "rules" && (
          <div>
            <div style={{ background: "#0C0C1A", border: `1px solid ${comp.color}33`, borderRadius: 14, padding: 20, marginBottom: 20 }}>
              <div style={{ color: comp.color, fontWeight: 800, fontSize: 15, marginBottom: 16 }}>
                🧠 The Decision Framework — ask these 4 questions
              </div>
              {rule.map((r, i) => (
                <div key={i} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: i < rule.length - 1 ? "1px solid #1E1E32" : "none" }}>
                  <div style={{ fontSize: 13, color: "#E2E2F0", fontWeight: 600, marginBottom: 4 }}>{r.q}</div>
                  <div style={{ fontSize: 12, color: "#22C55E" }}>{r.a}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#0C0C1A", border: "1px solid #1E1E32", borderRadius: 14, padding: 20, marginBottom: 16 }}>
              <div style={{ color: "#F59E0B", fontWeight: 800, fontSize: 14, marginBottom: 12 }}>📱 Responsive = 3 simple patterns</div>
              {[
                { pattern: "Flex → Column on mobile", code: ".row {\n  display: flex;\n}\n@media(max-width:768px){\n  .row { flex-direction: column; }\n}", use: "Navbar, Hero, any side-by-side layout" },
                { pattern: "Grid auto-fill (no media queries!)", code: ".grid {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fill, minmax(280px,1fr));\n}", use: "Cards grid — goes 3→2→1 automatically" },
                { pattern: "Hide/show on breakpoint", code: "@media(max-width:768px){\n  .nav-links { display: none; }\n  .hamburger { display: block; }\n}", use: "Mobile nav, hiding elements" },
              ].map((p, i) => (
                <div key={i} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: i < 2 ? "1px solid #1E1E32" : "none" }}>
                  <div style={{ color: "#A78BFA", fontWeight: 700, fontSize: 12, marginBottom: 4 }}>{p.pattern}</div>
                  <div style={{ fontSize: 10, color: "#555", marginBottom: 6 }}>Use for: {p.use}</div>
                  <pre style={{ margin: 0, background: "#13131F", borderRadius: 8, padding: "10px 14px", fontSize: 11, color: "#C8D3F5", overflowX: "auto" }}>{p.code}</pre>
                </div>
              ))}
            </div>

            <div style={{ background: "#0C1A0C", border: "1px solid #22C55E33", borderRadius: 14, padding: 16 }}>
              <div style={{ color: "#22C55E", fontWeight: 800, marginBottom: 8 }}>✅ Before writing HTML — do this first</div>
              <div style={{ fontSize: 12, color: "#666", lineHeight: 1.9 }}>
                1. Sketch boxes on paper (30 seconds, even rough)<br />
                2. Label each box: Container / Component / Content<br />
                3. Ask: will this need its own CSS? If no → no div<br />
                4. Write HTML → then CSS. Never CSS first.<br />
                5. Make it work on desktop → then add media queries
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}