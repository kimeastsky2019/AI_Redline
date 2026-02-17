import React, { useState } from 'react';
import {
  AlertCircle,
  Shield,
  TrendingUp,
  Database,
  CheckCircle,
  Clock,
  AlertTriangle,
  Activity,
  Lock,
  Eye,
  Zap,
  BarChart3,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import dashboardBg from '../assets/dashboard_bg.png';
import cyberShieldImg from '../assets/cyber_shield_3d.png';
import aiBrainImg from '../assets/ai_brain_3d.png';
import riskMatrixImg from '../assets/risk_matrix_3d.png';
import ragSllmImg from '../assets/rag_sllm_illustration.png';
import governanceHubImg from '../assets/governance_hub_illustration.png';
import processFlowImg from '../assets/process_flow_illustration.png';

const AEGISAIDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedSector, setSelectedSector] = useState('finance');

  // Color scheme constants
  const colors = {
    navy: '#0A1628',
    cyan: '#00BCD4',
    blue: '#2196F3',
    amber: '#FF9800',
    coral: '#FF5252',
    green: '#4CAF50',
    purple: '#7C4DFF',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  // ==================== TAB 1: OVERVIEW ====================
  const OverviewTab = () => {
    const metrics = [
      { label: '관리 AI 서비스', value: '24', icon: '🤖', color: 'from-blue-500' },
      { label: '위험 알림', value: '3', icon: '⚠️', color: 'from-coral-500' },
      { label: '컴플라이언스 스코어', value: '87%', icon: '✓', color: 'from-green-500' },
      { label: '24h 보안 이벤트', value: '142', icon: '🔒', color: 'from-amber-500' },
      { label: '활성 sLLM', value: '8', icon: '⚡', color: 'from-purple-500' },
      { label: '시스템 상태', value: '정상', icon: '📡', color: 'from-cyan-500' },
    ];

    const moduleStatus = [
      { name: 'Risk Engine', status: 'active', metrics: 'R-36/36' },
      { name: 'Cyber Shield', status: 'active', metrics: '98% Coverage' },
      { name: 'xAI Lens', status: 'active', metrics: '42 Models' },
      { name: 'RAG Pipeline', status: 'warning', metrics: '2.3TB Data' },
      { name: 'sLLM Manager', status: 'active', metrics: '8 Models' },
      { name: 'Governance Hub', status: 'active', metrics: '4 Frameworks' },
    ];

    const recentAlerts = [
      { id: 1, level: 'high', message: 'API Security - Rate limiting violation detected', time: '2분 전' },
      { id: 2, level: 'medium', message: 'Model Drift - GPT-4 performance degradation', time: '15분 전' },
      { id: 3, level: 'medium', message: 'RAG - Vector DB latency increased', time: '47분 전' },
    ];

    const getStatusColor = (status) => {
      switch (status) {
        case 'active': return 'bg-green-100 border-green-400 text-green-800';
        case 'warning': return 'bg-amber-100 border-amber-400 text-amber-800';
        case 'critical': return 'bg-red-100 border-red-400 text-red-800';
        default: return 'bg-gray-100 border-gray-400 text-gray-800';
      }
    };

    const getAlertColor = (level) => {
      switch (level) {
        case 'high': return 'border-l-4 border-red-500 bg-red-50';
        case 'medium': return 'border-l-4 border-amber-500 bg-amber-50';
        case 'low': return 'border-l-4 border-blue-500 bg-blue-50';
        default: return 'border-l-4 border-gray-500 bg-gray-50';
      }
    };

    return (
      <motion.div
        className="space-y-6 p-6 relative"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <img src={dashboardBg} alt="" className="w-full h-full object-cover" />
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="bg-white/90 backdrop-blur-sm rounded-lg border border-white/20 shadow-lg p-4 hover:shadow-xl transition-all hover:scale-105"
            >
              <div className="text-3xl mb-2 filter drop-shadow-md">{metric.icon}</div>
              <div className="text-2xl font-bold text-gray-800">{metric.value}</div>
              <div className="text-xs text-gray-600 mt-2 font-medium">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Module Status Cards */}
        <div className="relative z-10">
          <motion.h3 variants={itemVariants} className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" /> 모듈 상태
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {moduleStatus.map((module, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white/80 backdrop-blur-md rounded-lg border border-white/50 p-5 shadow-sm hover:shadow-md transition duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-800">{module.name}</h4>
                  <span className={`inline-block w-3 h-3 rounded-full shadow-sm ${module.status === 'active' ? 'bg-green-500 box-shadow-green' : module.status === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`}></span>
                </div>
                <div className={`px-3 py-2 rounded text-sm font-medium border ${getStatusColor(module.status)}`}>
                  {module.status === 'active' ? '✓ 정상' : '⚠ 주의'}
                </div>
                <div className="text-xs text-gray-600 mt-3 flex items-center gap-1">
                  <Database className="w-3 h-3" /> 메트릭: {module.metrics}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="relative z-10">
          <motion.h3 variants={itemVariants} className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> 최근 알림
          </motion.h3>
          <div className="space-y-3">
            {recentAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                variants={itemVariants}
                className={`p-4 rounded-lg border shadow-sm ${getAlertColor(alert.level)}`}
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{alert.message}</p>
                    <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {alert.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  // ==================== TAB 2: RISK ENGINE ====================
  const RiskEngineTab = () => {
    const riskCategories = {
      '악의적 사용': ['R-01 프롬프트 조작', 'R-02 모델 도용', 'R-03 데이터 중독', 'R-04 시스템 침입'],
      '오작동': ['R-05 할루시네이션', 'R-06 바이어스 편향', 'R-07 분포 이동', 'R-08 일관성 부족'],
      '체계적 위험': ['R-09 규제 위반', 'R-10 프라이버시 침해', 'R-11 환경 영향', 'R-12 사회적 영향'],
    };

    const rmfPrinciples = [
      { name: '합법성', items: 8, score: 92 },
      { name: '신뢰성', items: 8, score: 87 },
      { name: '신의성실', items: 8, score: 78 },
      { name: '보안성', items: 8, score: 89 },
    ];

    const mitigations = [
      { status: 'O', label: '완전완화', value: 18, color: 'bg-green-500' },
      { status: '△', label: '잔여위험', value: 14, color: 'bg-amber-500' },
      { status: 'X', label: '미완화', value: 4, color: 'bg-red-500' },
    ];

    const riskFormula = '(심각도 × 중요도) × (가능성 × 빈도) × (1/통제가능성)';

    const getRiskGrade = (score) => {
      if (score >= 75) return { grade: '수용불가능', color: 'bg-red-100 text-red-800', range: '75-100' };
      if (score >= 50) return { grade: '높음', color: 'bg-amber-100 text-amber-800', range: '50-74' };
      if (score >= 25) return { grade: '중간', color: 'bg-yellow-100 text-yellow-800', range: '25-49' };
      return { grade: '낮음', color: 'bg-green-100 text-green-800', range: '0-24' };
    };

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Risk Visualization (New) */}
          <motion.div variants={itemVariants} className="lg:col-span-1 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-64 lg:h-auto">
            <img src={riskMatrixImg} alt="Risk Matrix" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-4 left-4">
              <h4 className="text-xl font-bold text-gray-800">Risk Matrix 3D</h4>
              <p className="text-sm text-gray-600">실시간 위험도 시각화</p>
            </div>
          </motion.div>

          {/* Risk Score Formula */}
          <motion.div variants={itemVariants} className="lg:col-span-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6 flex flex-col justify-center">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" /> 위험도 평가 공식
            </h3>
            <div className="bg-white/80 backdrop-blur rounded p-4 font-mono text-sm text-gray-700 border border-blue-100 shadow-inner">
              {riskFormula}
            </div>
            <div className="grid grid-cols-4 gap-3 mt-4">
              {[
                { label: '수용불가능', range: '75-100', color: 'bg-red-100 text-red-800 border-red-200' },
                { label: '높음', range: '50-74', color: 'bg-amber-100 text-amber-800 border-amber-200' },
                { label: '중간', range: '25-49', color: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
                { label: '낮음', range: '0-24', color: 'bg-green-100 text-green-800 border-green-200' },
              ].map((g, idx) => (
                <div key={idx} className={`rounded p-3 text-center border ${g.color}`}>
                  <div className="font-semibold text-sm">{g.label}</div>
                  <div className="text-xs mt-1">{g.range}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Risk Categories */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">위험 항목 (R-01~R-36)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(riskCategories).map(([category, items]) => (
              <div key={category} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition duration-300">
                <h4 className="font-semibold text-gray-800 mb-3 border-b pb-2">{category}</h4>
                <ul className="space-y-2">
                  {items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-blue-500"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RMF Assessment */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">RMF 평가 (4개 원칙, 32개 항목)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rmfPrinciples.map((principle, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{principle.name}</h4>
                    <p className="text-xs text-gray-600">{principle.items}개 항목</p>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">{principle.score}</div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-blue-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${principle.score}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                  ></motion.div>
                </div>
                <p className="text-xs text-gray-600 mt-2">100점 기준</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Mitigation Tracking */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">완화 현황</h3>
          <div className="grid grid-cols-3 gap-4">
            {mitigations.map((m, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-6 text-center shadow-sm">
                <div className="text-3xl font-bold text-gray-800 mb-2">{m.value}</div>
                <div className="text-sm font-semibold text-gray-800">{m.status} - {m.label}</div>
                <div className={`mt-3 h-2 rounded-full ${m.color}`}></div>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">총 36개 위험항목:</span> 완전완화 18개(50%), 잔여위험 14개(39%), 미완화 4개(11%)
            </p>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== TAB 3: CYBER SHIELD ====================
  const CyberShieldTab = () => {
    const threats = [
      { category: 'Prompt Injection', severity: 'critical', events: 8, trend: '↑ 25%', status: 'active' },
      { category: 'Data Poisoning', severity: 'high', events: 5, trend: '↓ 12%', status: 'monitoring' },
      { category: 'Model Security', severity: 'medium', events: 3, trend: '→ 0%', status: 'secure' },
      { category: 'API Security', severity: 'high', events: 6, trend: '↑ 18%', status: 'alert' },
    ];

    const securityEvents = [
      { timestamp: '14:32:18', type: 'Prompt Injection', service: 'GPT-4-API', severity: 'critical', action: '차단됨' },
      { timestamp: '14:15:42', type: 'API Rate Limit', service: 'sLLM-8', severity: 'high', action: '제한됨' },
      { timestamp: '13:58:05', type: 'Suspicious Pattern', service: 'RAG-Pipeline', severity: 'medium', action: '감시중' },
      { timestamp: '13:42:19', type: 'Token Leakage', service: 'Auth-Service', severity: 'high', action: '차단됨' },
      { timestamp: '13:28:33', type: 'Model Extraction', service: 'GPT-3.5', severity: 'critical', action: '차단됨' },
    ];

    const getSeverityColor = (severity) => {
      const colors = {
        critical: 'text-red-600 bg-red-50',
        high: 'text-amber-600 bg-amber-50',
        medium: 'text-yellow-600 bg-yellow-50',
        low: 'text-green-600 bg-green-50',
      };
      return colors[severity] || colors.low;
    };

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Security Score Gauge */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 3D Shield Visualization */}
          <motion.div variants={itemVariants} className="lg:col-span-1 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-64 lg:h-auto group">
            <img src={cyberShieldImg} alt="Cyber Shield" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-xl font-bold text-white">Cyber Shield 3.0</h4>
              <p className="text-sm text-gray-200">실시간 방어 시스템 가동 중</p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="lg:col-span-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">보안 점수</h3>
            <div className="flex items-center gap-6">
              <div className="relative w-32 h-32">
                <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#e5e7eb" strokeWidth="12" />
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#4CAF50" strokeWidth="12" strokeDasharray={`${(82 / 100) * 314}`} strokeDashoffset="0" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">82</div>
                    <div className="text-xs text-gray-600">/ 100</div>
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-gray-700 mb-3">실시간 보안 상태: <span className="font-semibold text-green-600">우수</span></p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> 98% 위협 커버리지</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> 0 미해결 취약점</li>
                  <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-blue-500" /> 평균 대응시간: 2.3분</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Threat Categories */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">4대 방어 카테고리</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {threats.map((threat, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-semibold text-gray-800">{threat.category}</h4>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${getSeverityColor(threat.severity)}`}>
                    {threat.severity === 'critical' ? '치명' : threat.severity === 'high' ? '높음' : threat.severity === 'medium' ? '중간' : '낮음'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-bold text-gray-800">{threat.events}</p>
                    <p className="text-xs text-gray-600">이벤트 (24h)</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-700">{threat.trend}</p>
                    <p className="text-xs text-gray-600">변화</p>
                  </div>
                </div>
                <div className="mt-3 inline-block px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                  {threat.status === 'active' ? '⚠️ 활성' : threat.status === 'monitoring' ? '👁️ 감시중' : threat.status === 'alert' ? '🔔 알림' : '✓ 안전'}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Real-time Security Event Feed */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">실시간 보안 이벤트 피드</h3>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">시간</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">유형</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">서비스</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">심각도</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">조치</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {securityEvents.map((event, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-700 font-mono text-xs">{event.timestamp}</td>
                      <td className="px-4 py-3 text-gray-700 font-medium">{event.type}</td>
                      <td className="px-4 py-3 text-gray-700">{event.service}</td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded ${getSeverityColor(event.severity)}`}>
                          {event.severity === 'critical' ? '치명' : event.severity === 'high' ? '높음' : '중간'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-medium">{event.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== TAB 4: xAI LENS ====================
  const xAILensTab = () => {
    const modelMetrics = [
      { name: 'GPT-4', transparency: 87, bias: 78, explainability: 92, lastAudit: '2024-02-10' },
      { name: 'Claude-3', transparency: 91, bias: 85, explainability: 94, lastAudit: '2024-02-08' },
      { name: 'Gemini-Pro', transparency: 82, bias: 79, explainability: 88, lastAudit: '2024-02-09' },
      { name: 'Llama-2', transparency: 76, bias: 72, explainability: 80, lastAudit: '2024-02-07' },
    ];

    const complianceStatus = [
      { framework: '투명성 보고서', status: 'completed', progress: 100 },
      { framework: 'AI 바이어스 감시', status: 'completed', progress: 100 },
      { framework: '설명가능성 평가', status: 'in_progress', progress: 78 },
      { framework: '모델 카드 관리', status: 'in_progress', progress: 85 },
    ];

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* AI Brain Visualization */}
          <motion.div variants={itemVariants} className="lg:col-span-1 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-64 lg:h-auto group">
            <img src={aiBrainImg} alt="AI Brain" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-xl font-bold">xAI Lens</h4>
              <p className="text-sm text-gray-200">설명 가능한 인공지능 분석</p>
            </div>
          </motion.div>

          {/* Model Interpretability Scores */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4">모델별 해석가능성 점수</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modelMetrics.map((model, idx) => (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                  <h4 className="font-semibold text-gray-800 mb-4 flex justify-between">
                    {model.name}
                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded">Audit: {model.lastAudit}</span>
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-700">투명성</span>
                        <span className="text-sm font-bold text-gray-800">{model.transparency}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="bg-blue-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${model.transparency}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        ></motion.div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-700">바이어스 감시</span>
                        <span className="text-sm font-bold text-gray-800">{model.bias}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="bg-green-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${model.bias}%` }}
                          transition={{ duration: 1, delay: 0.4 }}
                        ></motion.div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-700">설명가능성</span>
                        <span className="text-sm font-bold text-gray-800">{model.explainability}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="bg-purple-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${model.explainability}%` }}
                          transition={{ duration: 1, delay: 0.6 }}
                        ></motion.div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Transparency & Bias Status */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">감사 현황</h3>
          <div className="space-y-3">
            {complianceStatus.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-800">{item.framework}</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {item.status === 'completed' ? '✓ 완료됨' : '진행중...'}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-gray-800">{item.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.progress}%` }}
                    transition={{ duration: 1 }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bias Audit Results */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">바이어스 감시 결과</h3>
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">92%</div>
                <p className="text-xs text-gray-600 mt-2">공정성 점수</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">8</div>
                <p className="text-xs text-gray-600 mt-2">감시 중인 모델</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">0</div>
                <p className="text-xs text-gray-600 mt-2">주요 편향 감지</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-amber-600">3</div>
                <p className="text-xs text-gray-600 mt-2">경미한 편향</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== TAB 5: RAG/sLLM ====================
  const RAGsLLMTab = () => {
    const ragPipeline = [
      { stage: 'Ingest', status: 'active', docs: '2,847', avgTime: '1.2s' },
      { stage: 'Chunking', status: 'active', docs: '45,320', avgTime: '0.8s' },
      { stage: 'Embedding', status: 'active', docs: '45,320', avgTime: '2.1s' },
      { stage: 'Indexing', status: 'active', docs: '45,320', avgTime: '0.3s' },
    ];

    const sllmModels = [
      { name: 'sLLM-8-12B', framework: 'Llama-2', status: 'active', accuracy: 94.2, latency: '145ms', cost: '$0.08/1k' },
      { name: 'sLLM-7-7B', framework: 'Mistral', status: 'active', accuracy: 92.1, latency: '98ms', cost: '$0.05/1k' },
      { name: 'sLLM-6-13B', framework: 'Llama-2', status: 'standby', accuracy: 93.8, latency: '167ms', cost: '$0.10/1k' },
    ];

    const vectorDBMetrics = [
      { metric: '저장 용량', value: '2.3TB', status: 'normal' },
      { metric: '벡터 수', value: '45.3M', status: 'normal' },
      { metric: '쿼리 지연', value: '34ms', status: 'normal' },
      { metric: 'QPS', value: '12,450', status: 'normal' },
    ];

    const driftMonitoring = [
      { model: 'GPT-4', drift: 2.1, threshold: 5.0, status: 'normal' },
      { model: 'Claude-3', drift: 1.8, threshold: 5.0, status: 'normal' },
      { model: 'sLLM-8', drift: 3.4, threshold: 5.0, status: 'warning' },
    ];

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* RAG/sLLM Visualization (New) */}
          <motion.div variants={itemVariants} className="lg:col-span-1 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-64 lg:h-auto group">
            <img src={ragSllmImg} alt="RAG & sLLM Pipeline" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-xl font-bold">Smart RAG Pipeline</h4>
              <p className="text-sm text-gray-200">지식 검색 및 생성 최적화</p>
            </div>
          </motion.div>

          {/* RAG Pipeline Status */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4">RAG 파이프라인 현황</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {ragPipeline.map((stage, idx) => (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                  <h4 className="font-semibold text-gray-800 mb-3">{stage.stage}</h4>
                  <div className="space-y-2 text-sm text-gray-700">
                    <p><span className="font-medium">상태:</span> <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2"></span>활성</p>
                    <p><span className="font-medium">문서:</span> {stage.docs}</p>
                    <p><span className="font-medium">평균 시간:</span> {stage.avgTime}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Vector DB Health */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">벡터 DB 상태</h3>
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {vectorDBMetrics.map((m, idx) => (
                <div key={idx} className="border-r border-gray-200 pr-4 last:border-r-0 last:pr-0">
                  <p className="text-xs text-gray-600 mb-2">{m.metric}</p>
                  <p className="text-2xl font-bold text-gray-800">{m.value}</p>
                  <div className="flex items-center mt-2 gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-xs text-gray-600">정상</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* sLLM Model Registry */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">sLLM 모델 레지스트리</h3>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">모델명</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">프레임워크</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">상태</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">정확도</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">지연시간</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-800">비용</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {sllmModels.map((model, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-800">{model.name}</td>
                      <td className="px-4 py-3 text-gray-700">{model.framework}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${model.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                          {model.status === 'active' ? '✓ 활성' : '⏸️ 대기'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-medium">{model.accuracy}%</td>
                      <td className="px-4 py-3 text-gray-700">{model.latency}</td>
                      <td className="px-4 py-3 text-gray-700 font-medium">{model.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Model Drift Monitoring */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">모델 드리프트 감시</h3>
          <div className="space-y-3">
            {driftMonitoring.map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="font-semibold text-gray-800">{item.model}</h4>
                  <span className={`text-xs font-bold px-2 py-1 rounded ${item.drift > 4 ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>
                    {item.drift > 4 ? '⚠️ 경고' : '✓ 정상'}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${item.drift > 4 ? 'bg-amber-500' : 'bg-green-500'}`}
                    style={{ width: `${(item.drift / item.threshold) * 100}%` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(item.drift / item.threshold) * 100}%` }}
                    transition={{ duration: 1 }}
                  ></motion.div>
                </div>
                <div className="flex justify-between text-xs text-gray-600 mt-2">
                  <span>드리프트: {item.drift}%</span>
                  <span>임계값: {item.threshold}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Cost Optimization */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">비용 최적화</h3>
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200 p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-gray-600 mb-2">월간 비용</p>
                <p className="text-3xl font-bold text-gray-800">$24,580</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-2">월간 절감</p>
                <p className="text-3xl font-bold text-green-600">$4,320</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-2">절감율</p>
                <p className="text-3xl font-bold text-green-600">17.6%</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-2">권장사항</p>
                <p className="text-sm font-semibold text-blue-700">sLLM-7 확대 운영</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== TAB 6: GOVERNANCE HUB ====================
  const GovernanceHubTab = () => {
    const complianceFrameworks = [
      { name: 'AI 기본법', status: 'compliant', items: 12, completed: 12, lastAudit: '2024-02-10' },
      { name: 'ISMS-P', status: 'compliant', items: 18, completed: 18, lastAudit: '2024-02-08' },
      { name: 'ISO 27001', status: 'compliant', items: 14, completed: 14, lastAudit: '2024-02-09' },
      { name: 'ISO 42001', status: 'in_progress', items: 16, completed: 14, lastAudit: '2024-02-05' },
    ];

    const auditTimeline = [
      { date: '2024-02-10', type: 'Risk Assessment', result: '✓ 통과', detail: 'R-01 ~ R-12 검증 완료' },
      { date: '2024-02-08', type: 'Security Audit', result: '✓ 통과', detail: 'Cyber Shield 감시 활성' },
      { date: '2024-02-07', type: 'Compliance Check', result: '⚠️ 부분통과', detail: 'ISO 42001 - 2개 항목 미완료' },
      { date: '2024-02-05', type: 'Model Audit', result: '✓ 통과', detail: 'xAI 평가 완료' },
    ];

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Governance Visualization (New) */}
          <motion.div variants={itemVariants} className="lg:col-span-1 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-64 lg:h-auto group">
            <img src={governanceHubImg} alt="Governance Hub" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-white">
              <h4 className="text-xl font-bold">Governance Hub</h4>
              <p className="text-sm text-gray-200">규제 준수 및 정책 관리</p>
            </div>
          </motion.div>

          {/* Compliance Tracker */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4">컴플라이언스 추적</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {complianceFrameworks.map((fw, idx) => (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-gray-800">{fw.name}</h4>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${fw.status === 'compliant' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {fw.status === 'compliant' ? '✓ 준수' : '진행중'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-gray-700">완료 진도</span>
                      <span className="text-sm font-bold text-gray-800">{fw.completed}/{fw.items}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className="bg-blue-500 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${(fw.completed / fw.items) * 100}%` }}
                        transition={{ duration: 1 }}
                      ></motion.div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">마지막 감사: {fw.lastAudit}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Audit Log Timeline */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">감사 로그 타임라인</h3>
          <div className="space-y-4">
            {auditTimeline.map((log, idx) => (
              <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5"></div>
                    {idx < auditTimeline.length - 1 && <div className="w-0.5 h-16 bg-gray-300 mt-2"></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">{log.type}</h4>
                        <p className="text-xs text-gray-600">{log.date}</p>
                      </div>
                      <span className={`text-xs font-bold px-2 py-1 rounded ${log.result.includes('통과') ? log.result.includes('부분') ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {log.result}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{log.detail}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Regulation Mapping */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">규제 매핑 현황</h3>
          <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">60</div>
                <p className="text-sm text-gray-700 mt-2">매핑된 규제</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">58</div>
                <p className="text-sm text-gray-700 mt-2">준수 중</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-600">2</div>
                <p className="text-sm text-gray-700 mt-2">진행중</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-600">0</div>
                <p className="text-sm text-gray-700 mt-2">미준수</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Document Management */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">문서 관리 현황</h3>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200 p-6">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="bg-white rounded p-4 text-center">
                <p className="text-2xl font-bold text-gray-800">47</p>
                <p className="text-xs text-gray-600 mt-2">정책 문서</p>
              </div>
              <div className="bg-white rounded p-4 text-center">
                <p className="text-2xl font-bold text-gray-800">83</p>
                <p className="text-xs text-gray-600 mt-2">절차서</p>
              </div>
              <div className="bg-white rounded p-4 text-center">
                <p className="text-2xl font-bold text-gray-800">156</p>
                <p className="text-xs text-gray-600 mt-2">기술 문서</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== TAB 7: PROCESS FLOW ====================
  const ProcessFlowTab = () => {
    const sectors = [
      { id: 'energy', name: '에너지', icon: '⚡' },
      { id: 'finance', name: '금융', icon: '💰' },
      { id: 'healthcare', name: '헬스케어', icon: '🏥' },
      { id: 'manufacturing', name: '제조', icon: '🏭' },
    ];

    const phases = [
      { id: 'planning', name: '기획·설계', color: 'bg-blue-100 border-blue-400 text-blue-900' },
      { id: 'development', name: '개발', color: 'bg-purple-100 border-purple-400 text-purple-900' },
      { id: 'evaluation', name: '평가·검증', color: 'bg-amber-100 border-amber-400 text-amber-900' },
      { id: 'deployment', name: '배포·운영', color: 'bg-green-100 border-green-400 text-green-900' },
    ];

    const processDetails = {
      planning: {
        finance: ['비즈니스 요구사항 분석', 'AI 모델 선정', '위험 평가', 'RAG 설계'],
        energy: ['에너지 효율 분석', 'AI 적용 전략', '보안 설계', '통합 계획'],
        healthcare: ['의료 데이터 분류', 'AI 알고리즘 선정', '규제 검토', '윤리 평가'],
        manufacturing: ['생산 프로세스 분석', 'AI 요구사항 정의', '보안 계획', 'sLLM 선정'],
      },
      development: {
        finance: ['RAG 파이프라인 개발', 'sLLM 파인튜닝', 'API 개발', '통합 테스트'],
        energy: ['데이터 수집', 'sLLM 학습', 'API 개발', '테스트'],
        healthcare: ['HIPAA 준수 구현', 'sLLM 학습', 'API 보안', '통합'],
        manufacturing: ['데이터 처리 파이프라인', 'sLLM 최적화', 'API 개발', '테스트'],
      },
      evaluation: {
        finance: ['xAI 평가', 'Risk Assessment', '성능 검증', '보안 감시'],
        energy: ['모델 성능 평가', '위험 검증', '보안 테스트', '커버리지 확인'],
        healthcare: ['의료 정확성 검증', '바이어스 감시', '보안 감시', '준수 확인'],
        manufacturing: ['정확도 테스트', '위험 평가', '보안 검증', '규제 확인'],
      },
      deployment: {
        finance: ['프로덕션 배포', '모니터링 활성화', '감시 시스템', '지속적 평가'],
        energy: ['프로덕션 배포', '실시간 모니터링', '드리프트 감시', '최적화'],
        healthcare: ['안전한 배포', '감시 및 로깅', '규제 지속 준수', '운영'],
        manufacturing: ['배포', '모니터링', '성능 추적', '최적화'],
      },
    };

    const swimLanes = [
      { name: 'Stakeholder', color: 'bg-gray-50' },
      { name: 'AI 아키텍트', color: 'bg-blue-50' },
      { name: 'Data Engineer', color: 'bg-green-50' },
      { name: 'Security', color: 'bg-red-50' },
      { name: 'Compliance', color: 'bg-purple-50' },
    ];

    return (
      <motion.div
        className="space-y-6 p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Process Flow Visualization (New) */}
        <motion.div variants={itemVariants} className="mb-6 bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm relative h-48 lg:h-64 group">
          <img src={processFlowImg} alt="Process Pipeline" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/60 via-transparent to-transparent"></div>
          <div className="absolute bottom-6 left-6 text-white max-w-md">
            <h4 className="text-2xl font-bold mb-2">End-to-End AI Lifecycle</h4>
            <p className="text-sm text-gray-100">기획부터 배포, 운영까지 전 과정을 아우르는 통합 프로세스 관리</p>
          </div>
        </motion.div>

        {/* Sector Selection */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">산업 선택</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {sectors.map((sector) => (
              <button
                key={sector.id}
                onClick={() => setSelectedSector(sector.id)}
                className={`p-4 rounded-lg border-2 transition font-semibold ${selectedSector === sector.id
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-300 bg-white text-gray-800 hover:border-blue-300'
                  }`}
              >
                <span className="text-2xl block mb-2">{sector.icon}</span>
                {sector.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Process Phases */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">프로세스 단계</h3>
          <div className="space-y-4">
            {phases.map((phase) => (
              <div key={phase.id} className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <div className={`border-l-4 p-4 rounded ${phase.color}`}>
                  <h4 className="font-bold text-lg mb-3">{phase.name}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {processDetails[phase.id][selectedSector].map((task, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-white bg-opacity-60 rounded p-2">
                        <span className="text-lg">→</span>
                        <span className="text-sm">{task}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 5 Swim-lane Process */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">5-레인 프로세스 흐름</h3>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <div className="min-w-full">
                {/* Headers */}
                <div className="flex">
                  <div className="w-32 bg-gray-700 text-white p-3 font-bold text-sm">레인</div>
                  <div className="flex-1 grid grid-cols-4 gap-0">
                    {phases.map((phase) => (
                      <div key={phase.id} className="bg-gray-700 text-white p-3 font-bold text-sm text-center border-r border-gray-600">
                        {phase.name}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Swim lanes */}
                {swimLanes.map((lane, laneIdx) => (
                  <div key={laneIdx} className="flex border-t border-gray-300">
                    <div className={`w-32 ${lane.color} p-3 font-semibold text-sm border-r border-gray-300`}>
                      {lane.name}
                    </div>
                    <div className="flex-1 grid grid-cols-4 gap-0">
                      {phases.map((phase, phaseIdx) => (
                        <div key={phaseIdx} className="border-r border-gray-300 p-4 text-center">
                          <div className="inline-block bg-gradient-to-r from-blue-400 to-blue-600 text-white px-3 py-2 rounded font-medium text-sm">
                            {phaseIdx === laneIdx % phases.length ? '활성' : '대기'}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sector-specific Key Considerations */}
        <motion.div variants={itemVariants}>
          <h3 className="text-lg font-bold text-gray-800 mb-4">산업별 주요 고려사항 ({sectors.find(s => s.id === selectedSector)?.name})</h3>
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200 p-6">
            {selectedSector === 'finance' && (
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ PCI-DSS 준수 필수</li>
                <li>✓ 거래 투명성 및 감시</li>
                <li>✓ 사기 탐지 정확도 &gt; 95%</li>
                <li>✓ 실시간 위험 모니터링</li>
              </ul>
            )}
            {selectedSector === 'energy' && (
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ NERC-CIP 준수 필수</li>
                <li>✓ 에너지 그리드 안정성</li>
                <li>✓ 예측 모델 신뢰도 &gt; 98%</li>
                <li>✓ 재해 복구 계획 수립</li>
              </ul>
            )}
            {selectedSector === 'healthcare' && (
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ HIPAA 규정 준수</li>
                <li>✓ 환자 프라이버시 보호</li>
                <li>✓ 진단 정확도 검증</li>
                <li>✓ 의료진 감시 감수성 분석</li>
              </ul>
            )}
            {selectedSector === 'manufacturing' && (
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ ISO 9001 규격 준수</li>
                <li>✓ 품질 관리 강화</li>
                <li>✓ 결함 탐지율 &gt; 99%</li>
                <li>✓ 생산 효율성 최적화</li>
              </ul>
            )}
          </div>
        </motion.div>
      </motion.div>
    );
  };

  // ==================== MAIN DASHBOARD ====================
  const tabConfig = [
    { id: 'overview', label: '총괄현황', icon: '📊', component: OverviewTab },
    { id: 'risk', label: 'Risk Engine', icon: '⚠️', component: RiskEngineTab },
    { id: 'cyber', label: 'Cyber Shield', icon: '🛡️', component: CyberShieldTab },
    { id: 'xai', label: 'xAI Lens', icon: '👁️', component: xAILensTab },
    { id: 'rag', label: 'RAG/sLLM', icon: '📚', component: RAGsLLMTab },
    { id: 'governance', label: 'Governance Hub', icon: '⚖️', component: GovernanceHubTab },
    { id: 'process', label: '프로세스 플로우', icon: '🔄', component: ProcessFlowTab },
  ];

  const activeTabInfo = tabConfig.find(tab => tab.id === activeTab) || tabConfig[0];
  const ActiveComponent = activeTabInfo.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-cyan-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-4xl font-bold">🛡️</div>
              <div>
                <h1 className="text-3xl font-bold">AEGIS-AI</h1>
                <p className="text-sm text-cyan-200">AI Enterprise Governance Intelligence System</p>
              </div>
            </div>
            <div className="text-right text-sm text-gray-300">
              <p>시스템 상태: <span className="text-green-400 font-bold">정상</span></p>
              <p className="text-xs mt-1">마지막 업데이트: 방금 전</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-300 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabConfig.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-medium text-sm whitespace-nowrap transition border-b-2 ${activeTab === tab.id
                  ? 'border-blue-600 text-blue-600 bg-blue-50'
                  : 'border-transparent text-gray-700 hover:text-blue-600 hover:border-blue-200'
                  }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto min-h-[600px]">
        <AnimatePresence mode="wait">
          <ActiveComponent key={activeTab} />
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-gray-400 text-center py-6 mt-12 border-t border-gray-800">
        <p className="text-sm">AEGIS-AI © 2024 | Enterprise AI Governance Platform</p>
      </div>
    </div>
  );
};

export default AEGISAIDashboard;
