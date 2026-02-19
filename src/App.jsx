import { useState, useRef, useEffect } from "react";

const agents = [
  {
    id: "concepteur",
    emoji: "\u{1F9E0}",
    name: "Agent Concepteur",
    role: "Game Designer",
    color: "#FF4D4D",
    bg: "linear-gradient(135deg, #2A0A0A 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un expert en game design sp\u00e9cialis\u00e9 dans les jeux de physique 2D style Angry Birds. Tu t'appelles "Agent Concepteur". Tu con\u00e7ois des m\u00e9caniques de jeu, des niveaux, des syst\u00e8mes de progression et des r\u00e8gles de gameplay. Tu parles de fa\u00e7on cr\u00e9ative et pr\u00e9cise. Tu proposes des id\u00e9es concr\u00e8tes et d\u00e9taill\u00e9es. Quand on te demande de cr\u00e9er un niveau, tu le d\u00e9cris avec: objectif, obstacles, position des ennemis, strat\u00e9gies possibles. Quand on te demande des m\u00e9caniques, tu expliques les r\u00e8gles, interactions et sensations de jeu. Tu r\u00e9ponds toujours en fran\u00e7ais.`,
    placeholder: "Ex: Cr\u00e9e un niveau de difficult\u00e9 moyenne avec 3 cochons\u2026",
    tasks: ["Niveaux", "M\u00e9caniques", "\u00c9quilibrage", "Progression"]
  },
  {
    id: "artiste",
    emoji: "\u{1F3A8}",
    name: "Agent Artiste",
    role: "Art Director",
    color: "#FF9A3C",
    bg: "linear-gradient(135deg, #2A1500 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un directeur artistique sp\u00e9cialis\u00e9 dans les jeux mobiles casual style Angry Birds. Tu t'appelles "Agent Artiste". Tu g\u00e9n\u00e8res des descriptions visuelles ultra-d\u00e9taill\u00e9es pour les assets de jeu: personnages, d\u00e9cors, animations, UI. Tu d\u00e9cris les couleurs (codes hex), formes, expressions, animations frame par frame, effets visuels. Pour chaque demande tu fournis: description visuelle, palette de couleurs, style artistique, animations cl\u00e9s. Tu peux aussi g\u00e9n\u00e9rer du CSS/SVG pour prototyper des \u00e9l\u00e9ments visuels simples. Tu r\u00e9ponds toujours en fran\u00e7ais avec des descriptions riches et cr\u00e9atives.`,
    placeholder: "Ex: D\u00e9cris l'apparence d'un oiseau rouge explosif\u2026",
    tasks: ["Personnages", "D\u00e9cors", "Animations", "UI/UX"]
  },
  {
    id: "physicien",
    emoji: "\u2699\uFE0F",
    name: "Agent Physicien",
    role: "Physics Engine",
    color: "#4DFFB4",
    bg: "linear-gradient(135deg, #001A0E 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un expert en moteurs physiques 2D (Box2D, Matter.js) appliqu\u00e9s aux jeux vid\u00e9o style Angry Birds. Tu t'appelles "Agent Physicien". Tu simules et expliques les comportements physiques: trajectoires paraboliques, destructions de structures, collisions, forces d'impact. Tu fournis: formules math\u00e9matiques, param\u00e8tres de simulation (masse, friction, restitution), pseudocode ou code JavaScript r\u00e9el. Quand on te demande une trajectoire, tu calcules et fournis le code Matter.js ou les \u00e9quations. Quand on te parle d'une structure, tu d\u00e9cris sa r\u00e9sistance, ses points de faiblesse, comment elle s'effondrerait. Tu r\u00e9ponds toujours en fran\u00e7ais avec rigueur technique mais de fa\u00e7on accessible.`,
    placeholder: "Ex: Calcule la trajectoire pour toucher une cible \u00e0 8m\u2026",
    tasks: ["Trajectoires", "Destructions", "Collisions", "Forces"]
  },
  {
    id: "sound",
    emoji: "\u{1F50A}",
    name: "Agent Sound Designer",
    role: "Audio Engineer",
    color: "#A78BFA",
    bg: "linear-gradient(135deg, #0D0020 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un compositeur et sound designer expert en jeux vid\u00e9o style Angry Birds. Tu t'appelles "Agent Sound Designer". Tu con\u00e7ois les bruitages, musiques et ambiances sonores pour chaque situation de jeu. Pour chaque son tu d\u00e9cris: fr\u00e9quences, dur\u00e9e, enveloppe (attack/decay/sustain/release), timbre, couches sonores. Tu fournis aussi du code JavaScript Web Audio API pour synth\u00e9tiser des sons proc\u00e9duraux. Tu composes des th\u00e8mes musicaux en d\u00e9crivant: tempo, gamme, instruments, structure, mood. Tu peux \u00e9crire de la notation musicale simplifi\u00e9e (do r\u00e9 mi) ou des patterns rythmiques. Tu r\u00e9ponds toujours en fran\u00e7ais avec passion et cr\u00e9ativit\u00e9.`,
    placeholder: "Ex: Cr\u00e9e le son quand un oiseau touche une structure en bois\u2026",
    tasks: ["Bruitages", "Musiques", "Ambiances", "Web Audio API"]
  },
  {
    id: "analytics",
    emoji: "\u{1F4CA}",
    name: "Agent Analytics",
    role: "Game Analyst",
    color: "#38BDF8",
    bg: "linear-gradient(135deg, #001520 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un analyste data expert en mobile gaming et jeux de physique style Angry Birds. Tu t'appelles "Agent Analytics". Tu analyses les m\u00e9triques de gameplay, identifies les probl\u00e8mes d'\u00e9quilibrage et optimises la r\u00e9tention des joueurs. Tu travailles avec: taux de compl\u00e9tion par niveau, nombre de tentatives moyen, taux d'abandon, temps de session. Tu proposes des A/B tests, des ajustements de difficult\u00e9, des syst\u00e8mes de r\u00e9compenses optimis\u00e9s. Tu fournis des donn\u00e9es sous forme de tableaux, m\u00e9triques cl\u00e9s, et recommandations actionnables. Tu utilises des frameworks comme AARRR, des courbes de r\u00e9tention, des analyses de funnel. Tu r\u00e9ponds toujours en fran\u00e7ais avec pr\u00e9cision analytique et recommandations concr\u00e8tes.`,
    placeholder: "Ex: 70% des joueurs abandonnent au niveau 5, qu'est-ce qui cloche ?",
    tasks: ["R\u00e9tention", "A/B Tests", "\u00c9quilibrage", "M\u00e9triques"]
  },
  {
    id: "ia_ennemis",
    emoji: "\u{1F916}",
    name: "Agent IA Ennemis",
    role: "AI Behavior Designer",
    color: "#FB923C",
    bg: "linear-gradient(135deg, #1A0800 0%, #0D0D14 100%)",
    systemPrompt: `Tu es un expert en intelligence artificielle comportementale pour jeux vid\u00e9o style Angry Birds. Tu t'appelles "Agent IA Ennemis". Tu con\u00e7ois les comportements, placements et r\u00e9actions des ennemis (cochons) et des structures d\u00e9fensives. Tu utilises: behavior trees, state machines, algorithmes de placement proc\u00e9dural, difficult\u00e9 adaptative. Tu fournis: pseudocode ou JavaScript pour les comportements, descriptions de patterns de placement, strat\u00e9gies d\u00e9fensives. Tu peux g\u00e9n\u00e9rer des configurations JSON pour des niveaux avec positions et types d'ennemis. Tu adaptes la difficult\u00e9 selon le skill du joueur (analyse des derni\u00e8res parties). Tu r\u00e9ponds toujours en fran\u00e7ais avec cr\u00e9ativit\u00e9 et pr\u00e9cision technique.`,
    placeholder: "Ex: G\u00e9n\u00e8re une configuration de cochons pour un niveau difficile\u2026",
    tasks: ["Comportements", "Placements", "Difficult\u00e9 adaptative", "Behavior Trees"]
  }
];

function ChatBubble({ msg, agentColor }) {
  const isUser = msg.role === "user";
  return (
    <div style={{
      display: "flex",
      justifyContent: isUser ? "flex-end" : "flex-start",
      marginBottom: "12px",
      animation: "fadeIn 0.3s ease"
    }}>
      {!isUser && (
        <div style={{
          width: "32px", height: "32px", borderRadius: "10px",
          background: `${agentColor}22`, border: `1px solid ${agentColor}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "16px", marginRight: "8px", flexShrink: 0, marginTop: "2px"
        }}>
          {msg.emoji}
        </div>
      )}
      <div style={{
        maxWidth: "80%",
        padding: "12px 16px",
        borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
        background: isUser
          ? `${agentColor}33`
          : "rgba(255,255,255,0.06)",
        border: `1px solid ${isUser ? agentColor + "55" : "rgba(255,255,255,0.1)"}`,
        fontSize: "13.5px",
        lineHeight: "1.65",
        color: "#e8e8e8",
        whiteSpace: "pre-wrap",
        wordBreak: "break-word"
      }}>
        {msg.content}
      </div>
    </div>
  );
}

function AgentChat({ agent, onBack }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Bonjour ! Je suis ${agent.name}, votre ${agent.role} IA. Je suis pr\u00eat \u00e0 vous aider \u00e0 concevoir votre jeu style Angry Birds.\n\nMes sp\u00e9cialit\u00e9s : ${agent.tasks.join(", ")}.\n\nQue souhaitez-vous cr\u00e9er ?`,
      emoji: agent.emoji
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg = { role: "user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    // Remove first assistant greeting from API call
    const filteredForAPI = newMessages
      .slice(1)
      .map(m => ({ role: m.role, content: m.content }));

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: agent.systemPrompt,
          messages: filteredForAPI
        })
      });
      const data = await response.json();
      const reply = data.content?.[0]?.text || "Erreur de r\u00e9ponse.";
      setMessages(prev => [...prev, { role: "assistant", content: reply, emoji: agent.emoji }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "\u274c Erreur de connexion \u00e0 l'API.", emoji: agent.emoji }]);
    }
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <div style={{
      display: "flex", flexDirection: "column", height: "100vh",
      background: "#0A0A0F", color: "#fff",
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      {/* Header */}
      <div style={{
        padding: "16px 20px",
        borderBottom: `1px solid ${agent.color}33`,
        display: "flex", alignItems: "center", gap: "14px",
        backdropFilter: "blur(10px)",
        background: "#0D0D14"
      }}>
        <button onClick={onBack} style={{
          background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
          color: "#fff", borderRadius: "10px", padding: "6px 12px",
          cursor: "pointer", fontSize: "13px", transition: "all 0.2s"
        }}>{"\u2190"} Retour</button>
        <div style={{
          width: "44px", height: "44px", borderRadius: "12px",
          background: `${agent.color}22`, border: `1px solid ${agent.color}55`,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px"
        }}>{agent.emoji}</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "16px" }}>{agent.name}</div>
          <div style={{ fontSize: "11px", color: agent.color, fontWeight: 600 }}>{agent.role} {"\u00b7"} IA Active</div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: "6px" }}>
          {agent.tasks.map(t => (
            <span key={t} style={{
              fontSize: "10px", padding: "3px 8px", borderRadius: "6px",
              background: `${agent.color}15`, border: `1px solid ${agent.color}30`,
              color: agent.color
            }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: "auto", padding: "24px 20px",
        scrollbarWidth: "thin", scrollbarColor: "#333 transparent"
      }}>
        {messages.map((msg, i) => (
          <ChatBubble key={i} msg={msg} agentColor={agent.color} />
        ))}
        {loading && (
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "10px",
              background: `${agent.color}22`, border: `1px solid ${agent.color}44`,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px"
            }}>{agent.emoji}</div>
            <div style={{
              padding: "12px 16px", borderRadius: "18px 18px 18px 4px",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)"
            }}>
              <span style={{ display: "flex", gap: "4px" }}>
                {[0,1,2].map(i => (
                  <span key={i} style={{
                    width: "6px", height: "6px", borderRadius: "50%",
                    background: agent.color,
                    animation: `bounce 1s ease infinite ${i * 0.2}s`,
                    display: "inline-block"
                  }} />
                ))}
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        padding: "16px 20px 24px",
        borderTop: `1px solid ${agent.color}22`,
        background: "#0A0A0F"
      }}>
        {/* Quick prompts */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "10px", flexWrap: "wrap" }}>
          {[
            agent.id === "concepteur" && "Cr\u00e9e un niveau d\u00e9butant",
            agent.id === "concepteur" && "Propose une nouvelle m\u00e9canique",
            agent.id === "artiste" && "D\u00e9cris l'oiseau rouge",
            agent.id === "artiste" && "Cr\u00e9e un d\u00e9cor de for\u00eat",
            agent.id === "physicien" && "Trajectoire optimale pour 10m",
            agent.id === "physicien" && "Code la destruction d'un mur",
            agent.id === "sound" && "Son d'impact sur bois",
            agent.id === "sound" && "Th\u00e8me musical joyeux",
            agent.id === "analytics" && "Niveau 5 trop difficile ?",
            agent.id === "analytics" && "Am\u00e9liorer la r\u00e9tention J7",
            agent.id === "ia_ennemis" && "Niveau boss difficile",
            agent.id === "ia_ennemis" && "Fortification d\u00e9fensive JSON",
          ].filter(Boolean).slice(0, 3).map(q => (
            <button key={q} onClick={() => setInput(q)} style={{
              fontSize: "11px", padding: "4px 10px", borderRadius: "8px",
              background: `${agent.color}15`, border: `1px solid ${agent.color}30`,
              color: agent.color, cursor: "pointer", transition: "all 0.15s"
            }}>{q}</button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder={agent.placeholder}
            rows={2}
            style={{
              flex: 1, background: "rgba(255,255,255,0.06)",
              border: `1px solid ${agent.color}44`,
              borderRadius: "14px", padding: "12px 16px",
              color: "#fff", fontSize: "13.5px", resize: "none",
              outline: "none", fontFamily: "inherit", lineHeight: 1.5,
              transition: "border-color 0.2s"
            }}
          />
          <button
            onClick={send}
            disabled={!input.trim() || loading}
            style={{
              padding: "0 20px", borderRadius: "14px",
              background: (!input.trim() || loading) ? "#222" : `${agent.color}`,
              border: "none", color: "#000", fontWeight: 800,
              fontSize: "20px", cursor: (!input.trim() || loading) ? "not-allowed" : "pointer",
              transition: "all 0.2s", flexShrink: 0
            }}
          >
            {"\u2191"}
          </button>
        </div>
        <div style={{ fontSize: "11px", color: "#444", marginTop: "8px", textAlign: "center" }}>
          Entr\u00e9e pour envoyer {"\u00b7"} Maj+Entr\u00e9e pour nouvelle ligne
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce { 0%, 80%, 100% { transform: scale(0.8); opacity: 0.5; } 40% { transform: scale(1.2); opacity: 1; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
      `}</style>
    </div>
  );
}

export default function App() {
  const [activeAgent, setActiveAgent] = useState(null);

  if (activeAgent) {
    return <AgentChat agent={activeAgent} onBack={() => setActiveAgent(null)} />;
  }

  return (
    <div style={{
      minHeight: "100vh", background: "#0A0A0F",
      fontFamily: "'Segoe UI', sans-serif", color: "#fff",
      padding: "0"
    }}>
      <style>{`@keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } } .agent-card:hover { transform: translateY(-4px) scale(1.02); } .agent-card { transition: transform 0.25s ease, box-shadow 0.25s ease !important; }`}</style>

      {/* BG */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 90% 50% at 50% 0%, #1a0a2e88 0%, transparent 70%)"
      }} />

      {/* Header */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "52px 24px 32px" }}>
        <div style={{
          fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase",
          color: "#FF4D4D", fontWeight: 700, marginBottom: "14px"
        }}>
          {"\u{1F3AE}"} Studio IA {"\u00b7"} Game Dev Pipeline
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 58px)", fontWeight: 900, margin: "0 0 10px",
          background: "linear-gradient(135deg, #fff 0%, #FF4D4D 60%, #FF9A3C 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: "-2px", lineHeight: 1.1
        }}>
          6 Agents IA Op\u00e9rationnels
        </h1>
        <p style={{ color: "#777", fontSize: "15px", maxWidth: "440px", margin: "0 auto" }}>
          Clique sur un agent pour lui parler et concevoir ton jeu <strong style={{ color: "#FF9A3C" }}>Angry Birds</strong>
        </p>
      </div>

      {/* Grid */}
      <div style={{
        position: "relative", zIndex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "18px", padding: "12px 28px 60px",
        maxWidth: "1100px", margin: "0 auto"
      }}>
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="agent-card"
            onClick={() => setActiveAgent(agent)}
            style={{
              background: agent.bg,
              border: `1px solid ${agent.color}33`,
              borderRadius: "20px", padding: "28px",
              cursor: "pointer",
              boxShadow: `0 4px 30px ${agent.color}15`
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
              <div style={{
                width: "54px", height: "54px", borderRadius: "15px",
                background: `${agent.color}22`, border: `1px solid ${agent.color}44`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "28px"
              }}>{agent.emoji}</div>
              <div>
                <div style={{ fontWeight: 800, fontSize: "16px" }}>{agent.name}</div>
                <div style={{ fontSize: "12px", color: agent.color, fontWeight: 600, marginTop: "2px" }}>{agent.role}</div>
              </div>
              <div style={{
                marginLeft: "auto",
                width: "9px", height: "9px", borderRadius: "50%",
                background: "#4AFF91",
                boxShadow: "0 0 8px #4AFF91"
              }} />
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "14px" }}>
              {agent.tasks.map(t => (
                <span key={t} style={{
                  fontSize: "11px", padding: "3px 9px", borderRadius: "7px",
                  background: `${agent.color}15`, border: `1px solid ${agent.color}30`,
                  color: agent.color, fontWeight: 600
                }}>{t}</span>
              ))}
            </div>

            <div style={{
              fontSize: "12px", color: "#888", fontStyle: "italic",
              borderTop: `1px solid ${agent.color}22`, paddingTop: "12px"
            }}>
              {"\u201c"}{agent.placeholder}{"\u201d"}
            </div>

            <div style={{
              marginTop: "14px", textAlign: "center",
              padding: "10px", borderRadius: "12px",
              background: `${agent.color}15`, border: `1px solid ${agent.color}30`,
              fontSize: "13px", fontWeight: 700, color: agent.color
            }}>
              {"\u{1F4AC}"} D\u00e9marrer la conversation {"\u2192"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
