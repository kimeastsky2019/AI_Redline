import { useState } from "react";

const COLORS = {
  navy: "#1B2A4A", navyDark: "#0F1B33",
  orange: "#E87722", green: "#059669", teal: "#0D9488",
  blue: "#2563EB", purple: "#7C3AED", red: "#DC2626",
  amber: "#D97706", cyan: "#00BCD4",
  gray: "#6B7280", lightBg: "#F7F9FC", white: "#FFFFFF",
};

const sectors = [
  { id: "smart", name: "스마트그리드", sub: "전력 수요 예측·계통 최적화", color: COLORS.green, icon: "⚡" },
  { id: "renew", name: "신재생에너지", sub: "발전량 예측·ESS·탄소관리", color: COLORS.teal, icon: "🌿" },
  { id: "bank", name: "은행", sub: "신용평가·AML·이상탐지", color: COLORS.blue, icon: "🏦" },
  { id: "insur", name: "보험", sub: "인수·부정탐지", color: COLORS.purple, icon: "🛡" },
];

const processSteps = {
  smart: [
    { phase: "기획·설계", steps: [
      { name: "에너지 서비스 기획 요청", input: "서비스 기획 문서", output: "기획 요청 (승인)", owner: "현업부서", sla: "5일" },
      { name: "BA 수령 및 승인", input: "기획 요청", output: "BA 검토 문서", owner: "BA팀", sla: "2일" },
      { name: "IT 관리자 수령", input: "BA 검토 문서", output: "IT 기술 검토 문서", owner: "IT팀", sla: "2일" },
      { name: "PMO 승인", input: "IT 검토 문서", output: "PMO 승인 문서", owner: "PMO", sla: "1일" },
      { name: "스마트그리드 AI 서비스 기획", input: "AMI 데이터 명세", output: "AI 기획 문서", owner: "AI전략팀", sla: "10일" },
    ]},
    { phase: "개발", steps: [
      { name: "수요 예측 모델 요구사항 정의", input: "AI 기획 문서", output: "요구사항 명세", owner: "AI전략팀", sla: "5일" },
      { name: "수요 예측 AI 모델 개발", input: "AMI/SCADA 데이터", output: "학습 모델", owner: "AI개발팀", sla: "30~60일" },
    ]},
    { phase: "평가·검증", steps: [
      { name: "위험 식별/평가 (R-01~R-18)", input: "AI 기획 문서, 모델 정보", output: "위험 평가 문서 (별첨 3-2)", owner: "AI거버넌스팀", sla: "5일" },
      { name: "AI RMF 평가 (32개 질문)", input: "위험 평가 문서", output: "위험 등급 평가 문서 (별첨 4)", owner: "AI거버넌스팀", sla: "3일" },
      { name: "계통 안전 판정", input: "모델 결과", output: "안전 보고서", owner: "AI거버넌스팀", sla: "3일" },
      { name: "운영 전 백테스팅", input: "테스트 셋", output: "검증 보고서", owner: "QA팀", sla: "5~10일" },
    ]},
    { phase: "배포·운영", steps: [
      { name: "위험 관리 계획 수립", input: "위험 평가 결과", output: "위험 관리 계획", owner: "위험관리팀", sla: "3일" },
      { name: "승인/배포", input: "검증 결과", output: "배포 패키지", owner: "PMO", sla: "2일" },
      { name: "실시간 운영/모니터링", input: "실시간 전력 데이터", output: "예측 결과 + EMS 연동", owner: "운영팀", sla: "지속" },
    ]},
  ],
  renew: [
    { phase: "기획·설계", steps: [
      { name: "신재생에너지 서비스 기획 요청", input: "서비스 기획 문서", output: "기획 요청 (승인)", owner: "현업부서", sla: "5일" },
      { name: "BA/IT 수령 및 승인", input: "요청 문서", output: "PMO 승인 문서", owner: "BA/IT/PMO", sla: "5일" },
      { name: "신재생에너지 AI 서비스 기획", input: "발전소 현황", output: "AI 기획 문서", owner: "AI전략팀", sla: "10일" },
    ]},
    { phase: "개발", steps: [
      { name: "발전량 예측 모델 요구사항", input: "AI 기획 문서", output: "요구사항 명세", owner: "AI전략팀", sla: "5일" },
      { name: "발전량 예측·ESS AI 개발", input: "기상/인버터 데이터", output: "학습 모델", owner: "AI개발팀", sla: "30~60일" },
    ]},
    { phase: "평가·검증", steps: [
      { name: "위험 식별/평가 (R-01~R-18)", input: "AI 기획 문서", output: "위험 평가 문서", owner: "AI거버넌스팀", sla: "5일" },
      { name: "AI RMF 평가 (32개 질문)", input: "위험 평가 문서", output: "위험 등급 평가 문서", owner: "AI거버넌스팀", sla: "3일" },
      { name: "계통 연계 안전 검증", input: "시뮬레이션 데이터", output: "검증 보고서", owner: "QA팀", sla: "5~10일" },
    ]},
    { phase: "배포·운영", steps: [
      { name: "위험 관리 계획 수립", input: "위험 평가 결과", output: "위험 관리 계획", owner: "위험관리팀", sla: "3일" },
      { name: "실시간 운영/탄소관리", input: "실시간 발전 데이터", output: "예측 + REC", owner: "운영팀", sla: "지속" },
    ]},
  ],
  bank: [
    { phase: "기획·설계", steps: [
      { name: "은행 서비스 기획 요청", input: "서비스 기획 문서", output: "기획 요청 (승인)", owner: "현업부서", sla: "5일" },
      { name: "BA/IT/PMO 승인", input: "요청 문서", output: "PMO 승인 문서", owner: "BA/IT/PMO", sla: "5일" },
      { name: "신용/AML/FDS AI 기획", input: "사업 현황 문서", output: "AI 기획 문서", owner: "AI전략팀", sla: "10일" },
    ]},
    { phase: "개발", steps: [
      { name: "신용평가 모델 요구사항", input: "AI 기획 문서", output: "요구사항 명세", owner: "AI전략팀", sla: "5일" },
      { name: "신용평가/AML AI 개발", input: "CBS/거래 DB", output: "학습 모델", owner: "AI개발팀", sla: "30~60일" },
    ]},
    { phase: "평가·검증", steps: [
      { name: "위험 식별/평가 (R-01~R-18)", input: "AI 기획 문서", output: "위험 평가 문서", owner: "AI거버넌스팀", sla: "5일" },
      { name: "AI RMF 평가 (32개 질문)", input: "위험 평가 문서", output: "위험 등급 평가 문서", owner: "AI거버넌스팀", sla: "3일" },
      { name: "금융소비자보호법 준수/공정성 검증", input: "모델 결과", output: "준수 보고서", owner: "컴플라이언스", sla: "5일" },
      { name: "운영 전 백테스팅", input: "테스트 셋", output: "검증 보고서", owner: "QA팀", sla: "5~10일" },
    ]},
    { phase: "배포·운영", steps: [
      { name: "위험 관리 계획 수립", input: "위험 평가 결과", output: "위험 관리 계획", owner: "위험관리팀", sla: "3일" },
      { name: "실시간 운영", input: "실시간 거래", output: "평가/탐지 결과", owner: "운영팀", sla: "지속" },
    ]},
  ],
  insur: [
    { phase: "기획·설계", steps: [
      { name: "보험 서비스 기획 요청", input: "서비스 기획 문서", output: "기획 요청 (승인)", owner: "현업부서", sla: "5일" },
      { name: "BA/IT/PMO 승인", input: "요청 문서", output: "PMO 승인 문서", owner: "BA/IT/PMO", sla: "5일" },
      { name: "인수/부정탐지 AI 기획", input: "사업 현황 문서", output: "AI 기획 문서", owner: "AI전략팀", sla: "10일" },
    ]},
    { phase: "개발", steps: [
      { name: "인수 모델 요구사항", input: "AI 기획 문서", output: "요구사항 명세", owner: "AI전략팀", sla: "5일" },
      { name: "인수/부정탐지 AI 개발", input: "계약/청구 DB", output: "학습 모델", owner: "AI개발팀", sla: "30~60일" },
    ]},
    { phase: "평가·검증", steps: [
      { name: "위험 식별/평가 (R-01~R-18)", input: "AI 기획 문서", output: "위험 평가 문서", owner: "AI거버넌스팀", sla: "5일" },
      { name: "AI RMF 평가 (32개 질문)", input: "위험 평가 문서", output: "위험 등급 평가 문서", owner: "AI거버넌스팀", sla: "3일" },
      { name: "보험업법 준수 검증", input: "모델 결과", output: "준수 보고서", owner: "컴플라이언스", sla: "5일" },
      { name: "운영 전 백테스팅", input: "테스트 셋", output: "검증 보고서", owner: "QA팀", sla: "5~10일" },
    ]},
    { phase: "배포·운영", steps: [
      { name: "위험 관리 계획 수립", input: "위험 평가 결과", output: "위험 관리 계획", owner: "위험관리팀", sla: "3일" },
      { name: "실시간 운영", input: "실시간 청구", output: "인수/부정탐지 결과", owner: "운영팀", sla: "지속" },
    ]},
  ],
};

const riskItems = [
  { id: "R-01", name: "사이버 공격", cat: "악의적 사용", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-02", name: "사기/범죄 악용", cat: "악의적 사용", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-03", name: "허위 정보 생성", cat: "악의적 사용", smart: 1, renew: 1, bank: 3, insur: 1 },
  { id: "R-04", name: "차별/불공정", cat: "악의적 사용", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-05", name: "감시/개인정보", cat: "악의적 사용", smart: 3, renew: 1, bank: 3, insur: 3 },
  { id: "R-06", name: "사회 안전 위협", cat: "악의적 사용", smart: 3, renew: 3, bank: 1, insur: 1 },
  { id: "R-10", name: "AI 불투명성", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-11", name: "알고리즘 편향", cat: "오작동", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-12", name: "AI 환각", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 1 },
  { id: "R-13", name: "개인데이터 침해", cat: "오작동", smart: 1, renew: 1, bank: 3, insur: 3 },
  { id: "R-14", name: "안전 위협 (물리)", cat: "오작동", smart: 3, renew: 3, bank: 1, insur: 1 },
  { id: "R-15", name: "시스템 장애", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
  { id: "R-16", name: "성능 저하/드리프트", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
];

const rmfPrinciples = [
  { name: "합법성", items: 6, score: 20, desc: "금융서비스법·AI기본법·데이터법·규제법", color: COLORS.blue },
  { name: "신뢰성", items: 11, score: 30, desc: "품질·편향·공정성·설명가능성·성능", color: COLORS.teal },
  { name: "선의", items: 4, score: 20, desc: "투명성·이해관계자 권리·인권", color: COLORS.purple },
  { name: "보안성", items: 11, score: 30, desc: "사이버보안·개인데이터·탄력성·접근제어", color: COLORS.red },
];

const phaseColors = { "기획·설계": COLORS.orange, "개발": COLORS.navy, "평가·검증": COLORS.teal, "배포·운영": COLORS.green };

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
    { id: "overview", label: "총괄현황" },
    { id: "flow", label: "서비스구축플로우" },
    { id: "risk", label: "위험평가연동" },
    { id: "rmf", label: "AI RMF평가" },
    { id: "arch", label: "통합아키텍처" },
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
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700 }}>AI 거버넌스 서비스 구축 데이터 플로우 대시보드</h1>
            <p style={{ margin: "4px 0 0", color: "#90A4AE", fontSize: 13 }}>에너지·금융 부문 AI 서비스 구축 및 위험 평가 연동 프로세스</p>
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
                    <Badge color={s.color}>{processSteps[s.id].reduce((a, p) => a + p.steps.length, 0)} 단계</Badge>
                    <Badge color={COLORS.red}>R-01~R-18</Badge>
                    <Badge color={COLORS.amber}>RMF 32 질문</Badge>
                  </div>
                </Card>
              ))}
            </div>

            {/* Summary stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 24 }}>
              {[
                { label: "관리 부문", value: "4", color: COLORS.navy },
                { label: "위험 항목", value: "R-01~R-18", color: COLORS.red },
                { label: "RMF 질문", value: "32", color: COLORS.amber },
                { label: "평가 점수", value: "100점", color: COLORS.teal },
                { label: "전체 SLA", value: "60~90일", color: COLORS.green },
              ].map((stat, i) => (
                <Card key={i} style={{ textAlign: "center", padding: 12 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: 11, color: COLORS.gray, marginTop: 2 }}>{stat.label}</div>
                </Card>
              ))}
            </div>

            {/* RMF Principles */}
            <Card style={{ marginBottom: 24 }}>
              <h3 style={{ margin: "0 0 12px", fontSize: 15, color: COLORS.navy }}>AI RMF 4대 원칙 평가 체계 (100점)</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {rmfPrinciples.map(p => (
                  <div key={p.name} style={{ border: `1px solid ${p.color}30`, borderRadius: 8, padding: 12, borderTop: `3px solid ${p.color}` }}>
                    <div style={{ fontWeight: 700, color: p.color, fontSize: 14 }}>{p.name} 원칙</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: COLORS.navy, margin: "4px 0" }}>{p.items} 질문 ({p.score}점)</div>
                    <div style={{ fontSize: 11, color: COLORS.gray }}>{p.desc}</div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Risk Score Formula */}
            <Card>
              <h3 style={{ margin: "0 0 8px", fontSize: 15, color: COLORS.navy }}>위험 점수 계산 공식</h3>
              <div style={{ background: COLORS.red + "08", border: `1px solid ${COLORS.red}30`, borderRadius: 8, padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.red, fontFamily: "monospace" }}>
                  (심각도 × 중요도) × (실행가능성 × 발생빈도) × (1/관리가능성)
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 8 }}>
                  {[{ grade: "수용불가", range: "≥75점", color: COLORS.red }, { grade: "높음", range: "50~74점", color: COLORS.orange },
                    { grade: "중간", range: "25~49점", color: COLORS.amber }, { grade: "낮음", range: "0~24점", color: COLORS.green }]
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
              <h2 style={{ margin: 0, fontSize: 18, color: COLORS.navy }}>{currentSector.name} AI 서비스 구축 플로우</h2>
              <Badge color={currentSector.color}>{currentSector.sub}</Badge>
            </div>

            {currentProcess.map((phase, pi) => (
              <Card key={pi} style={{ marginBottom: 16, borderLeft: `4px solid ${phaseColors[phase.phase]}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                  <span style={{ background: phaseColors[phase.phase], color: "#fff", padding: "4px 12px", borderRadius: 4, fontSize: 13, fontWeight: 700 }}>
                    {phase.phase}
                  </span>
                  <span style={{ fontSize: 12, color: COLORS.gray }}>{phase.steps.length} 단계</span>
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
                          <div><span style={{ color: COLORS.gray, fontSize: 10 }}>입력:</span> <span style={{ fontSize: 10, color: COLORS.navy }}>{step.input}</span></div>
                          <div><span style={{ color: COLORS.gray, fontSize: 10 }}>출력:</span> <span style={{ fontSize: 10, color: currentSector.color }}>{step.output}</span></div>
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
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>안전 평가 문서 (별첨 3-2) 위험 항목 × 부문 맵핑</h2>
            <Card style={{ overflow: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: COLORS.navy }}>
                    {["위험 항목", "위험 설명", "범주", "스마트그리드", "신재생에너지", "은행", "보험"].map((h, i) => (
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
                      <td style={{ padding: "6px 10px" }}><Badge color={r.cat === "악의적 사용" ? COLORS.red : COLORS.amber}>{r.cat}</Badge></td>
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
                ● 높은 연관성 | ○ 중간 연관성 | 위험 점수: (심각도×중요도)×(실행가능성×발생빈도)×(1/관리가능성)
              </div>
            </Card>
          </div>
        )}

        {/* RMF Tab */}
        {activeTab === "rmf" && (
          <div>
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>위험 등급 평가 문서 (별첨 4) AI RMF 4대 원칙 평가 체계</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginBottom: 24 }}>
              {rmfPrinciples.map(p => (
                <Card key={p.name} style={{ borderTop: `4px solid ${p.color}` }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                    <div>
                      <h3 style={{ margin: "0 0 4px", color: p.color, fontSize: 16 }}>{p.name} 원칙</h3>
                      <p style={{ margin: 0, fontSize: 12, color: COLORS.gray }}>{p.desc}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 28, fontWeight: 800, color: p.color }}>{p.score}</div>
                      <div style={{ fontSize: 10, color: COLORS.gray }}>{p.items} 질문</div>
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
              <h3 style={{ margin: "0 0 12px", fontSize: 15, color: COLORS.navy }}>위험 등급 평가 프로세스</h3>
              <div style={{ display: "flex", gap: 8 }}>
                {["평가 셋 선정", "AI 위험 식별", "위험 등급 계산", "완화 조치 수립", "검토 승인"].map((step, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{
                      background: [COLORS.navy, COLORS.red, COLORS.amber, COLORS.green, COLORS.teal][i],
                      color: "#fff", padding: "10px 8px", borderRadius: 8, fontWeight: 700, fontSize: 12, marginBottom: 6
                    }}>
                      {i + 1}. {step}
                    </div>
                    <div style={{ fontSize: 10, color: COLORS.gray, padding: "0 4px" }}>
                      {["부문별\n플레이북\n선정", "32개 질문\n예/아니오\n판단", "4대 원칙\n점수\n100점 환산", "등급별\n완화\n계획", "거버넌스\n위원회\n최종 승인"][i].split("\n").map((l, li) => <div key={li}>{l}</div>)}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Grade levels */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 16 }}>
              {[{ grade: "수용불가", range: "≥75점", color: COLORS.red, action: "즉시 서비스 중단" },
                { grade: "높음", range: "50~74점", color: COLORS.orange, action: "1개월 내 완화" },
                { grade: "중간", range: "25~49점", color: COLORS.amber, action: "3개월 내 완화" },
                { grade: "낮음", range: "0~24점", color: COLORS.green, action: "계속 모니터링" }]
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
            <h2 style={{ margin: "0 0 16px", fontSize: 18, color: COLORS.navy }}>AI 거버넌스 시스템 통합 아키텍처</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr 1fr", gap: 16, marginBottom: 24 }}>
              {/* Service Layer */}
              <Card style={{ borderTop: `4px solid ${COLORS.navy}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>서비스 계층</h3>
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
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>거버넌스 계층</h3>
                <div style={{ border: `1px solid ${COLORS.orange}40`, borderRadius: 6, padding: 10, marginBottom: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.orange }}>ITSM (서비스 관리)</div>
                  <div style={{ fontSize: 10, color: COLORS.gray }}>요청 → BA → IT 관리자 → PMO → 보안 → 실행 → 종료</div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                  <div style={{ border: `1px solid ${COLORS.red}40`, borderRadius: 6, padding: 8, borderTop: `3px solid ${COLORS.red}` }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: COLORS.red }}>안전 평가 문서</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>R-01~R-18</div>
                  </div>
                  <div style={{ border: `1px solid ${COLORS.amber}40`, borderRadius: 6, padding: 8, borderTop: `3px solid ${COLORS.amber}` }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: COLORS.amber }}>위험 등급 평가 문서</div>
                    <div style={{ fontSize: 10, color: COLORS.gray }}>AI RMF 32 질문</div>
                  </div>
                </div>
                <div style={{ border: `1px solid ${COLORS.blue}40`, borderRadius: 6, padding: 10 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: COLORS.blue }}>위험 관리 시스템</div>
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    {["계획 수립", "등급 검증", "이행/승인"].map(s => (
                      <Badge key={s} color={COLORS.blue}>{s}</Badge>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Decision Layer */}
              <Card style={{ borderTop: `4px solid ${COLORS.green}` }}>
                <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>의사결정 계층</h3>
                {[
                  { label: "AI 거버넌스 위원회 보고", desc: "최종 위험 등급 판정", color: COLORS.orange },
                  { label: "AI 서비스 운영 승인", desc: "승인/조건부/보류", color: COLORS.green },
                  { label: "연간 재평가", desc: "성능·드리프트 탐지", color: COLORS.teal },
                  { label: "서비스 중단 관리", desc: "위험 초과시 중단", color: COLORS.red },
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
              <h3 style={{ margin: "0 0 12px", fontSize: 14, color: COLORS.navy }}>데이터 인프라 계층</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
                {[
                  { name: "에너지 데이터", desc: "AMI/SCADA/CBS/기상 DB", color: COLORS.green },
                  { name: "금융/보험 데이터", desc: "CBS/계약 DB/청구 DB", color: COLORS.blue },
                  { name: "AI 모델/학습", desc: "ML/DL 파이프라인·MLOps", color: COLORS.teal },
                  { name: "사업 시스템", desc: "EMS/PMS/CBS/인수 시스템", color: COLORS.amber },
                  { name: "모니터링", desc: "AI 성능 대시보드·드리프트", color: COLORS.red },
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
        MAC AI 거버넌스 컨설팅 | AI 서비스 구축 데이터 플로우 v1.0 | 2026.02.15
      </div>
    </div>
  );
}
