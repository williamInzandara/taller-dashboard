"use client";
import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
  </svg>
);
const BagIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M19 6h-2c0-2.76-2.24-5-5-5S7 3.24 7 6H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7-3c1.66 0 3 1.34 3 3H9c0-1.66 1.34-3 3-3z" />
  </svg>
);
const ProductsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5S15.01 22 17.5 22s4.5-2.01 4.5-4.5S19.99 13 17.5 13zm0 7c-1.38 0-2.5-1.12-2.5-2.5S16.12 15 17.5 15s2.5 1.12 2.5 2.5S18.88 20 17.5 20zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z" />
  </svg>
);
const AnalyticsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
  </svg>
);
const MarketingIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z" />
  </svg>
);
const MessageIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" />
  </svg>
);
const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
  </svg>
);
const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 opacity-50">
    <path d="M7 10l5 5 5-5z" />
  </svg>
);
const ChevronLeftIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
  </svg>
);
const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
  </svg>
);
const BellWithDot = () => (
  <div className="relative">
    <div className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center cursor-pointer transition-colors">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-gray-500">
        <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
      </svg>
    </div>

    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
  </div>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-gray-400">
    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
  </svg>
);
const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5v-2z" />
  </svg>
);
const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
    <path d="M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z" />
  </svg>
);
const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-indigo-400">
    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 5.9 17 7 17h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0024 8H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
  </svg>
);
const VisitorsIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-indigo-400">
    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
  </svg>
);
const OrderBoxIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-indigo-400">
    <path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.991.991 0 013 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9z" />
  </svg>
);
const ArrowUp = ({ cls = "text-green-500" }: { cls?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`w-2.5 h-2.5 inline-block ${cls}`}>
    <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z" />
  </svg>
);
const ArrowDown = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-2.5 h-2.5 inline-block text-red-500">
    <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" />
  </svg>
);
const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-green-500 shrink-0">
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
  </svg>
);
const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-gray-400 shrink-0">
    <path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" />
  </svg>
);
const PlayCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
  </svg>
);

// ─── Smooth Line Chart ────────────────────────────────────────────────────────
const SessionsLineChart = () => {
  const pts: [number, number][] = [
    [0, 72], [45, 55], [90, 68], [135, 52], [180, 60],
    [225, 44], [270, 55], [315, 32], [360, 22], [405, 10], [440, 4],
  ];
  const W = 440; const H = 90;
  const smooth = () => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const [cx2, cy2] = pts[i];
      const cpx = (px + cx2) / 2;
      d += ` C ${cpx} ${py}, ${cpx} ${cy2}, ${cx2} ${cy2}`;
    }
    return d;
  };
  const line = smooth();
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#818cf8" stopOpacity="0.01" />
        </linearGradient>
      </defs>
      {[15, 38, 60, 82].map(y => (
        <line key={y} x1="0" y1={y} x2={W} y2={y} stroke="#e5e7eb" strokeWidth="0.7" />
      ))}
      <path d={area} fill="url(#areaGrad)" />
      <path d={line} fill="none" stroke="#6366f1" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

// ─── Half Donut ───────────────────────────────────────────────────────────────
const ConversionDonut = () => {
  const pct = 0.5819;
  const r = 72; const cx = 125; const cy = 88;
  const circ = Math.PI * r;
  const arc = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return (
    <svg viewBox="0 0 250 98" className="w-full" style={{ height: 118 }}>
      <defs>
        <linearGradient id="dg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a5b4fc" />
          <stop offset="55%" stopColor="#4f46e5" />
          <stop offset="100%" stopColor="#3730a3" />
        </linearGradient>
      </defs>
      <path d={arc} fill="none" stroke="#e0e7ff" strokeWidth="17" strokeLinecap="round" />
      <path d={arc} fill="none" stroke="url(#dg)" strokeWidth="17" strokeLinecap="round"
        strokeDasharray={`${circ * pct} ${circ}`} />
      <circle cx={cx + r} cy={cy} r="5.5" fill="white" stroke="#4338ca" strokeWidth="2.5" />
    </svg>
  );
};

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-100">

      {/* ══ SIDEBAR ══ */}
      {sidebarOpen && (
        <aside className="w-56 shrink-0 bg-white border-r border-gray-100 flex flex-col py-5 px-3">
          <div className="flex items-center justify-between mb-6 px-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-400 rounded-lg flex items-center justify-center font-bold text-white text-sm shadow-sm">R</div>
              <span className="text-lg font-bold text-gray-800">flex</span>
            </div>
            <button onClick={() => setSidebarOpen(false)}
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 transition-colors">
              <ChevronLeftIcon />
            </button>
          </div>

          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 mb-2">Menu</p>
          <nav className="flex flex-col gap-0.5">
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm">
              <HomeIcon /> Dashboard
            </a>
            <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <span className="flex items-center gap-2.5"><BagIcon /> Orders</span><ChevronDown />
            </a>
            <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <span className="flex items-center gap-2.5"><ProductsIcon /> Products</span><ChevronDown />
            </a>
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <AnalyticsIcon /> Analytics
            </a>
            <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <span className="flex items-center gap-2.5"><MarketingIcon /> Marketing</span><ChevronDown />
            </a>
            <a href="#" className="flex items-center justify-between px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <span className="flex items-center gap-2.5"><MessageIcon /> Messages</span>
              <span className="bg-green-500 text-white text-[10px] rounded-full px-1.5 py-0.5 leading-none font-bold">25</span>
            </a>
          </nav>

          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest px-2 mt-7 mb-2">Integrations</p>
          <nav className="flex flex-col gap-0.5">
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <img src="https://cdn.worldvectorlogo.com/logos/jira-1.svg" alt="Jira" className="w-4 h-4" /> Jira
            </a>
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <img src="https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" alt="Slack" className="w-4 h-4" /> Slack
            </a>
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <img src="https://cdn.worldvectorlogo.com/logos/intercom-1.svg" alt="Intercom" className="w-4 h-4" /> Intercom
            </a>
          </nav>

          <div className="mt-auto pt-4">
            <a href="#" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-gray-500 hover:bg-gray-50 text-sm">
              <LogoutIcon /> Logout
            </a>
          </div>
        </aside>
      )}

      {/* ══ MAIN ══ */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* ── TOPBAR ── */}
        <header className="h-14 shrink-0 bg-white border-b border-gray-100 flex items-center px-6 gap-4">
          {!sidebarOpen && (
            <button onClick={() => setSidebarOpen(true)}
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 mr-1">
              <ChevronRightIcon />
            </button>
          )}

          {/* Buscador */}
          <div className="relative w-56">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"><SearchIcon /></div>
            <input type="text" placeholder="Search"
              className="w-full pl-8 pr-3 py-1.5 text-sm bg-gray-50 rounded-full border border-gray-200 focus:outline-none focus:border-indigo-300" />
          </div>

          {/* RIGHT: Bell | Balance | Avatar separados por divisor */}
          <div className="ml-auto flex items-center divide-x divide-gray-200">
            {/* Campana con punto rojo de notificación */}
            <div className="px-5">
              <BellWithDot />
            </div>
            {/* Balance */}
            <div className="px-5">
              <p className="text-[10px] text-gray-400 leading-none text-right">Your Balance</p>
              <p className="text-sm font-bold text-gray-800 mt-0.5">$5.456</p>
            </div>
            {/* Avatar + nombre */}
            <div className="pl-5 flex items-center gap-2.5">
              <img
                src="https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg"
                alt="Lay"
                className="w-9 h-9 rounded-full object-cover border-2 border-gray-100"
              />
              <span className="text-sm font-semibold text-gray-700">Hi, Lay</span>
            </div>
          </div>
        </header>

        {/* ── CONTENIDO ── */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 flex flex-col gap-4">

          {/* Título + acciones */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <HomeIcon />
              </div>
              <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 bg-white hover:bg-gray-50 shadow-sm">
                <CalendarIcon /> This Month <ChevronDown />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm">
                <DownloadIcon /> Download Report
              </button>
            </div>
          </div>

          {/* ══ GRAN CARD BLANCO — contiene TODO el dashboard ══ */}
          <div className="bg-white rounded-3xl shadow-sm p-5 flex flex-col gap-4 flex-1 min-h-0">

            {/* ── KPI CARDS — 3 en fila dentro del card blanco ── */}
            <div className="grid grid-cols-3 gap-4 shrink-0">
              {[
                { icon: <CartIcon />,     label: "Total Sales",    val: "263k", pct: "15.6%", up: true  },
                { icon: <VisitorsIcon />, label: "Total Visitors", val: "35k",  pct: "6.2%",  up: false },
                { icon: <OrderBoxIcon />, label: "Total Orders",   val: "165k", pct: "3.5%",  up: true  },
              ].map(({ icon, label, val, pct, up }) => (
                <div key={label} className="bg-gray-50 rounded-2xl px-5 py-4 flex items-center gap-4 border border-gray-100">
                  <div className="w-11 h-11 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">{icon}</div>
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-gray-800">{val}</span>
                      <span className={`flex items-center gap-0.5 text-sm font-semibold ${up ? "text-green-500" : "text-red-500"}`}>
                        {up ? <ArrowUp /> : <ArrowDown />} {pct}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ── FILA INFERIOR: Sessions (izq) + Stats+Conversion (der) ── */}
            <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">

              {/* Online Store Sessions — 2 cols */}
              <div className="col-span-2 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col px-5 py-4 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between mb-3 shrink-0">
                  <h2 className="font-bold text-gray-800 text-base">Online Store Sessions</h2>
                  <button className="text-xs text-gray-500 border border-gray-200 bg-white px-3 py-1.5 rounded-lg hover:bg-gray-100">View Report</button>
                </div>

                {/* Visitors row */}
                <div className="flex items-center justify-between mb-4 shrink-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center"><VisitorsIcon /></div>
                    <div>
                      <p className="text-xs text-gray-400">Visitors</p>
                      <p className="text-2xl font-bold text-gray-800 leading-tight">68</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-sm text-green-500 font-semibold flex items-center gap-0.5"><ArrowUp /> 15.6%</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-blue-500 font-semibold">26</span>
                      <span className="text-sm text-red-500 font-semibold flex items-center gap-0.5"><ArrowDown /> 1.6%</span>
                    </div>
                  </div>
                </div>

                {/* Sessions Over Time */}
                <div className="flex items-center justify-between mb-2 shrink-0">
                  <p className="text-sm font-semibold text-gray-700">Sessions Over Time</p>
                  <button className="flex items-center gap-1.5 text-xs text-gray-500 border border-gray-200 bg-white px-3 py-1.5 rounded-lg">
                    <CalendarIcon /> February <ChevronDown />
                  </button>
                </div>

                {/* Chart — crece */}
                <div className="flex gap-2 flex-1 min-h-0">
                  <div className="flex flex-col justify-between text-[10px] text-gray-400 pb-7 text-right shrink-0" style={{ width: 18 }}>
                    <span>15</span><span>10</span><span>5</span><span>0</span>
                  </div>
                  <div className="flex-1 flex flex-col min-h-0">
                    <div className="flex-1 min-h-0">
                      <SessionsLineChart />
                    </div>
                    {/* Fechas */}
                    <div className="flex items-center justify-between mt-2 px-1 shrink-0">
                      <button className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:bg-gray-100">
                        <ChevronLeftIcon />
                      </button>
                      {[{ l: "21", a: true }, { l: "22", a: false }, { l: "23", a: false }, { l: "24", a: false }, { l: "25", a: false }].map(({ l, a }) => (
                        <button key={l} className={`w-8 h-8 rounded-full text-xs font-semibold transition-colors ${a ? "bg-indigo-600 text-white shadow-md" : "text-gray-500 hover:bg-gray-100"}`}>
                          {l}
                        </button>
                      ))}
                      <button className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:bg-gray-100">
                        <ChevronRightIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Columna derecha: Need More Stats + Conversion */}
              <div className="flex flex-col gap-4 min-h-0">

                {/* Need More Stats */}
                <div className="relative bg-indigo-600 rounded-2xl overflow-hidden shrink-0" style={{ minHeight: 160 }}>
                  {/* Fondo decorativo */}
                  <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-indigo-800" />
                    {/* Edificios */}
                    <svg viewBox="0 0 300 160" className="absolute bottom-0 right-0 w-4/5 h-full opacity-[0.18]" preserveAspectRatio="xMaxYMax meet">
                      <rect x="155" y="45" width="22" height="115" fill="white"/>
                      <rect x="182" y="25" width="18" height="135" fill="white"/>
                      <rect x="204" y="60" width="16" height="100" fill="white"/>
                      <rect x="224" y="38" width="20" height="122" fill="white"/>
                      <rect x="249" y="15" width="24" height="145" fill="white"/>
                      <rect x="254" y="5"  width="8"  height="12"  fill="white"/>
                      <rect x="135" y="75" width="16" height="85"  fill="white"/>
                      <rect x="117" y="90" width="14" height="70"  fill="white"/>
                    </svg>
                    {/* Círculos decorativos */}
                    <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full bg-indigo-400 opacity-40" />
                    <div className="absolute right-3 top-3 w-14 h-14 rounded-full bg-indigo-300 opacity-30" />
                  </div>

                  {/* Flechas arriba */}
                  <div className="absolute right-[72px] top-4 flex flex-col items-center gap-0.5 z-10">
                    <svg viewBox="0 0 10 16" className="w-5 h-6" fill="white" opacity="0.95">
                      <path d="M5 0L0 9h3.5v7h3V9H10z"/>
                    </svg>
                    <svg viewBox="0 0 10 16" className="w-4 h-5" fill="white" opacity="0.5">
                      <path d="M5 0L0 9h3.5v7h3V9H10z"/>
                    </svg>
                  </div>

                  {/* Avatar abajo-derecha */}
                  <div className="absolute bottom-2 right-2 z-10">
                    <img
                      src="https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg"
                      alt="person"
                      className="w-14 h-14 rounded-full object-cover border-2 border-indigo-300 shadow-lg"
                    />
                  </div>

                  {/* Texto */}
                  <div className="relative z-10 p-5">
                    <h3 className="text-white font-bold text-base leading-tight mb-1.5">Need More Stats?</h3>
                    <p className="text-indigo-200 text-xs mb-4 leading-relaxed">Upgrade to pro for added benefits.</p>
                    <button className="flex items-center gap-1.5 bg-green-400 hover:bg-green-500 text-white text-xs font-bold px-4 py-2.5 rounded-full transition-colors shadow-md">
                      <PlayCircleIcon /> Go Pro Now
                    </button>
                  </div>
                </div>

                {/* Conversion — flex-1 para llenar el resto */}
                <div className="bg-gray-50 rounded-2xl border border-gray-100 px-5 py-4 flex flex-col flex-1 min-h-0">
                  <h2 className="font-bold text-gray-800 text-base mb-1 shrink-0">Conversion</h2>

                  {/* Donut centrado */}
                  <div className="flex flex-col items-center flex-1 justify-center min-h-0">
                    <div className="w-full">
                      <ConversionDonut />
                    </div>
                    <div className="mt-[-12px] text-center">
                      <p className="text-3xl font-bold text-gray-800 leading-none">58,19%</p>
                      <p className="flex items-center justify-center gap-0.5 text-sm text-green-500 font-semibold mt-1">
                        <ArrowUp /> 3.5%
                      </p>
                    </div>
                  </div>

                  {/* Income / Expences — texto más grande */}
                  <div className="flex items-center justify-between pt-3 border-t border-gray-200 shrink-0 mt-2">
                    <div className="flex items-center gap-1.5">
                      <CheckIcon />
                      <span className="text-sm text-gray-500">Income</span>
                      <span className="text-sm font-bold text-gray-800 ml-1">$542,317</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <RefreshIcon />
                      <span className="text-sm text-gray-500">Expences</span>
                      <span className="text-sm font-bold text-gray-800 ml-1">$497,456</span>
                    </div>
                  </div>
                </div>

              </div>
              {/* fin col derecha */}
            </div>
            {/* fin fila inferior */}

          </div>
          {/* fin gran card blanco */}

        </div>
        {/* fin contenido */}
      </div>
    </div>
  );
}
