import { useState } from "react";

const COLORS = {
  navy: "#1B2A4A", navyDark: "#0F1B33",
  orange: "#E87722", green: "#059669", teal: "#0D9488",
  blue: "#2563EB", purple: "#7C3AED", red: "#DC2626",
  amber: "#D97706", cyan: "#00BCD4",
  gray: "#6B7280", lightBg: "#F7F9FC", white: "#FFFFFF",
};

const sectors = [
  { id: "smart", name: "Smart Grid", sub: "Power demand forecasting·Grid optimization", color: COLORS.green, icon: "⚡" },
  { id: "renew", name: "Renewable Energy", sub: "Generation forecasting·ESS·Carbon management", color: COLORS.teal, icon: "🌿" },
  { id: "bank", name: "Banking", sub: "Credit assessment·AML·Anomaly detection", color: COLORS.blue, icon: "🏦" },
  { id: "insur", name: "Insurance", sub: "Underwriting·Fraud detection", color: COLORS.purple, icon: "🛡" },
];

const processSteps = {
  smart: [
    { phase: "Planning & Design", steps: [
      { name: "Energy service planning request", input: "Service plan document", output: "Planning request (Approval)", owner: "Business unit", sla: "5 days" },
      { name: "BA receipt and approval", input: "Planning request", output: "BA review document", owner: "BA Team", sla: "2 days" },
      { name: "IT manager receipt", input: "BA review document", output: "IT technical review document", owner: "IT Team", sla: "2 days" },
      { name: "PMO approval", input: "IT review document", output: "PMO approval document", owner: "PMO", sla: "1 day" },
      { name: "Smart Grid AI service planning", input: "AMI data specifications", output: "AI plan document", owner: "AI Strategy Team", sla: "10 days" },
    ]},
    { phase: "Development", steps: [
      { name: "Demand forecasting model requirements definition", input: "AI plan document", output: "Requirements specification", owner: "AI Strategy Team", sla: "5 days" },
      { name: "Demand forecasting AI model development", input: "AMI/SCADA data", output: "Training model", owner: "AI Development Team", sla: "30~60 days" },
    ]},
    { phase: "Evaluation & QA", steps: [
      { name: "Risk identification/assessment (R-01~R-18)", input: "AI plan document, model information", output: "Risk assessment document (Annex 3-2)", owner: "AI Governance Team", sla: "5 days" },
      { name: "AI RMF evaluation (32 questions)", input: "Risk assessment document", output: "Risk grade assessment document (Annex 4)", owner: "AI Governance Team", sla: "3 days" },
      { name: "Grid safety determination", input: "Model results", output: "Safety report", owner: "AI Governance Team", sla: "3 days" },
      { name: "Pre-operation backtesting", input: "Test set", output: "Validation report", owner: "QA Team", sla: "5~10 days" },
    ]},
    { phase: "Deployment & Ops", steps: [
      { name: "Risk management plan establishment", input: "Risk assessment results", output: "Risk management plan", owner: "Risk Management Team", sla: "3 days" },
      { name: "Approval/Deployment", input: "Validation results", output: "Deployment package", owner: "PMO", sla: "2 days" },
      { name: "Real-time operation/monitoring", input: "Real-time power data", output: "Forecast results + EMS integration", owner: "Operations Team", sla: "On-going" },
    ]},
  ],
  renew: [
    { phase: "Planning & Design", steps: [
      { name: "Renewable energy service planning request", input: "Service plan document", output: "Planning request (Approval)", owner: "Business unit", sla: "5 days" },
      { name: "BA/IT receipt and approval", input: "Request document", output: "PMO approval document", owner: "BA/IT/PMO", sla: "5 days" },
      { name: "Renewable energy AI service planning", input: "Power plant status", output: "AI plan document", owner: "AI Strategy Team", sla: "10 days" },
    ]},
    { phase: "Development", steps: [
      { name: "Generation forecasting model requirements", input: "AI plan document", output: "Requirements specification", owner: "AI Strategy Team", sla: "5 days" },
      { name: "Generation forecasting·ESS AI development", input: "Weather/Inverter data", output: "Training model", owner: "AI Development Team", sla: "30~60 days" },
    ]},
    { phase: "Evaluation & QA", steps: [
      { name: "Risk identification/assessment (R-01~R-18)", input: "AI plan document", output: "Risk assessment document", owner: "AI Governance Team", sla: "5 days" },
      { name: "AI RMF evaluation (32 questions)", input: "Risk assessment document", output: "Risk grade assessment document", owner: "AI Governance Team", sla: "3 days" },
      { name: "Grid interconnection safety validation", input: "Simulation data", output: "Validation report", owner: "QA Team", sla: "5~10 days" },
    ]},
    { phase: "Deployment & Ops", steps: [
      { name: "Risk management plan establishment", input: "Risk assessment results", output: "Risk management plan", owner: "Risk Management Team", sla: "3 days" },
      { name: "Real-time operation/Carbon management", input: "Real-time generation data", output: "Forecast + REC", owner: "Operations Team", sla: "On-going" },
    ]},
  ],
  bank: [
    { phase: "Planning & Design", steps: [
      { name: "Banking service planning request", input: "Service plan document", output: "Planning request (Approval)", owner: "Business unit", sla: "5 days" },
      { name: "BA/IT/PMO approval", input: "Request document", output: "PMO approval document", owner: "BA/IT/PMO", sla: "5 days" },
      { name: "Credit/AML/FDS AI planning", input: "Business status document", output: "AI plan document", owner: "AI Strategy Team", sla: "10 days" },
    ]},
    { phase: "Development", steps: [
      { name: "Credit assessment model requirements", input: "AI plan document", output: "Requirements specification", owner: "AI Strategy Team", sla: "5 days" },
      { name: "Credit assessment/AML AI development", input: "CBS/Transaction DB", output: "Training model", owner: "AI Development Team", sla: "30~60 days" },
    ]},
    { phase: "Evaluation & QA", steps: [
      { name: "Risk identification/assessment (R-01~R-18)", input: "AI plan document", output: "Risk assessment document", owner: "AI Governance Team", sla: "5 days" },
      { name: "AI RMF evaluation (32 questions)", input: "Risk assessment document", output: "Risk grade assessment document", owner: "AI Governance Team", sla: "3 days" },
      { name: "Financial Consumer Protection Act compliance/Fairness validation", input: "Model results", output: "Compliance report", owner: "Compliance", sla: "5 days" },
      { name: "Pre-operation backtesting", input: "Test set", output: "Validation report", owner: "QA Team", sla: "5~10 days" },
    ]},
    { phase: "Deployment & Ops", steps: [
      { name: "Risk management plan establishment", input: "Risk assessment results", output: "Risk management plan", owner: "Risk Management Team", sla: "3 days" },
      { name: "Real-time operation", input: "Real-time transactions", output: "Assessment/Detection results", owner: "Operations Team", sla: "On-going" },
    ]},
  ],
  insur: [
    { phase: "Planning & Design", steps: [
      { name: "Insurance service planning request", input: "Service plan document", output: "Planning request (Approval)", owner: "Business unit", sla: "5 days" },
      { name: "BA/IT/PMO approval", input: "Request document", output: "PMO approval document", owner: "BA/IT/PMO", sla: "5 days" },
      { name: "Underwriting/Fraud detection AI planning", input: "Business status document", output: "AI plan document", owner: "AI Strategy Team", sla: "10 days" },
    ]},
    { phase: "Development", steps: [
      { name: "Underwriting model requirements", input: "AI plan document", output: "Requirements specification", owner: "AI Strategy Team", sla: "5 days" },
      { name: "Underwriting/Fraud detection AI development", input: "Contract/Claim DB", output: "Training model", owner: "AI Development Team", sla: "30~60 days" },
    ]},
    { phase: "Evaluation & QA", steps: [
      { name: "Risk identification/assessment (R-01~R-18)", input: "AI plan document", output: "Risk assessment document", owner: "AI Governance Team", sla: "5 days" },
      { name: "AI RMF evaluation (32 questions)", input: "Risk assessment document", output: "Risk grade assessment document", owner: "AI Governance Team", sla: "3 days" },
      { name: "Insurance Business Act compliance validation", input: "Model results", output: "Compliance report", owner: "Compliance", sla: "5 days" },
      { name: "Pre-operation backtesting", input: "Test set", output: "Validation report", owner: "QA Team", sla: "5~10 days" },
    ]},
    { phase: "Deployment & Ops", steps: [
      { name: "Risk management plan establishment", input: "Risk assessment results", output: "Risk management plan", owner: "Risk Management Team", sla: "3 days" },
      { name: "Real-time operation", input: "Real-time billing", output: "Underwriting/Fraud detection results", owner: "Operations Team", sla: "On-going" },
    ]},
  ],
};

const riskItems = [
  { id: "R-01", name: "Cyber attacks", cat: "Malicious Use", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-02", name: "Fraud/Criminal abuse", cat: "Malicious Use", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-03", name: "False information generation", cat: "Malicious Use", smart: 1, renew: 1, bank: 3, insur: 1 },
  { id: "R-04", name: "Discrimination/Unfairness", cat: "Malicious Use", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-05", name: "Surveillance/Privacy", cat: "Malicious Use", smart: 3, renew: 1, bank: 3, insur: 3 },
  { id: "R-06", name: "Social safety threats", cat: "Malicious Use", smart: 3, renew: 3, bank: 1, insur: 1 },
  { id: "R-10", name: "AI opacity", cat: "Malfunctions", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-11", name: "Algorithm bias", cat: "Malfunctions", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-12", name: "AI hallucination", cat: "Malfunctions", smart: 3, renew: 3, bank: 3, insur: 1 },
  { id: "R-13", name: "Personal data violation", cat: "Malfunctions", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-14", name: "Safety threat (Physical)", cat: "Malfunctions", smart: 3, renew: 3, bank: 1, insur: 1 },
  { id: "R-15", name: "System failure", cat: "Malfunctions", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-16", name: "Performance degradation/Drift", cat: "Malfunctions", smart: 3, renew: 3, bank: 3, insur: 3 },
];

const rmfPrinciples = [
  { name: "Legality", items: 6, score: 20, desc: "Financial Services Act·AI Basic Law·Data Law·Regulatory Law", color: COLORS.blue },
  { name: "Reliability", items: 11, score: 30, desc: "Quality·Bias·Fairness·Explainability·Performance", color: COLORS.teal },
  { name: "Good Faith", items: 4, score: 20, desc: "Transparency·Stakeholder rights·Human rights", color: COLORS.purple },
  { name: "Security", items: 11, score: 30, desc: "Cybersecurity·Personal data·Resilience·Access control", color: COLORS.red },
];

const phaseColors = { "Planning & Design": COLORS.orange, "Development": COLORS.navy, "Evaluation & QA": COLORS.teal, "Deployment & Ops": COLORS.green };

const Badge = ({ color, children }) => (
  <span style={{ background: color + "18", color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 4, border: `1px solid ${color}40` }}>
    {children}
  </span>
);

const Card = ({ children, style }) => (
  <div style={{ background: "#fff", borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.08)", padding: 16, ...style }}>
    {children}
  </div>
);

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeSector, setActiveSector] = useState("smart");
  const [selectedRisk, setSelectedRisk] = useState(null);

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "flow", label: "Service Construction Flow" },
    { id: "risk", label: "Risk Assessment Integration" },
    { id: "rmf", label: "AI RMF Evaluation" },
    { id: "arch", label: "Integrated Architecture" },
  ];

  const currentSector = sectors.find(s => s.id === activeSector);
  const currentProcess = processSteps[activeSector];

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: COLORS.lightBg, minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${COLORS.navyDark}, ${COLORS.navy})`, padding: "20px 24px", color: "#fff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 12, color: COLORS.orange, fontWeight: 600, letterSpacing: 1, marginBottom: 4 }}>AI GOVERNANCE v1.0</div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>AI Governance Service Construction Data Flow Dashboard</h1>
            <p style={{ margin: "4px 0 0", color: "#90A4AE", fontSize: 13 }}>Energy·Finance sector AI service construction and risk assessment integration process</p>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {sectors.map(s => (
              <button key={s.id} onClick={() => setActiveSector(s.id)}
                style={{
                  padding: "8px 14px", borderRadius: 6, border: activeSector === s.id ? `2px solid ${s.color}` : "1px solid #ffffff30",
                  background: activeSector === s.id ? s.color + "20" : "transparent", color: activeSector === s.id ? s.color : "#ccc",
                  cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.2s"
                }}>
                <span style={{ marginRight: 4 }}>{s.icon}</span>{s.name}
              </button>
            ))}
          </div>
        </div>
        {/* Tab bar */}
        <div style={{ display: "flex", gap: 4, marginTop: 16 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              style={{
                padding: "8px 16px", borderRadius: "6px 6px 0 0", border: "none",
                background: activeTab === t.id ? COLORS.lightBg : "transparent",
                color: activeTab === t.id ? COLORS.navy : "#90A4AE",
                fontWeight: activeTab === t.id ? 700 : 500, fontSize: 13, cursor: "pointer"
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
              {sectors.map(s => (
                <Card key={s.id} style={{ borderLeft: `4px solid ${s.color}`, cursor: "pointer", transition: "transform 0.2s", ...(activeSector === s.id ? { boxShadow: `0 0 0 2px ${s.color}40` } : {}) }}
                  onClick={() => setActiveSector(s.id)}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontWeight: 700, color: COLORS.navy, fontSize: 15 }}>{s.name}</div>
                  <div style={{ color: COLORS.gray, fontSize: 12, marginTop: 2 }}>{s.sub}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 4, flexWrap: "wrap" }}>
                    <Badge color={s.color}>{processSteps[s.id].reduce((a, p) => a + p.steps.length, 0)} steps</Badge>
                    <Badge color={COLORS.red}>R-01~R-18</Badge>
                    <Badge color={COLORS.amber}>RMF 32 questions</Badge>
                  </div>
                </Card>
              ))}
            </div>

            {/* Summary stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
              {[
                { label: "Managed sectors", value: "4", color: COLORS.navy },
                { label: "Risk items", value: "R-01~R-18", color: COLORS.red },
                { label: "RMF questions", value: "32", color: COLORS.amber },
                { label: "Evaluation score", value: "100 points", color: COLORS.teal },
                { label: "Total SLA period", value: "60~90 days", color: COLORS.green },
              ].map((stat, i) => (
                <Card key={i} style={{ textAlign: "center", padding: 12 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray, marginTop: 2 }}>{stat.label}</div>
                </Card>
              ))}
            </div>

            {/* RMF Principles */}
            <Card style={{ marginBottom: 24 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 15, color: COLORS.navy }}>AI RMF 4 Principles Evaluation System (100 points)</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {rmfPrinciples.map(p => (
                  <div key={p.name} style={{ border: `1px solid ${p.color}30`, borderRadius: 8, padding: 12, borderTop: `3px solid ${p.color}` }}>
                    <div style={{ fontWeight: 700, color: p.color, fontSize: 14 }}>{p.name} Principle</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, margin: "4px 0" }}>{p.items} questions ({p.score} points)</div>
                    <div style={{ fontSize: 11, color: COLORS.gray }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Risk Score Formula */}
            <Card>
              <h3 style={{ margin: "0 0 8px", fontSize: 15, color: COLORS.navy }}>Risk Score Calculation Formula</h3>
              <div style={{ background: COLORS.red + "08", border: `1px solid ${COLORS.red}30`, borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.red, fontFamily: "monospace" }}>
                  (Severity × Materiality) × (Feasibility × Frequency) × (1/Manageability)
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 8 }}>
                  {[{ grade: "Unacceptable", range: "≥75 points", color: COLORS.red }, { grade: "High Risk", range: "50~74 points", color: COLORS.orange },
                    { grade: "Medium Risk", range: "25~49 points", color: COLORS.amber }, { grade: "Low Risk", range: "0~24 points", color: COLORS.green }]
                    .map(g => (
                      <span key={g.grade} style={{ fontSize: 12, padding: "4px 10px", borderRadius: 4, background: g.color + "15", color: g.color, fontWeight: 600 }}>
                        {g.grade}: {g.range}
                      </span>
                    ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Flow Tab */}
        {activeTab === "flow" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 20 }}>{currentSector.icon}</span>
              <h2 style={{ margin: 0, fontSize: 18, color: COLORS.navy }}>{currentSector.name} AI Service Construction Flow</h2>
              <Badge color={currentSector.color}>{currentSector.sub}</Badge>
            </div>

            {currentProcess.map((phase, pi) => (
              <Card key={pi} style={{ marginBottom: 16, borderLeft: `4px solid ${phaseColors[phase.phase]}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <span style={{ background: phaseColors[phase.phase], color: "#fff", padding: "4px 12px", borderRadius: 4, fontSize: 13, fontWeight: 700 }}>
                    {phase.phase}
                  </span>
                  <span style={{ fontSize: 12, color: COLORS.gray }}>{phase.steps.length} steps</span>
                </div>
                <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4 }}>
                  {phase.steps.map((step, si) => (
                    <div key={si} style={{ minWidth: 180, flex: "0 0 auto" }}>
                      <div style={{
                        border: `1px solid ${phaseColors[phase.phase]}40`, borderRadius: 8, padding: 10,
                        borderTop: `3px solid ${phaseColors[phase.phase]}`, background: "#fff", fontSize: 12
                      }}>
                        <div style={{ fontWeight: 700, color: COLORS.navy, marginBottom: 6, fontSize: 12 }}>{step.name}</div>
                        <div style={{ display: "grid", gap: 3 }}>
                          <div><span style={{ color: COLORS.gray, fontSize: 10 }}>Input:</span> <span style={{ fontSize: 10, color: COLORS.navy }}>{step.input}</span></div>
                          <div><span style={{ color: COLORS.gray, fontSize: 10 }}>Output:</span> <span style={{ fontSize: 10, color: currentSector.color }}>{step.output}</span></div>
                          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                            <Badge color={COLORS.blue}>{step.owner}</Badge>
                            <Badge color={COLORS.amber}>{step.sla}</Badge>
                          </div>
                        </div>
                      </div>
                      {si < phase.steps.length - 1 && (
                        <div style={{ textAlign: "center", color: COLORS.gray, fontSize: 16, margin: "0 -8px", position: "absolute" }}>→</div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Risk Tab */}
        {activeTab === "risk" && (
          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>Safety Assessment Document (Annex 3-2) Risk Items × Sector Mapping</h2>
            <Card style={{ overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: COLORS.navy }}>
                    {["Risk Item", "Risk Description", "Category", "Smart Grid", "Renewable Energy", "Banking", "Insurance"].map((h, i) => (
                      <th key={i} style={{ padding: "8px 10px", color: "#fff", fontWeight: 600, textAlign: i > 2 ? "center" : "left", fontSize: 11 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {riskItems.map((r, ri) => (
                    <tr key={ri} style={{ background: ri % 2 ? "#f9fafb" : "#fff", cursor: "pointer", transition: "background 0.2s" }}
                      onClick={() => setSelectedRisk(selectedRisk === r.id ? null : r.id)}
                      onMouseEnter={e => e.currentTarget.style.background = COLORS.lightBg}
                      onMouseLeave={e => e.currentTarget.style.background = ri % 2 ? "#f9fafb" : "#fff"}>
                      <td style={{ padding: "6px 10px", fontWeight: 700, color: COLORS.red }}>{r.id}</td>
                      <td style={{ padding: "6px 10px", color: COLORS.navy }}>{r.name}</td>
                      <td style={{ padding: "6px 10px" }}><Badge color={r.cat === "Malicious Use" ? COLORS.red : COLORS.amber}>{r.cat}</Badge></td>
                      {["smart", "renew", "bank", "insur"].map(sid => (
                        <td key={sid} style={{ textAlign: "center", padding: "6px 10px" }}>
                          <span style={{
                            display: "inline-block", width: 24, height: 24, borderRadius: "50%", lineHeight: "24px",
                            background: r[sid] === 3 ? sectors.find(s => s.id === sid).color + "20" : "#f3f4f6",
                            color: r[sid] === 3 ? sectors.find(s => s.id === sid).color : COLORS.gray,
                            fontWeight: 700, fontSize: 14,
                          }}>
                            {r[sid] === 3 ? "●" : "○"}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: 12, padding: 8, background: COLORS.red + "08", borderRadius: 6, fontSize: 11, color: COLORS.red, fontWeight: 600 }}>
                ● High relevance | ○ Moderate relevance | Risk score: (Severity×Materiality)×(Feasibility×Frequency)×(1/Manageability)
              </div>
            </Card>
          </div>
        )}

        {/* RMF Tab */}
        {activeTab === "rmf" && (
          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>Risk Grade Assessment Document (Annex 4) AI RMF 4 Principles Evaluation System</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 24 }}>
              {rmfPrinciples.map(p => (
                <Card key={p.name} style={{ borderTop: `4px solid ${p.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <h3 style={{ margin: "0 0 4px", color: p.color, fontSize: 16 }}>{p.name} Principle</h3>
                      <p style={{ margin: 0, fontSize: 12, color: COLORS.gray }}>{p.desc}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: p.color }}>{p.score}</div>
                      <div style={{ fontSize: 10, color: COLORS.gray }}>{p.items} questions</div>
                    </div>
                  </div>
                  <div style={{ marginTop: 12 }}>
                    <div style={{ height: 8, borderRadius: 4, background: "#f3f4f6", overflow: "hidden" }}>
                      <div style={{ width: `${p.score}%`, height: "100%", background: p.color, borderRadius: 4, transition: "width 0.5s" }} />
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Evaluation Process */}
            <Card>
              <h3 style={{ margin: "0 0 12px", fontSize: 15, color: COLORS.navy }}>Risk Grade Evaluation Process</h3>
              <div style={{ display: "flex", gap: 8 }}>
                {["Evaluation set selection", "AI risk identification", "Risk grade calculation", "Mitigation measures establishment", "Review approval"].map((step, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{
                      background: [COLORS.navy, COLORS.red, COLORS.amber, COLORS.green, COLORS.teal][i],
                      color: "#fff", padding: "10px 8px", borderRadius: 8, fontWeight: 700, fontSize: 12, marginBottom: 6
                    }}>
                      {i + 1}. {step}
                    </div>
                    <div style={{ fontSize: 10, color: COLORS.gray, padding: "0 4px" }}>
                      {["Sector-specific\nPlayset\nSelection", "32 questions\nYes/No\nDetermination", "4 Principles\nScore\n100 point conversion", "Grade-based\nMitigation\nPlanning", "Governance\nCommittee\nFinal Approval"][i].split("\n").map((l, li) => <div key={li}>{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Grade levels */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16 }}>
              {[{ grade: "Unacceptable", range: "≥75 points", color: COLORS.red, action: "Immediate service suspension" },
                { grade: "High Risk", range: "50~74 points", color: COLORS.orange, action: "Mitigation within 1 month" },
                { grade: "Medium Risk", range: "25~49 points", color: COLORS.amber, action: "Mitigation within 3 months" },
                { grade: "Low Risk", range: "0~24 points", color: COLORS.green, action: "Continue monitoring" }]
                .map(g => (
                  <Card key={g.grade} style={{ textAlign: "center", borderTop: `4px solid ${g.color}` }}>
                    <div style={{ fontSize: 16, fontWeight: 800, color: g.color }}>{g.grade}</div>
                    <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.navy, margin: "4px 0" }}>{g.range}</div>
                    <div style={{ fontSize: 11, color: COLORS.gray }}>{g.action}</div>
                  </Card>
                ))}
            </div>
          </div>
        )}

        {/* Architecture Tab */}
        {activeTab === "arch" && (
          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>AI Governance System Integrated Architecture</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 16, marginBottom: 24 }}>
              {/* Service Layer */}
              <Card style={{ borderTop: `4px solid ${COLORS.navy}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>Service Layer</h3>
                {sectors.map(s => (
                  <div key={s.id} style={{
                    border: `1px solid ${s.color}40`, borderLeft: `4px solid ${s.color}`, borderRadius: 6,
                    padding: "8px 10px", marginBottom: 8, cursor: "pointer",
                    background: activeSector === s.id ? s.color + "08" : "#fff"
                  }} onClick={() => setActiveSector(s.id)}>
                    <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.navy }}>{s.icon} {s.name}</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>{s.sub}</div>
                  </div>
                ))}
              </Card>

              {/* Governance Layer */}
              <Card style={{ borderTop: `4px solid ${COLORS.orange}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>Governance Layer</h3>
                <div style={{ border: `1px solid ${COLORS.orange}40`, borderRadius: 6, padding: 10, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.orange }}>ITSM (Service Management)</div>
                  <div style={{ fontSize: 10, color: COLORS.gray }}>Request → BA → IT Manager → PMO → Security → Execution → Closure</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                  <div style={{ border: `1px solid ${COLORS.red}40`, borderRadius: 6, padding: 8, borderTop: `3px solid ${COLORS.red}` }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: COLORS.red }}>Safety Assessment Document</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>R-01~R-18</div>
                  </div>
                  <div style={{ border: `1px solid ${COLORS.amber}40`, borderRadius: 6, padding: 8, borderTop: `3px solid ${COLORS.amber}` }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: COLORS.amber }}>Risk Grade Assessment Document</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>AI RMF 32 questions</div>
                  </div>
                </div>
                <div style={{ border: `1px solid ${COLORS.blue}40`, borderRadius: 6, padding: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.blue }}>Risk Management System</div>
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    {["Plan establishment", "Grade verification", "Implementation/Approval"].map(s => (
                      <Badge key={s} color={COLORS.blue}>{s}</Badge>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Decision Layer */}
              <Card style={{ borderTop: `4px solid ${COLORS.green}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>Decision Layer</h3>
                {[
                  { label: "AI Governance Committee Report", desc: "Final risk grade determination", color: COLORS.orange },
                  { label: "AI Service Operation Approval", desc: "Approve/Conditional/Hold", color: COLORS.green },
                  { label: "Annual Re-evaluation", desc: "Performance·Drift detection", color: COLORS.teal },
                  { label: "Service Termination Management", desc: "Suspension if risk exceeds", color: COLORS.red },
                ].map((d, i) => (
                  <div key={i} style={{
                    borderLeft: `4px solid ${d.color}`, borderRadius: 6, padding: "8px 10px", marginBottom: 8,
                    background: d.color + "08", border: `1px solid ${d.color}30`
                  }}>
                    <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.navy }}>{d.label}</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>{d.desc}</div>
                  </div>
                ))}
              </Card>
            </div>

            {/* Data Infrastructure */}
            <Card>
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>Data Infrastructure Layer</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
                {[
                  { name: "Energy Data", desc: "AMI/SCADA/CBS/Weather DB", color: COLORS.green },
                  { name: "Financial/Insurance Data", desc: "CBS/Contract DB/Claim DB", color: COLORS.blue },
                  { name: "AI Model/Training", desc: "ML/DL Pipeline·MLOps", color: COLORS.teal },
                  { name: "Business Systems", desc: "EMS/PMS/CBS/Underwriting System", color: COLORS.amber },
                  { name: "Monitoring", desc: "AI Performance Dashboard·Drift", color: COLORS.red },
                ].map(inf => (
                  <div key={inf.name} style={{ border: `1px solid ${inf.color}40`, borderTop: `3px solid ${inf.color}`, borderRadius: 6, padding: 10, textAlign: "center" }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: COLORS.navy }}>{inf.name}</div>
                    <div style={{ fontSize: 10, color: COLORS.gray, marginTop: 2 }}>{inf.desc}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "16px 0", color: COLORS.gray, fontSize: 11, borderTop: `1px solid ${COLORS.gray}30` }}>
        MAC AI Governance Consulting | AI Service Construction Data Flow v1.0 | 2026.02.15
      </div>
    </div>
  );
}
