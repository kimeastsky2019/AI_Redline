export const COLORS = {
    navy: "#1B2A4A",
    navyDark: "#0F1B33",
    orange: "#E87722",
    green: "#059669",
    teal: "#0D9488",
    blue: "#2563EB",
    purple: "#7C3AED",
    red: "#DC2626",
    amber: "#D97706",
    cyan: "#00BCD4",
    gray: "#6B7280",
    lightBg: "#F7F9FC",
    white: "#FFFFFF",
};

export const sectors = [
    { id: "smart", name: "스마트그리드", sub: "전력수요예측·그리드 최적화", color: COLORS.green, icon: "⚡" },
    { id: "renew", name: "신재생에너지", sub: "발전량 예측·ESS·탄소관리", color: COLORS.teal, icon: "🌿" },
    { id: "bank", name: "은행", sub: "여신심사·AML·이상거래탐지", color: COLORS.blue, icon: "🏦" },
    { id: "insur", name: "보험", sub: "언더라이팅·보험사기탐지", color: COLORS.purple, icon: "🛡" },
];

export const processSteps = {
    smart: [
        {
            phase: "기획·설계", steps: [
                { name: "에너지서비스 기획 요청서", input: "서비스기획서", output: "기획요청서(결재)", owner: "사업부서", sla: "5일" },
                { name: "BA 접수 및 결재", input: "기획요청서", output: "BA검토서", owner: "BA팀", sla: "2일" },
                { name: "IT담당자 접수", input: "BA검토서", output: "IT기술검토서", owner: "IT팀", sla: "2일" },
                { name: "PMO 결재", input: "IT검토서", output: "PMO승인서", owner: "PMO", sla: "1일" },
                { name: "스마트그리드 AI 서비스 기획", input: "AMI데이터사양", output: "AI기획서", owner: "AI전략팀", sla: "10일" },
            ]
        },
        {
            phase: "개발", steps: [
                { name: "수요예측 모델 요구사항 정의", input: "AI기획서", output: "요구명세서", owner: "AI전략팀", sla: "5일" },
                { name: "수요예측 AI모델 개발", input: "AMI/SCADA데이터", output: "학습모델", owner: "AI개발팀", sla: "30~60일" },
            ]
        },
        {
            phase: "평가·검증", steps: [
                { name: "위험식별/평가 (R-01~R-18)", input: "AI기획서, 모델정보", output: "위험평가서(별첨3-2)", owner: "AI거버넌스팀", sla: "5일" },
                { name: "AI RMF 평가 (32문항)", input: "위험평가서", output: "위험등급평가서(별첨4)", owner: "AI거버넌스팀", sla: "3일" },
                { name: "그리드 안전성 판단", input: "모델결과", output: "안전성보고서", owner: "AI거버넌스팀", sla: "3일" },
                { name: "운영 전 백테스트", input: "테스트셋", output: "검증보고서", owner: "QA팀", sla: "5~10일" },
            ]
        },
        {
            phase: "도입·운영", steps: [
                { name: "위험관리 계획 수립", input: "위험평가결과", output: "위험관리계획서", owner: "위험관리팀", sla: "3일" },
                { name: "승인/배포", input: "검증결과", output: "배포패키지", owner: "PMO", sla: "2일" },
                { name: "실시간 운영/모니터링", input: "실시간전력데이터", output: "예측결과+EMS연동", owner: "운영팀", sla: "상시" },
            ]
        },
    ],
    renew: [
        {
            phase: "기획·설계", steps: [
                { name: "신재생서비스 기획 요청서", input: "서비스기획서", output: "기획요청서(결재)", owner: "사업부서", sla: "5일" },
                { name: "BA/IT 접수 및 결재", input: "요청서", output: "PMO승인서", owner: "BA/IT/PMO", sla: "5일" },
                { name: "신재생에너지 AI 서비스 기획", input: "발전소현황", output: "AI기획서", owner: "AI전략팀", sla: "10일" },
            ]
        },
        {
            phase: "개발", steps: [
                { name: "발전량 예측모델 요구사항", input: "AI기획서", output: "요구명세서", owner: "AI전략팀", sla: "5일" },
                { name: "발전량예측·ESS AI 개발", input: "기상/인버터데이터", output: "학습모델", owner: "AI개발팀", sla: "30~60일" },
            ]
        },
        {
            phase: "평가·검증", steps: [
                { name: "위험식별/평가 (R-01~R-18)", input: "AI기획서", output: "위험평가서", owner: "AI거버넌스팀", sla: "5일" },
                { name: "AI RMF 평가 (32문항)", input: "위험평가서", output: "위험등급평가서", owner: "AI거버넌스팀", sla: "3일" },
                { name: "계통연계 안전성 검증", input: "시뮬데이터", output: "검증보고서", owner: "QA팀", sla: "5~10일" },
            ]
        },
        {
            phase: "도입·운영", steps: [
                { name: "위험관리 계획 수립", input: "위험평가결과", output: "위험관리계획서", owner: "위험관리팀", sla: "3일" },
                { name: "실시간 운영/탄소관리", input: "실시간발전데이터", output: "예측+REC", owner: "운영팀", sla: "상시" },
            ]
        },
    ],
    bank: [
        {
            phase: "기획·설계", steps: [
                { name: "은행서비스 기획 요청서", input: "서비스기획서", output: "기획요청서(결재)", owner: "사업부서", sla: "5일" },
                { name: "BA/IT/PMO 결재", input: "요청서", output: "PMO승인서", owner: "BA/IT/PMO", sla: "5일" },
                { name: "여신/AML/FDS AI 기획", input: "업무현황서", output: "AI기획서", owner: "AI전략팀", sla: "10일" },
            ]
        },
        {
            phase: "개발", steps: [
                { name: "여신심사 모델 요구사항", input: "AI기획서", output: "요구명세서", owner: "AI전략팀", sla: "5일" },
                { name: "여신심사/AML AI 개발", input: "CBS/거래DB", output: "학습모델", owner: "AI개발팀", sla: "30~60일" },
            ]
        },
        {
            phase: "평가·검증", steps: [
                { name: "위험식별/평가 (R-01~R-18)", input: "AI기획서", output: "위험평가서", owner: "AI거버넌스팀", sla: "5일" },
                { name: "AI RMF 평가 (32문항)", input: "위험평가서", output: "위험등급평가서", owner: "AI거버넌스팀", sla: "3일" },
                { name: "금소법 적합성/공정성 검증", input: "모델결과", output: "적합성보고서", owner: "컴플라이언스", sla: "5일" },
                { name: "운영 전 백테스트", input: "테스트셋", output: "검증보고서", owner: "QA팀", sla: "5~10일" },
            ]
        },
        {
            phase: "도입·운영", steps: [
                { name: "위험관리 계획 수립", input: "위험평가결과", output: "위험관리계획서", owner: "위험관리팀", sla: "3일" },
                { name: "실시간 운영", input: "실시간거래", output: "심사/탐지결과", owner: "운영팀", sla: "상시" },
            ]
        },
    ],
    insur: [
        {
            phase: "기획·설계", steps: [
                { name: "보험서비스 기획 요청서", input: "서비스기획서", output: "기획요청서(결재)", owner: "사업부서", sla: "5일" },
                { name: "BA/IT/PMO 결재", input: "요청서", output: "PMO승인서", owner: "BA/IT/PMO", sla: "5일" },
                { name: "UW/사기탐지 AI 기획", input: "업무현황서", output: "AI기획서", owner: "AI전략팀", sla: "10일" },
            ]
        },
        {
            phase: "개발", steps: [
                { name: "언더라이팅 모델 요구사항", input: "AI기획서", output: "요구명세서", owner: "AI전략팀", sla: "5일" },
                { name: "UW/사기탐지 AI 개발", input: "계약/클레임DB", output: "학습모델", owner: "AI개발팀", sla: "30~60일" },
            ]
        },
        {
            phase: "평가·검증", steps: [
                { name: "위험식별/평가 (R-01~R-18)", input: "AI기획서", output: "위험평가서", owner: "AI거버넌스팀", sla: "5일" },
                { name: "AI RMF 평가 (32문항)", input: "위험평가서", output: "위험등급평가서", owner: "AI거버넌스팀", sla: "3일" },
                { name: "보험업법 적합성 검증", input: "모델결과", output: "적합성보고서", owner: "컴플라이언스", sla: "5일" },
                { name: "운영 전 백테스트", input: "테스트셋", output: "검증보고서", owner: "QA팀", sla: "5~10일" },
            ]
        },
        {
            phase: "도입·운영", steps: [
                { name: "위험관리 계획 수립", input: "위험평가결과", output: "위험관리계획서", owner: "위험관리팀", sla: "3일" },
                { name: "실시간 운영", input: "실시간청구", output: "UW/사기탐지결과", owner: "운영팀", sla: "상시" },
            ]
        },
    ],
};

export const riskItems = [
    { id: "R-01", name: "사이버 공격", cat: "악용", smart: 3, renew: 3, bank: 3, insur: 3 },
    { id: "R-02", name: "사기/범죄 악용", cat: "악용", smart: 1, renew: 1, bank: 3, insur: 3 },
    { id: "R-03", name: "허위정보 생성", cat: "악용", smart: 1, renew: 1, bank: 3, insur: 1 },
    { id: "R-04", name: "차별 조장/불공정", cat: "악용", smart: 1, renew: 1, bank: 3, insur: 3 },
    { id: "R-05", name: "감시/프라이버시", cat: "악용", smart: 3, renew: 1, bank: 3, insur: 3 },
    { id: "R-06", name: "사회적 안전 위협", cat: "악용", smart: 3, renew: 3, bank: 1, insur: 1 },
    { id: "R-10", name: "AI 불투명성", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
    { id: "R-11", name: "알고리즘 편향", cat: "오작동", smart: 1, renew: 1, bank: 3, insur: 3 },
    { id: "R-12", name: "AI 환각", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 1 },
    { id: "R-13", name: "개인정보 위반", cat: "오작동", smart: 1, renew: 1, bank: 3, insur: 3 },
    { id: "R-14", name: "안전 위협(물리)", cat: "오작동", smart: 3, renew: 3, bank: 1, insur: 1 },
    { id: "R-15", name: "시스템 장애", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
    { id: "R-16", name: "성능 열화/드리프트", cat: "오작동", smart: 3, renew: 3, bank: 3, insur: 3 },
];

export const rmfPrinciples = [
    { name: "합법성", items: 6, score: 20, desc: "금소법·AI기본법·데이터법·업권법", color: COLORS.blue },
    { name: "신뢰성", items: 11, score: 30, desc: "품질·편향성·공정성·설명가능성·성능", color: COLORS.teal },
    { name: "신의성실", items: 4, score: 20, desc: "투명성·이해관계자 권리보장·인권", color: COLORS.purple },
    { name: "보안성", items: 11, score: 30, desc: "사이버보안·개인정보·복원력·접근통제", color: COLORS.red },
];

export const phaseColors = { "기획·설계": COLORS.orange, "개발": COLORS.navy, "평가·검증": COLORS.teal, "도입·운영": COLORS.green };
