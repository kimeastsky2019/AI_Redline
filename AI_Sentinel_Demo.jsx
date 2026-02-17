import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ComposedChart } from "recharts";

// === DATA ===
const transactionData = [
  { time: '09:00', normal: 245, suspicious: 3, blocked: 1 },
  { time: '10:00', normal: 312, suspicious: 5, blocked: 2 },
  { time: '11:00', normal: 389, suspicious: 8, blocked: 3 },
  { time: '12:00', normal: 425, suspicious: 12, blocked: 5 },
  { time: '13:00', normal: 356, suspicious: 7, blocked: 2 },
  { time: '14:00', normal: 478, suspicious: 15, blocked: 6 },
  { time: '15:00', normal: 521, suspicious: 22, blocked: 8 },
  { time: '16:00', normal: 445, suspicious: 18, blocked: 7 },
];

const fraudCategories = [
  { name: '계정 탈취', value: 35, color: '#ef4444' },
  { name: '카드 복제', value: 25, color: '#f97316' },
  { name: '피싱 공격', value: 20, color: '#eab308' },
  { name: '내부자 위협', value: 12, color: '#3b82f6' },
  { name: '기타', value: 8, color: '#6b7280' },
];

const renewableForecastData = [
  { hour: '06:00', actual: 0.2, predicted: 0.3, upper: 0.5 },
  { hour: '07:00', actual: 1.8, predicted: 2.0, upper: 2.8 },
  { hour: '08:00', actual: 4.5, predicted: 4.2, upper: 5.4 },
  { hour: '09:00', actual: 7.8, predicted: 8.1, upper: 9.7 },
  { hour: '10:00', actual: 11.2, predicted: 10.5, upper: 12.2 },
  { hour: '11:00', actual: 13.5, predicted: 14.0, upper: 16.5 },
  { hour: '12:00', actual: 14.8, predicted: 15.2, upper: 17.6 },
  { hour: '13:00', actual: 14.2, predicted: 14.8, upper: 17.6 },
  { hour: '14:00', actual: 12.5, predicted: 13.0, upper: 15.5 },
  { hour: '15:00', actual: 9.8, predicted: 10.2, upper: 12.4 },
  { hour: '16:00', actual: 6.2, predicted: 6.5, upper: 8.2 },
  { hour: '17:00', actual: 3.1, predicted: 3.5, upper: 4.8 },
  { hour: '18:00', actual: 0.8, predicted: 1.0, upper: 1.7 },
];

const behaviorData = [
  { time: '00:00', hvac: 1.2, appliances: 0.3, ev: 0.0, occupancy: 5 },
  { time: '06:00', hvac: 2.5, appliances: 1.5, ev: 0.0, occupancy: 80 },
  { time: '09:00', hvac: 4.2, appliances: 2.8, ev: 0.0, occupancy: 95 },
  { time: '12:00', hvac: 5.8, appliances: 3.2, ev: 0.0, occupancy: 60 },
  { time: '15:00', hvac: 5.2, appliances: 2.5, ev: 7.2, occupancy: 90 },
  { time: '18:00', hvac: 4.5, appliances: 3.8, ev: 5.0, occupancy: 70 },
  { time: '21:00', hvac: 2.8, appliances: 2.0, ev: 2.0, occupancy: 30 },
];

const energySourceMix = [
  { name: '태양광', value: 42, color: '#f59e0b' },
  { name: '풍력', value: 18, color: '#06b6d4' },
  { name: '배터리', value: 15, color: '#8b5cf6' },
  { name: '계통', value: 25, color: '#6b7280' },
];

const forecastErrorData = [
  { method: 'NanoGrid-AI', mae: 3.2, rmse: 4.1 },
  { method: 'LSTM', mae: 7.8, rmse: 10.2 },
  { method: 'Persistence', mae: 12.5, rmse: 15.8 },
  { method: '기상청', mae: 9.1, rmse: 12.3 },
];

const maintenancePredictions = [
  { id: 1, equipment: 'HVAC 압축기 #A-03', risk: 87, nextService: '3일 후', status: 'critical', prediction: '베어링 마모로 인한 진동 증가 패턴 감지', xai: 'SHAP: 진동 주파수(42%), 전류 불균형(28%), 운전시간 초과(18%), 외기온도(12%)', halluCheck: { passed: true, confidence: 91, sources: 47 } },
  { id: 2, equipment: '태양광 인버터 #PV-12', risk: 64, nextService: '14일 후', status: 'warning', prediction: '출력 효율 3.2% 감소 추세', xai: 'SHAP: 발전 효율 편차(55%), 온도 계수(25%), 운영 기간(20%)', halluCheck: { passed: true, confidence: 84, sources: 23 } },
  { id: 3, equipment: '풍력 발전기 #WT-02', risk: 52, nextService: '28일 후', status: 'warning', prediction: '기어박스 오일 온도 상승', xai: 'SHAP: 오일 온도(48%), 진동 스펙트럼(32%), 풍속 편차(20%)', halluCheck: { passed: false, confidence: 62, sources: 8 } },
];

const anomalyAlerts = [
  { id: 1, type: 'critical', msg: '비정상 대량 송금 패턴 탐지 (계좌: ****3847)', time: '2분 전', score: 97, xai: '평균 거래 금액 대비 847% 초과, 새벽 시간대 해외 IP. 유사 사기 사례와 92% 일치.' },
  { id: 2, type: 'warning', msg: '동일 IP에서 다중 로그인 시도 (5개 계정)', time: '8분 전', score: 85, xai: 'VPN 프록시 경유. Credential Stuffing 패턴 78% 유사.' },
  { id: 3, type: 'warning', msg: '소액 다건 테스트 의심 거래', time: '15분 전', score: 79, xai: '2시간 내 $0.01~$1.00 거래 23건. BIN attack 전형적 패턴.' },
];

// === ICONS (SVG inline) ===
const Icons = {
  brain: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>,
  shield: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>,
  zap: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>,
  dollar: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
  lock: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  eye: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>,
  arrowLeft: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>,
  arrowRight: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
  activity: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>,
  leaf: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>,
  cpu: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>,
  wrench: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>,
};

// === APP ===
export default function App() {
  const [view, setView] = useState("landing");
  const [finTab, setFinTab] = useState("overview");
  const [enTab, setEnTab] = useState("overview");
  const [expandedAlert, setExpandedAlert] = useState(null);
  const [expandedMaint, setExpandedMaint] = useState(null);

  const darkBg = { background: "linear-gradient(135deg, #030712 0%, #0f172a 50%, #030712 100%)", minHeight: "100vh", color: "#fff", fontFamily: "system-ui, -apple-system, sans-serif" };

  // === LANDING PAGE ===
  if (view === "landing") {
    return (
      <div style={darkBg}>
        {/* Nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 32px", maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #10b981)", display: "flex", alignItems: "center", justifyContent: "center" }}>{Icons.brain}</div>
            <span style={{ fontSize: 20, fontWeight: 700 }}>AI Sentinel <span style={{ color: "#60a5fa" }}>sLLM</span></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, color: "#9ca3af" }}>{Icons.shield} Cyber Security Focused</div>
        </div>

        {/* Hero */}
        <div style={{ textAlign: "center", padding: "64px 32px 48px", maxWidth: 800, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 999, padding: "8px 16px", fontSize: 14, marginBottom: 32 }}>
            {Icons.lock}<span style={{ color: "#d1d5db" }}>Privacy-Preserving Edge AI with Federated Learning</span>
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 700, marginBottom: 24, lineHeight: 1.2 }}>
            AI-Powered <span style={{ background: "linear-gradient(90deg, #60a5fa, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>sLLM</span><br/>with Cyber Security
          </h1>
          <p style={{ fontSize: 18, color: "#9ca3af", maxWidth: 600, margin: "0 auto 16px" }}>
            Small Language Model 기반의 도메인 특화 AI 시스템.<br/>사이버 보안과 프라이버시를 핵심 설계 원칙으로,<br/>금융과 에너지 분야의 지능형 진단 및 예측을 제공합니다.
          </p>
          <p style={{ fontSize: 13, color: "#6b7280" }}>Federated Learning · Edge Computing · Explainable AI · Security-by-Design</p>
        </div>

        {/* Cards */}
        <div style={{ textAlign: "center", marginBottom: 32, maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          <h2 style={{ fontSize: 24, fontWeight: 600, marginBottom: 8 }}>Select Your Domain</h2>
          <p style={{ color: "#9ca3af", marginBottom: 32 }}>적용 분야를 선택하여 sLLM 기반 AI 시스템을 체험하세요</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {/* Finance */}
            <div onClick={() => setView("finance")} style={{ cursor: "pointer", borderRadius: 16, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", overflow: "hidden", textAlign: "left", transition: "all 0.3s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.5)"; e.currentTarget.style.background = "rgba(30,58,138,0.15)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
              <div style={{ height: 4, background: "linear-gradient(90deg, #3b82f6, #06b6d4)" }} />
              <div style={{ padding: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 12, background: "rgba(59,130,246,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#60a5fa" }}>{Icons.dollar}</div>
                  <div><h3 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Finance</h3><p style={{ color: "#60a5fa", fontSize: 14, margin: 0, fontWeight: 500 }}>AI sLLM Finance with Cyber Security</p></div>
                </div>
                <p style={{ color: "#9ca3af", marginBottom: 24, lineHeight: 1.7 }}>금융 거래 이상 탐지, 사기 방지, 리스크 분석을 위한 AI 시스템. 실시간 트랜잭션 모니터링과 설명 가능한 AI를 통해 투명한 의사결정을 지원합니다.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
                  {["이상 거래 탐지", "사기 방지 분석", "리스크 예측", "XAI 기반 보고"].map(l => (
                    <div key={l} style={{ padding: "8px 12px", borderRadius: 8, background: "rgba(255,255,255,0.05)", fontSize: 13, color: "#d1d5db" }}>{l}</div>
                  ))}
                </div>
                <div style={{ color: "#60a5fa", fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>Finance Demo 시작 {Icons.arrowRight}</div>
              </div>
            </div>

            {/* Energy */}
            <div onClick={() => setView("energy")} style={{ cursor: "pointer", borderRadius: 16, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", overflow: "hidden", textAlign: "left", transition: "all 0.3s" }} onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(16,185,129,0.5)"; e.currentTarget.style.background = "rgba(6,78,59,0.15)"; }} onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
              <div style={{ height: 4, background: "linear-gradient(90deg, #10b981, #14b8a6)" }} />
              <div style={{ padding: 32 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 12, background: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#34d399" }}>{Icons.zap}</div>
                  <div><h3 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Energy</h3><p style={{ color: "#34d399", fontSize: 14, margin: 0, fontWeight: 500 }}>AI sLLM Energy with Cyber Security</p></div>
                </div>
                <p style={{ color: "#9ca3af", marginBottom: 24, lineHeight: 1.7 }}>NanoGrid-AI 기반 에너지 진단 자동화 시스템. 신재생에너지 공급 예측, 유지보수 할루시네이션 방지, 설명 가능한 AI로 에너지 효율성을 극대화합니다.</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
                  {["공급 예측 오차 감소", "할루시네이션 방지", "Edge AI 제어", "행동 기반 예측"].map(l => (
                    <div key={l} style={{ padding: "8px 12px", borderRadius: 8, background: "rgba(255,255,255,0.05)", fontSize: 13, color: "#d1d5db" }}>{l}</div>
                  ))}
                </div>
                <div style={{ color: "#34d399", fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>Energy Demo 시작 {Icons.arrowRight}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture */}
        <div style={{ maxWidth: 1200, margin: "48px auto 0", padding: "0 32px 48px" }}>
          <div style={{ borderRadius: 16, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 32 }}>
            <h3 style={{ textAlign: "center", fontSize: 18, marginBottom: 24 }}>Shared Architecture: Security-by-Design</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, textAlign: "center" }}>
              {[
                { icon: Icons.lock, title: "Federated Learning", desc: "데이터는 로컬에 보관, 모델만 공유" },
                { icon: Icons.cpu, title: "Edge Computing", desc: "실시간 저지연 온프레미스 추론" },
                { icon: Icons.brain, title: "sLLM-RAG", desc: "도메인 특화 소형 언어모델" },
                { icon: Icons.eye, title: "Explainable AI", desc: "예측 근거를 투명하게 제시" },
              ].map(({ icon, title, desc }) => (
                <div key={title}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: "linear-gradient(135deg, rgba(59,130,246,0.1), rgba(16,185,129,0.1))", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", color: "#d1d5db" }}>{icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{title}</div>
                  <div style={{ fontSize: 12, color: "#6b7280" }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <footer style={{ textAlign: "center", padding: 32, fontSize: 13, color: "#4b5563", borderTop: "1px solid rgba(255,255,255,0.05)" }}>GnG International · AI Sentinel sLLM Platform · Security-by-Design</footer>
      </div>
    );
  }

  // === FINANCE DEMO ===
  if (view === "finance") {
    const tabStyle = (active) => ({ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", border: "none", color: active ? "#fff" : "#9ca3af", background: active ? "#3b82f6" : "transparent", transition: "all 0.2s" });
    return (
      <div style={{ ...darkBg, background: "linear-gradient(135deg, #030712, rgba(30,58,138,0.1), #030712)" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(3,7,18,0.8)", backdropFilter: "blur(8px)", position: "sticky", top: 0, zIndex: 50 }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button onClick={() => setView("landing")} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 8 }}>{Icons.arrowLeft}</button>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #3b82f6, #06b6d4)", display: "flex", alignItems: "center", justifyContent: "center" }}>{Icons.dollar}</div>
                <div><div style={{ fontWeight: 700, fontSize: 18 }}>AI sLLM Finance</div><div style={{ fontSize: 12, color: "#60a5fa" }}>with Cyber Security Focus</div></div>
              </div>
            </div>
            <span style={{ fontSize: 12, background: "rgba(34,197,94,0.1)", color: "#4ade80", padding: "6px 12px", borderRadius: 999, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block" }} />실시간 모니터링 중
            </span>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px 0" }}>
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 4, width: "fit-content" }}>
            <button style={tabStyle(finTab === "overview")} onClick={() => setFinTab("overview")}>{Icons.activity} Overview</button>
            <button style={tabStyle(finTab === "anomaly")} onClick={() => setFinTab("anomaly")}>{Icons.shield} Anomaly Detection</button>
            <button style={tabStyle(finTab === "xai")} onClick={() => setFinTab("xai")}>{Icons.eye} Explainable AI</button>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
          {finTab === "overview" && (
            <div>
              {/* KPI */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "오늘 거래 건수", value: "3,171", change: "+12.3%" },
                  { label: "탐지된 이상 거래", value: "90건", change: "-8.5%" },
                  { label: "차단된 사기 시도", value: "34건", change: "+15.2%" },
                  { label: "모델 정확도", value: "99.7%", change: "+0.2%" },
                ].map(({ label, value, change }) => (
                  <div key={label} style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 20 }}>
                    <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>{label}</div>
                    <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
                    <div style={{ fontSize: 12, color: change.startsWith("+") ? "#4ade80" : "#f87171", marginTop: 4 }}>{change}</div>
                  </div>
                ))}
              </div>
              {/* Charts */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>{Icons.activity} <span style={{ color: "#60a5fa" }}>실시간 거래 모니터링</span></h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={transactionData}>
                      <defs>
                        <linearGradient id="ng" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/><stop offset="95%" stopColor="#f97316" stopOpacity={0}/></linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151"/>
                      <XAxis dataKey="time" stroke="#6b7280" fontSize={12}/>
                      <YAxis stroke="#6b7280" fontSize={12}/>
                      <Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/>
                      <Area type="monotone" dataKey="normal" stroke="#3b82f6" fill="url(#ng)" name="정상"/>
                      <Area type="monotone" dataKey="suspicious" stroke="#f97316" fill="url(#sg)" name="의심"/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>사기 유형 분류</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart><Pie data={fraudCategories} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>{fraudCategories.map((e, i) => <Cell key={i} fill={e.color}/>)}</Pie><Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/></PieChart>
                  </ResponsiveContainer>
                  {fraudCategories.map(({ name, value, color }) => (
                    <div key={name} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 8, color: "#9ca3af" }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }}/>{name}</span>
                      <span style={{ fontWeight: 500 }}>{value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {finTab === "anomaly" && (
            <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>실시간 이상 탐지 알림</h3>
              <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>sLLM이 거래 패턴을 실시간 분석하여 이상 징후를 탐지합니다</p>
              {anomalyAlerts.map(a => (
                <div key={a.id} onClick={() => setExpandedAlert(expandedAlert === a.id ? null : a.id)} style={{ cursor: "pointer", borderRadius: 8, border: `1px solid ${a.type === "critical" ? "rgba(239,68,68,0.3)" : "rgba(234,179,8,0.3)"}`, background: a.type === "critical" ? "rgba(239,68,68,0.05)" : "rgba(234,179,8,0.05)", padding: 16, marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div><p style={{ fontWeight: 500, fontSize: 14, margin: "0 0 4px" }}>{a.msg}</p><p style={{ fontSize: 12, color: "#6b7280", margin: 0 }}>{a.time}</p></div>
                    <span style={{ fontSize: 14, fontWeight: 700, padding: "4px 12px", borderRadius: 999, background: a.score >= 90 ? "rgba(239,68,68,0.2)" : "rgba(234,179,8,0.2)", color: a.score >= 90 ? "#f87171" : "#fbbf24" }}>{a.score}</span>
                  </div>
                  {expandedAlert === a.id && (
                    <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.eye}<span style={{ fontSize: 14, fontWeight: 500, color: "#60a5fa" }}>XAI 분석 근거</span></div>
                      <p style={{ fontSize: 13, color: "#9ca3af", background: "rgba(255,255,255,0.05)", padding: 12, borderRadius: 8, lineHeight: 1.6 }}>{a.xai}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {finTab === "xai" && (
            <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
              <h3 style={{ fontSize: 16, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>{Icons.eye} Explainable AI - 의사결정 투명성</h3>
              <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>sLLM이 왜 이 거래를 이상으로 판단했는지 설명합니다</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 14, color: "#d1d5db", marginBottom: 16 }}>주요 탐지 특성 (Feature Importance)</h4>
                  {[
                    { f: "거래 금액 편차", v: 92 }, { f: "접속 시간대 이상", v: 87 }, { f: "디바이스 핑거프린트", v: 78 },
                    { f: "거래 빈도 패턴", v: 71 }, { f: "지역 이상 탐지", v: 65 }, { f: "계정 행동 변화", v: 58 },
                  ].map(({ f, v }) => (
                    <div key={f} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}><span style={{ color: "#d1d5db" }}>{f}</span><span style={{ color: "#60a5fa", fontFamily: "monospace" }}>{v}%</span></div>
                      <div style={{ width: "100%", height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 999, overflow: "hidden" }}><div style={{ width: `${v}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #3b82f6, #06b6d4)" }}/></div>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 style={{ fontSize: 14, color: "#d1d5db", marginBottom: 16 }}>AI 판단 프로세스</h4>
                  {[
                    { s: 1, t: "데이터 수집", d: "실시간 거래, 사용자 행동, 디바이스 정보" },
                    { s: 2, t: "sLLM 패턴 분석", d: "도메인 특화 모델이 컨텍스트 이해" },
                    { s: 3, t: "RAG 유사 사례 검색", d: "과거 사기 사례 DB 매칭 (92%)" },
                    { s: 4, t: "멀티팩터 스코어링", d: "6개 특성 가중평균 리스크 산출 (97/100)" },
                    { s: 5, t: "설명 생성 및 알림", d: "자연어 판단 근거 생성" },
                  ].map(({ s, t, d }) => (
                    <div key={s} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: s < 5 ? "rgba(34,197,94,0.15)" : "rgba(59,130,246,0.15)", color: s < 5 ? "#4ade80" : "#60a5fa", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, flexShrink: 0 }}>{s}</div>
                      <div><div style={{ fontSize: 14, fontWeight: 500 }}>{t}</div><div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{d}</div></div>
                    </div>
                  ))}
                  <div style={{ padding: 16, borderRadius: 8, background: "rgba(59,130,246,0.05)", border: "1px solid rgba(59,130,246,0.2)", marginTop: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.lock}<span style={{ fontSize: 14, fontWeight: 500, color: "#60a5fa" }}>Federated Learning</span></div>
                    <p style={{ fontSize: 12, color: "#9ca3af", lineHeight: 1.6, margin: 0 }}>모든 분석은 엣지 디바이스에서 수행됩니다. 원본 거래 데이터는 외부로 전송되지 않으며, 모델 업데이트만 연합학습으로 공유합니다.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // === ENERGY DEMO ===
  if (view === "energy") {
    const tabStyle = (active) => ({ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", border: "none", color: active ? "#fff" : "#9ca3af", background: active ? "#10b981" : "transparent", transition: "all 0.2s" });
    return (
      <div style={{ ...darkBg, background: "linear-gradient(135deg, #030712, rgba(6,78,59,0.1), #030712)" }}>
        {/* Header */}
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", background: "rgba(3,7,18,0.8)", backdropFilter: "blur(8px)", position: "sticky", top: 0, zIndex: 50 }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <button onClick={() => setView("landing")} style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: 8 }}>{Icons.arrowLeft}</button>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg, #10b981, #14b8a6)", display: "flex", alignItems: "center", justifyContent: "center" }}>{Icons.zap}</div>
                <div><div style={{ fontWeight: 700, fontSize: 18 }}>AI sLLM Energy</div><div style={{ fontSize: 12, color: "#34d399" }}>NanoGrid-AI · Cyber Security Focus</div></div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ fontSize: 12, background: "rgba(16,185,129,0.1)", color: "#34d399", padding: "6px 12px", borderRadius: 999, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399", display: "inline-block" }} />Edge AI 실행 중</span>
              <span style={{ fontSize: 12, background: "rgba(255,255,255,0.05)", color: "#9ca3af", padding: "6px 12px", borderRadius: 999 }}>Dhaka Pilot</span>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px 0" }}>
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.05)", borderRadius: 12, padding: 4, width: "fit-content" }}>
            <button style={tabStyle(enTab === "overview")} onClick={() => setEnTab("overview")}>{Icons.activity} Overview</button>
            <button style={tabStyle(enTab === "forecast")} onClick={() => setEnTab("forecast")}>☀️ 공급 예측</button>
            <button style={tabStyle(enTab === "maintenance")} onClick={() => setEnTab("maintenance")}>{Icons.wrench} 유지보수</button>
            <button style={tabStyle(enTab === "xai")} onClick={() => setEnTab("xai")}>{Icons.eye} Explainable AI</button>
          </div>
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
          {enTab === "overview" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "금일 발전량", value: "142.8 kWh", change: "+18.3%" },
                  { label: "에너지 효율 점수", value: "87.3/100", change: "+2.1" },
                  { label: "예측 오차 (MAE)", value: "3.2%", change: "-1.8%" },
                  { label: "CO₂ 감축량", value: "156.7 t", change: "+23.5%" },
                ].map(({ label, value, change }) => (
                  <div key={label} style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 20 }}>
                    <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>{label}</div>
                    <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
                    <div style={{ fontSize: 12, color: "#4ade80", marginTop: 4 }}>{change}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 4 }}>사용자 행동 기반 에너지 소비 패턴</h3>
                  <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>재실 패턴과 에너지 소비의 상관관계를 AI가 학습</p>
                  <ResponsiveContainer width="100%" height={250}>
                    <ComposedChart data={behaviorData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151"/>
                      <XAxis dataKey="time" stroke="#6b7280" fontSize={12}/>
                      <YAxis yAxisId="l" stroke="#6b7280" fontSize={12}/>
                      <YAxis yAxisId="r" orientation="right" stroke="#6b7280" fontSize={12}/>
                      <Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/>
                      <Area yAxisId="l" type="monotone" dataKey="hvac" stroke="#ef4444" fill="rgba(239,68,68,0.1)" name="HVAC"/>
                      <Bar yAxisId="l" dataKey="appliances" fill="#3b82f6" opacity={0.7} name="가전"/>
                      <Bar yAxisId="l" dataKey="ev" fill="#8b5cf6" opacity={0.7} name="EV"/>
                      <Line yAxisId="r" type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" name="재실률%"/>
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>에너지 소스 믹스</h3>
                  <ResponsiveContainer width="100%" height={160}>
                    <PieChart><Pie data={energySourceMix} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value" paddingAngle={3}>{energySourceMix.map((e, i) => <Cell key={i} fill={e.color}/>)}</Pie><Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/></PieChart>
                  </ResponsiveContainer>
                  {energySourceMix.map(({ name, value, color }) => (
                    <div key={name} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "4px 0" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 8, color: "#9ca3af" }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: color, display: "inline-block" }}/>{name}</span>
                      <span style={{ fontWeight: 500 }}>{value}%</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <div style={{ fontSize: 12, color: "#34d399", fontWeight: 500 }}>자급률</div>
                    <div style={{ fontSize: 20, fontWeight: 700 }}>75%</div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {enTab === "forecast" && (
            <div>
              <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24, marginBottom: 24 }}>
                <h3 style={{ fontSize: 16, marginBottom: 4 }}>☀️ 신재생에너지 공급 예측 (Weather-Fused)</h3>
                <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16 }}>sLLM-RAG가 기상 데이터, 과거 발전 이력을 융합. 불확실성 구간(Confidence Interval) 포함</p>
                <ResponsiveContainer width="100%" height={280}>
                  <ComposedChart data={renewableForecastData}>
                    <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/><stop offset="95%" stopColor="#10b981" stopOpacity={0.02}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151"/>
                    <XAxis dataKey="hour" stroke="#6b7280" fontSize={12}/>
                    <YAxis stroke="#6b7280" fontSize={12}/>
                    <Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/>
                    <Area type="monotone" dataKey="upper" stroke="none" fill="url(#cg)" name="신뢰구간"/>
                    <Line type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={2} dot={false} name="AI 예측"/>
                    <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 3 }} name="실측값"/>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>예측 오차 비교 (MAE %)</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={forecastErrorData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151"/>
                      <XAxis type="number" stroke="#6b7280" fontSize={12}/>
                      <YAxis type="category" dataKey="method" stroke="#6b7280" fontSize={11} width={80}/>
                      <Tooltip contentStyle={{ background: "#1f2937", border: "1px solid #374151", borderRadius: 8 }}/>
                      <Bar dataKey="mae" fill="#10b981" name="MAE%" radius={[0, 4, 4, 0]}/>
                      <Bar dataKey="rmse" fill="#3b82f6" name="RMSE%" opacity={0.6} radius={[0, 4, 4, 0]}/>
                    </BarChart>
                  </ResponsiveContainer>
                  <p style={{ fontSize: 12, color: "#6b7280", marginTop: 8 }}>NanoGrid-AI: MAE 3.2% (기존 LSTM 대비 59% 오차 감소)</p>
                </div>
                <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>예측 영향 요인</h3>
                  {[
                    { f: "일사량 (GHI)", v: 89 }, { f: "구름양", v: 76 }, { f: "과거 발전 패턴", v: 82 },
                    { f: "외기 온도", v: 62 }, { f: "풍속", v: 45 }, { f: "습도", v: 28 },
                  ].map(({ f, v }) => (
                    <div key={f} style={{ marginBottom: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 3 }}><span style={{ color: "#d1d5db" }}>{f}</span><span style={{ color: "#34d399", fontFamily: "monospace" }}>{v}%</span></div>
                      <div style={{ width: "100%", height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 999, overflow: "hidden" }}><div style={{ width: `${v}%`, height: "100%", borderRadius: 999, background: "linear-gradient(90deg, #10b981, #14b8a6)" }}/></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {enTab === "maintenance" && (
            <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
              <h3 style={{ fontSize: 16, marginBottom: 4 }}>예측 유지보수 (Predictive Maintenance)</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 8, background: "rgba(245,158,11,0.05)", border: "1px solid rgba(245,158,11,0.2)", marginTop: 8, marginBottom: 20 }}>
                {Icons.shield}<p style={{ fontSize: 12, color: "#9ca3af", margin: 0 }}><span style={{ color: "#fbbf24", fontWeight: 500 }}>할루시네이션 방지:</span> 모든 예측은 실제 센서 데이터와 교차 검증. 데이터 부족 시 경고 표시.</p>
              </div>
              {maintenancePredictions.map(m => (
                <div key={m.id} onClick={() => setExpandedMaint(expandedMaint === m.id ? null : m.id)} style={{ cursor: "pointer", borderRadius: 8, border: `1px solid ${m.status === "critical" ? "rgba(239,68,68,0.3)" : m.status === "warning" ? "rgba(234,179,8,0.3)" : "rgba(16,185,129,0.3)"}`, background: m.status === "critical" ? "rgba(239,68,68,0.05)" : m.status === "warning" ? "rgba(234,179,8,0.05)" : "rgba(16,185,129,0.05)", padding: 16, marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div><p style={{ fontWeight: 500, fontSize: 14, margin: "0 0 4px" }}>{m.equipment}</p><p style={{ fontSize: 13, color: "#9ca3af", margin: "0 0 4px" }}>{m.prediction}</p><p style={{ fontSize: 12, color: "#6b7280", margin: 0 }}>다음 정비: {m.nextService}</p></div>
                    <span style={{ fontSize: 13, fontWeight: 700, padding: "4px 12px", borderRadius: 999, background: m.risk >= 80 ? "rgba(239,68,68,0.2)" : m.risk >= 50 ? "rgba(234,179,8,0.2)" : "rgba(16,185,129,0.2)", color: m.risk >= 80 ? "#f87171" : m.risk >= 50 ? "#fbbf24" : "#34d399" }}>위험도 {m.risk}%</span>
                  </div>
                  {expandedMaint === m.id && (
                    <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.eye}<span style={{ fontSize: 14, fontWeight: 500, color: "#34d399" }}>XAI 분석 근거</span></div>
                        <p style={{ fontSize: 13, color: "#9ca3af", background: "rgba(255,255,255,0.05)", padding: 12, borderRadius: 8, margin: 0, lineHeight: 1.6 }}>{m.xai}</p>
                      </div>
                      <div style={{ padding: 12, borderRadius: 8, background: m.halluCheck.passed ? "rgba(16,185,129,0.05)" : "rgba(239,68,68,0.05)", border: `1px solid ${m.halluCheck.passed ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)"}` }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                          <span style={{ fontSize: 12, fontWeight: 500, color: m.halluCheck.passed ? "#34d399" : "#f87171" }}>{Icons.shield} 할루시네이션 검증: {m.halluCheck.passed ? "PASSED" : "WARNING"}</span>
                          <span style={{ fontSize: 11, color: "#6b7280" }}>신뢰도: {m.halluCheck.confidence}% · 소스: {m.halluCheck.sources}건</span>
                        </div>
                        {!m.halluCheck.passed && <p style={{ fontSize: 12, color: "#f87171", margin: "4px 0 0" }}>⚠️ 센서 데이터 부족. 현장 점검 권장.</p>}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          {enTab === "xai" && (
            <div style={{ borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.03)", padding: 24 }}>
              <h3 style={{ fontSize: 16, marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>{Icons.eye} Explainable AI - 에너지 진단의 투명성</h3>
              <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 24 }}>NanoGrid-AI의 모든 의사결정은 설명 가능합니다</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
                <div>
                  <h4 style={{ fontSize: 14, color: "#d1d5db", marginBottom: 16 }}>AI 의사결정 파이프라인</h4>
                  {[
                    { s: 1, t: "IoT 데이터 수집", d: "온도, 습도, 전력, 재실, 장비 상태 센서" },
                    { s: 2, t: "행동 패턴 분석", d: "사용자 재실/가전 사용을 sLLM이 이해" },
                    { s: 3, t: "기상 융합 예측", d: "기상 + 과거 이력을 RAG로 검색 예측" },
                    { s: 4, t: "다목적 최적화", d: "비용/탄소/쾌적성/그리드 동시 최적화" },
                    { s: 5, t: "설명 생성 및 추천", d: "Energy Concierge가 자연어로 설명" },
                  ].map(({ s, t, d }) => (
                    <div key={s} style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 12, background: "rgba(16,185,129,0.1)", color: "#34d399", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{s}</div>
                      <div><div style={{ fontSize: 14, fontWeight: 500 }}>{t}</div><div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{d}</div></div>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 style={{ fontSize: 14, color: "#d1d5db", marginBottom: 16 }}>할루시네이션 방지 3단계</h4>
                  {[
                    { l: "L1: Source Grounding", d: "모든 예측은 실제 센서 데이터와 RAG 검색 결과에 근거", m: "데이터 소스 최소 10건" },
                    { l: "L2: Cross-Validation", d: "다른 모델과 교차 검증. 편차 초과 시 경고", m: "교차 검증 일치율 ≥ 80%" },
                    { l: "L3: Confidence Scoring", d: "각 예측에 신뢰도 점수. 낮으면 '현장 확인' 표시", m: "신뢰도 ≥ 0.7만 자동 적용" },
                  ].map(({ l, d, m }) => (
                    <div key={l} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 8, padding: 12, marginBottom: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: "#fbbf24", marginBottom: 4 }}>{l}</div>
                      <p style={{ fontSize: 12, color: "#9ca3af", margin: "0 0 4px" }}>{d}</p>
                      <p style={{ fontSize: 11, color: "#6b7280", margin: 0, fontFamily: "monospace" }}>{m}</p>
                    </div>
                  ))}
                  <div style={{ padding: 16, borderRadius: 8, background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.2)", marginTop: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>{Icons.lock}<span style={{ fontSize: 14, fontWeight: 500, color: "#34d399" }}>Security-by-Design</span></div>
                    <div style={{ fontSize: 12 }}>
                      {[
                        { t: "Federated Learning", d: "행동 데이터는 Edge에서만 학습" },
                        { t: "Edge Computing", d: "제어 로직 온프레미스 실행" },
                        { t: "Blockchain", d: "P2P 에너지 거래 무결성 보장" },
                      ].map(({ t, d }) => <p key={t} style={{ margin: "4px 0" }}><span style={{ color: "#34d399", fontWeight: 500 }}>{t}:</span> <span style={{ color: "#9ca3af" }}>{d}</span></p>)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
  return null;
}
