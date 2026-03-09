"use client";
import { useState, useRef, useEffect } from "react";


const VIRALSHORTS_LOGO = "data:image/png;base64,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";
/* ═══════════════════════════════════════════
   SHOTLIST GENERATOR V3
   Klanten + Kennisbank + AI Generatie
   ═══════════════════════════════════════════ */

const VIDEO_CATEGORIES = [
  { id: "interview", label: "(Straat)interviews", desc: "Interactie met mensen op straat", icon: "🎤", color: "#f4a261", tip: "Straatinterview-format. Vragen + spontane antwoorden." },
  { id: "entertainment", label: "Entertainment", desc: "Puur entertainment, humor of trending", icon: "🎭", color: "#e63946", tip: "Entertainment eerst. Humor, verrassing, pattern interrupts." },
  { id: "learning", label: "Educatief", desc: "Educatieve content met feiten of tips", icon: "📚", color: "#81D1FF", tip: "Open met verrassend feit. Complexe info simpel uitleggen." },
  { id: "series", label: "Series", desc: "Terugkerende formats en afleveringen", icon: "📺", color: "#9b5de5", tip: "Herkenbaar terugkerend format. Elke aflevering een nieuw onderwerp maar zelfde structuur. Kijkers komen terug voor de volgende." },
  { id: "product", label: "Advertentievideo's", desc: "Product showcases en promoties", icon: "🛍️", color: "#f72585", tip: "Show don't tell. Probleem naar oplossing." },
  { id: "trends", label: "Trending", desc: "Inspelen op actuele trends en formats", icon: "🔥", color: "#00b4d8", tip: "Trending format/audio toepassen op merk. Timing is alles." },
];

const ACCENTS = ["#81D1FF", "#e63946", "#2a9d8f", "#81D1FF", "#9b5de5", "#f72585", "#00b4d8", "#f4a261"];
const EMOJIS = ["🎬", "🏪", "🍔", "💪", "🏠", "👗", "💼", "🎵", "📸", "🧠", "🌿", "🔧", "☕", "🎮", "✈️", "🐾"];

/* ─── Tiny Components ─── */
function Grain() { return <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999, opacity: 0.035, backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")` }} />; }
function Badge({ n, on }) { return <div style={{ width: 28, height: 28, borderRadius: "50%", background: on ? "#81D1FF" : "#ffffff0a", border: on ? "none" : "1px solid #ffffff15", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: on ? "#0d0d14" : "#ffffff33", fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>{n}</div>; }

/* ─── Client Dropdown ─── */
function ClientDropdown({ clients, activeId, onSelect }) {
  const [open, setOpen] = useState(false);
  const dropRef = useRef(null);
  const active = clients.find(c => c.id === activeId);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={dropRef} style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)} style={{
        display: "flex", alignItems: "center", gap: 8, width: "100%",
        background: "#ffffff06", border: "1px solid #ffffff0a", borderRadius: 8,
        padding: "9px 12px", cursor: "pointer", transition: "border-color 0.2s",
        borderColor: open ? "#81D1FF44" : "#ffffff0a",
      }}>
        {active?.logo ? <div style={{ width: 22, height: 22, borderRadius: 5, background: `url(${active.logo}) center/cover`, flexShrink: 0 }} /> : <div style={{ width: 22, height: 22, borderRadius: 5, background: "#81D1FF22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#81D1FF", fontFamily: "'Gilroy', sans-serif" }}>{active?.name?.charAt(0)?.toUpperCase()}</div>}
        <span style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "#e8e7ec", fontFamily: "'Gilroy', sans-serif", textAlign: "left" }}>{active?.name}</span>
        <span style={{ fontSize: 12, color: "#ffffff33", transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "none" }}>▾</span>
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
          background: "#00234d", border: "1px solid #ffffff12", borderRadius: 10,
          boxShadow: "0 12px 40px #000000aa", zIndex: 200, overflow: "hidden",
          animation: "fadeIn 0.2s ease",
        }}>
          {clients.map(c => (
            <button key={c.id} onClick={() => { onSelect(c.id); setOpen(false); }} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "10px 14px", border: "none", cursor: "pointer", textAlign: "left",
              background: c.id === activeId ? "#81D1FF12" : "transparent",
              borderLeft: c.id === activeId ? "2px solid #81D1FF" : "2px solid transparent",
              transition: "background 0.15s",
            }}
              onMouseEnter={e => { if (c.id !== activeId) e.currentTarget.style.background = "#ffffff06"; }}
              onMouseLeave={e => { if (c.id !== activeId) e.currentTarget.style.background = "transparent"; }}
            >
              {c.logo ? <div style={{ width: 20, height: 20, borderRadius: 4, background: `url(${c.logo}) center/cover`, flexShrink: 0 }} /> : <div style={{ width: 20, height: 20, borderRadius: 4, background: "#81D1FF22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#81D1FF", fontFamily: "'Gilroy', sans-serif" }}>{c.name?.charAt(0)?.toUpperCase()}</div>}
              <span style={{ flex: 1, fontSize: 13, color: "#e8e7ec", fontWeight: c.id === activeId ? 600 : 400 }}>{c.name}</span>
              {c.knowledgeBase?.length > 0 && (
                <span style={{ fontSize: 10, color: "#ffffff33", fontFamily: "'DM Mono', monospace" }}>{c.knowledgeBase.length} docs</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Knowledge Base Panel (Global + Client) ─── */
function KnowledgePanel({ client, onUpdate, globalKB, onUpdateGlobal, onClose }) {
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [activeDoc, setActiveDoc] = useState(null);
  const [tab, setTab] = useState("global"); // "global" | "client"
  const kb = tab === "global" ? (globalKB || []) : (client.knowledgeBase || []);

  const addDoc = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const doc = { id: Date.now().toString(), title: newTitle.trim(), content: newContent.trim(), date: new Date().toLocaleDateString("nl-NL", { day: "numeric", month: "short" }) };
    if (tab === "global") {
      onUpdateGlobal([...globalKB, doc]);
    } else {
      onUpdate({ ...client, knowledgeBase: [...(client.knowledgeBase || []), doc] });
    }
    setNewTitle(""); setNewContent(""); setActiveDoc(null);
  };

  const removeDoc = (id) => {
    if (tab === "global") {
      onUpdateGlobal(globalKB.filter(d => d.id !== id));
    } else {
      onUpdate({ ...client, knowledgeBase: (client.knowledgeBase || []).filter(d => d.id !== id) });
    }
    if (activeDoc === id) setActiveDoc(null);
  };

  const tabStyle = (active) => ({
    flex: 1, padding: "10px 14px", borderRadius: 8, border: "none",
    background: active ? "#ffffff0a" : "transparent",
    color: active ? "#81D1FF" : "#ffffff44",
    fontSize: 13, fontWeight: active ? 600 : 400, cursor: "pointer",
    fontFamily: "'Gilroy', sans-serif", transition: "all 0.2s",
    borderBottom: active ? "2px solid #81D1FF" : "2px solid transparent",
  });

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 700, fontFamily: "'Gilroy', sans-serif" }}>📚 Kennisbank</h2>
          <p style={{ fontSize: 12, color: "#ffffff44", marginTop: 4 }}>
            Train de AI met scripts, stijlgidsen en referentiemateriaal
          </p>
        </div>
        <button onClick={onClose} style={{ padding: "8px 16px", borderRadius: 8, background: "transparent", border: "1px solid #ffffff15", color: "#ffffff55", fontSize: 12, cursor: "pointer" }}>← Terug</button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#ffffff04", borderRadius: 10, padding: 4 }}>
        <button onClick={() => { setTab("global"); setActiveDoc(null); }} style={tabStyle(tab === "global")}>
          🌍 Algemeen <span style={{ fontSize: 11, opacity: 0.6 }}>({globalKB?.length || 0})</span>
        </button>
        <button onClick={() => { setTab("client"); setActiveDoc(null); }} style={tabStyle(tab === "client")}>
          {client.emoji} {client.name} <span style={{ fontSize: 11, opacity: 0.6 }}>({client.knowledgeBase?.length || 0})</span>
        </button>
      </div>

      {/* Description per tab */}
      <div style={{ marginBottom: 20, padding: "10px 14px", borderRadius: 8, background: tab === "global" ? "#81D1FF0a" : "#81D1FF0a", border: `1px solid ${tab === "global" ? "#81D1FF15" : "#81D1FF15"}` }}>
        <p style={{ margin: 0, fontSize: 12, color: tab === "global" ? "#81D1FF99" : "#81D1FF99", lineHeight: 1.6 }}>
          {tab === "global"
            ? "🌍 Algemene kennis wordt bij ELKE klant meegestuurd. Zet hier: scriptstijlen, best practices, viral frameworks, tone-of-voice richtlijnen die voor al je klanten gelden."
            : `👤 Klant-specifieke kennis wordt alleen meegestuurd bij ${client.emoji} ${client.name}. Zet hier: merkrichtlijnen, productinfo, doelgroep, eerdere scripts die goed werkten.`
          }
        </p>
      </div>

      {/* Existing docs */}
      {kb.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <p style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 10 }}>
            {tab === "global" ? "ALGEMENE" : "KLANT"} DOCUMENTEN • {kb.length}
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {kb.map(doc => (
              <div key={doc.id} style={{
                background: activeDoc === doc.id ? "#ffffff08" : "#ffffff03",
                border: `1px solid ${activeDoc === doc.id ? "#81D1FF33" : "#ffffff08"}`,
                borderRadius: 10, overflow: "hidden", transition: "all 0.2s",
              }}>
                <div onClick={() => setActiveDoc(activeDoc === doc.id ? null : doc.id)} style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
                  cursor: "pointer", userSelect: "none",
                }}>
                  <span style={{ fontSize: 14 }}>{tab === "global" ? "🌍" : "📄"}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "#e8e7ec" }}>{doc.title}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: "#ffffff33", fontFamily: "'DM Mono', monospace" }}>{doc.date} • {doc.content.length} tekens</p>
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); removeDoc(doc.id); }} style={{
                    padding: "4px 8px", borderRadius: 4, border: "none",
                    background: "#e6394612", color: "#e63946", fontSize: 11,
                    cursor: "pointer", opacity: 0.6,
                  }}>✕</button>
                </div>
                {activeDoc === doc.id && (
                  <div style={{ padding: "0 14px 14px" }}>
                    <div style={{ height: 1, background: "#ffffff08", marginBottom: 10 }} />
                    <pre style={{
                      margin: 0, fontSize: 12, color: "#ffffff55", lineHeight: 1.6,
                      fontFamily: "'DM Mono', monospace", whiteSpace: "pre-wrap",
                      maxHeight: 200, overflowY: "auto",
                      background: "#00112b", borderRadius: 6, padding: 10,
                    }}>{doc.content}</pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add new */}
      <div style={{
        background: "linear-gradient(145deg, #001d42, #00234d)",
        border: "1px solid #ffffff0a", borderRadius: 12, padding: 20,
      }}>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: "#e8e7ec", fontFamily: "'Gilroy', sans-serif", marginBottom: 14 }}>
          + Toevoegen aan {tab === "global" ? "🌍 Algemene" : `${client.emoji} ${client.name}`} kennisbank
        </h3>

        <div style={{ marginBottom: 12 }}>
          <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>TITEL</label>
          <input
            value={newTitle} onChange={e => setNewTitle(e.target.value)}
            placeholder={tab === "global" ? "bijv. Viral Hook Framework, Scriptstijl Gids, Best Practices..." : "bijv. Voorbeeldscript Smashburger, Merkstem richtlijnen..."}
            style={{ width: "100%", padding: "10px 12px", fontSize: 13, background: "#001a3d", border: "1px solid #ffffff10", borderRadius: 8, color: "#f0eff4", outline: "none" }}
            onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff10"}
          />
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>
            INHOUD
          </label>
          <textarea
            value={newContent} onChange={e => setNewContent(e.target.value)}
            placeholder={tab === "global"
              ? "Plak hier je algemene kennis...\n\n• Scriptstijlen en frameworks\n• Hook-formules die werken\n• Tone-of-voice richtlijnen\n• Viral video best practices\n• Editing en format templates"
              : "Plak hier klant-specifieke kennis...\n\n• Eerdere scripts die goed werkten\n• Merkrichtlijnen en tone of voice\n• Doelgroep omschrijving\n• Product/dienst informatie"}
            rows={10}
            style={{
              width: "100%", padding: "12px 14px", fontSize: 13,
              background: "#001a3d", border: "1px solid #ffffff10",
              borderRadius: 8, color: "#f0eff4", outline: "none",
              resize: "vertical", lineHeight: 1.6,
              fontFamily: "'DM Mono', monospace",
            }}
            onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff10"}
          />
        </div>

        <button onClick={addDoc} style={{
          padding: "10px 20px", borderRadius: 8, border: "none",
          background: (newTitle.trim() && newContent.trim()) ? "linear-gradient(135deg, #81D1FF, #5bb8f0)" : "#ffffff08",
          color: (newTitle.trim() && newContent.trim()) ? "#ffffff" : "#ffffff33",
          fontSize: 13, fontWeight: 700, fontFamily: "'Gilroy', sans-serif",
          cursor: (newTitle.trim() && newContent.trim()) ? "pointer" : "default",
        }}>
          {tab === "global" ? "🌍" : "📄"} Toevoegen
        </button>
      </div>

      {/* Info box */}
      <div style={{
        marginTop: 20, padding: 16, borderRadius: 10,
        background: "#81D1FF08", border: "1px solid #81D1FF15",
      }}>
        <p style={{ margin: 0, fontSize: 12, color: "#81D1FF99", lineHeight: 1.6 }}>
          <strong>💡 Hoe het werkt:</strong> Bij het genereren worden BEIDE kennisbanken meegestuurd — eerst de algemene, dan de klant-specifieke. Hoe meer je toevoegt, hoe beter de AI je stijl, toon en aanpak overneemt. Tip: voeg scripts toe die goed werkten als referentie.
        </p>
      </div>
    </div>
  );
}

/* ─── Clients Page ─── */
function ClientsPage({ clients, activeId, onSelect, onAdd, onUpdate, onEditClient, onGoToKB }) {
  const [showForm, setShowForm] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [logoPreview, setLogoPreview] = useState(null);
  const [aiSummary, setAiSummary] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editUrl, setEditUrl] = useState("");
  const [editLogo, setEditLogo] = useState(null);
  const [editSummary, setEditSummary] = useState("");
  const [editLoadingAI, setEditLoadingAI] = useState(false);
  const [editActive, setEditActive] = useState(true);
  const fileRef = useRef(null);
  const editFileRef = useRef(null);

  const handleLogo = (e, isEdit) => {
    const file = e.target.files?.[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { isEdit ? setEditLogo(ev.target.result) : setLogoPreview(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const fetchSummary = async (siteUrl, isEdit) => {
    if (!siteUrl.trim()) return;
    isEdit ? setEditLoadingAI(true) : setLoadingAI(true);
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: "Zoek info over: " + siteUrl + ". Geef een korte samenvatting in het Nederlands (max 3 zinnen): wat doet het bedrijf, doelgroep, stijl. ALLEEN de samenvatting." }] }) });
      const data = await res.json();
      const text = (data.text || "").trim();
      isEdit ? setEditSummary(text || "Kon geen samenvatting genereren.") : setAiSummary(text || "Kon geen samenvatting genereren.");
    } catch { isEdit ? setEditSummary("Kon geen samenvatting ophalen.") : setAiSummary("Kon geen samenvatting ophalen."); }
    isEdit ? setEditLoadingAI(false) : setLoadingAI(false);
  };

  const handleCreate = () => { if (!name.trim()) return; onAdd({ name: name.trim(), emoji: "", url: url.trim(), logo: logoPreview, summary: aiSummary }); setName(""); setUrl(""); setLogoPreview(null); setAiSummary(""); setShowForm(false); };
  const startEdit = (c) => { setEditId(c.id); setEditName(c.name); setEditUrl(c.url || ""); setEditLogo(c.logo || null); setEditSummary(c.summary || ""); setEditActive(c.active !== false); setShowForm(false); };
  const saveEdit = () => { if (!editName.trim()) return; const c = clients.find(x => x.id === editId); onEditClient({ ...c, name: editName.trim(), url: editUrl.trim(), logo: editLogo, summary: editSummary, active: editActive }); setEditId(null); };
  const removeClient = (id) => { if (clients.length <= 1) return; onUpdate(clients.filter(c => c.id !== id)); if (activeId === id) onSelect(clients.find(c => c.id !== id)?.id); if (editId === id) setEditId(null); };

  const iStyle = { width: "100%", padding: "10px 12px", fontSize: 13, background: "#001a3d", border: "1px solid #ffffff10", borderRadius: 8, color: "#f0eff4", outline: "none" };
  const lbl = { fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 };

  return (
    <div style={{ animation: "fadeIn 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 19, fontWeight: 700, fontFamily: "'Gilroy', sans-serif" }}>Klanten</h2>
          <p style={{ fontSize: 12, color: "#ffffff44", marginTop: 4 }}>{clients.length} klant{clients.length !== 1 ? "en" : ""} - beheer je klanten en hun gegevens</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditId(null); }} style={{ padding: "8px 18px", borderRadius: 8, border: "none", background: showForm ? "#ffffff08" : "linear-gradient(135deg, #81D1FF, #5bb8f0)", color: showForm ? "#ffffff55" : "#ffffff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>{showForm ? "Annuleren" : "+ Nieuwe Klant"}</button>
      </div>

      {showForm && (
        <div style={{ background: "linear-gradient(145deg, #001d42, #00234d)", border: "1px solid #ffffff0a", borderRadius: 14, padding: 24, marginBottom: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Nieuwe klant aanmaken</h3>
          <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
            <div>
              <label style={lbl}>LOGO</label>
              <div onClick={() => fileRef.current?.click()} style={{ width: 80, height: 80, borderRadius: 12, cursor: "pointer", background: logoPreview ? "url(" + logoPreview + ") center/cover" : "#ffffff06", border: "1px dashed #ffffff20", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                {!logoPreview && <span style={{ fontSize: 28, opacity: 0.3 }}>+</span>}
              </div>
              <input ref={fileRef} type="file" accept="image/*" onChange={(e) => handleLogo(e, false)} style={{ display: "none" }} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={lbl}>NAAM</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Klantnaam..." style={iStyle} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={lbl}>WEBSITE URL</label>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" style={{ ...iStyle, flex: 1 }} />
              <button onClick={() => fetchSummary(url, false)} disabled={!url.trim() || loadingAI} style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: url.trim() && !loadingAI ? "#81D1FF" : "#ffffff08", color: url.trim() && !loadingAI ? "#fff" : "#ffffff33", fontSize: 12, fontWeight: 600, cursor: url.trim() && !loadingAI ? "pointer" : "default", whiteSpace: "nowrap" }}>{loadingAI ? "Zoeken..." : "AI Analyse"}</button>
            </div>
          </div>
          {(aiSummary || loadingAI) && (
            <div style={{ marginBottom: 16, padding: 14, borderRadius: 10, background: "#81D1FF0a", border: "1px solid #81D1FF18" }}>
              <p style={{ margin: "0 0 6px", fontSize: 10, fontWeight: 600, color: "#81D1FF", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>AI SAMENVATTING</p>
              {loadingAI ? <span style={{ fontSize: 12, color: "#ffffff44" }}>Ophalen...</span> : <p style={{ margin: 0, fontSize: 13, color: "#c8c7cc", lineHeight: 1.7 }}>{aiSummary}</p>}
            </div>
          )}
          <button onClick={handleCreate} disabled={!name.trim()} style={{ padding: "12px 24px", borderRadius: 10, border: "none", background: name.trim() ? "linear-gradient(135deg, #81D1FF, #5bb8f0)" : "#ffffff08", color: name.trim() ? "#ffffff" : "#ffffff33", fontSize: 14, fontWeight: 700, cursor: name.trim() ? "pointer" : "default" }}>Klant Aanmaken</button>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {clients.map(c => (
          <div key={c.id} style={{ background: c.id === activeId ? "linear-gradient(145deg, #001d42, #002855)" : "#ffffff03", border: "1px solid " + (editId === c.id ? "#81D1FF44" : c.id === activeId ? "#81D1FF22" : "#ffffff08"), borderRadius: 12, padding: 16, transition: "all 0.2s", opacity: c.active === false ? 0.4 : 1 }}>
            {editId === c.id ? (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#81D1FF" }}>Bewerken - {c.name}</h3>
                  <button onClick={() => setEditId(null)} style={{ padding: "4px 10px", borderRadius: 6, border: "none", background: "#ffffff08", color: "#ffffff44", fontSize: 11, cursor: "pointer" }}>Annuleren</button>
                </div>
                <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={lbl}>LOGO</label>
                    <div onClick={() => editFileRef.current?.click()} style={{ width: 80, height: 80, borderRadius: 12, cursor: "pointer", background: editLogo ? "url(" + editLogo + ") center/cover" : "#ffffff06", border: "1px dashed #ffffff20", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                      {!editLogo && <span style={{ fontSize: 28, opacity: 0.3 }}>+</span>}
                    </div>
                    <input ref={editFileRef} type="file" accept="image/*" onChange={(e) => handleLogo(e, true)} style={{ display: "none" }} />
                    {editLogo && <button onClick={() => setEditLogo(null)} style={{ marginTop: 4, fontSize: 10, color: "#e6394666", background: "none", border: "none", cursor: "pointer" }}>Verwijder</button>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={lbl}>NAAM</label>
                    <input value={editName} onChange={e => setEditName(e.target.value)} style={iStyle} />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={lbl}>WEBSITE URL</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    <input value={editUrl} onChange={e => setEditUrl(e.target.value)} placeholder="https://example.com" style={{ ...iStyle, flex: 1 }} />
                    <button onClick={() => fetchSummary(editUrl, true)} disabled={!editUrl.trim() || editLoadingAI} style={{ padding: "10px 16px", borderRadius: 8, border: "none", background: editUrl.trim() && !editLoadingAI ? "#81D1FF" : "#ffffff08", color: editUrl.trim() && !editLoadingAI ? "#fff" : "#ffffff33", fontSize: 12, fontWeight: 600, cursor: editUrl.trim() && !editLoadingAI ? "pointer" : "default", whiteSpace: "nowrap" }}>{editLoadingAI ? "Zoeken..." : "AI Analyse"}</button>
                  </div>
                </div>
                {(editSummary || editLoadingAI) && (
                  <div style={{ marginBottom: 16, padding: 14, borderRadius: 10, background: "#81D1FF0a", border: "1px solid #81D1FF18" }}>
                    <p style={{ margin: "0 0 6px", fontSize: 10, fontWeight: 600, color: "#81D1FF", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>AI SAMENVATTING</p>
                    {editLoadingAI ? <span style={{ fontSize: 12, color: "#ffffff44" }}>Ophalen...</span> : <textarea value={editSummary} onChange={e => setEditSummary(e.target.value)} rows={3} style={{ ...iStyle, fontFamily: "'DM Mono', monospace", fontSize: 12, lineHeight: 1.6, resize: "vertical" }} />}
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16, padding: "12px 14px", borderRadius: 10, background: editActive ? "#ffffff04" : "#e6394608", border: "1px solid " + (editActive ? "#ffffff08" : "#e6394622") }}>
                  <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: editActive ? "#ffffffcc" : "#e63946" }}>{editActive ? "Klant is actief" : "Klant is gedeactiveerd"}</p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: "#ffffff33" }}>{editActive ? "Zichtbaar in de generator en dropdown" : "Niet zichtbaar in de generator"}</p>
                  </div>
                  <div onClick={() => setEditActive(!editActive)} style={{ width: 44, height: 24, borderRadius: 12, background: editActive ? "#81D1FF" : "#ffffff15", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#ffffff", position: "absolute", top: 3, left: editActive ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px #00000033" }} />
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={saveEdit} disabled={!editName.trim()} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: editName.trim() ? "linear-gradient(135deg, #81D1FF, #5bb8f0)" : "#ffffff08", color: editName.trim() ? "#ffffff" : "#ffffff33", fontSize: 13, fontWeight: 700, cursor: editName.trim() ? "pointer" : "default" }}>Opslaan</button>
                  <button onClick={() => setEditId(null)} style={{ padding: "10px 20px", borderRadius: 8, border: "1px solid #ffffff15", background: "transparent", color: "#ffffff55", fontSize: 13, cursor: "pointer" }}>Annuleren</button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }} onClick={() => onSelect(c.id)} onMouseEnter={() => setHoveredId(c.id)} onMouseLeave={() => setHoveredId(null)}>
                {c.logo ? (
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "url(" + c.logo + ") center/cover", border: "1px solid #ffffff0a", flexShrink: 0 }} />
                ) : (
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: "#81D1FF15", border: "1px solid #81D1FF33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, color: "#81D1FF", flexShrink: 0 }}>{c.name?.charAt(0)?.toUpperCase()}</div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#f0eff4" }}>{c.name}</h3>
                    {c.id === activeId && c.active !== false && <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#81D1FF22", color: "#81D1FF", fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>ACTIEF</span>}
                    {c.active === false && <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "#e6394615", color: "#e63946", fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>GEDEACTIVEERD</span>}
                  </div>
                  {c.summary && <p style={{ margin: "4px 0 0", fontSize: 12, color: "#ffffff55", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.summary}</p>}
                </div>
                <div style={{ display: "flex", gap: 4, flexShrink: 0, opacity: hoveredId === c.id ? 1 : 0, transition: "opacity 0.2s", pointerEvents: hoveredId === c.id ? "auto" : "none" }}>
                  <button onClick={(e) => { e.stopPropagation(); startEdit(c); }} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #81D1FF33", background: "#81D1FF0a", color: "#81D1FF", fontSize: 11, cursor: "pointer" }}>✏️</button>
                  <button onClick={(e) => { e.stopPropagation(); onSelect(c.id); onGoToKB(); }} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #ffffff15", background: "#ffffff06", color: "#ffffffaa", fontSize: 11, cursor: "pointer" }}>📚</button>
                  {clients.length > 1 && (
                    <button onClick={(e) => { e.stopPropagation(); removeClient(c.id); }} style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #e6394622", background: "#e6394608", color: "#e6394688", fontSize: 11, cursor: "pointer" }}>✕</button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Category Card (multi-select) ─── */
function CatCard({ cat, sel, onToggle }) {
  const on = sel.includes(cat.id);
  return (
    <button onClick={() => onToggle(cat.id)} style={{ background: on ? "#81D1FF10" : "#ffffff04", border: `1px solid ${on ? "#81D1FF55" : "#ffffff0a"}`, borderRadius: 12, padding: "18px 14px", cursor: "pointer", textAlign: "center", transition: "all 0.3s", transform: on ? "scale(1.03)" : "scale(1)", boxShadow: on ? "0 4px 20px #81D1FF20" : "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}>
      {on && <div style={{ position: "absolute", top: 8, right: 8, width: 18, height: 18, borderRadius: 5, background: "#81D1FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#ffffff", fontWeight: 800 }}>✓</div>}
      <span style={{ fontSize: 26, marginBottom: 4 }}>{cat.icon}</span>
      <span style={{ fontSize: 14, fontWeight: 700, color: on ? "#ffffff" : "#ffffffbb", fontFamily: "'Gilroy', sans-serif" }}>{cat.label}</span>
      <span style={{ fontSize: 12, color: "#ffffff44", lineHeight: 1.4 }}>{cat.desc}</span>
    </button>
  );
}


/* ─── Shot Card (redesigned) ─── */
function ShotCard({ shot, index, onRegenerate, onVariations, onFavorite, onABTest }) {
  const [open, setOpen] = useState(index === 0);
  const [vis, setVis] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackChecks, setFeedbackChecks] = useState([]);
  const [feedbackOther, setFeedbackOther] = useState("");
  const [regenerating, setRegenerating] = useState(false);
  const [variations, setVariations] = useState(null);
  const [loadingVariations, setLoadingVariations] = useState(false);
  const [abHooks, setAbHooks] = useState(null);
  const [loadingAB, setLoadingAB] = useState(false);
  const a = shot.accentColor || "#81D1FF";
  useEffect(() => { const t = setTimeout(() => setVis(true), 80 * index); return () => clearTimeout(t); }, [index]);

  const catColor = VIDEO_CATEGORIES.find(c => c.label === shot.categoryLabel)?.color || a;

  const FEEDBACK_OPTIONS = [
    "Hook is te zwak",
    "Past niet bij het merk",
    "Te generiek / niet specifiek genoeg",
    "Verkeerde toon / stijl",
    "Te lang of te kort",
    "Niet relevant voor de doelgroep",
  ];

  const toggleCheck = (opt) => { setFeedbackChecks(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]); };

  const handleRegenerate = async () => {
    const feedback = [...feedbackChecks];
    if (feedbackOther.trim()) feedback.push(feedbackOther.trim());
    setRegenerating(true);
    setShowFeedback(false);
    await onRegenerate(index, shot, feedback);
    setRegenerating(false);
    setFeedbackChecks([]);
    setFeedbackOther("");
  };

  return (
    <div style={{ background: "linear-gradient(145deg, #001d42, #00234d)", border: `1px solid ${open ? a + "22" : "#ffffff08"}`, borderRadius: 14, marginBottom: 12, overflow: "hidden", opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(16px)", transition: "all 0.5s cubic-bezier(.22,1,.36,1)", boxShadow: open ? `0 6px 30px ${a}10` : "none", position: "relative" }}>
      {regenerating && (
        <div style={{ position: "absolute", inset: 0, background: "#001533ee", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10, borderRadius: 14 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 28, height: 28, border: "2px solid #ffffff0a", borderTop: "2px solid #81D1FF", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 10px" }} />
            <p style={{ fontSize: 12, color: "#ffffff55", fontFamily: "'DM Mono', monospace" }}>Nieuw script genereren...</p>
          </div>
        </div>
      )}
      <div onClick={() => setOpen(!open)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", cursor: "pointer", userSelect: "none" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: a, fontFamily: "'DM Mono', monospace", opacity: 0.6, flexShrink: 0 }}>{String(index + 1).padStart(2, "0")}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: "#f0eff4", fontFamily: "'Gilroy', sans-serif", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{shot.title}</h3>
          {shot.categoryLabel && (
            <span style={{ display: "inline-block", marginTop: 5, fontSize: 10, padding: "2px 8px", borderRadius: 4, background: `${catColor}18`, color: catColor, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{shot.categoryIcon} {shot.categoryLabel}</span>
          )}
        </div>
        {shot.duration && <span style={{ fontSize: 11, color: "#ffffff44", fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>⏱ {shot.duration}</span>}
        <button onClick={(e) => { e.stopPropagation(); onFavorite(index); }} style={{ padding: "4px 6px", borderRadius: 6, border: "none", background: "transparent", cursor: "pointer", fontSize: 16, lineHeight: 1, flexShrink: 0, transition: "transform 0.2s", transform: shot.favorited ? "scale(1.2)" : "scale(1)" }}>{shot.favorited ? "⭐" : "☆"}</button>
        <div style={{ color: "#ffffff33", fontSize: 16, transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "rotate(0)", flexShrink: 0 }}>▾</div>
      </div>
      {open && (
        <div style={{ padding: "0 20px 20px", animation: "fadeIn 0.3s ease" }}>
          <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${a}33, transparent)`, marginBottom: 20 }} />
          <div style={{ marginBottom: 20 }}>
            <h4 style={{ margin: "0 0 12px", fontSize: 10, fontWeight: 600, color: "#ffffff44", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>SCRIPT</h4>
            {shot.scriptLines?.map((line, i) => (
              <div key={i} style={{ display: "flex", gap: 14, padding: "12px 16px", borderRadius: 8, background: i % 2 === 0 ? "#ffffff03" : "transparent" }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, flexShrink: 0, background: `${a}15`, border: `1px solid ${a}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: a, fontFamily: "'DM Mono', monospace", marginTop: 2 }}>{String(i + 1).padStart(2, "0")}</div>
                <p style={{ margin: 0, fontSize: 14, color: "#e8e7ec", lineHeight: 1.65, flex: 1 }}>{line.text}</p>
              </div>
            ))}
          </div>
          {shot.visualGuidance && (
            <div style={{ background: "#ffffff04", border: "1px solid #ffffff08", borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <h4 style={{ margin: "0 0 10px", fontSize: 10, fontWeight: 600, color: "#ffffff44", letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>B-ROLL</h4>
              <p style={{ margin: 0, fontSize: 13, color: "#c8c7cc", lineHeight: 1.6 }}>{shot.visualGuidance}</p>
            </div>
          )}
          {shot.viralAnalysis && (
            <div style={{ background: `linear-gradient(135deg, ${a}0a, transparent)`, border: `1px solid ${a}18`, borderRadius: 12, padding: 16, marginBottom: 14 }}>
              <h4 style={{ margin: "0 0 10px", fontSize: 10, fontWeight: 600, color: a, letterSpacing: "0.14em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>WAAROM DIT VIRAAL KAN GAAN</h4>
              <p style={{ margin: 0, fontSize: 13, color: "#c8c7cc", lineHeight: 1.7 }}>{shot.viralAnalysis}</p>
              {shot.viralScore && (
                <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 10, color: "#ffffff44", fontFamily: "'DM Mono', monospace" }}>VIRAL POTENTIAL</span>
                  <div style={{ flex: 1, height: 3, background: "#ffffff0a", borderRadius: 2, overflow: "hidden" }}><div style={{ width: `${shot.viralScore}%`, height: "100%", background: `linear-gradient(90deg, ${a}, ${a}cc)`, borderRadius: 2, boxShadow: `0 0 10px ${a}44`, transition: "width 1.2s" }} /></div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: a, fontFamily: "'DM Mono', monospace" }}>{shot.viralScore}</span>
                </div>
              )}
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={(e) => { e.stopPropagation(); setShowFeedback(!showFeedback); setVariations(null); setAbHooks(null); }} style={{ flex: 1, padding: "10px 16px", borderRadius: 8, border: "1px solid #ffffff12", background: showFeedback ? "#ffffff08" : "transparent", color: "#ffffff66", fontSize: 12, fontWeight: 500, cursor: "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              ↻ Vervang script
            </button>
            <button onClick={async (e) => { e.stopPropagation(); setShowFeedback(false); setAbHooks(null); setLoadingVariations(true); setVariations(null); const v = await onVariations(index, shot); setVariations(v); setLoadingVariations(false); }} disabled={loadingVariations} style={{ flex: 1, padding: "10px 16px", borderRadius: 8, border: "1px solid #81D1FF22", background: loadingVariations ? "#81D1FF08" : "#81D1FF06", color: "#81D1FF99", fontSize: 12, fontWeight: 500, cursor: loadingVariations ? "default" : "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              {loadingVariations ? "Genereren..." : "◆ 3 Variaties"}
            </button>
            <button onClick={async (e) => { e.stopPropagation(); setShowFeedback(false); setVariations(null); setLoadingAB(true); setAbHooks(null); const hooks = await onABTest(index, shot); setAbHooks(hooks); setLoadingAB(false); }} disabled={loadingAB} style={{ flex: 1, padding: "10px 16px", borderRadius: 8, border: "1px solid #f4a26122", background: loadingAB ? "#f4a26108" : "#f4a26106", color: "#f4a26199", fontSize: 12, fontWeight: 500, cursor: loadingAB ? "default" : "pointer", transition: "all 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              {loadingAB ? "Genereren..." : "A/B Hooks"}
            </button>
          </div>

          {/* A/B Hook test display */}
          {loadingAB && (
            <div style={{ marginTop: 10, padding: 16, borderRadius: 10, background: "#f4a26106", border: "1px solid #f4a26115", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 16, height: 16, border: "2px solid #ffffff0a", borderTop: "2px solid #f4a261", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <span style={{ fontSize: 12, color: "#ffffff44" }}>A/B hooks genereren...</span>
            </div>
          )}
          {abHooks && abHooks.length >= 2 && (
            <div style={{ marginTop: 10, animation: "fadeIn 0.2s ease" }}>
              <p style={{ fontSize: 10, fontWeight: 600, color: "#f4a26188", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>A/B TEST - kies de sterkste hook</p>
              {abHooks.map((hook, hi) => (
                <div key={hi} style={{ marginBottom: 6, padding: 14, borderRadius: 10, background: "#001a3d", border: "1px solid #ffffff0a", cursor: "pointer", transition: "all 0.15s" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    const updated = { ...shot, scriptLines: [{ text: hook.hook }, ...(shot.scriptLines || []).slice(1)] };
                    onRegenerate(index, shot, [], updated);
                    setAbHooks(null);
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#f4a26133"; e.currentTarget.style.background = "#001d42"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#ffffff0a"; e.currentTarget.style.background = "#001a3d"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#f4a261", fontFamily: "'DM Mono', monospace" }}>HOOK {String.fromCharCode(65 + hi)}</span>
                    <span style={{ fontSize: 10, color: "#f4a26166", fontFamily: "'DM Mono', monospace" }}>Kies deze</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 14, color: "#f0eff4", lineHeight: 1.5, fontWeight: 500 }}>"{hook.hook}"</p>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "#ffffff33" }}>{hook.reasoning}</p>
                </div>
              ))}
              <button onClick={() => setAbHooks(null)} style={{ marginTop: 4, fontSize: 11, color: "#ffffff33", background: "none", border: "none", cursor: "pointer" }}>Sluiten</button>
            </div>
          )}

          {/* Variations display */}
          {loadingVariations && (
            <div style={{ marginTop: 10, padding: 16, borderRadius: 10, background: "#81D1FF06", border: "1px solid #81D1FF15", display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 16, height: 16, border: "2px solid #ffffff0a", borderTop: "2px solid #81D1FF", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <span style={{ fontSize: 12, color: "#ffffff44" }}>3 variaties genereren...</span>
            </div>
          )}
          {variations && variations.length > 0 && (
            <div style={{ marginTop: 10, animation: "fadeIn 0.2s ease" }}>
              <p style={{ fontSize: 10, fontWeight: 600, color: "#81D1FF88", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>VARIATIES - kies een alternatief</p>
              {variations.map((v, vi) => (
                <div key={vi} style={{ marginBottom: 6, padding: 14, borderRadius: 10, background: "#001a3d", border: "1px solid #ffffff0a", cursor: "pointer", transition: "all 0.15s" }}
                  onClick={(e) => { e.stopPropagation(); onRegenerate(index, shot, [], v); setVariations(null); }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#81D1FF33"; e.currentTarget.style.background = "#001d42"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#ffffff0a"; e.currentTarget.style.background = "#001a3d"; }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <h4 style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#f0eff4" }}>{v.title}</h4>
                    <span style={{ fontSize: 10, color: "#81D1FF66", fontFamily: "'DM Mono', monospace" }}>Kies deze</span>
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: "#ffffff55", lineHeight: 1.5 }}>{v.scriptLines?.[0]?.text}</p>
                  {v.scriptLines?.length > 1 && <p style={{ margin: "2px 0 0", fontSize: 11, color: "#ffffff28" }}>+ {v.scriptLines.length - 1} regels meer</p>}
                </div>
              ))}
              <button onClick={() => setVariations(null)} style={{ marginTop: 4, fontSize: 11, color: "#ffffff33", background: "none", border: "none", cursor: "pointer" }}>Sluiten</button>
            </div>
          )}

          {/* Feedback popup */}
          {showFeedback && (
            <div style={{ marginTop: 10, padding: 18, borderRadius: 12, background: "#001a3d", border: "1px solid #81D1FF22", animation: "fadeIn 0.2s ease" }}>
              <h4 style={{ margin: "0 0 12px", fontSize: 13, fontWeight: 700, color: "#ffffffcc" }}>Wat kan beter?</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
                {FEEDBACK_OPTIONS.map(opt => (
                  <button key={opt} onClick={() => toggleCheck(opt)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 8, border: "1px solid " + (feedbackChecks.includes(opt) ? "#81D1FF44" : "#ffffff0a"), background: feedbackChecks.includes(opt) ? "#81D1FF0a" : "transparent", cursor: "pointer", textAlign: "left", transition: "all 0.15s" }}>
                    <div style={{ width: 18, height: 18, borderRadius: 4, border: "1px solid " + (feedbackChecks.includes(opt) ? "#81D1FF" : "#ffffff22"), background: feedbackChecks.includes(opt) ? "#81D1FF" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#fff", flexShrink: 0, transition: "all 0.15s" }}>{feedbackChecks.includes(opt) ? "✓" : ""}</div>
                    <span style={{ fontSize: 13, color: feedbackChecks.includes(opt) ? "#ffffffcc" : "#ffffff66" }}>{opt}</span>
                  </button>
                ))}
              </div>
              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>ANDERS / EXTRA TOELICHTING</label>
                <textarea value={feedbackOther} onChange={e => setFeedbackOther(e.target.value)} placeholder="Beschrijf wat je anders wilt..." rows={2} style={{ width: "100%", padding: "10px 12px", fontSize: 13, background: "#00112b", border: "1px solid #ffffff10", borderRadius: 8, color: "#f0eff4", outline: "none", resize: "vertical", lineHeight: 1.5 }} />
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={handleRegenerate} disabled={feedbackChecks.length === 0 && !feedbackOther.trim()} style={{ padding: "10px 20px", borderRadius: 8, border: "none", background: (feedbackChecks.length > 0 || feedbackOther.trim()) ? "linear-gradient(135deg, #81D1FF, #5bb8f0)" : "#ffffff08", color: (feedbackChecks.length > 0 || feedbackOther.trim()) ? "#ffffff" : "#ffffff33", fontSize: 13, fontWeight: 700, cursor: (feedbackChecks.length > 0 || feedbackOther.trim()) ? "pointer" : "default" }}>Genereer nieuw script</button>
                <button onClick={() => { setShowFeedback(false); setFeedbackChecks([]); setFeedbackOther(""); }} style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #ffffff12", background: "transparent", color: "#ffffff44", fontSize: 12, cursor: "pointer" }}>Annuleren</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Auth Screen ─── */

/* ═══ SHOTLIST APP ═══ */
function ShotlistApp({ user, onLogout, onUpdateUser }) {
  const [userProfile, setUserProfile] = useState({ name: user?.name || "", photo: null });
  const [clients, setClients] = useState([{ id: "demo", name: "Demo Klant", emoji: "", knowledgeBase: [] }]);
  const [activeClientId, setActiveClientId] = useState("demo");
  const [globalKB, setGlobalKB] = useState([]);
  const [page, setPage] = useState("generator");
  const [scriptIdea, setScriptIdea] = useState("");
  const [selCats, setSelCats] = useState([]);
  const [count, setCount] = useState(8);
  const [showCustomCount, setShowCustomCount] = useState(false);
  const [shots, setShots] = useState([]);
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState({ c: 0, t: 0 });
  const [error, setError] = useState("");
  const [activeId, setActiveId] = useState(null);
  const ref = useRef(null);

  const client = clients.find(c => c.id === activeClientId) || clients[0];
  const selectedCatInfos = VIDEO_CATEGORIES.filter(c => selCats.includes(c.id));
  const clientShotlists = savedList.filter(s => s.clientId === activeClientId);

  const toggleCat = (id) => { setSelCats(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]); };
  const addClient = ({ name, emoji, url, logo, summary }) => { const id = Date.now().toString(); setClients(p => [...p, { id, name, emoji: emoji || "", url: url || "", logo: logo || null, summary: summary || "", knowledgeBase: [] }]); setActiveClientId(id); setShots([]); setScriptIdea(""); setSelCats([]); };
  const setClientsList = (newList) => { setClients(newList); };
  const updateClient = (updated) => { setClients(p => p.map(c => c.id === updated.id ? updated : c)); };



  const getKnowledgeContext = () => {
    const gkb = globalKB || []; const ckb = client.knowledgeBase || [];
    if (gkb.length === 0 && ckb.length === 0) return "";
    let ctx = "\n\nKENNISBANK (gebruik deze stijl, toon en informatie als referentie bij het schrijven):\n";
    let remaining = 800;
    if (gkb.length > 0) { ctx += "\n--- ALGEMENE KENNIS ---\n"; for (const doc of gkb) { const snippet = doc.content.slice(0, Math.min(remaining, 250)); ctx += `[${doc.title}]: ${snippet}${doc.content.length > 250 ? "..." : ""}\n`; remaining -= snippet.length; if (remaining <= 0) break; } }
    if (ckb.length > 0 && remaining > 0) { ctx += `\n--- KLANT-SPECIFIEK (${client.name}) ---\n`; for (const doc of ckb) { const snippet = doc.content.slice(0, Math.min(remaining, 250)); ctx += `[${doc.title}]: ${snippet}${doc.content.length > 250 ? "..." : ""}\n`; remaining -= snippet.length; if (remaining <= 0) break; } }
    return ctx;
  };

  const generate = async () => {
    if (!scriptIdea.trim()) { setError("Vul een briefing in"); return; }
    if (selCats.length === 0) { setError("Kies minimaal een categorie"); return; }
    setError(""); setLoading(true); setShots([]); setProgress({ c: 0, t: count });
    const kbContext = getKnowledgeContext();
    const favScripts = savedList.flatMap(s => s.shots || []).filter(s => s.favorited).slice(0, 3);
    const favContext = favScripts.length > 0 ? "\n\nFAVORIETE SCRIPTS (deze stijl werkt goed, gebruik als referentie):\n" + favScripts.map(f => "- " + f.title + ": " + (f.scriptLines?.[0]?.text || "")).join("\n") : "";
    const catLabels = selectedCatInfos.map(c => `${c.label} (${c.tip})`).join(", ");
    const all = [];
    for (let v = 0; v < count; v++) {
      setProgress({ c: v + 1, t: count });
      const catForThis = selectedCatInfos[v % selectedCatInfos.length];
      const clientContext = client.summary ? `\nOver ${client.name}: ${client.summary}${client.url ? ` (${client.url})` : ""}` : "";
      const prompt = `Schrijf 1 viraal videoscript in het Nederlands voor ${client.name}. Antwoord ALLEEN met een JSON object, geen markdown, geen backticks.
${clientContext}
Idee/briefing: ${scriptIdea}
Categorie: ${catForThis.label} \u2014 ${catForThis.tip}
Alle categorieen: ${catLabels}
Geschikt voor alle social media platformen. Kort en krachtig, 15-60 seconden.
${v > 0 ? `Video ${v + 1}/${count}. ANDERE invalshoek dan: ${all.slice(-5).map(s => s.title).join("; ")}` : ""}
${kbContext}${favContext}
JSON: {"title":"...","category":"${catForThis.label}","duration":"~25s","scriptLines":[{"text":"Wat je zegt/toont"}],"viralAnalysis":"Korte nuchtere analyse","viralScore":82,"visualGuidance":"Korte B-roll suggesties"}
Regels: ELKE scriptregel is PRECIES 1 korte zin. Nooit 2 zinnen op 1 regel. Hoe korter hoe beter. Hook als eerste zin, spreektaal, 5-8 regels, score 60-95, Nederlands. De LAATSTE scriptregel is ALTIJD een call-to-action zoals "Volg ons voor meer!" of "Sla deze op voor later" of vergelijkbaar. visualGuidance = ALLEEN korte B-roll suggesties. viralAnalysis = nuchter en zakelijk.${kbContext ? " BELANGRIJK: Gebruik stijl en toon uit de kennisbank." : ""}`;
      try {
        const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
        if (!res.ok) continue;
        const data = await res.json();
        const raw = data.text || "";
        const clean = raw.replace(/```json|```/g, "").trim();
        let obj; try { obj = JSON.parse(clean); } catch { const m = clean.match(/\{[\s\S]*\}/); if (m) { try { obj = JSON.parse(m[0]); } catch { continue; } } else continue; }
        const shot = Array.isArray(obj) ? obj[0] : obj;
        if (shot?.title) { shot.accentColor = "#81D1FF"; shot.categoryLabel = catForThis.label; shot.categoryIcon = catForThis.icon; all.push(shot); setShots([...all]); }
      } catch { continue; }
    }
    if (all.length === 0) setError("Kon geen scripts genereren. Probeer opnieuw.");
    else { const now = new Date(); const d = now.toLocaleDateString("nl-NL", { day: "numeric", month: "short" }) + ", " + now.toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" }); setSavedList(p => [{ id: Date.now().toString(), clientId: activeClientId, title: scriptIdea.slice(0, 50), date: d, categories: [...selCats], shots: all }, ...p]); }
    setLoading(false);
    setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  };

  const regenerateShot = async (shotIndex, oldShot, feedback, directReplacement) => {
    if (directReplacement) {
      directReplacement.accentColor = "#81D1FF";
      directReplacement.categoryLabel = oldShot.categoryLabel;
      directReplacement.categoryIcon = oldShot.categoryIcon;
      setShots(prev => prev.map((s, i) => i === shotIndex ? directReplacement : s));
      return;
    }
    const catForThis = VIDEO_CATEGORIES.find(c => c.label === oldShot.categoryLabel) || selectedCatInfos[0] || VIDEO_CATEGORIES[0];
    const kbContext = getKnowledgeContext();
    const clientContext = client.summary ? "\nOver " + client.name + ": " + client.summary : "";
    const feedbackText = feedback.length > 0 ? "\n\nFEEDBACK op vorig script ('" + oldShot.title + "'): " + feedback.join(", ") + ". Gebruik deze feedback om een BETER script te maken dat deze problemen oplost." : "";
    const prompt = "Schrijf 1 viraal videoscript in het Nederlands voor " + client.name + ". Antwoord ALLEEN met een JSON object, geen markdown, geen backticks." + clientContext + "\nIdee/briefing: " + scriptIdea + "\nCategorie: " + catForThis.label + " - " + catForThis.tip + feedbackText + "\n" + kbContext + '\nJSON: {"title":"...","category":"' + catForThis.label + '","duration":"~25s","scriptLines":[{"text":"Wat je zegt/toont"}],"viralAnalysis":"Korte nuchtere analyse","viralScore":82,"visualGuidance":"Korte B-roll suggesties"}\nRegels: ELKE scriptregel is PRECIES 1 korte zin. Nooit 2 zinnen op 1 regel. 5-8 regels, hook eerst, spreektaal, score 60-95, Nederlands. LAATSTE regel = call-to-action. visualGuidance = korte B-roll suggesties. viralAnalysis = nuchter en zakelijk.' + (kbContext ? " BELANGRIJK: Gebruik stijl en toon uit de kennisbank." : "");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      if (!res.ok) return;
      const data = await res.json();
      const raw = data.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      let obj; try { obj = JSON.parse(clean); } catch { const m = clean.match(/\{[\s\S]*\}/); if (m) { try { obj = JSON.parse(m[0]); } catch { return; } } else return; }
      const newShot = Array.isArray(obj) ? obj[0] : obj;
      if (newShot?.title) {
        newShot.accentColor = "#81D1FF";
        newShot.categoryLabel = catForThis.label;
        newShot.categoryIcon = catForThis.icon;
        setShots(prev => prev.map((s, i) => i === shotIndex ? newShot : s));
      }
    } catch { /* silently fail */ }
  };

  const generateVariations = async (shotIndex, oldShot) => {
    const catForThis = VIDEO_CATEGORIES.find(c => c.label === oldShot.categoryLabel) || selectedCatInfos[0] || VIDEO_CATEGORIES[0];
    const kbContext = getKnowledgeContext();
    const clientContext = client.summary ? "\nOver " + client.name + ": " + client.summary : "";
    const prompt = "Genereer 3 alternatieve videoscripts in het Nederlands voor " + client.name + ". Dit zijn variaties op: '" + oldShot.title + "'. Antwoord ALLEEN met een JSON array van 3 objecten, geen markdown, geen backticks." + clientContext + "\nOrigineel concept: " + oldShot.title + "\nCategorie: " + catForThis.label + "\nIdee/briefing: " + scriptIdea + "\n" + kbContext + '\nJSON: [{"title":"Variatie titel","scriptLines":[{"text":"Wat je zegt"}],"viralAnalysis":"Kort","viralScore":80,"visualGuidance":"B-roll"},{"title":"...","scriptLines":[{"text":"..."}],"viralAnalysis":"...","viralScore":80,"visualGuidance":"..."},{"title":"...","scriptLines":[{"text":"..."}],"viralAnalysis":"...","viralScore":80,"visualGuidance":"..."}]\nRegels: 3 VERSCHILLENDE invalshoeken. ELKE scriptregel = PRECIES 1 korte zin. Nooit 2 zinnen op 1 regel. 5-8 regels, hook eerst, spreektaal, score 60-95, Nederlands. LAATSTE regel = call-to-action. Maak ze echt anders van elkaar.';
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      if (!res.ok) return [];
      const data = await res.json();
      const raw = data.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      let parsed; try { parsed = JSON.parse(clean); } catch { const m = clean.match(/\[[\s\S]*\]/); if (m) { try { parsed = JSON.parse(m[0]); } catch { return []; } } else return []; }
      return Array.isArray(parsed) ? parsed.slice(0, 3) : [parsed];
    } catch { return []; }
  };

  const toggleFavorite = (shotIndex) => {
    setShots(prev => prev.map((s, i) => i === shotIndex ? { ...s, favorited: !s.favorited } : s));
  };

  const generateABHooks = async (shotIndex, oldShot) => {
    const catForThis = VIDEO_CATEGORIES.find(c => c.label === oldShot.categoryLabel) || VIDEO_CATEGORIES[0];
    const kbContext = getKnowledgeContext();
    const prompt = "Genereer 2 alternatieve hooks (openingszinnen) voor deze video: '" + oldShot.title + "'. Antwoord ALLEEN met een JSON array van 2 objecten, geen markdown, geen backticks.\n\nOriginele hook: " + (oldShot.scriptLines?.[0]?.text || "") + "\nCategorie: " + catForThis.label + "\n" + kbContext + '\nJSON: [{"hook":"Alternatieve openingszin A","reasoning":"Kort waarom deze hook werkt"},{"hook":"Alternatieve openingszin B","reasoning":"Kort waarom deze hook werkt"}]\nRegels: Twee TOTAAL VERSCHILLENDE hooks. Eentje meer emotioneel/persoonlijk, de ander meer provocerend/nieuwsgierig. Spreektaal, Nederlands. Max 1-2 zinnen per hook.';
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      if (!res.ok) return [];
      const data = await res.json();
      const raw = data.text || "";
      const clean = raw.replace(/```json|```/g, "").trim();
      let parsed; try { parsed = JSON.parse(clean); } catch { const m = clean.match(/\[[\s\S]*\]/); if (m) { try { parsed = JSON.parse(m[0]); } catch { return []; } } else return []; }
      return Array.isArray(parsed) ? parsed.slice(0, 2) : [];
    } catch { return []; }
  };

  const load = (item) => { setShots(item.shots); setScriptIdea(item.title); setSelCats(item.categories || []); setActiveId(item.id); setPage("generator"); };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap'); @import url('https://fonts.cdnfonts.com/css/gilroy-1');
        *{box-sizing:border-box;margin:0;padding:0}body{background:#001533}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:#ffffff12;border-radius:3px}
        ::selection{background:#81D1FF33;color:#fff}
        input,textarea,select{font-family:'Gilroy',sans-serif}input::placeholder,textarea::placeholder{color:#ffffff28}
      `}</style>
      <Grain />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", fontFamily: "'Gilroy', sans-serif", color: "#f0eff4" }}>
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 24px", borderBottom: "1px solid #ffffff08", background: "#001533ee", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setPage("generator")}>
            <img src={VIRALSHORTS_LOGO} alt="ViralShorts" style={{ height: 28 }} />
            <h1 style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Gilroy', sans-serif", letterSpacing: "-0.03em", color: "#ffffffcc" }}>Shotlist Generator</h1>
            <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, background: "#81D1FF15", color: "#81D1FF", fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>BETA</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <nav style={{ display: "flex", gap: 2 }}>
              {[{ key: "generator", label: "⚡ Generator" }, { key: "klanten", label: "👥 Klanten" }, { key: "kennisbank", label: "📚 Kennisbank" }].map(item => (
                <button key={item.key} onClick={() => setPage(item.key)} style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: page === item.key ? "#ffffff0a" : "transparent", color: page === item.key ? "#ffffff" : "#ffffff55", fontSize: 13, fontWeight: page === item.key ? 600 : 500, cursor: "pointer" }}>{item.label}</button>
              ))}
            </nav>
            <div style={{ width: 1, height: 20, background: "#ffffff12", margin: "0 6px" }} />
            <button onClick={() => setPage("instellingen")} style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 10px 4px 4px", borderRadius: 8, border: "none", background: page === "instellingen" ? "#ffffff0a" : "transparent", cursor: "pointer" }}>
              {userProfile.photo ? <div style={{ width: 26, height: 26, borderRadius: "50%", background: `url(${userProfile.photo}) center/cover`, border: "1px solid #ffffff15", flexShrink: 0 }} /> : <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#81D1FF18", border: "1px solid #81D1FF33", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#81D1FF", flexShrink: 0 }}>{userProfile.name?.charAt(0)?.toUpperCase() || "?"}</div>}
              <span style={{ fontSize: 12, color: "#ffffff66" }}>{userProfile.name}</span>
            </button>
            <button onClick={onLogout} style={{ padding: "6px 12px", borderRadius: 6, border: "1px solid #ffffff12", background: "transparent", color: "#ffffff44", fontSize: 11, cursor: "pointer" }}>Uitloggen</button>
          </div>
        </header>
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          <aside style={{ width: 280, borderRight: "1px solid #ffffff08", padding: "20px 16px", overflowY: "auto", flexShrink: 0 }}>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>KLANT</label>
              <ClientDropdown clients={clients} activeId={activeClientId} onSelect={(id) => { setActiveClientId(id); setShots([]); setScriptIdea(""); setSelCats([]); setActiveId(null); }} />
              {((client.knowledgeBase?.length || 0) > 0 || globalKB.length > 0) && (
                <button onClick={() => setPage("kennisbank")} style={{ width: "100%", marginTop: 6, padding: "6px 10px", borderRadius: 6, border: "none", background: "#81D1FF0a", color: "#81D1FF88", fontSize: 11, cursor: "pointer", textAlign: "left", fontFamily: "'DM Mono', monospace" }}>
                  {globalKB.length > 0 ? `${globalKB.length} algemeen` : ""}{globalKB.length > 0 && (client.knowledgeBase?.length || 0) > 0 ? " + " : ""}{(client.knowledgeBase?.length || 0) > 0 ? `${client.knowledgeBase.length} klant` : ""}
                </button>
              )}
            </div>
            <button onClick={() => { setActiveId(null); setShots([]); setScriptIdea(""); setSelCats([]); setPage("generator"); }} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: "1px dashed #ffffff15", background: "transparent", color: "#ffffff55", fontSize: 13, cursor: "pointer", marginBottom: 12 }}>+ Nieuwe Shotlist</button>
            <p style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>OPGESLAGEN • {clientShotlists.length}</p>
            {clientShotlists.length === 0 ? <p style={{ fontSize: 12, color: "#ffffff22", padding: "8px 12px" }}>Nog geen shotlists</p> : clientShotlists.map(item => (
              <button key={item.id} onClick={() => load(item)} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, border: "none", background: activeId === item.id ? "#ffffff08" : "transparent", cursor: "pointer", textAlign: "left" }}>
                <span style={{ fontSize: 14, opacity: 0.5 }}>📄</span>
                <div style={{ flex: 1, minWidth: 0 }}><p style={{ margin: 0, fontSize: 13, color: "#e8e7ec", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.title}</p><p style={{ margin: "2px 0 0", fontSize: 11, color: "#ffffff33", fontFamily: "'DM Mono', monospace" }}>{item.date} • {item.shots?.length} video's</p></div>
              </button>
            ))}
          </aside>
          <main style={{ flex: 1, overflowY: "auto", padding: "32px 40px 80px", maxWidth: 860 }}>
            {page === "instellingen" && (
              <div style={{ animation: "fadeIn 0.3s ease" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                  <div><h2 style={{ fontSize: 19, fontWeight: 700 }}>⚙️ Instellingen</h2><p style={{ fontSize: 12, color: "#ffffff44", marginTop: 0 }}>Beheer je profiel</p></div>
                  <button onClick={() => setPage("generator")} style={{ padding: "8px 16px", borderRadius: 8, background: "transparent", border: "1px solid #ffffff15", color: "#ffffff55", fontSize: 12, cursor: "pointer" }}>← Terug</button>
                </div>
                <div style={{ background: "linear-gradient(145deg, #001d42, #00234d)", border: "1px solid #ffffff0a", borderRadius: 14, padding: 28 }}>
                  <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Profiel</h3>
                  <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 24 }}>
                    <div style={{ textAlign: "center" }}>
                      <div onClick={() => { const input = document.createElement("input"); input.type = "file"; input.accept = "image/*"; input.onchange = (e) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = (ev) => setUserProfile(p => ({ ...p, photo: ev.target.result })); reader.readAsDataURL(file); }; input.click(); }} style={{ width: 90, height: 90, borderRadius: "50%", cursor: "pointer", background: userProfile.photo ? `url(${userProfile.photo}) center/cover` : "#81D1FF12", border: `2px dashed ${userProfile.photo ? "#81D1FF33" : "#ffffff20"}`, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                        {!userProfile.photo && <span style={{ fontSize: 30, color: "#81D1FF44" }}>📷</span>}
                      </div>
                      {userProfile.photo && <button onClick={() => setUserProfile(p => ({ ...p, photo: null }))} style={{ marginTop: 6, fontSize: 10, color: "#e6394666", background: "none", border: "none", cursor: "pointer" }}>Verwijder foto</button>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ marginBottom: 16 }}>
                        <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>NAAM</label>
                        <input value={userProfile.name} onChange={e => setUserProfile(p => ({ ...p, name: e.target.value }))} style={{ width: "100%", padding: "12px 14px", fontSize: 14, background: "#001a3d", border: "1px solid #ffffff10", borderRadius: 10, color: "#f0eff4", outline: "none" }} />
                      </div>
                      <div><label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>E-MAILADRES</label><div style={{ padding: "12px 14px", fontSize: 14, background: "#001a3d", border: "1px solid #ffffff08", borderRadius: 10, color: "#ffffff44" }}>{user?.email || "\u2014"}</div></div>
                    </div>
                  </div>
                  <div style={{ height: 1, background: "#ffffff08", marginBottom: 20 }} />
                  <button onClick={onLogout} style={{ padding: "10px 20px", borderRadius: 8, border: "1px solid #e6394633", background: "#e6394608", color: "#e63946", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Uitloggen</button>
                </div>
              </div>
            )}
            {page === "klanten" && <ClientsPage clients={clients} activeId={activeClientId} onSelect={(id) => { setActiveClientId(id); setShots([]); setScriptIdea(""); setSelCats([]); setActiveId(null); }} onAdd={addClient} onUpdate={setClientsList} onEditClient={updateClient} onGoToKB={() => setPage("kennisbank")} />}
            {page === "kennisbank" && <KnowledgePanel client={client} onUpdate={updateClient} globalKB={globalKB} onUpdateGlobal={setGlobalKB} onClose={() => setPage("generator")} />}
            {page === "generator" && (
              <>
                {/* Step 1 */}
                <section style={{ marginBottom: 32 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}><Badge n={1} on={true} /><div><h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: -1 }}>Draaiboek Briefing</h2><p style={{ fontSize: 12, color: "#ffffff44", marginTop: 0, lineHeight: 1.3 }}>Notities, must-have video's, onderwerpen en richtlijnen voor {client.name}</p></div></div>
                  {((client.knowledgeBase?.length || 0) > 0 || globalKB.length > 0) && <div style={{ marginBottom: 10, padding: "8px 12px", borderRadius: 8, background: "#81D1FF08", border: "1px solid #81D1FF15", display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontSize: 12 }}>📚</span><span style={{ fontSize: 12, color: "#81D1FF88" }}>Kennisbank actief</span></div>}
                  <textarea value={scriptIdea} onChange={e => setScriptIdea(e.target.value)} placeholder={"Noteer hier alles voor de shotlist...\n\n• Video's die sowieso gemaakt moeten worden\n• Onderwerpen die erin moeten\n• Specifieke producten of diensten\n• Actuele acties, events of seizoensthema's\n• Stijl- of toonaanwijzingen"} rows={7} style={{ width: "100%", padding: "14px 16px", fontSize: 14, background: "#001a3d", border: "1px solid #ffffff10", borderRadius: 10, color: "#f0eff4", outline: "none", resize: "vertical", lineHeight: 1.65 }} onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff10"} />
                  <div style={{ marginTop: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>AANTAL VIDEO'S: {count}</label>
                      <button onClick={() => setShowCustomCount(!showCustomCount)} style={{ fontSize: 11, color: showCustomCount ? "#81D1FF" : "#ffffff33", background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Mono', monospace" }}>{showCustomCount ? "Slider" : "Anders"}</button>
                    </div>
                    {showCustomCount ? (
                      <div style={{ position: "relative" }}>
                        <select value={count} onChange={e => setCount(Number(e.target.value))} style={{ width: "100%", padding: "10px 12px", fontSize: 13, background: "#001a3d", border: "1px solid #ffffff10", borderRadius: 8, color: "#f0eff4", outline: "none", cursor: "pointer", appearance: "none" }}>
                          {Array.from({ length: 20 }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n} video{n !== 1 ? "'s" : ""}</option>)}
                        </select>
                        <span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", color: "#ffffff33", fontSize: 12, pointerEvents: "none" }}>▾</span>
                      </div>
                    ) : (
                      <div>
                        <input type="range" min={8} max={12} value={Math.min(12, Math.max(8, count))} onChange={e => setCount(Number(e.target.value))} style={{ width: "100%", accentColor: "#81D1FF", cursor: "pointer" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#ffffff22", marginTop: 4, fontFamily: "'DM Mono', monospace" }}><span>8</span><span>10</span><span>12</span></div>
                      </div>
                    )}
                  </div>
                </section>
                <section style={{ marginBottom: 32 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}><Badge n={2} on={!!scriptIdea.trim()} /><div><h2 style={{ fontSize: 17, fontWeight: 700 }}>Video Categorieën</h2><p style={{ fontSize: 12, color: "#ffffff44", marginTop: 0, lineHeight: 1.3 }}>Selecteer categorieën — de AI wisselt ertussen af{selCats.length > 0 && <span style={{ color: "#81D1FF" }}> • {selCats.length} geselecteerd</span>}</p></div></div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>{VIDEO_CATEGORIES.map(cat => <CatCard key={cat.id} cat={cat} sel={selCats} onToggle={toggleCat} />)}</div>
                </section>
                <section style={{ marginBottom: 40 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}><Badge n={3} on={!!scriptIdea.trim() && selCats.length > 0} /><h2 style={{ fontSize: 17, fontWeight: 700 }}>Genereer</h2></div>
                  {error && <div style={{ background: "#e6394612", border: "1px solid #e6394630", borderRadius: 8, padding: "10px 14px", marginBottom: 12, fontSize: 13, color: "#e63946" }}>{error}</div>}
                  <button onClick={generate} disabled={loading} style={{ width: "100%", padding: "14px 24px", background: loading ? "#ffffff08" : (scriptIdea.trim() && selCats.length > 0) ? "linear-gradient(135deg, #81D1FF, #5bb8f0)" : "#ffffff08", border: "none", borderRadius: 10, color: (scriptIdea.trim() && selCats.length > 0 && !loading) ? "#ffffff" : "#ffffff33", fontSize: 14, fontWeight: 700, cursor: (scriptIdea.trim() && selCats.length > 0 && !loading) ? "pointer" : "not-allowed", boxShadow: (scriptIdea.trim() && selCats.length > 0 && !loading) ? "0 4px 24px #81D1FF22" : "none" }}>
                    {loading ? `Video ${progress.c}/${progress.t} genereren...` : `◆ Genereer ${count} Scripts`}
                  </button>
                </section>
                {loading && (
                  <div style={{ marginBottom: 24, animation: "fadeIn 0.3s ease" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontSize: 13, color: "#ffffffaa", fontWeight: 600 }}>Video {progress.c} van {progress.t} genereren...</span>
                      <span style={{ fontSize: 12, color: "#81D1FF", fontFamily: "'DM Mono', monospace", fontWeight: 700 }}>{Math.round((progress.c / progress.t) * 100)}%</span>
                    </div>
                    <div style={{ width: "100%", height: 8, background: "#ffffff08", borderRadius: 6, overflow: "hidden" }}>
                      <div style={{ width: `${(progress.c / progress.t) * 100}%`, height: "100%", background: "linear-gradient(90deg, #81D1FF, #5bb8f0)", borderRadius: 6, boxShadow: "0 0 12px #81D1FF44", transition: "width 0.6s cubic-bezier(.22,1,.36,1)" }} />
                    </div>
                    <div style={{ display: "flex", gap: 4, marginTop: 10, flexWrap: "wrap" }}>
                      {Array.from({ length: progress.t }).map((_, i) => (
                        <div key={i} style={{ width: 28, height: 28, borderRadius: 6, background: i < progress.c ? "#81D1FF18" : "#ffffff04", border: `1px solid ${i < progress.c ? "#81D1FF44" : "#ffffff08"}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, fontFamily: "'DM Mono', monospace", color: i < progress.c ? "#81D1FF" : "#ffffff22", transition: "all 0.3s" }}>
                          {i < progress.c ? "✓" : i + 1}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {shots.length > 0 && (
                  <section ref={ref} style={{ animation: "fadeIn 0.4s ease" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                      <div><h2 style={{ fontSize: 19, fontWeight: 700 }}>Shotlist {loading && <span style={{ fontSize: 12, color: "#81D1FF", fontWeight: 400 }}>({shots.length}/{count})</span>}</h2><p style={{ fontSize: 12, color: "#ffffff44", marginTop: 3 }}>{shots.length} video's • {selectedCatInfos.map(c => c.icon).join(" ")} {selectedCatInfos.map(c => c.label).join(", ")}</p></div>
                      {!loading && <button onClick={generate} style={{ padding: "8px 16px", borderRadius: 8, background: "transparent", border: "1px solid #ffffff15", color: "#ffffff55", fontSize: 12, cursor: "pointer" }}>↻ Opnieuw</button>}
                    </div>
                    <div style={{ height: 1, background: "linear-gradient(90deg, transparent, #81D1FF33, transparent)", marginBottom: 20 }} />
                    {shots.map((s, i) => <ShotCard key={i} shot={s} index={i} onRegenerate={regenerateShot} onVariations={generateVariations} onFavorite={toggleFavorite} onABTest={generateABHooks} />)}
                  </section>
                )}
                {!loading && shots.length === 0 && <div style={{ textAlign: "center", padding: "40px 0", color: "#ffffff18" }}><div style={{ fontSize: 40, marginBottom: 10 }}>🎬</div><p style={{ fontSize: 13, fontFamily: "'DM Mono', monospace" }}>Beschrijf je idee, kies categorieën, en genereer</p></div>}
              </>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [accounts, setAccounts] = useState([
    { email: "demo@viralshorts.nl", password: "demo123", name: "Demo User", approved: true }
  ]);
  const [pendingAccounts, setPendingAccounts] = useState([]);

  const handleSubmit = () => {
    setError("");
    if (!email.trim() || !password.trim()) { setError("Vul alle velden in"); return; }
    if (mode === "register") {
      if (!name.trim()) { setError("Vul je naam in"); return; }
      if (password.length < 6) { setError("Wachtwoord moet minimaal 6 tekens zijn"); return; }
      const allAccounts = [...accounts, ...pendingAccounts];
      if (allAccounts.find(a => a.email === email.trim().toLowerCase())) { setError("Dit e-mailadres is al geregistreerd"); return; }
      const newAcc = { email: email.trim().toLowerCase(), password, name: name.trim(), approved: false, requestDate: new Date().toLocaleDateString("nl-NL") };
      setPendingAccounts(prev => [...prev, newAcc]);
      setMode("pending");
    } else {
      const acc = accounts.find(a => a.email === email.trim().toLowerCase() && a.password === password);
      if (!acc) {
        const pending = pendingAccounts.find(a => a.email === email.trim().toLowerCase() && a.password === password);
        if (pending) { setMode("pending"); return; }
        setError("Onjuist e-mailadres of wachtwoord"); return;
      }
      if (!acc.approved) { setMode("pending"); return; }
      onLogin(acc);
    }
  };

  const inputStyle = { width: "100%", padding: "12px 14px", fontSize: 14, background: "#001a3d", border: "1px solid #ffffff12", borderRadius: 10, color: "#f0eff4", outline: "none", fontFamily: "'Gilroy', sans-serif" };

  return (
    <div style={{ minHeight: "100vh", background: "#001533", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Gilroy', sans-serif", color: "#f0eff4" }}>
      <div style={{ position: "fixed", top: "30%", left: "50%", transform: "translate(-50%, -50%)", width: 500, height: 400, background: "radial-gradient(ellipse, #81D1FF08, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ width: "100%", maxWidth: 400, padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <img src={VIRALSHORTS_LOGO} alt="ViralShorts" style={{ height: 40, display: "block", margin: "0 auto 16px" }} />
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: "#ffffffcc" }}>Shotlist Generator</h1>
          <p style={{ fontSize: 13, color: "#ffffff44", marginTop: 4 }}>
            {mode === "pending" ? "Account in behandeling" : mode === "login" ? "Log in om verder te gaan" : "Maak een account aan"}
          </p>
        </div>

        {mode === "pending" ? (
          <div style={{ background: "linear-gradient(145deg, #001d42, #00234d)", border: "1px solid #ffffff0a", borderRadius: 16, padding: 32, boxShadow: "0 8px 40px #00000044", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>⏳</div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: "#ffffffcc", marginBottom: 8 }}>Wacht op goedkeuring</h2>
            <p style={{ fontSize: 14, color: "#ffffff55", lineHeight: 1.7, marginBottom: 20 }}>Je account is aangemaakt en wordt beoordeeld door het ViralShorts team. Je ontvangt een melding zodra je toegang hebt.</p>
            <div style={{ background: "#81D1FF08", border: "1px solid #81D1FF15", borderRadius: 10, padding: 14, marginBottom: 20 }}>
              <p style={{ margin: 0, fontSize: 12, color: "#81D1FF88", fontFamily: "'DM Mono', monospace" }}>Dit duurt meestal minder dan 24 uur</p>
            </div>
            <button onClick={() => { setMode("login"); setEmail(""); setPassword(""); setName(""); }} style={{ padding: "10px 24px", borderRadius: 8, border: "1px solid #ffffff15", background: "transparent", color: "#ffffff66", fontSize: 13, cursor: "pointer" }}>← Terug naar inloggen</button>
          </div>
        ) : (
        <div style={{ background: "linear-gradient(145deg, #001d42, #00234d)", border: "1px solid #ffffff0a", borderRadius: 16, padding: 28, boxShadow: "0 8px 40px #00000044" }}>
          <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#ffffff04", borderRadius: 10, padding: 4 }}>
            {["login", "register"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }} style={{ flex: 1, padding: "9px 14px", borderRadius: 8, border: "none", background: mode === m ? "#ffffff0a" : "transparent", color: mode === m ? "#ffffff" : "#ffffff44", fontSize: 13, fontWeight: mode === m ? 600 : 400, cursor: "pointer", borderBottom: mode === m ? "2px solid #81D1FF" : "2px solid transparent" }}>{m === "login" ? "Inloggen" : "Registreren"}</button>
            ))}
          </div>
          {mode === "register" && (
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>NAAM</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Je volledige naam" style={inputStyle} onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff12"} />
            </div>
          )}
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>E-MAILADRES</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="naam@bedrijf.nl" style={inputStyle} onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff12"} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 10, fontWeight: 600, color: "#ffffff33", letterSpacing: "0.08em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 6 }}>WACHTWOORD</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={mode === "register" ? "Minimaal 6 tekens" : "••••••••"} style={inputStyle} onFocus={e => e.target.style.borderColor = "#81D1FF44"} onBlur={e => e.target.style.borderColor = "#ffffff12"} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
          </div>
          {error && <div style={{ background: "#e6394612", border: "1px solid #e6394630", borderRadius: 8, padding: "10px 14px", marginBottom: 14, fontSize: 13, color: "#e63946" }}>{error}</div>}
          <button onClick={handleSubmit} style={{ width: "100%", padding: "13px 24px", background: "linear-gradient(135deg, #81D1FF, #5bb8f0)", border: "none", borderRadius: 10, color: "#ffffff", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 20px #81D1FF22" }}>{mode === "login" ? "Inloggen" : "Account aanmaken"}</button>

          {/* Google Login */}
          <button onClick={() => {
            const googleUser = { email: "google-user@gmail.com", name: "Google Gebruiker", approved: true };
            onLogin(googleUser);
          }} style={{
            width: "100%", padding: "12px 24px", marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            background: "#ffffff", border: "none", borderRadius: 10, cursor: "pointer",
            transition: "transform 0.15s, box-shadow 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.02)"; e.currentTarget.style.boxShadow = "0 4px 16px #00000022"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: "#333333", fontFamily: "'Gilroy', sans-serif" }}>{mode === "login" ? "Inloggen met Google" : "Registreren met Google"}</span>
          </button>

          {mode === "login" && <p style={{ marginTop: 16, fontSize: 11, color: "#ffffff28", textAlign: "center", fontFamily: "'DM Mono', monospace" }}>Demo: demo@viralshorts.nl / demo123</p>}
        </div>
        )}
      </div>
    </div>
  );
}

/* ═══ MAIN APP WRAPPER ═══ */
export default function App() {
  const [user, setUser] = useState(null);
  if (!user) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap'); @import url('https://fonts.cdnfonts.com/css/gilroy-1');
          *{box-sizing:border-box;margin:0;padding:0}body{background:#001533}
          @keyframes spin{to{transform:rotate(360deg)}}
          @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
          input,textarea,select{font-family:'Gilroy',sans-serif}input::placeholder,textarea::placeholder{color:#ffffff28}
        `}</style>
        <AuthScreen onLogin={(acc) => setUser(acc)} />
      </>
    );
  }
  return <ShotlistApp user={user} onLogout={() => setUser(null)} onUpdateUser={(updated) => setUser(prev => ({ ...prev, ...updated }))} />;
}
