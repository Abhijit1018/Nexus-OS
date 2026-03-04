"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { ReactFlow, Controls, Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

/* ═══════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════ */
const PROFILE = {
  name: "Abhijit Singh",
  role: "Python Automation Developer",
  bio: "Results-driven Computer Science student specializing in full-stack development, cloud computing, and enterprise solutions. Proficient in Python frameworks and developing REST APIs. Proven ability to translate complex requirements into functional software.",
  location: "Vadodara, Gujarat, IN",
  email: "abhijeetrathore104@gmail.com",
  phone: "+91 9376481607",
  github: "github.com/Abhijit1018",
  linkedin: "linkedin.com/in/abhijit-singh10",
  experience: "Python Django Intern",
};

const SKILLS = [
  // SAP
  { name: "SAP S/4HANA Cloud", level: 90, cat: "sap" },
  { name: "SAP BTP / CAP", level: 85, cat: "sap" },
  { name: "ABAP RAP & CDS", level: 88, cat: "sap" },
  { name: "SAP Fiori / UI5", level: 85, cat: "sap" },
  // Frontend & 3D
  { name: "React / Next.js", level: 85, cat: "frontend" },
  { name: "TypeScript / JS", level: 85, cat: "frontend" },
  { name: "Three.js / R3F", level: 80, cat: "frontend" },
  { name: "Framer Motion", level: 75, cat: "frontend" },
  { name: "Tailwind CSS", level: 90, cat: "frontend" },
  // Backend & AI
  { name: "Python / Django", level: 88, cat: "backend" },
  { name: "Flask / Streamlit", level: 85, cat: "backend" },
  { name: "REST APIs", level: 90, cat: "backend" },
  { name: "MySQL / NoSQL", level: 80, cat: "backend" },
  { name: "C / C++", level: 75, cat: "backend" },
  // Cloud, Data & Soft
  { name: "Cloud (AWS / OCI)", level: 85, cat: "cloud" },
  { name: "Generative AI / NLP", level: 80, cat: "cloud" },
  { name: "Agile & Teamwork", level: 95, cat: "soft" },
  { name: "Problem Solving", level: 92, cat: "soft" },
];

const PROJECTS = [
  {
    name: "REDHOPE - Blood Logistics",
    desc: "Comprehensive front-end application to manage blood and organ delivery logistics. Features dynamic dashboards, inventory tracking, and full reporting modules built with clean scalable Tailwind CSS.",
    stack: ["React", "Tailwind CSS", "Responsive UI"],
    status: "LIVE",
    year: "2025",
  },
  {
    name: "TechVision - Modern Portfolio",
    desc: "Modern single-page portfolio implementing interactive 3D models with Three.js/R3F and smooth layout transitions using Framer Motion.",
    stack: ["React", "TypeScript", "Three.js", "Framer Motion"],
    status: "LIVE",
    year: "2025",
  },
  {
    name: "SAP EWM RF App",
    desc: "Mobile-responsive RF-scanner application for SAP Extended Warehouse Management using SAP CAPM and UI5. Supports RF Pick Audit, Receiving, and Warehouse Dashboards.",
    stack: ["SAP CAPM", "UI5", "OData", "HANA"],
    status: "DEV",
    year: "2026",
  },
  {
    name: "Recall - AI Assistant",
    desc: "Automated outreach system identifying customers with past-due invoices via ECC OData. AI Agent layer classifies delinquency and triggers AI voice/email reminders via n8n.",
    stack: ["SAP CAP", "HANA Cloud", "n8n", "Twilio"],
    status: "LIVE",
    year: "2025",
  },
  {
    name: "Python Ecosystem MVP",
    desc: "Rapid prototyping ecosystem using Django and Streamlit for project stakeholders at Infosys Springboard. Developed and integrated complex REST APIs.",
    stack: ["Python", "Django", "Streamlit", "REST APIs"],
    status: "COMPLETED",
    year: "2025",
  },
  {
    name: "Enterprise Cloud Extensions",
    desc: "Architecting cloud-native extensions on SAP BTP using ABAP RAP. Designing data models with CDS Views and Fiori Elements apps with external AI integrations.",
    stack: ["ABAP RAP", "CDS Views", "Fiori Elements", "AI"],
    status: "LIVE",
    year: "2025",
  }
];

const DESKTOP_ICONS = [
  { id: "about", icon: "👤", label: "about.sys" },
  { id: "resume", icon: "📜", label: "resume.pdf" },
  { id: "projects", icon: "📁", label: "projects.exe" },
  { id: "architecture", icon: "🕸️", label: "arch.exe" },
  { id: "skills", icon: "⚡", label: "skills.dll" },
  { id: "monitor", icon: "📊", label: "monitor.sys" },
  { id: "terminal", icon: "▸_", label: "terminal.exe" },
  { id: "contact", icon: "📡", label: "contact.io" },
];

const BOOT_LINES = [
  { text: "NEXUS OS v1.1", delay: 0 },
  { text: "────────────────────────────────────", delay: 100 },
  { text: `Loading neural modules .................. [OK]`, delay: 400 },
  { text: `Mounting project database (${PROJECTS.length} entries) . [OK]`, delay: 700 },
  { text: `Calibrating skill matrix (${SKILLS.length} nodes) ..... [OK]`, delay: 1000 },
  { text: `Initializing window manager ............. [OK]`, delay: 1300 },
  { text: `Scanning network interfaces ............. [OK]`, delay: 1500 },
  { text: `Starting System Monitor Daemon .......... [OK]`, delay: 1600 },
  { text: "", delay: 1700 },
  { text: `> Welcome back, ${PROFILE.name.split(" ")[0]}.`, delay: 1900 },
  { text: "> Launching desktop environment...", delay: 2200 },
];

/* ═══════════════════════════════════════════════════════════
   BOOT SEQUENCE
   ═══════════════════════════════════════════════════════════ */
function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setLines((prev) => [...prev, line.text]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(() => setDone(true), 600);
          setTimeout(onComplete, 1200);
        }
      }, line.delay);
    });
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center"
      style={{
        background: "#000",
        opacity: done ? 0 : 1,
        transition: "opacity 0.6s ease-out",
      }}
    >
      <div className="w-full max-w-2xl px-8">
        <div className="space-y-1">
          {lines.map((line, i) => (
            <div
              key={i}
              className="animate-fadeIn"
              style={{
                color: line.startsWith(">") ? "#00ff41" : line.includes("[OK]") ? "#888898" : "#e0e0e8",
                fontSize: i === 0 ? 18 : 13,
                fontWeight: i === 0 ? 700 : 400,
              }}
            >
              {line}
            </div>
          ))}
          {!done && lines.length > 0 && (
            <span
              className="inline-block w-2 h-4 ml-1 animate-blink"
              style={{ background: "#00ff41" }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   WINDOW MANAGER HOOK
   ═══════════════════════════════════════════════════════════ */
interface WindowState {
  id: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  minimized: boolean;
}

function useWindowManager() {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const zCounter = useRef(10);

  const openWindow = useCallback((id: string, title: string, w = 600, h = 450) => {
    setWindows((prev) => {
      const exists = prev.find((win) => win.id === id);
      if (exists) {
        zCounter.current++;
        return prev.map((win) =>
          win.id === id ? { ...win, z: zCounter.current, minimized: false } : win
        );
      }
      const offset = prev.length * 30;
      const x = Math.min(120 + offset, window.innerWidth - w - 50);
      const y = Math.min(60 + offset, window.innerHeight - h - 100);

      zCounter.current++;
      return [...prev, { id, title, x, y, w, h, z: zCounter.current, minimized: false }];
    });
  }, []);

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => prev.filter((win) => win.id !== id));
  }, []);

  const focusWindow = useCallback((id: string) => {
    zCounter.current++;
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, z: zCounter.current } : win))
    );
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, minimized: true } : win))
    );
  }, []);

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((win) => (win.id === id ? { ...win, x, y } : win))
    );
  }, []);

  return { windows, openWindow, closeWindow, focusWindow, minimizeWindow, moveWindow };
}

/* ═══════════════════════════════════════════════════════════
   WINDOW COMPONENT
   ═══════════════════════════════════════════════════════════ */
function OSWindow({
  win,
  onClose,
  onFocus,
  onMinimize,
  onMove,
  children,
}: {
  win: WindowState;
  onClose: () => void;
  onFocus: () => void;
  onMinimize: () => void;
  onMove: (x: number, y: number) => void;
  children: React.ReactNode;
}) {
  const dragRef = useRef<{ startX: number; startY: number; winX: number; winY: number } | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    onFocus();
    dragRef.current = { startX: e.clientX, startY: e.clientY, winX: win.x, winY: win.y };

    const handleMouseMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      onMove(dragRef.current.winX + dx, dragRef.current.winY + dy);
    };

    const handleMouseUp = () => {
      dragRef.current = null;
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  if (win.minimized) return null;

  return (
    <div
      className="os-window glass"
      style={{
        left: win.x,
        top: win.y,
        width: win.w,
        height: win.h,
        zIndex: win.z,
      }}
      onMouseDown={onFocus}
    >
      <div className="titlebar" onMouseDown={handleMouseDown}>
        <div className="dots">
          <div className="dot close" onClick={onClose} />
          <div className="dot minimize" onClick={onMinimize} />
          <div className="dot maximize" />
        </div>
        <span className="title">{win.title}</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: About
   ═══════════════════════════════════════════════════════════ */
function AboutApp() {
  const rows = [
    ["Host", PROFILE.name],
    ["Role", PROFILE.role],
    ["Location", PROFILE.location],
    ["Email", PROFILE.email],
    ["Phone", PROFILE.phone],
    ["LinkedIn", PROFILE.linkedin],
    ["GitHub", PROFILE.github],
    ["Status", "Open to Opportunities"],
  ];

  return (
    <div className="p-5 space-y-4">
      {/* ASCII art header */}
      <pre
        className="text-center leading-tight"
        style={{ color: "var(--green)", fontSize: 10 }}
      >{`
  ___   ___  _____  _  _  _____  ____  _____ 
 / _ \\ / _ \\ |____|| || ||_   _||_   _||_   _|
/ /_\\ | |_\` |_____||_  _||_|     | |    |_|  
|  _  |  _  |  _  | | ||   |_    | |     _   
| | | | | | | | | | | || | | |  _| |    | |  
\\___/ \\___/ \\___/ \\___/  \\___| \\___/    |_|  
 `}</pre>

      <p className="text-center" style={{ color: "var(--gray)", fontSize: 11 }}>
        {PROFILE.bio}
      </p>

      <div
        className="border rounded-md overflow-hidden"
        style={{ borderColor: "var(--border-dim)" }}
      >
        {rows.map(([key, val], i) => (
          <div
            key={key}
            className="flex px-4 py-2 text-xs hover:bg-[rgba(255,255,255,0.05)] transition-colors"
            style={{
              borderBottom: i < rows.length - 1 ? "1px solid var(--border-dim)" : "none",
              background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)",
            }}
          >
            <span className="w-28 flex-shrink-0" style={{ color: "var(--cyan)" }}>
              {key}
            </span>
            <span style={{ color: val === "Open to Opportunities" ? "var(--green)" : "var(--white)" }}>
              {val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Resume
   ═══════════════════════════════════════════════════════════ */
function ResumeApp() {
  return (
    <div className="p-5 space-y-6">
      <div>
        <h3 style={{ color: "var(--cyan)", borderBottom: "1px solid var(--border-dim)", paddingBottom: "4px", marginBottom: "8px", textTransform: "uppercase", fontSize: "12px", letterSpacing: "1px" }}>Experience</h3>
        <div className="mb-4">
          <div className="flex justify-between items-start" style={{ color: "var(--white)" }}>
            <strong>SAP Full Stack Developer Intern @ VegaH</strong>
            <span style={{ color: "var(--gray)", fontSize: "10px" }}>Nov 2025 - Present</span>
          </div>
          <ul className="list-disc ml-4 mt-2 space-y-1.5" style={{ color: "var(--gray)", fontSize: "11px" }}>
            <li>Architecting and developing cloud-native extensions on SAP BTP using ABAP RESTful Application Programming Model (RAP).</li>
            <li>Designing robust data models with CDS Views and building Fiori Elements (List Reports/Object Pages) for enterprise-grade applications.</li>
            <li>Collaborating on the integration of external AI services into SAP environments to automate business logic and reporting.</li>
          </ul>
        </div>
        <div>
          <div className="flex justify-between items-start" style={{ color: "var(--white)" }}>
            <strong>Python Django Intern @ Infosys Springboard</strong>
            <span style={{ color: "var(--gray)", fontSize: "10px" }}>Sept 2025 - Nov 2025</span>
          </div>
          <ul className="list-disc ml-4 mt-2 space-y-1.5" style={{ color: "var(--gray)", fontSize: "11px" }}>
            <li><strong>Rapid Prototyping:</strong> Engineered a robust full-stack ecosystem using Django and Streamlit, slashing data visualization turnaround time.</li>
            <li><strong>API Orchestration:</strong> Developed and integrated complex REST APIs to facilitate seamless data exchange between Python backends and frontends.</li>
            <li><strong>Leadership & Pitching:</strong> Collaborated in an elite cohort of 27 from conceptualization to a high-stakes pitch delivered to Infosys executive leadership.</li>
          </ul>
        </div>

        <div>
          <div className="flex justify-between items-start" style={{ color: "var(--white)" }}>
            <strong>Admission Assistant @ Parul University</strong>
            <span style={{ color: "var(--gray)", fontSize: "10px" }}>May 2024 - Sept 2024</span>
          </div>
          <ul className="list-disc ml-4 mt-2 space-y-1.5" style={{ color: "var(--gray)", fontSize: "11px" }}>
            <li>Acted as primary contact for prospective students, streamlining student data management.</li>
            <li>Enhanced the applicant experience by delivering timely support and resolving inquiries accurately.</li>
          </ul>
        </div>
      </div>

      <div>
        <h3 style={{ color: "var(--cyan)", borderBottom: "1px solid var(--border-dim)", paddingBottom: "4px", marginBottom: "8px", textTransform: "uppercase", fontSize: "12px", letterSpacing: "1px" }}>Certifications</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="bg-black/30 p-2 rounded border border-green-500/20 text-[10px]" style={{ color: "var(--green)" }}>SAP Certified Associate - ABAP Cloud</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>Oracle Certified Professional - OCI Data Science</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>Oracle Certified Foundations - OCI AI Foundations</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>AWS Certified Cloud Practitioner</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>Gen AI Studio (Google Cloud)</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>160 Days Problem Solving (GeeksforGeeks)</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>Python Foundation (Infosys)</div>
          <div className="bg-black/30 p-2 rounded border border-gray-500/20 text-[10px]" style={{ color: "var(--gray)" }}>Software Engineering & Agile (Infosys)</div>
        </div>
      </div>

      <div>
        <h3 style={{ color: "var(--cyan)", borderBottom: "1px solid var(--border-dim)", paddingBottom: "4px", marginBottom: "8px", textTransform: "uppercase", fontSize: "12px", letterSpacing: "1px" }}>Education</h3>
        <div className="flex justify-between" style={{ color: "var(--white)" }}>
          <strong>B.Tech Computer Science (Specialization in SAP)</strong>
          <span style={{ color: "var(--gray)", fontSize: "10px" }}>Expected May 2027</span>
        </div>
        <div style={{ color: "var(--gray)", fontSize: "11px", marginTop: "2px" }}>Parul University | Vadodara, Gujarat</div>
      </div>
    </div >
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Monitor
   ═══════════════════════════════════════════════════════════ */
function MonitorApp() {
  const [cpu, setCpu] = useState(Array(15).fill(0).map(() => Math.floor(Math.random() * 30 + 10)));
  const [ram, setRam] = useState(45);
  const [netIn, setNetIn] = useState(Array(15).fill(0).map(() => Math.floor(Math.random() * 50)));
  const [netOut, setNetOut] = useState(Array(15).fill(0).map(() => Math.floor(Math.random() * 20)));

  useEffect(() => {
    const id = setInterval(() => {
      setCpu(prev => [...prev.slice(1), Math.floor(Math.random() * 40) + 15]);
      setRam(prev => Math.min(100, Math.max(20, prev + (Math.random() * 4 - 2))));
      setNetIn(prev => [...prev.slice(1), Math.floor(Math.random() * 80)]);
      setNetOut(prev => [...prev.slice(1), Math.floor(Math.random() * 30)]);
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="p-5 flex flex-col h-full space-y-6" style={{ fontFamily: "var(--font-mono)" }}>
      <div className="flex items-center justify-between" style={{ borderBottom: "1px solid var(--border-dim)", paddingBottom: 8 }}>
        <h3 style={{ color: "var(--cyan)", textTransform: "uppercase", fontSize: "12px", letterSpacing: "1px" }}>System Metrics</h3>
        <span className="text-[10px] animate-pulse" style={{ color: "var(--green)", padding: "2px 6px", background: "var(--green-faint)", borderRadius: 4 }}>PID: 4892 RUNNING</span>
      </div>

      <div className="flex-1 space-y-6">
        {/* CPU */}
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "var(--cyan)" }}>CPU Utilization</span>
            <span style={{ color: "var(--white)" }}>{cpu[cpu.length - 1]}%</span>
          </div>
          <div className="flex items-end h-16 gap-[2px]">
            {cpu.map((val, i) => (
              <div key={i} className="flex-1 bg-cyan-500/30 rounded-t-sm" style={{ height: `${val}%`, transition: "height 0.3s ease-out" }} />
            ))}
          </div>
        </div>

        {/* RAM */}
        <div>
          <div className="flex justify-between text-xs mb-2">
            <span style={{ color: "var(--green)" }}>Memory Allocation</span>
            <span style={{ color: "var(--white)" }}>{ram.toFixed(1)}%</span>
          </div>
          <div className="h-4 bg-black/50 rounded overflow-hidden border border-green-500/20">
            <div className="h-full bg-green-500/50" style={{ width: `${ram}%`, transition: "width 0.5s ease-out" }} />
          </div>
          <div className="flex justify-between text-[10px] mt-2" style={{ color: "var(--gray)" }}>
            <span>{((ram / 100) * 16).toFixed(1)} GB Used</span>
            <span>{(16 - (ram / 100) * 16).toFixed(1)} GB Free</span>
          </div>
        </div>

        {/* Network */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-[10px] mb-2" style={{ color: "var(--violet)" }}>NET IN (KB/s)</div>
            <div className="flex items-end h-10 gap-px">
              {netIn.map((val, i) => (
                <div key={i} className="flex-1 bg-violet-500/30" style={{ height: `${val}%`, transition: "height 0.3s" }} />
              ))}
            </div>
            <div className="text-right mt-1 text-[10px] text-white">{netIn[netIn.length - 1]}</div>
          </div>
          <div>
            <div className="text-[10px] mb-2" style={{ color: "var(--amber)" }}>NET OUT (KB/s)</div>
            <div className="flex items-end h-10 gap-px">
              {netOut.map((val, i) => (
                <div key={i} className="flex-1 bg-amber-500/30" style={{ height: `${val}%`, transition: "height 0.3s" }} />
              ))}
            </div>
            <div className="text-right mt-1 text-[10px] text-white">{netOut[netOut.length - 1]}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Projects
   ═══════════════════════════════════════════════════════════ */
function ProjectsApp() {
  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center justify-between mb-2">
        <span style={{ color: "var(--gray)", fontSize: 11 }}>
          {PROJECTS.length} projects loaded
        </span>
        <span className="tag">ALL</span>
      </div>
      {PROJECTS.map((proj) => (
        <div key={proj.name} className="project-card">
          <div className="flex items-start justify-between mb-2">
            <div>
              <span className="text-sm font-semibold" style={{ color: "var(--white)" }}>
                {proj.name}
              </span>
              <span className="ml-2 text-xs" style={{ color: "var(--dark-gray)" }}>
                {proj.year}
              </span>
            </div>
            <span
              className="text-[10px] px-2 py-0.5 rounded-sm font-semibold whitespace-nowrap"
              style={{
                background:
                  proj.status === "LIVE" ? "var(--green-faint)"
                    : proj.status === "COMPLETED" ? "var(--cyan-glow)"
                      : "rgba(255,183,0,0.1)",
                color:
                  proj.status === "LIVE" ? "var(--green)"
                    : proj.status === "COMPLETED" ? "var(--cyan)"
                      : "var(--amber)",
              }}
            >
              {proj.status}
            </span>
          </div>
          <p className="text-xs mb-3" style={{ color: "var(--gray)", lineHeight: 1.6 }}>
            {proj.desc}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {proj.stack.map((tech) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Skills
   ═══════════════════════════════════════════════════════════ */
function SkillsApp() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    setTimeout(() => setAnimate(true), 200);
  }, []);

  const sorted = [...SKILLS].sort((a, b) => b.level - a.level);
  const colorMap: Record<string, string> = {
    sap: "var(--cyan)",
    frontend: "var(--green)",
    backend: "var(--violet)",
    cloud: "var(--amber)",
    soft: "var(--gray)",
  };

  return (
    <div className="p-5">
      <div className="flex gap-4 mb-5 flex-wrap">
        {Object.entries({ sap: "SAP", frontend: "Frontend", backend: "Backend", cloud: "Cloud", soft: "Soft Skills" }).map(
          ([key, label]) => (
            <div key={key} className="flex items-center gap-2 text-[10px] bg-black/40 px-2 py-1 rounded border border-white/5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: colorMap[key] }}
              />
              <span style={{ color: "var(--white)" }}>{label}</span>
            </div>
          )
        )}
      </div>
      <div className="space-y-3">
        {sorted.map((skill) => (
          <div key={skill.name}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs" style={{ color: "var(--white)" }}>
                {skill.name}
              </span>
              <span className="text-[10px]" style={{ color: colorMap[skill.cat] }}>
                {skill.level}%
              </span>
            </div>
            <div className="skill-bar">
              <div
                className="fill"
                style={{
                  width: animate ? `${skill.level}%` : "0%",
                  background: `linear-gradient(90deg, ${colorMap[skill.cat]}, ${colorMap[skill.cat]}88)`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Architecture
   ═══════════════════════════════════════════════════════════ */
const archNodes = [
  { id: '1', position: { x: 50, y: 150 }, data: { label: 'SAP ECC' }, style: { background: '#0c0c14', color: '#00e5ff', border: '1px solid #00e5ff', borderRadius: 6, padding: 10, fontSize: 12 } },
  { id: '2', position: { x: 250, y: 150 }, data: { label: 'OData V4' }, style: { background: '#0c0c14', color: '#00ff41', border: '1px solid #00ff41', borderRadius: 6, padding: 10, fontSize: 12 } },
  { id: '3', position: { x: 500, y: 50 }, data: { label: 'SAP CAP' }, style: { background: '#0c0c14', color: '#ffb700', border: '1px solid #ffb700', borderRadius: 6, padding: 10, fontSize: 12 } },
  { id: '4', position: { x: 500, y: 250 }, data: { label: 'n8n Workflow' }, style: { background: '#0c0c14', color: '#a855f7', border: '1px solid #a855f7', borderRadius: 6, padding: 10, fontSize: 12 } },
  { id: '5', position: { x: 750, y: 150 }, data: { label: 'AI & Twilio' }, style: { background: '#0c0c14', color: '#ff003c', border: '1px solid #ff003c', borderRadius: 6, padding: 10, fontSize: 12 } }
];
const archEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#00ff41', strokeWidth: 2 } },
  { id: 'e2-3', source: '2', target: '3', animated: true, style: { stroke: '#00ff41', strokeWidth: 2 } },
  { id: 'e2-4', source: '2', target: '4', animated: true, style: { stroke: '#00ff41', strokeWidth: 2 } },
  { id: 'e3-5', source: '3', target: '5', animated: true, style: { stroke: '#00ff41', strokeWidth: 2 } },
  { id: 'e4-5', source: '4', target: '5', animated: true, style: { stroke: '#00ff41', strokeWidth: 2 } }
];

function ArchitectureApp() {
  return (
    <div className="h-full w-full relative" style={{ background: "rgba(0,0,0,0.5)" }}>
      <div className="absolute top-4 left-4 z-10 p-2 bg-black/80 border border-[var(--border)] rounded text-xs" style={{ color: "var(--cyan)" }}>
        Project: Recall AI System Architecture
      </div>
      <ReactFlow nodes={archNodes} edges={archEdges} fitView colorMode="dark">
        <Background color="#00ff41" gap={20} size={1} />
        <Controls />
      </ReactFlow>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Terminal
   ═══════════════════════════════════════════════════════════ */
function TerminalApp() {
  const [history, setHistory] = useState<{ type: string; text: string }[]>([
    { type: "info", text: "NEXUS Terminal v1.1" },
    { type: "output", text: 'Type "help" for available commands.' },
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const exec = (cmd: string) => {
    const c = cmd.trim().toLowerCase();
    setHistory((prev) => [...prev, { type: "cmd", text: cmd }]);

    if (c === "sudo hack" || c.includes("matrix") || c === "hack") {
      document.body.classList.toggle("theme-matrix");
      setHistory((prev) => [...prev, { type: "success", text: "System overridden. Welcome to the Matrix." }]);
    } else if (c.includes("help") || c === "help") {
      setHistory((prev) => [
        ...prev,
        { type: "info", text: "Available commands:" },
        { type: "output", text: "  about      — View profile info" },
        { type: "output", text: "  resume     — View experience details" },
        { type: "output", text: "  skills     — List all skills" },
        { type: "output", text: "  projects   — List portfolio projects" },
        { type: "output", text: "  contact    — Show contact links" },
        { type: "output", text: "  clear      — Clear terminal" },
        { type: "output", text: "  sudo hack  — ???" },
        { type: "output", text: "  neofetch   — System summary" },
      ]);
    } else if (c.includes("about") || c.includes("who is") || c === "about") {
      setHistory((prev) => [
        ...prev,
        { type: "success", text: `Name: ${PROFILE.name}` },
        { type: "output", text: `Role: ${PROFILE.role}` },
        { type: "output", text: `Bio: ${PROFILE.bio}` },
      ]);
    } else if (c.includes("resume") || c.includes("experience") || c === "resume") {
      setHistory((prev) => [
        ...prev,
        { type: "info", text: "EXPERIENCE:" },
        { type: "success", text: "▸ SAP Full Stack Developer Intern @ VegaH" },
        { type: "output", text: "  Nov 2025 - Present" },
        { type: "success", text: "▸ Python Django Intern @ Infosys Springboard" },
        { type: "output", text: "  Sept 2025 - Nov 2025" },
        { type: "info", text: "EDUCATION:" },
        { type: "success", text: "▸ B.Tech Computer Science (Specialization in SAP)" },
        { type: "output", text: "  Expected May 2027 | Parul University" },
      ]);
    } else if (c.includes("skill") || c === "skills") {
      SKILLS.forEach((s) => {
        setHistory((prev) => [
          ...prev,
          { type: "output", text: `  ${s.name.padEnd(23)} ${"█".repeat(Math.floor(s.level / 5))}${"░".repeat(20 - Math.floor(s.level / 5))} ${s.level}%` },
        ]);
      });
    } else if (c.includes("project") || c === "projects") {
      PROJECTS.forEach((p) => {
        setHistory((prev) => [
          ...prev,
          { type: "success", text: `▸ ${p.name} [${p.status}]` },
          { type: "output", text: `  ${p.desc.slice(0, 70)}...` },
        ]);
      });
    } else if (c.includes("contact") || c.includes("hire") || c.includes("email") || c === "contact") {
      setHistory((prev) => [
        ...prev,
        { type: "info", text: `Email: ${PROFILE.email}` },
        { type: "output", text: `Phone: ${PROFILE.phone}` },
        { type: "output", text: `LinkedIn: ${PROFILE.linkedin}` },
        { type: "output", text: `GitHub: ${PROFILE.github}` },
      ]);
    } else if (c === "neofetch") {
      setHistory((prev) => [
        ...prev,
        { type: "success", text: "  ╔═══════════════════════╗" },
        { type: "success", text: "  ║     NEXUS OS v1.1     ║" },
        { type: "success", text: "  ╚═══════════════════════╝" },
        { type: "output", text: `  OS: NEXUS OS 1.1 x86_64` },
        { type: "output", text: `  Host: ${PROFILE.name}` },
        { type: "output", text: `  Shell: nexus-terminal` },
        { type: "output", text: `  Projects: ${PROJECTS.length}` },
        { type: "output", text: `  Skills: ${SKILLS.length}` },
        { type: "output", text: `  Uptime: Always` },
      ]);
    } else if (c === "clear") {
      setHistory([]);
      return;
    } else {
      setHistory((prev) => [
        ...prev,
        { type: "error", text: `nexus: command not found: ${cmd}` },
        { type: "output", text: 'Type "help" for available commands.' },
      ]);
    }
  };

  const startVoice = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setHistory((prev) => [...prev, { type: "error", text: "Voice API not supported in this browser." }]);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      exec(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4 space-y-0.5" style={{ fontSize: 12 }}>
        {history.map((line, i) => (
          <div key={i} className="terminal-line">
            {line.type === "cmd" ? (
              <>
                <span className="prompt">nexus ›</span>
                <span className="cmd">{line.text}</span>
              </>
            ) : (
              <span className={line.type}>{line.text}</span>
            )}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div
        className="flex items-center gap-2 px-4 py-3 border-t overflow-hidden"
        style={{ borderColor: "var(--border-dim)" }}
      >
        <span style={{ color: "var(--green)", fontSize: 12 }}>nexus ›</span>
        <input
          className="flex-1 bg-transparent border-none outline-none text-xs"
          style={{ color: "var(--white)", fontFamily: "var(--font-mono)" }}
          placeholder={isListening ? "Listening..." : "type a command..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && input.trim()) {
              exec(input);
              setInput("");
            }
          }}
          autoFocus={!isListening}
        />
        <span className="animate-blink inline-block w-1.5 h-4 mr-2" style={{ background: "var(--green)" }} />
        <button
          onClick={startVoice}
          style={{
            background: isListening ? "var(--red)" : "transparent",
            color: isListening ? "#fff" : "var(--green)",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            padding: "4px 8px",
            cursor: "pointer",
            fontSize: "10px",
            fontFamily: "var(--font-mono)",
            flexShrink: 0
          }}
        >
          {isListening ? "🎤 ON" : "🎤 VOICE"}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP: Contact
   ═══════════════════════════════════════════════════════════ */
function ContactApp() {
  const [sent, setSent] = useState(false);

  return (
    <div className="p-5">
      {sent ? (
        <div className="text-center py-10 animate-fadeInUp">
          <div className="text-4xl mb-3">✓</div>
          <p style={{ color: "var(--green)" }}>Connection established.</p>
          <p className="text-xs mt-2" style={{ color: "var(--gray)" }}>
            Message transmitted via Subspace successfully.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2" style={{ color: "var(--cyan)", fontSize: 11 }}>
            <span>📡</span>
            <span>ESTABLISHING CONNECTION...</span>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] mb-1 uppercase tracking-wider" style={{ color: "var(--gray)" }}>
                Sender ID
              </label>
              <input className="form-input" placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-[10px] mb-1 uppercase tracking-wider" style={{ color: "var(--gray)" }}>
                Subject
              </label>
              <input className="form-input" placeholder="Connection request..." />
            </div>
            <div>
              <label className="block text-[10px] mb-1 uppercase tracking-wider" style={{ color: "var(--gray)" }}>
                Payload
              </label>
              <textarea
                className="form-input"
                rows={4}
                placeholder="Your message..."
                style={{ resize: "vertical" }}
              />
            </div>
            <button className="btn-primary w-full" onClick={() => setSent(true)}>
              TRANSMIT →
            </button>
          </div>
          <div className="pt-2 text-[10px] text-center" style={{ color: "var(--gray)" }}>
            Or connect via: <a href="https://linkedin.com/in/abhijit-singh10" className="hover:text-green-400" target="_blank" rel="noreferrer">LinkedIn</a> · <a href="https://github.com/Abhijit1018" className="hover:text-green-400" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TASKBAR
   ═══════════════════════════════════════════════════════════ */
function Taskbar({
  windows,
  onFocus,
  onNexus,
}: {
  windows: WindowState[];
  onFocus: (id: string) => void;
  onNexus: () => void;
}) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="taskbar">
      <button
        className="taskbar-btn"
        onClick={onNexus}
        style={{
          background: "linear-gradient(135deg, rgba(0,255,65,0.12), rgba(0,229,255,0.08))",
          color: "var(--green)",
          fontWeight: 600,
          borderRadius: 6,
        }}
      >
        ◆ NEXUS
      </button>

      <div className="w-px h-5 mx-1" style={{ background: "var(--border)" }} />

      {windows.map((win) => (
        <button
          key={win.id}
          className={`taskbar-btn ${!win.minimized ? "active" : ""}`}
          onClick={() => onFocus(win.id)}
        >
          {win.title}
        </button>
      ))}

      <div className="flex-1" />

      <div className="flex items-center gap-3 mr-2">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "var(--green)" }} />
          <span className="text-[10px]" style={{ color: "var(--dark-gray)" }}>ONLINE</span>
        </div>
        <span className="text-xs" style={{ color: "var(--gray)" }}>{time}</span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════ */
export default function Home() {
  const [booted, setBooted] = useState(false);
  const [desktopReady, setDesktopReady] = useState(false);
  const { windows, openWindow, closeWindow, focusWindow, minimizeWindow, moveWindow } = useWindowManager();

  const handleBootComplete = useCallback(() => {
    setBooted(true);
    setTimeout(() => setDesktopReady(true), 300);
  }, []);

  const handleIconDoubleClick = (id: string) => {
    const titles: Record<string, string> = {
      about: "about.sys",
      resume: "resume.pdf",
      projects: "projects.exe",
      architecture: "arch.exe - Recall AI",
      skills: "skills.dll",
      monitor: "monitor.sys",
      terminal: "terminal.exe",
      contact: "contact.io",
    };
    const sizes: Record<string, [number, number]> = {
      about: [480, 520],
      resume: [580, 580],
      projects: [640, 550],
      architecture: [800, 500],
      skills: [480, 550],
      monitor: [450, 480],
      terminal: [650, 420],
      contact: [440, 500],
    };
    const [w, h] = sizes[id] || [600, 450];
    openWindow(id, titles[id] || id, w, h);
  };

  const renderApp = (id: string) => {
    switch (id) {
      case "about": return <AboutApp />;
      case "resume": return <ResumeApp />;
      case "projects": return <ProjectsApp />;
      case "architecture": return <ArchitectureApp />;
      case "skills": return <SkillsApp />;
      case "monitor": return <MonitorApp />;
      case "terminal": return <TerminalApp />;
      case "contact": return <ContactApp />;
      default: return null;
    }
  };

  return (
    <div className="h-screen w-screen overflow-hidden" style={{ background: "var(--bg-desktop)" }}>
      {/* Boot */}
      {!booted && <BootSequence onComplete={handleBootComplete} />}

      {/* Desktop */}
      {booted && (
        <div
          className="w-full h-full"
          style={{
            opacity: desktopReady ? 1 : 0,
            transition: "opacity 0.5s ease-in",
            paddingBottom: 44,
          }}
        >
          {/* Desktop background effects */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div
              className="absolute rounded-full blur-[150px] opacity-[0.06]"
              style={{
                width: 600,
                height: 600,
                background: "radial-gradient(circle, #00ff41, transparent)",
                top: "-15%",
                right: "-10%",
                animation: "float 12s ease-in-out infinite",
              }}
            />
            <div
              className="absolute rounded-full blur-[120px] opacity-[0.04]"
              style={{
                width: 400,
                height: 400,
                background: "radial-gradient(circle, #00e5ff, transparent)",
                bottom: "10%",
                left: "-5%",
                animation: "float 15s ease-in-out infinite reverse",
              }}
            />
            {/* Grid lines */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(0,255,65,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(0,255,65,0.3) 1px, transparent 1px)
                `,
                backgroundSize: "80px 80px",
              }}
            />
          </div>

          {/* Desktop Icons */}
          <div className="absolute top-6 left-6 z-10 grid gap-3" style={{ gridTemplateColumns: "80px" }}>
            {DESKTOP_ICONS.map((icon, i) => (
              <div
                key={icon.id}
                className="desktop-icon animate-fadeInUp"
                style={{ animationDelay: `${i * 80}ms`, opacity: 0 }}
                onDoubleClick={() => handleIconDoubleClick(icon.id)}
              >
                <span className="icon">{icon.icon}</span>
                <span className="label" style={{ userSelect: "none" }}>{icon.label}</span>
              </div>
            ))}
          </div>

          {/* Windows */}
          {windows.map((win) => (
            <OSWindow
              key={win.id}
              win={win}
              onClose={() => closeWindow(win.id)}
              onFocus={() => focusWindow(win.id)}
              onMinimize={() => minimizeWindow(win.id)}
              onMove={(x, y) => moveWindow(win.id, x, y)}
            >
              {renderApp(win.id)}
            </OSWindow>
          ))}

          {/* Taskbar */}
          <Taskbar
            windows={windows}
            onFocus={(id) => {
              const win = windows.find((w) => w.id === id);
              if (win?.minimized) {
                focusWindow(id);
                // un-minimize
                minimizeWindow(id);
                // hacky: toggle twice
                setTimeout(() => focusWindow(id), 10);
              } else {
                focusWindow(id);
              }
            }}
            onNexus={() => handleIconDoubleClick("terminal")}
          />
        </div>
      )}
    </div>
  );
}
