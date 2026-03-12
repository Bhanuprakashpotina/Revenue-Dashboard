import { useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

const COLORS = ["#6366f1","#10b981","#f59e0b","#ef4444","#8b5cf6","#06b6d4"];

const companyData = {
  name: "Swatrix Innovations Pvt. Ltd.",
  founded: 2021,
  location: "2nd Floor, RJ Arcade, 310/1C, Nehru Rd, HRBR Layout, Kammanahalli, Bengaluru – 560084",
  rating: 4.6,
  sector: "EdTech / IT Training & Software Development",
  website: "www.swatrixinnovations.com",
  courses: ["Java","C++","Python","Web Dev","Data Science","DevOps","Cloud"],
  employees: 12,
  initialInvestment: 1500000,
  currentRevenue: 4800000,
};

const revenueData = [
  { year:"FY22",  revenue:1200000,  expenses:1050000,  profit:150000,   students:120  },
  { year:"FY23",  revenue:2400000,  expenses:1900000,  profit:500000,   students:280  },
  { year:"FY24",  revenue:4800000,  expenses:3400000,  profit:1400000,  students:520  },
  { year:"FY25P", revenue:8200000,  expenses:5600000,  profit:2600000,  students:900  },
  { year:"FY26P", revenue:13500000, expenses:8800000,  profit:4700000,  students:1500 },
  { year:"FY27P", revenue:21000000, expenses:13000000, profit:8000000,  students:2400 },
];

const expenseData = [
  { name:"Faculty Salaries",      value:35 },
  { name:"Infrastructure & Rent", value:22 },
  { name:"Marketing & Sales",     value:18 },
  { name:"Technology Stack",      value:12 },
  { name:"Admin & Operations",    value:8  },
  { name:"Misc / Contingency",    value:5  },
];

const comparables = [
  { name:"UpGrad",         revMultiple:8.2, ebitdaMultiple:22 },
  { name:"Simplilearn",    revMultiple:6.5, ebitdaMultiple:18 },
  { name:"NIIT Ltd",       revMultiple:4.8, ebitdaMultiple:14 },
  { name:"Aptech",         revMultiple:3.9, ebitdaMultiple:11 },
  { name:"Swatrix (Est.)", revMultiple:5.5, ebitdaMultiple:16, highlight:true },
];

const scorecardData = [
  { factor:"Management",  weight:0.20, score:3.5 },
  { factor:"Market Size", weight:0.25, score:4.2 },
  { factor:"Product",     weight:0.20, score:3.8 },
  { factor:"Competition", weight:0.15, score:3.2 },
  { factor:"Financials",  weight:0.10, score:3.6 },
  { factor:"Growth",      weight:0.10, score:4.5 },
];

function fmt(val) {
  if (val >= 10000000) return `₹${(val/10000000).toFixed(2)} Cr`;
  if (val >= 100000)   return `₹${(val/100000).toFixed(2)} L`;
  return `₹${val.toLocaleString("en-IN")}`;
}

function fmtS(val) {
  if (val >= 10000000) return `₹${(val/10000000).toFixed(1)}Cr`;
  if (val >= 100000)   return `₹${(val/100000).toFixed(0)}L`;
  return `₹${(val/1000).toFixed(0)}K`;
}

function calcDCF(wacc, tgr) {
  const fcfs = [1400000,2600000,4700000,7200000,10500000];
  const disc  = fcfs.map((f,i) => f / Math.pow(1 + wacc/100, i+1));
  const sumPV = disc.reduce((a,b) => a+b, 0);
  const tv    = (fcfs[4] * (1 + tgr/100)) / ((wacc - tgr)/100);
  const pvTV  = tv / Math.pow(1 + wacc/100, 5);
  return { sumPV, pvTV, enterprise: sumPV + pvTV };
}

function KPICard({ label, value, sub, color="#6366f1", delta }) {
  return (
    <div style={{
      background:"white", borderRadius:16, padding:20,
      boxShadow:"0 2px 8px rgba(0,0,0,0.06)",
      border:"1px solid #f1f5f9"
    }}>
      <p style={{
        fontSize:11, fontWeight:700, color:"#94a3b8",
        textTransform:"uppercase", letterSpacing:1, margin:"0 0 6px"
      }}>{label}</p>
      <p style={{ fontSize:26, fontWeight:900, color, margin:0 }}>{value}</p>
      {sub && <p style={{ fontSize:11, color:"#94a3b8", marginTop:4 }}>{sub}</p>}
      {delta && (
        <p style={{
          fontSize:12, fontWeight:700, marginTop:6,
          color: delta > 0 ? "#10b981" : "#ef4444"
        }}>
          {delta > 0 ? "▲" : "▼"} {Math.abs(delta)}% YoY
        </p>
      )}
    </div>
  );
}

function SectionTitle({ icon, title, sub }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, margin:"28px 0 16px" }}>
      <div style={{
        width:44, height:44, borderRadius:12,
        display:"flex", alignItems:"center", justifyContent:"center",
        fontSize:22, background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
        boxShadow:"0 4px 12px rgba(99,102,241,0.3)"
      }}>{icon}</div>
      <div>
        <h2 style={{ margin:0, fontSize:18, fontWeight:800, color:"#1e293b" }}>{title}</h2>
        {sub && <p style={{ margin:0, fontSize:12, color:"#94a3b8" }}>{sub}</p>}
      </div>
    </div>
  );
}

function GeoTag() {
  return (
    <div style={{
      background:"white", borderRadius:16, overflow:"hidden",
      boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1px solid #f1f5f9"
    }}>
      <svg width="100%" viewBox="0 0 600 200" style={{ display:"block" }}>
        <defs>
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0L0 0 0 30" fill="none" stroke="#c7d2fe" strokeWidth="0.6"/>
          </pattern>
        </defs>
        <rect width="600" height="200" fill="#eef2ff"/>
        <rect width="600" height="200" fill="url(#grid)"/>
        <line x1="0"   y1="100" x2="600" y2="100" stroke="#a5b4fc" strokeWidth="5"/>
        <line x1="300" y1="0"   x2="300" y2="200" stroke="#a5b4fc" strokeWidth="5"/>
        <line x1="0"   y1="50"  x2="600" y2="150" stroke="#c4b5fd" strokeWidth="2"/>
        <circle cx="300" cy="100" r="36" fill="#6366f1" opacity="0.1"/>
        <circle cx="300" cy="100" r="20" fill="#6366f1" opacity="0.2"/>
        <circle cx="300" cy="100" r="10" fill="#4f46e5"/>
        <circle cx="300" cy="100" r="4"  fill="white"/>
        <rect x="150" y="20" width="300" height="62" rx="10" fill="white" opacity="0.97"/>
        <text x="300" y="43" textAnchor="middle" fill="#4f46e5" fontWeight="bold" fontSize="13">
          📍 Swatrix Innovations Pvt. Ltd.
        </text>
        <text x="300" y="60" textAnchor="middle" fill="#64748b" fontSize="11">
          HRBR Layout, Kammanahalli, Bengaluru
        </text>
        <text x="300" y="74" textAnchor="middle" fill="#94a3b8" fontSize="10">
          13.0147°N, 77.6333°E  |  Karnataka – 560084
        </text>
      </svg>
      <div style={{
        display:"grid", gridTemplateColumns:"1fr 1fr",
        gap:12, padding:"16px 20px", fontSize:13
      }}>
        {[
          ["📌 Address", "2nd Floor, RJ Arcade, 310/1C, Nehru Rd, HRBR Layout, Bengaluru 560084"],
          ["🕐 Hours",   "Mon – Sat : 10:00 AM – 7:00 PM"],
          ["🌐 Website", "www.swatrixinnovations.com"],
          ["⭐ Rating",  "4.6 / 5  (13 Google Reviews)"],
        ].map(([k,v]) => (
          <div key={k}>
            <span style={{ color:"#94a3b8", fontSize:11 }}>{k}</span><br/>
            <b style={{ fontSize:12, color: k==="🌐 Website" ? "#4f46e5" : "#1e293b" }}>{v}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tab,  setTab]  = useState("overview");
  const [wacc, setWacc] = useState(18);
  const [tgr,  setTgr]  = useState(5);

  const dcf       = calcDCF(wacc, tgr);
  const ebitda    = 1400000;
  const revVal    = 5.5 * companyData.currentRevenue;
  const ebitdaVal = 16  * ebitda;
  const compsVal  = (revVal + ebitdaVal) / 2;
  const scVal     = scorecardData.reduce((s,r) => s + r.weight * r.score, 0) / 5 * 10000000;
  const finalVal  = (dcf.enterprise + compsVal + scVal) / 3;

  const tabs = [
    { id:"overview",   label:"📊 Overview"    },
    { id:"financials", label:"💹 Financials"  },
    { id:"dcf",        label:"🔢 DCF Model"   },
    { id:"comps",      label:"📐 Comparables" },
    { id:"scorecard",  label:"🎯 Scorecard"   },
    { id:"location",   label:"📍 Location"    },
  ];

  const card = {
    background:"white", borderRadius:16, padding:24,
    boxShadow:"0 2px 8px rgba(0,0,0,0.06)",
    border:"1px solid #f1f5f9", marginBottom:20
  };
  const grid2 = {
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",
    gap:20
  };
  const grid4 = {
    display:"grid",
    gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",
    gap:16, marginBottom:20
  };

  return (
    <div style={{ fontFamily:"'Segoe UI',sans-serif", background:"#f8fafc", minHeight:"100vh" }}>

      {/* ───── HEADER ───── */}
      <div style={{
        background:"linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%)",
        color:"white", padding:"36px 24px"
      }}>
        <div style={{
          maxWidth:1100, margin:"0 auto",
          display:"flex", justifyContent:"space-between",
          alignItems:"flex-start", flexWrap:"wrap", gap:20
        }}>
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:10 }}>
              <div style={{
                width:52, height:52, borderRadius:14,
                background:"rgba(255,255,255,0.2)",
                display:"flex", alignItems:"center",
                justifyContent:"center", fontSize:26, fontWeight:900
              }}>S</div>
              <div>
                <h1 style={{ margin:0, fontSize:24, fontWeight:900 }}>{companyData.name}</h1>
                <p  style={{ margin:0, fontSize:13, color:"#c7d2fe" }}>{companyData.sector}</p>
              </div>
            </div>
            <p style={{ margin:0, fontSize:12, color:"#c7d2fe" }}>
              Startup Valuation Study · Bengaluru, Karnataka · FY2024 – FY2027
            </p>
          </div>
          <div style={{ textAlign:"right" }}>
            <p style={{ margin:0, fontSize:12, color:"#c7d2fe" }}>Estimated Enterprise Value</p>
            <p style={{ margin:"6px 0 4px", fontSize:40, fontWeight:900, lineHeight:1 }}>
              {fmt(Math.round(finalVal / 100000) * 100000)}
            </p>
            <p style={{ margin:0, fontSize:12, color:"#c7d2fe" }}>
              Blended: DCF + Comparables + Scorecard
            </p>
          </div>
        </div>
      </div>

      {/* ───── TABS ───── */}
      <div style={{
        background:"white", borderBottom:"1px solid #e2e8f0",
        position:"sticky", top:0, zIndex:10,
        boxShadow:"0 2px 8px rgba(0,0,0,0.04)"
      }}>
        <div style={{
          maxWidth:1100, margin:"0 auto",
          padding:"8px 24px", display:"flex",
          gap:4, overflowX:"auto"
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding:"9px 18px", borderRadius:10,
              border:"none", cursor:"pointer",
              fontSize:13, fontWeight:700,
              whiteSpace:"nowrap", transition:"all .2s",
              background: tab===t.id ? "#4f46e5" : "transparent",
              color:      tab===t.id ? "white"   : "#64748b",
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      {/* ───── CONTENT ───── */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 24px" }}>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div>
            <SectionTitle icon="🏢" title="Company Profile" sub="Founded 2021 · Bootstrapped · Bengaluru"/>
            <div style={grid2}>
              <div style={card}>
                <h3 style={{ marginTop:0, color:"#1e293b", fontSize:15 }}>Business Details</h3>
                {[
                  ["Nature",          "IT Training Academy + Software Development"],
                  ["Revenue Model",   "B2C Course Fees + B2B Project Outsourcing"],
                  ["Founded",         "2021"],
                  ["Employees",       "~12 Full-time Staff"],
                  ["Funding",         "Bootstrapped (₹0 External Funding)"],
                  ["Initial Capital", fmt(companyData.initialInvestment)],
                  ["Revenue FY24",    fmt(companyData.currentRevenue)],
                ].map(([k,v]) => (
                  <p key={k} style={{ fontSize:13, margin:"7px 0", color:"#475569" }}>
                    <b style={{ color:"#1e293b" }}>{k}:</b> {v}
                  </p>
                ))}
                <div style={{ marginTop:14 }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"#94a3b8", margin:"0 0 8px" }}>
                    COURSES OFFERED
                  </p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {companyData.courses.map(c => (
                      <span key={c} style={{
                        fontSize:11, background:"#eef2ff", color:"#4f46e5",
                        padding:"4px 12px", borderRadius:20, fontWeight:600
                      }}>{c}</span>
                    ))}
                  </div>
                </div>
              </div>
              <GeoTag/>
            </div>

            <SectionTitle icon="📈" title="Key Metrics" sub="FY2024 Actuals"/>
            <div style={grid4}>
              <KPICard label="Revenue"    value={fmt(4800000)}  sub="FY2024"         color="#6366f1" delta={100}/>
              <KPICard label="Net Profit" value={fmt(1400000)}  sub="29.2% margin"   color="#10b981" delta={180}/>
              <KPICard label="Students"   value="520+"          sub="FY24 enrolled"  color="#f59e0b" delta={85}/>
              <KPICard label="Valuation"  value={fmt(Math.round(finalVal/100000)*100000)}
                       sub="Blended Est." color="#7c3aed"/>
            </div>

            <SectionTitle icon="📉" title="Revenue Growth Trajectory" sub="FY22 Actuals → FY27 Forecast"/>
            <div style={card}>
              <ResponsiveContainer width="100%" height={270}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="profGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis dataKey="year" tick={{ fontSize:12 }}/>
                  <YAxis tickFormatter={fmtS} tick={{ fontSize:11 }}/>
                  <Tooltip formatter={v => fmt(v)} contentStyle={{ borderRadius:12 }}/>
                  <Legend/>
                  <Area type="monotone" dataKey="revenue"
                        stroke="#6366f1" fill="url(#revGrad)"  strokeWidth={3} name="Revenue"/>
                  <Area type="monotone" dataKey="expenses"
                        stroke="#ef4444" fill="none"            strokeWidth={2} name="Expenses"
                        strokeDasharray="4 2"/>
                  <Area type="monotone" dataKey="profit"
                        stroke="#10b981" fill="url(#profGrad)" strokeWidth={2} name="Profit"/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── FINANCIALS ── */}
        {tab === "financials" && (
          <div>
            <SectionTitle icon="💹" title="Financial Projections" sub="3-Year Actuals + 3-Year Forecast"/>
            <div style={{ ...card, overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{
                    background:"linear-gradient(90deg,#4f46e5,#7c3aed)",
                    color:"white"
                  }}>
                    {["Particulars","FY22","FY23","FY24","FY25P","FY26P","FY27P"].map(h => (
                      <th key={h} style={{
                        padding:"11px 14px",
                        textAlign: h==="Particulars" ? "left" : "right"
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Revenue",        ...revenueData.map(r => fmt(r.revenue))],
                    ["Total Expenses", ...revenueData.map(r => fmt(r.expenses))],
                    ["Net Profit",     ...revenueData.map(r => fmt(r.profit))],
                    ["Profit Margin",  ...revenueData.map(r => ((r.profit/r.revenue)*100).toFixed(1)+"%")],
                    ["Students",       ...revenueData.map(r => r.students.toLocaleString())],
                    ["Rev / Student",  ...revenueData.map(r => fmt(Math.round(r.revenue/r.students)))],
                  ].map((row,i) => (
                    <tr key={i} style={{ background: i%2===0 ? "#f8fafc" : "white" }}>
                      <td style={{ padding:"9px 14px", fontWeight:700, color:"#374151" }}>{row[0]}</td>
                      {row.slice(1).map((v,j) => (
                        <td key={j} style={{
                          padding:"9px 14px", textAlign:"right",
                          color:      j >= 3 ? "#6366f1" : "#374151",
                          fontWeight: j >= 3 ? 700 : 400
                        }}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize:11, color:"#94a3b8", margin:"8px 0 0" }}>* P = Projected</p>
            </div>

            <div style={grid2}>
              <div>
                <SectionTitle icon="💰" title="Cost Structure" sub="FY2024 Breakdown"/>
                <div style={card}>
                  <ResponsiveContainer width="100%" height={240}>
                    <PieChart>
                      <Pie data={expenseData} cx="50%" cy="50%" outerRadius={88}
                           dataKey="value" label={({name,value}) => `${value}%`}>
                        {expenseData.map((_,i) => <Cell key={i} fill={COLORS[i]}/>)}
                      </Pie>
                      <Tooltip formatter={v => `${v}%`} contentStyle={{ borderRadius:12 }}/>
                      <Legend iconType="circle"/>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div>
                <SectionTitle icon="👨‍🎓" title="Students vs Revenue" sub="Enrollment growth"/>
                <div style={card}>
                  <ResponsiveContainer width="100%" height={240}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                      <XAxis dataKey="year" tick={{ fontSize:11 }}/>
                      <YAxis yAxisId="l" tickFormatter={fmtS} tick={{ fontSize:10 }}/>
                      <YAxis yAxisId="r" orientation="right" tick={{ fontSize:10 }}/>
                      <Tooltip contentStyle={{ borderRadius:12 }}/>
                      <Legend/>
                      <Bar yAxisId="l" dataKey="revenue"  fill="#6366f1"
                           name="Revenue"  radius={[6,6,0,0]}/>
                      <Bar yAxisId="r" dataKey="students" fill="#10b981"
                           name="Students" radius={[6,6,0,0]}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── DCF ── */}
        {tab === "dcf" && (
          <div>
            <SectionTitle icon="🔢" title="DCF Valuation Model"
              sub="Drag the sliders to update valuation live"/>
            <div style={{
              display:"grid",
              gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",
              gap:16, marginBottom:20
            }}>
              <div style={card}>
                <p style={{ fontSize:11, fontWeight:700, color:"#94a3b8", margin:"0 0 10px" }}>
                  WACC — Drag to adjust
                </p>
                <input type="range" min="10" max="35" value={wacc}
                  onChange={e => setWacc(+e.target.value)}
                  style={{ width:"100%", accentColor:"#6366f1" }}/>
                <p style={{ fontSize:30, fontWeight:900, color:"#6366f1", margin:"8px 0 2px" }}>
                  {wacc}%
                </p>
                <p style={{ fontSize:11, color:"#94a3b8" }}>Weighted Avg. Cost of Capital</p>
              </div>

              <div style={card}>
                <p style={{ fontSize:11, fontWeight:700, color:"#94a3b8", margin:"0 0 10px" }}>
                  TERMINAL GROWTH — Drag to adjust
                </p>
                <input type="range" min="2" max="10" value={tgr}
                  onChange={e => setTgr(+e.target.value)}
                  style={{ width:"100%", accentColor:"#10b981" }}/>
                <p style={{ fontSize:30, fontWeight:900, color:"#10b981", margin:"8px 0 2px" }}>
                  {tgr}%
                </p>
                <p style={{ fontSize:11, color:"#94a3b8" }}>Long-run terminal growth rate</p>
              </div>

              <div style={{
                ...card,
                background:"linear-gradient(135deg,#4f46e5,#7c3aed)",
                color:"white"
              }}>
                <p style={{ fontSize:11, fontWeight:700, color:"#c7d2fe", margin:"0 0 6px" }}>
                  DCF ENTERPRISE VALUE
                </p>
                <p style={{ fontSize:32, fontWeight:900, margin:"0 0 10px" }}>
                  {fmt(Math.round(dcf.enterprise/100000)*100000)}
                </p>
                <p style={{ fontSize:12, color:"#c7d2fe", margin:"3px 0" }}>
                  PV of FCFs : {fmt(Math.round(dcf.sumPV))}
                </p>
                <p style={{ fontSize:12, color:"#c7d2fe", margin:"3px 0" }}>
                  PV Terminal : {fmt(Math.round(dcf.pvTV))}
                </p>
              </div>
            </div>

            <SectionTitle icon="🗂️" title="Sensitivity Analysis"
              sub="Enterprise value at different WACC × TGR combinations"/>
            <div style={{ ...card, overflowX:"auto" }}>
              <table style={{ borderCollapse:"collapse", fontSize:12, width:"100%" }}>
                <thead>
                  <tr>
                    <th style={{ padding:"9px 12px", background:"#eef2ff", color:"#4f46e5" }}>
                      WACC ↓ / TGR →
                    </th>
                    {[3,4,5,6,7].map(t => (
                      <th key={t} style={{ padding:"9px 12px", background:"#eef2ff", color:"#4f46e5" }}>
                        {t}%
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[14,16,18,20,22].map(w => (
                    <tr key={w}>
                      <td style={{
                        padding:"9px 12px", fontWeight:700,
                        color:"#4f46e5", background:"#eef2ff"
                      }}>{w}%</td>
                      {[3,4,5,6,7].map(t => {
                        const v   = calcDCF(w,t).enterprise;
                        const sel = w===wacc && t===tgr;
                        return (
                          <td key={t} style={{
                            padding:"9px 12px", textAlign:"center",
                            fontWeight:700, borderRadius:6,
                            background: sel      ? "#4f46e5"  :
                                        v>30000000 ? "#d1fae5" :
                                        v>20000000 ? "#fef3c7" : "#fee2e2",
                            color: sel ? "white" : "#374151"
                          }}>
                            {fmtS(v)}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize:11, color:"#94a3b8", marginTop:8 }}>
                🟢 High Value &nbsp;|&nbsp; 🟡 Medium &nbsp;|&nbsp; 🔴 Low &nbsp;|&nbsp; 🟣 Your selection
              </p>
            </div>
          </div>
        )}

        {/* ── COMPARABLES ── */}
        {tab === "comps" && (
          <div>
            <SectionTitle icon="📐" title="Market Comparables"
              sub="EdTech sector revenue and EBITDA multiples"/>
            <div style={{ ...card, overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{
                    background:"linear-gradient(90deg,#4f46e5,#10b981)",
                    color:"white"
                  }}>
                    {["Company","Rev Multiple","EBITDA Multiple","Rev-Based Val.","EBITDA-Based Val."].map(h => (
                      <th key={h} style={{
                        padding:"11px 14px",
                        textAlign: h==="Company" ? "left" : "right"
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparables.map((c,i) => (
                    <tr key={i} style={{
                      background: c.highlight
                        ? "linear-gradient(90deg,#eef2ff,#f5f3ff)"
                        : i%2===0 ? "#f8fafc" : "white",
                      fontWeight: c.highlight ? 800 : 400
                    }}>
                      <td style={{ padding:"9px 14px" }}>{c.highlight ? "⭐ " : ""}{c.name}</td>
                      <td style={{ padding:"9px 14px", textAlign:"right" }}>{c.revMultiple}x</td>
                      <td style={{ padding:"9px 14px", textAlign:"right" }}>{c.ebitdaMultiple}x</td>
                      <td style={{ padding:"9px 14px", textAlign:"right", color:"#6366f1" }}>
                        {fmt(c.revMultiple * companyData.currentRevenue)}
                      </td>
                      <td style={{ padding:"9px 14px", textAlign:"right", color:"#10b981" }}>
                        {fmt(c.ebitdaMultiple * ebitda)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div style={grid4}>
              <KPICard label="Revenue-Based Val." value={fmt(revVal)}
                       sub="At 5.5x Revenue"  color="#6366f1"/>
              <KPICard label="EBITDA-Based Val."  value={fmt(ebitdaVal)}
                       sub="At 16x EBITDA"    color="#10b981"/>
              <KPICard label="Comps Average"      value={fmt(compsVal)}
                       sub="Blended Average"  color="#7c3aed"/>
            </div>

            <SectionTitle icon="📊" title="Multiple Comparison Chart" sub="Visual benchmarking"/>
            <div style={card}>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={comparables} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis type="number" tick={{ fontSize:11 }}/>
                  <YAxis dataKey="name" type="category" tick={{ fontSize:12 }} width={100}/>
                  <Tooltip contentStyle={{ borderRadius:12 }}/>
                  <Legend/>
                  <Bar dataKey="revMultiple"    fill="#6366f1"
                       name="Revenue Multiple (x)"  radius={[0,6,6,0]}/>
                  <Bar dataKey="ebitdaMultiple" fill="#10b981"
                       name="EBITDA Multiple (x)"   radius={[0,6,6,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── SCORECARD ── */}
        {tab === "scorecard" && (
          <div>
            <SectionTitle icon="🎯" title="Berkus Scorecard Valuation"
              sub="Qualitative startup valuation methodology"/>
            <div style={grid2}>
              <div style={card}>
                <h3 style={{ marginTop:0, color:"#1e293b" }}>Factor Scores (out of 5)</h3>
                {scorecardData.map((s,i) => (
                  <div key={i} style={{ marginBottom:16 }}>
                    <div style={{
                      display:"flex", justifyContent:"space-between",
                      fontSize:13, marginBottom:5
                    }}>
                      <b style={{ color:"#1e293b" }}>{s.factor}</b>
                      <span style={{ color:"#6366f1", fontWeight:700 }}>
                        {s.score}/5
                        <span style={{ color:"#94a3b8", fontWeight:400, fontSize:11 }}>
                          {" "}(wt: {(s.weight*100).toFixed(0)}%)
                        </span>
                      </span>
                    </div>
                    <div style={{ background:"#f1f5f9", borderRadius:99, height:10 }}>
                      <div style={{
                        height:10, borderRadius:99,
                        width:`${(s.score/5)*100}%`,
                        background:`linear-gradient(90deg,${COLORS[i]},${COLORS[(i+1)%6]})`,
                        transition:"width .4s"
                      }}/>
                    </div>
                  </div>
                ))}
                <div style={{
                  background:"linear-gradient(135deg,#eef2ff,#f5f3ff)",
                  borderRadius:12, padding:16, marginTop:8
                }}>
                  <p style={{ fontSize:11, color:"#6366f1", fontWeight:700, margin:0 }}>
                    SCORECARD VALUATION
                  </p>
                  <p style={{ fontSize:30, fontWeight:900, color:"#4f46e5", margin:"6px 0 2px" }}>
                    {fmt(Math.round(scVal/100000)*100000)}
                  </p>
                  <p style={{ fontSize:11, color:"#6366f1", margin:0 }}>
                    Weighted Score: {scorecardData.reduce((s,r)=>s+r.weight*r.score,0).toFixed(2)} / 5.00
                  </p>
                </div>
              </div>

              <div style={card}>
                <h3 style={{ marginTop:0, color:"#1e293b" }}>Capability Radar Map</h3>
                <ResponsiveContainer width="100%" height={290}>
                  <RadarChart data={scorecardData.map(s => ({ factor:s.factor, score:s.score }))}>
                    <PolarGrid stroke="#e2e8f0"/>
                    <PolarAngleAxis dataKey="factor" tick={{ fontSize:11 }}/>
                    <PolarRadiusAxis domain={[0,5]} tick={{ fontSize:9 }}/>
                    <Radar name="Swatrix" dataKey="score"
                           stroke="#6366f1" fill="#6366f1" fillOpacity={0.3}/>
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <SectionTitle icon="🏆" title="Final Blended Valuation"
              sub="Equal-weighted triangulation across 3 methods"/>
            <div style={grid4}>
              <KPICard label="DCF Value"
                value={fmt(Math.round(dcf.enterprise/100000)*100000)}
                sub="Intrinsic"    color="#6366f1"/>
              <KPICard label="Comps Value"
                value={fmt(Math.round(compsVal/100000)*100000)}
                sub="Market"      color="#10b981"/>
              <KPICard label="Scorecard Value"
                value={fmt(Math.round(scVal/100000)*100000)}
                sub="Qualitative" color="#f59e0b"/>
              <KPICard label="🏆 Final Value"
                value={fmt(Math.round(finalVal/100000)*100000)}
                sub="Blended"     color="#7c3aed"/>
            </div>
            <div style={card}>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[
                  { method:"DCF",       value: Math.round(dcf.enterprise/100000) },
                  { method:"Comps",     value: Math.round(compsVal/100000)       },
                  { method:"Scorecard", value: Math.round(scVal/100000)          },
                  { method:"Blended",   value: Math.round(finalVal/100000)       },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                  <XAxis dataKey="method" tick={{ fontSize:12 }}/>
                  <YAxis tickFormatter={v => `₹${v}L`} tick={{ fontSize:11 }}/>
                  <Tooltip formatter={v => `₹${v} Lakhs`} contentStyle={{ borderRadius:12 }}/>
                  <Bar dataKey="value" radius={[8,8,0,0]} name="Valuation">
                    {["#6366f1","#10b981","#f59e0b","#7c3aed"].map((c,i) => (
                      <Cell key={i} fill={c}/>
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── LOCATION ── */}
        {tab === "location" && (
          <div>
            <SectionTitle icon="📍" title="Geo-Tagged Company Location"
              sub="Verified · Google Maps · Bengaluru"/>
            <GeoTag/>
            <div style={{ ...grid4, marginTop:20 }}>
              <KPICard label="Google Rating" value="⭐ 4.6/5" sub="13 Reviews"      color="#f59e0b"/>
              <KPICard label="Working Hours" value="Mon–Sat"  sub="10AM – 7PM"     color="#10b981"/>
              <KPICard label="Locality"      value="HRBR"     sub="Kammanahalli"   color="#6366f1"/>
              <KPICard label="PIN Code"      value="560084"   sub="Bengaluru East" color="#7c3aed"/>
            </div>

            <SectionTitle icon="🏙️" title="Location Advantage"
              sub="Why this location matters for Swatrix"/>
            <div style={{
              display:"grid",
              gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",
              gap:14
            }}>
              {[
                ["🏙️","Strategic Location",  "HRBR Layout is a prime IT corridor with high footfall of working professionals and college students."],
                ["🎓","Target Demographics", "Close to North Bangalore colleges, tech parks, and dense residential zones."],
                ["🚌","Connectivity",        "Well-connected via BMTC buses. Near Kammanahalli Main Road junction."],
                ["📈","Market Density",      "Surrounded by IT workforce hubs: Banaswadi, Kalyan Nagar, Horamavu, and Hebbal."],
              ].map(([icon,title,desc]) => (
                <div key={title} style={{
                  background:"white", borderRadius:14, padding:18,
                  boxShadow:"0 2px 8px rgba(0,0,0,0.05)",
                  border:"1px solid #f1f5f9",
                  display:"flex", gap:14
                }}>
                  <div style={{ fontSize:28 }}>{icon}</div>
                  <div>
                    <p style={{ margin:"0 0 4px", fontWeight:700, color:"#1e293b", fontSize:13 }}>{title}</p>
                    <p style={{ margin:0, fontSize:12, color:"#64748b", lineHeight:1.5 }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── FOOTER ── */}
        <div style={{
          marginTop:48, paddingTop:20,
          borderTop:"1px solid #e2e8f0",
          textAlign:"center", fontSize:11, color:"#94a3b8"
        }}>
          <p style={{ margin:"0 0 4px" }}>
            Valuation Study · Swatrix Innovations Pvt. Ltd., Bengaluru · DCF + Market Comparables + Scorecard
          </p>
          <p style={{ margin:0 }}>
            ⚠️ Academic / illustrative purposes only. Not intended for actual investment decisions.
          </p>
        </div>

      </div>
    </div>
  );
}