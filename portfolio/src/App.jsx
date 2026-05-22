import { useEffect, useState, useRef } from "react";

/* ─── CONSTANTS ─────────────────────────────────────────── */
const GITHUB_USERNAME = "jidharthmouriya07";

const NAV = ["home", "about", "skills", "projects", "experience", "contact"];

const SKILLS = [
  { name: "React", level: 80, icon: "⚛️", cat: "Frontend" },
  { name: "JavaScript", level: 85, icon: "🟨", cat: "Frontend" },
  { name: "Tailwind CSS", level: 82, icon: "🌊", cat: "Frontend" },
  { name: "Node.js", level: 72, icon: "🟩", cat: "Backend" },
  { name: "MongoDB", level: 68, icon: "🍃", cat: "Backend" },
  { name: "Python", level: 75, icon: "🐍", cat: "Backend" },
  { name: "Git & GitHub", level: 80, icon: "🐙", cat: "Tools" },
  { name: "C / C++", level: 70, icon: "⚙️", cat: "Tools" },
];

const EXPERIENCE = [
  {
    role: "Web Dev Intern",
    company: "Local Startup (Remote)",
    period: "Summer 2024",
    desc: "Built and deployed a responsive company landing page and internal dashboard using React and Tailwind CSS. Reduced page load time by 40%.",
    tags: ["React", "Tailwind", "Node.js"],
  },
  {
    role: "BE Computer Science",
    company: "Your College Name",
    period: "2022 – Present",
    desc: "Pursuing BE in Computer Science. Active member of the coding club. Core subjects: DSA, OS, DBMS, Computer Networks.",
    tags: ["DSA", "DBMS", "Networks"],
  },
];

const STATS = [
  { label: "Projects Built", value: "10+" },
  { label: "Hackathons", value: "3" },
  { label: "GitHub Repos", value: "20+" },
  { label: "Currently", value: "BE 3rd Yr" },
];

const LANG_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  React: "#61dafb",
  "Node.js": "#68a063",
  Go: "#00add8",
  Python: "#3776ab",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

const FALLBACK_PROJECTS = [
  {
    id: 1,
    name: "3D Portfolio",
    description: "Immersive portfolio with Three.js and GSAP animations",
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    language: "JavaScript",
    stargazers_count: 0,
  },
  {
    id: 2,
    name: "Real-time Chat App",
    description: "Scalable chat with Socket.io, Redis pub/sub and JWT auth",
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    language: "TypeScript",
    stargazers_count: 0,
  },
  {
    id: 3,
    name: "AI Dashboard",
    description: "Analytics dashboard with OpenAI integration and live charts",
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    language: "React",
    stargazers_count: 0,
  },
];

/* ─── EMAILJS CONFIG ─────────────────────────────────────── */
// FIX: Added reply_to so emails show the sender's address, not yours.
// In your EmailJS template, make sure you set:
//   Reply-To field → {{reply_to}}
// That way when you hit "Reply" in Gmail, it goes to the visitor, not yourself.
const EMAILJS = {
  serviceId: "service_xivrdb3",
  templateId: "template_kfs6iju",
  publicKey: "SO5xkr3wBI9iPeOjz",
};

/* ─── PARTICLE CANVAS ────────────────────────────────────── */
function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 80;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach((d) => {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0) d.x = canvas.width;
        if (d.x > canvas.width) d.x = 0;
        if (d.y < 0) d.y = canvas.height;
        if (d.y > canvas.height) d.y = 0;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${d.alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(96,165,250,${0.12 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }}
    />
  );
}

/* ─── SKILL BAR ──────────────────────────────────────────── */
function SkillBar({ skill, visible }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 13, color: "#cbd5e1", fontWeight: 500 }}>
          {skill.icon} {skill.name}
        </span>
        <span style={{ fontSize: 12, color: "#60a5fa" }}>{skill.level}%</span>
      </div>
      <div
        style={{
          height: 5,
          background: "rgba(255,255,255,0.07)",
          borderRadius: 100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: visible ? `${skill.level}%` : "0%",
            background: "linear-gradient(90deg,#60a5fa,#818cf8)",
            borderRadius: 100,
            transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
            transitionDelay: "0.2s",
          }}
        />
      </div>
    </div>
  );
}

/* ─── INTERSECTION OBSERVER HOOK ─────────────────────────── */
function useVisible(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

/* ─── SECTION HEADER ─────────────────────────────────────── */
function SectionHeader({ title, sub }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 56 }}>
      <p
        style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: "#60a5fa",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        {sub}
      </p>
      <h2
        style={{
          fontSize: "clamp(1.8rem,3.5vw,2.6rem)",
          fontWeight: 800,
          color: "#f1f5f9",
          lineHeight: 1.2,
          marginBottom: 16,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: 52,
          height: 3,
          background: "linear-gradient(90deg,#60a5fa,#818cf8)",
          borderRadius: 100,
          margin: "0 auto",
        }}
      />
    </div>
  );
}

/* ─── CONTACT FORM (EmailJS) ─────────────────────────────── */
// ✅ FIX: Added `reply_to` param so the email "From" shows the visitor's address.
// In your EmailJS template editor, set the "Reply To" field to: {{reply_to}}
// This ensures when you receive a message, replying goes to the visitor — not back to yourself.

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS.serviceId,
          template_id: EMAILJS.templateId,
          user_id: EMAILJS.publicKey,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            // ✅ KEY FIX: reply_to is set to visitor's email
            // Go to EmailJS → Your Template → set "Reply To" to {{reply_to}}
            // Now when you receive the email and hit Reply, it goes to the visitor!
            reply_to: form.email,
            message: form.message,
          },
        }),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    color: "#e2e8f0",
    fontSize: 14,
    outline: "none",
    transition: "border-color 0.2s",
    marginBottom: 14,
    fontFamily: "inherit",
    boxSizing: "border-box",
  };

  if (status === "sent")
    return (
      <div
        style={{
          padding: "28px 20px",
          textAlign: "center",
          background: "rgba(74,222,128,0.07)",
          border: "1px solid rgba(74,222,128,0.2)",
          borderRadius: 14,
          marginBottom: 28,
        }}
      >
        <div style={{ fontSize: 36, marginBottom: 10 }}>✅</div>
        <p style={{ color: "#4ade80", fontWeight: 600, fontSize: 16 }}>Message sent!</p>
        <p style={{ color: "#64748b", fontSize: 13, marginTop: 6 }}>I'll get back to you soon.</p>
        <button
          onClick={() => setStatus("idle")}
          style={{
            marginTop: 16,
            padding: "8px 20px",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            color: "#94a3b8",
            fontSize: 13,
            cursor: "pointer",
          }}
        >
          Send another
        </button>
      </div>
    );

  return (
    <div style={{ textAlign: "left", marginBottom: 28 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <input
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          style={{ ...inputStyle, marginBottom: 0 }}
        />
        <input
          name="email"
          type="email"
          placeholder="your@email.com"
          value={form.email}
          onChange={handleChange}
          style={{ ...inputStyle, marginBottom: 0 }}
        />
      </div>
      <textarea
        name="message"
        placeholder="What's on your mind?"
        value={form.message}
        onChange={handleChange}
        rows={4}
        style={{ ...inputStyle, resize: "vertical", minHeight: 110 }}
      />
      {status === "error" && (
        <p style={{ color: "#f87171", fontSize: 13, marginBottom: 10 }}>
          Something went wrong. Please check your EmailJS config or try again.
        </p>
      )}
      <button
        onClick={handleSubmit}
        disabled={status === "sending"}
        style={{
          width: "100%",
          padding: "14px",
          background:
            status === "sending"
              ? "rgba(37,99,235,0.5)"
              : "linear-gradient(135deg,#2563eb,#4f46e5)",
          border: "none",
          borderRadius: 12,
          color: "#fff",
          fontSize: 15,
          fontWeight: 700,
          boxShadow: "0 6px 28px rgba(37,99,235,0.3)",
          transition: "all 0.2s",
          opacity: status === "sending" ? 0.7 : 1,
          cursor: status === "sending" ? "not-allowed" : "pointer",
        }}
      >
        {status === "sending" ? "Sending…" : "✉️ Send Message"}
      </button>
    </div>
  );
}

/* ─── PROJECT CARD ───────────────────────────────────────── */
// ✅ FIX: Uses window.open() via onClick instead of relying on <a> tag with cursor:none override
function ProjectCard({ repo }) {
  const handleOpen = () => {
    window.open(repo.html_url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="proj-card"
      onClick={handleOpen}
      style={{
        background: "rgba(255,255,255,0.025)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 18,
        padding: 26,
        transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 12,
        }}
      >
        <div style={{ fontSize: 28 }}>📁</div>
        <span
          style={{
            color: "#60a5fa",
            fontSize: 18,
            fontWeight: 700,
            userSelect: "none",
          }}
        >
          ↗
        </span>
      </div>

      <h3
        style={{
          fontSize: 17,
          fontWeight: 700,
          color: "#e2e8f0",
          marginBottom: 8,
        }}
      >
        {repo.name}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: "#475569",
          lineHeight: 1.65,
          flexGrow: 1,
          marginBottom: 20,
        }}
      >
        {repo.description || "No description provided."}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              background: LANG_COLORS[repo.language] || "#64748b",
            }}
          />
          <span style={{ fontSize: 12, color: "#475569" }}>
            {repo.language || "Code"}
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ fontSize: 13 }}>⭐</span>
          <span style={{ fontSize: 12, color: "#475569" }}>
            {repo.stargazers_count || 0}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────── */
export default function App() {
  const [typed, setTyped] = useState("");
  const [repos, setRepos] = useState([]);
  const [activeNav, setActiveNav] = useState("home");
  const [mouse, setMouse] = useState({ x: -100, y: -100 });
  const [skillFilter, setSkillFilter] = useState("All");
  const [imgError, setImgError] = useState(false);
  const skillsRef = useRef(null);
  const skillsVisible = useVisible(skillsRef);

  const fullText = "Full Stack Developer & UI Engineer";

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setTyped(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(t);
    }, 55);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=stars&per_page=6`
    )
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d)) {
          const filtered = d.filter((x) => !x.fork).slice(0, 3);
          setRepos(filtered);
        }
      })
      .catch(() => { });
  }, []);

  useEffect(() => {
    const fn = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(e.target.id);
        }),
      { threshold: 0.4 }
    );
    NAV.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const CATS = ["All", ...new Set(SKILLS.map((s) => s.cat))];
  const filteredSkills =
    skillFilter === "All" ? SKILLS : SKILLS.filter((s) => s.cat === skillFilter);
  const displayRepos = repos.length > 0 ? repos : FALLBACK_PROJECTS;

  // ✅ FIX: External link handler — bypasses cursor:none CSS interference
  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        background: "#040814",
        color: "#e2e8f0",
        minHeight: "100vh",
        overflowX: "hidden",
        cursor: "none",
        position: "relative",
      }}
    >
      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(96,165,250,0.3)}50%{box-shadow:0 0 0 14px rgba(96,165,250,0)}}
        @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#040814}
        ::-webkit-scrollbar-thumb{background:#1e3a5f;border-radius:10px}
        .skill-pill:hover{background:rgba(96,165,250,0.15)!important;border-color:rgba(96,165,250,0.4)!important;color:#e2e8f0!important}
        .proj-card:hover{border-color:rgba(96,165,250,0.4)!important;transform:translateY(-8px)!important;box-shadow:0 20px 60px rgba(96,165,250,0.1)!important}
        .exp-card:hover{border-color:rgba(96,165,250,0.3)!important;background:rgba(96,165,250,0.04)!important}
        .nav-btn:hover{color:#e2e8f0!important}
        .contact-icon:hover{color:#60a5fa!important;transform:translateY(-3px)!important}
        .resume-btn:hover{background:rgba(96,165,250,0.2)!important;border-color:rgba(96,165,250,0.6)!important}
        .stat-card:hover{border-color:rgba(96,165,250,0.3)!important;transform:translateY(-4px)!important}
        .cat-btn:hover{background:rgba(96,165,250,0.1)!important}
        .clickable-link{cursor:pointer!important}
        input,textarea{cursor:text!important}
        button{cursor:pointer!important}
      `}</style>

      {/* ── CUSTOM CURSOR ── */}
      <div
        style={{
          position: "fixed",
          width: 12,
          height: 12,
          background: "#60a5fa",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          left: mouse.x,
          top: mouse.y,
          transform: "translate(-50%,-50%)",
          mixBlendMode: "screen",
        }}
      />
      <div
        style={{
          position: "fixed",
          width: 38,
          height: 38,
          border: "1.5px solid rgba(96,165,250,0.35)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          left: mouse.x,
          top: mouse.y,
          transform: "translate(-50%,-50%)",
          transition: "left 0.1s ease,top 0.1s ease",
        }}
      />

      {/* ── PARTICLES ── */}
      <Particles />

      {/* ── VIDEO BACKGROUND ── */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.18,
          zIndex: 0,
        }}
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      {/* ── BACKGROUND MESH GLOWS ── */}
      <div
        style={{
          position: "fixed",
          top: "5%",
          left: "5%",
          width: 600,
          height: 600,
          background:
            "radial-gradient(circle,rgba(96,165,250,0.07) 0%,transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          bottom: "10%",
          right: "5%",
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle,rgba(129,140,248,0.06) 0%,transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          width: 400,
          height: 400,
          transform: "translate(-50%,-50%)",
          background:
            "radial-gradient(circle,rgba(99,102,241,0.04) 0%,transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* ── DARK OVERLAY ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(4,8,20,0.55)",
          zIndex: 0,
        }}
      />

      {/* ══════════════════════════════
          NAVBAR
      ══════════════════════════════ */}
      <header
        style={{
          position: "fixed",
          top: 20,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 200,
        }}
      >
        <nav
          style={{
            display: "flex",
            gap: 4,
            background: "rgba(4,8,20,0.7)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 18,
            padding: "10px 20px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
          }}
        >
          {NAV.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className="nav-btn"
              style={{
                background:
                  activeNav === item
                    ? "rgba(96,165,250,0.12)"
                    : "transparent",
                border: "none",
                color: activeNav === item ? "#60a5fa" : "#64748b",
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.1em",
                padding: "7px 14px",
                borderRadius: 10,
                transition: "all 0.2s",
              }}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </nav>
      </header>

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section
        id="home"
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 8vw",
          gap: 40,
          flexWrap: "wrap",
        }}
      >
        {/* LEFT */}
        <div
          style={{
            flex: "1 1 340px",
            maxWidth: 580,
            animation: "fadeUp 0.9s ease both",
          }}
        >
          {/* BADGE */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(96,165,250,0.08)",
              border: "1px solid rgba(96,165,250,0.2)",
              borderRadius: 100,
              padding: "6px 16px",
              marginBottom: 24,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#4ade80",
                animation: "pulse 2s infinite",
              }}
            />
            <span style={{ fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>
              Available for freelance work
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.2rem,5.5vw,4rem)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 16,
              color: "#f8fafc",
            }}
          >
            Hi, I'm{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg,#60a5fa,#818cf8,#a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Jidharth
            </span>
          </h1>

          <div
            style={{
              fontSize: "clamp(1rem,2.2vw,1.45rem)",
              color: "#94a3b8",
              fontWeight: 400,
              minHeight: "2.2em",
              marginBottom: 20,
            }}
          >
            {typed}
            <span
              style={{
                display: "inline-block",
                width: 2.5,
                height: "1em",
                background: "#60a5fa",
                marginLeft: 3,
                verticalAlign: "text-bottom",
                animation: "blink 1s step-end infinite",
              }}
            />
          </div>

          <p
            style={{
              color: "#475569",
              fontSize: 16,
              lineHeight: 1.8,
              marginBottom: 36,
              maxWidth: 480,
            }}
          >
            I craft performant, visually stunning web experiences — from
            complex real-time systems to pixel-perfect UI. Obsessed with
            clean code, smooth animations, and delightful user experiences.
          </p>

          {/* CTA BUTTONS */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <button
              onClick={() => scrollTo("projects")}
              style={{
                padding: "13px 28px",
                background: "linear-gradient(135deg,#2563eb,#4f46e5)",
                border: "none",
                borderRadius: 12,
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                transition: "all 0.2s",
                boxShadow: "0 4px 20px rgba(37,99,235,0.35)",
              }}
            >
              View My Work →
            </button>
            {/* ✅ FIX: Resume download uses onClick to avoid cursor:none interference */}
            <button
              onClick={() => openLink("/resume.pdf")}
              className="resume-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 28px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 12,
                color: "#cbd5e1",
                fontSize: 14,
                fontWeight: 600,
                transition: "all 0.2s",
              }}
            >
              ↓ Resume
            </button>
          </div>

          {/* STATS ROW */}
          <div
            style={{
              display: "flex",
              gap: 28,
              marginTop: 44,
              flexWrap: "wrap",
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="stat-card"
                style={{
                  textAlign: "left",
                  transition: "all 0.25s",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 12,
                  padding: "14px 20px",
                }}
              >
                <div
                  style={{
                    fontSize: "clamp(1.4rem,3vw,1.9rem)",
                    fontWeight: 800,
                    color: "#60a5fa",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "#475569",
                    marginTop: 4,
                    fontWeight: 500,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — PROFILE */}
        <div
          style={{
            flex: "0 0 auto",
            display: "flex",
            justifyContent: "center",
            animation: "fadeUp 1.1s ease both",
          }}
        >
          <div
            style={{
              position: "relative",
              animation: "float 5s ease-in-out infinite",
            }}
          >
            {/* Orbit rings */}
            <div
              style={{
                position: "absolute",
                inset: -28,
                borderRadius: "50%",
                border: "1px dashed rgba(96,165,250,0.12)",
                animation: "spin 18s linear infinite",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: -52,
                borderRadius: "50%",
                border: "1px dashed rgba(129,140,248,0.07)",
                animation: "spin 30s linear infinite reverse",
              }}
            />
            {/* Glow blob */}
            <div
              style={{
                position: "absolute",
                inset: -16,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle,rgba(96,165,250,0.15),transparent 70%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: -4,
                borderRadius: "50%",
                border: "2px solid rgba(96,165,250,0.3)",
              }}
            />

            {!imgError ? (
              <img
                src="/profile.jpeg"
                alt="Jidharth"
                style={{
                  width: 240,
                  height: 240,
                  borderRadius: "50%",
                  objectFit: "cover",
                  display: "block",
                  border: "3px solid rgba(96,165,250,0.2)",
                }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                style={{
                  width: 240,
                  height: 240,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#1e3a5f,#312e81)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 80,
                  border: "3px solid rgba(96,165,250,0.2)",
                }}
              >
                👨‍💻
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          ABOUT
      ══════════════════════════════ */}
      <section
        id="about"
        style={{ position: "relative", zIndex: 10, padding: "100px 8vw" }}
      >
        <SectionHeader title="About Me" sub="Who I am & what drives me" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: 32,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20,
              padding: 36,
            }}
          >
            <h3
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#f1f5f9",
                marginBottom: 16,
              }}
            >
              The Story
            </h3>
            <p
              style={{
                color: "#64748b",
                lineHeight: 1.85,
                fontSize: 15,
                marginBottom: 16,
              }}
            >
              I'm Jidharth, a passionate developer currently pursuing my BE
              in Computer Science. I started with curiosity and a browser
              console — now I build full-stack apps with real users and real
              impact.
            </p>
            <p style={{ color: "#64748b", lineHeight: 1.85, fontSize: 15 }}>
              When I'm not coding, I explore open source, experiment with
              Three.js generative art, and obsess over clean UI. I believe
              great software is 50% engineering and 50% design thinking.
            </p>
          </div>

          {/* ✅ UPGRADE: Added a quick-facts card */}
          <div
            style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 20,
              padding: 36,
            }}
          >
            <h3
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#f1f5f9",
                marginBottom: 20,
              }}
            >
              Quick Facts
            </h3>
            {[
              { icon: "🎓", label: "Degree", value: "BE Computer Science" },
              { icon: "📍", label: "Location", value: "India" },
              { icon: "💼", label: "Status", value: "Open to opportunities" },
              { icon: "🌐", label: "GitHub", value: `@${GITHUB_USERNAME}` },
              { icon: "⚡", label: "Passion", value: "UI/UX + Systems" },
            ].map((f) => (
              <div
                key={f.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 14,
                  padding: "10px 14px",
                  background: "rgba(255,255,255,0.03)",
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span style={{ fontSize: 18 }}>{f.icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "#475569", fontWeight: 600 }}>
                    {f.label}
                  </div>
                  <div style={{ fontSize: 14, color: "#cbd5e1", fontWeight: 500 }}>
                    {f.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SKILLS
      ══════════════════════════════ */}
      <section
        id="skills"
        ref={skillsRef}
        style={{ position: "relative", zIndex: 10, padding: "100px 8vw" }}
      >
        <SectionHeader title="Skills & Tech" sub="Tools I use to build great things" />

        {/* FILTER PILLS */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 10,
            flexWrap: "wrap",
            marginBottom: 48,
          }}
        >
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setSkillFilter(c)}
              className="cat-btn"
              style={{
                padding: "8px 20px",
                background:
                  skillFilter === c
                    ? "rgba(96,165,250,0.15)"
                    : "rgba(255,255,255,0.04)",
                border:
                  skillFilter === c
                    ? "1px solid rgba(96,165,250,0.4)"
                    : "1px solid rgba(255,255,255,0.07)",
                borderRadius: 100,
                fontSize: 13,
                fontWeight: 500,
                color: skillFilter === c ? "#60a5fa" : "#64748b",
                transition: "all 0.2s",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
            gap: 24,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16,
                padding: "20px 24px",
              }}
            >
              <SkillBar skill={skill} visible={skillsVisible} />
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          PROJECTS
      ══════════════════════════════ */}
      <section
        id="projects"
        style={{ position: "relative", zIndex: 10, padding: "100px 8vw" }}
      >
        <SectionHeader title="Projects" sub="Things I've built & shipped" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
            gap: 22,
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          {/* ✅ FIX: ProjectCard uses onClick + window.open() — no broken <a> tag */}
          {displayRepos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          {/* ✅ FIX: All external links use onClick + window.open() */}
          <button
            onClick={() =>
              openLink(
                `https://github.com/${GITHUB_USERNAME}?tab=repositories`
              )
            }
            className="resume-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "13px 30px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              color: "#94a3b8",
              fontSize: 14,
              fontWeight: 600,
              transition: "all 0.2s",
            }}
          >
            View All on GitHub →
          </button>
        </div>
      </section>

      {/* ══════════════════════════════
          EXPERIENCE
      ══════════════════════════════ */}
      <section
        id="experience"
        style={{ position: "relative", zIndex: 10, padding: "100px 8vw" }}
      >
        <SectionHeader title="Experience" sub="My professional journey" />

        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            position: "relative",
          }}
        >
          {/* Timeline line */}
          <div
            style={{
              position: "absolute",
              left: 22,
              top: 10,
              bottom: 10,
              width: 1,
              background:
                "linear-gradient(to bottom,transparent,rgba(96,165,250,0.25),transparent)",
            }}
          />

          {EXPERIENCE.map((exp, i) => (
            <div
              key={i}
              className="exp-card"
              style={{
                display: "flex",
                gap: 28,
                marginBottom: 32,
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 18,
                padding: "24px 28px",
                transition: "all 0.3s",
              }}
            >
              <div style={{ flexShrink: 0, paddingTop: 4 }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#60a5fa,#818cf8)",
                    boxShadow: "0 0 12px rgba(96,165,250,0.4)",
                  }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 8,
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "#f1f5f9",
                      }}
                    >
                      {exp.role}
                    </h3>
                    <span
                      style={{
                        fontSize: 14,
                        color: "#60a5fa",
                        fontWeight: 500,
                      }}
                    >
                      {exp.company}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 12,
                      color: "#475569",
                      fontWeight: 500,
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 8,
                      padding: "4px 12px",
                      alignSelf: "flex-start",
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p
                  style={{
                    fontSize: 14,
                    color: "#64748b",
                    lineHeight: 1.7,
                    marginBottom: 14,
                  }}
                >
                  {exp.desc}
                </p>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        background: "rgba(96,165,250,0.08)",
                        border: "1px solid rgba(96,165,250,0.2)",
                        color: "#60a5fa",
                        borderRadius: 6,
                        padding: "3px 10px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          CONTACT
      ══════════════════════════════ */}
      <section
        id="contact"
        style={{
          position: "relative",
          zIndex: 10,
          padding: "100px 8vw",
          textAlign: "center",
        }}
      >
        <SectionHeader
          title="Let's Connect"
          sub="Open to opportunities & collaborations"
        />

        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 24,
            padding: "44px 40px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at center top,rgba(96,165,250,0.06),transparent 65%)",
              pointerEvents: "none",
            }}
          />

          <p
            style={{
              fontSize: 15,
              color: "#64748b",
              lineHeight: 1.8,
              marginBottom: 32,
            }}
          >
            Have a project, collab idea, or just want to say hi?
            <br />
            Drop a message — I'll reply within 24h.
          </p>

          <ContactForm />

          {/* SOCIAL ICONS — ✅ FIX: All use onClick + window.open() */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 24,
              marginTop: 36,
            }}
          >
            {[
              {
                label: "GitHub",
                href: `https://github.com/${GITHUB_USERNAME}`,
                svg: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                ),
              },
              {
                label: "LinkedIn",
                href: "https://linkedin.com",
                svg: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                ),
              },
              {
                label: "Twitter",
                href: "https://twitter.com",
                svg: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                ),
              },
            ].map(({ label, href, svg }) => (
              <button
                key={label}
                onClick={() => openLink(href)}
                className="contact-icon"
                title={label}
                style={{
                  color: "#475569",
                  transition: "all 0.25s",
                  background: "none",
                  border: "none",
                  padding: 0,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {svg}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "28px",
          color: "#1e293b",
          fontSize: 13,
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <span>Designed & Built by </span>
        <span style={{ color: "#60a5fa", fontWeight: 600 }}>Jidharth</span>
        <span> · © 2026 · Made with ❤️ & React</span>
      </footer>
    </div>
  );
}