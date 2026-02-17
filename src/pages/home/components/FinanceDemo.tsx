import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, TrendingUp, AlertTriangle, Eye, BarChart3, ArrowLeft, Brain,
  DollarSign, Activity, Lock, CheckCircle, XCircle, Clock, Layers
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

interface FinanceDemoProps {
  onBack: () => void;
}

// Mock data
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

const riskScoreHistory = [
  { date: 'Mon', score: 72, threshold: 85 },
  { date: 'Tue', score: 68, threshold: 85 },
  { date: 'Wed', score: 75, threshold: 85 },
  { date: 'Thu', score: 82, threshold: 85 },
  { date: 'Fri', score: 91, threshold: 85 },
  { date: 'Sat', score: 78, threshold: 85 },
  { date: 'Sun', score: 65, threshold: 85 },
];

const fraudCategories = [
  { name: '계정 탈취', value: 35, color: '#ef4444' },
  { name: '카드 복제', value: 25, color: '#f97316' },
  { name: '피싱 공격', value: 20, color: '#eab308' },
  { name: '내부자 위협', value: 12, color: '#3b82f6' },
  { name: '기타', value: 8, color: '#6b7280' },
];

const anomalyAlerts = [
  { id: 1, type: 'critical', msg: '비정상 대량 송금 패턴 탐지 (계좌: ****3847)', time: '2분 전', score: 97, xai: '이 거래는 해당 계좌의 평균 거래 금액 대비 847% 초과하며, 새벽 시간대(03:12 AM) 해외 IP에서 발생. 유사 패턴 3건의 사기 사례와 92% 일치.' },
  { id: 2, type: 'warning', msg: '동일 IP에서 다중 로그인 시도 (5개 계정)', time: '8분 전', score: 85, xai: 'VPN 프록시(루마니아 소재) 경유 접속. 5개 계정 모두 최근 30일 내 비밀번호 변경 이력 없음. Credential Stuffing 공격 패턴과 78% 유사.' },
  { id: 3, type: 'warning', msg: '거래 패턴 이상: 소액 다건 테스트 의심', time: '15분 전', score: 79, xai: '2시간 내 $0.01~$1.00 범위의 거래 23건 발생. 카드 유효성 테스트(BIN attack) 전형적 패턴. 이후 대량 거래 시도 확률 89%.' },
  { id: 4, type: 'info', msg: '신규 디바이스에서 고액 거래 승인 요청', time: '22분 전', score: 62, xai: '기존 거래 디바이스와 OS/브라우저 핑거프린트 불일치. 단, 동일 지역 IP이며 2FA 인증 완료. 정상 거래일 확률 68%.' },
];

export const FinanceDemo = ({ onBack }: FinanceDemoProps) => {
  const [selectedAlert, setSelectedAlert] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'anomaly' | 'xai'>('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950/20 to-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg">AI sLLM Finance</h1>
                <p className="text-xs text-blue-400">with Cyber Security Focus</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs bg-green-500/10 text-green-400 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              실시간 모니터링 중
            </span>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex gap-1 bg-white/5 rounded-xl p-1 w-fit">
          {[
            { key: 'overview', label: 'Overview', icon: BarChart3 },
            { key: 'anomaly', label: 'Anomaly Detection', icon: AlertTriangle },
            { key: 'xai', label: 'Explainable AI', icon: Eye },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === key
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* KPI Cards */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: '오늘 거래 건수', value: '3,171', change: '+12.3%', icon: Activity, color: 'blue' },
                  { label: '탐지된 이상 거래', value: '90건', change: '-8.5%', icon: AlertTriangle, color: 'yellow' },
                  { label: '차단된 사기 시도', value: '34건', change: '+15.2%', icon: Shield, color: 'red' },
                  { label: '모델 정확도', value: '99.7%', change: '+0.2%', icon: Brain, color: 'green' },
                ].map(({ label, value, change, icon: Icon, color }) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 text-${color}-400`} />
                      <span className={`text-xs ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</span>
                    </div>
                    <div className="text-2xl font-bold mb-1">{value}</div>
                    <div className="text-xs text-gray-500">{label}</div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-3 gap-6">
                {/* Transaction Volume */}
                <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-400" />
                    실시간 거래 모니터링
                  </h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={transactionData}>
                      <defs>
                        <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="suspGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                      <YAxis stroke="#6b7280" fontSize={12} />
                      <Tooltip
                        contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                        labelStyle={{ color: '#9ca3af' }}
                      />
                      <Area type="monotone" dataKey="normal" stroke="#3b82f6" fill="url(#normalGrad)" name="정상 거래" />
                      <Area type="monotone" dataKey="suspicious" stroke="#f97316" fill="url(#suspGrad)" name="의심 거래" />
                      <Line type="monotone" dataKey="blocked" stroke="#ef4444" strokeWidth={2} dot={{ fill: '#ef4444' }} name="차단" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Fraud Categories */}
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-red-400" />
                    사기 유형 분류
                  </h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={fraudCategories} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                        {fraudCategories.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-2">
                    {fraudCategories.map(({ name, value, color }) => (
                      <div key={name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                          <span className="text-gray-400">{name}</span>
                        </div>
                        <span className="font-medium">{value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Risk Score Chart */}
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-yellow-400" />
                  주간 리스크 스코어 추이
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={riskScoreHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} domain={[50, 100]} />
                    <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                    <Line type="monotone" dataKey="threshold" stroke="#ef4444" strokeDasharray="8 4" strokeWidth={2} name="임계값" dot={false} />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} name="리스크 점수" dot={{ fill: '#3b82f6', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {activeTab === 'anomaly' && (
            <motion.div
              key="anomaly"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2">실시간 이상 탐지 알림</h3>
                <p className="text-sm text-gray-500 mb-6">sLLM이 거래 패턴을 실시간으로 분석하여 이상 징후를 탐지합니다</p>
                <div className="space-y-3">
                  {anomalyAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      onClick={() => setSelectedAlert(selectedAlert === alert.id ? null : alert.id)}
                      className={`rounded-lg border cursor-pointer transition-all ${
                        alert.type === 'critical' ? 'border-red-500/30 bg-red-500/5' :
                        alert.type === 'warning' ? 'border-yellow-500/30 bg-yellow-500/5' :
                        'border-blue-500/30 bg-blue-500/5'
                      } ${selectedAlert === alert.id ? 'ring-1 ring-white/20' : ''}`}
                    >
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            {alert.type === 'critical' ? <XCircle className="w-5 h-5 text-red-400 mt-0.5" /> :
                             alert.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" /> :
                             <CheckCircle className="w-5 h-5 text-blue-400 mt-0.5" />}
                            <div>
                              <p className="font-medium text-sm">{alert.msg}</p>
                              <p className="text-xs text-gray-500 mt-1 flex items-center gap-2">
                                <Clock className="w-3 h-3" /> {alert.time}
                              </p>
                            </div>
                          </div>
                          <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                            alert.score >= 90 ? 'bg-red-500/20 text-red-400' :
                            alert.score >= 75 ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-blue-500/20 text-blue-400'
                          }`}>
                            {alert.score}
                          </div>
                        </div>

                        <AnimatePresence>
                          {selectedAlert === alert.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-4 pt-4 border-t border-white/10">
                                <div className="flex items-center gap-2 mb-2">
                                  <Eye className="w-4 h-4 text-blue-400" />
                                  <span className="text-sm font-medium text-blue-400">XAI 분석 근거</span>
                                </div>
                                <p className="text-sm text-gray-400 leading-relaxed bg-white/5 rounded-lg p-3">
                                  {alert.xai}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'xai' && (
            <motion.div
              key="xai"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-400" />
                  Explainable AI - 의사결정 투명성
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  sLLM이 왜 이 거래를 이상으로 판단했는지 설명합니다. 모든 판단에 대해 근거와 신뢰도를 제공합니다.
                </p>

                {/* Feature Importance */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium mb-4 text-gray-300">주요 탐지 특성 (Feature Importance)</h4>
                    <div className="space-y-3">
                      {[
                        { feature: '거래 금액 편차', importance: 92, desc: '평균 대비 8.47배 초과' },
                        { feature: '접속 시간대 이상', importance: 87, desc: '새벽 3시대 해외 IP 접속' },
                        { feature: '디바이스 핑거프린트', importance: 78, desc: '신규 디바이스, OS 불일치' },
                        { feature: '거래 빈도 패턴', importance: 71, desc: '2시간 내 23건 마이크로 거래' },
                        { feature: '지역 이상 탐지', importance: 65, desc: '기존 거래 지역과 4,000km 차이' },
                        { feature: '계정 행동 변화', importance: 58, desc: '최근 비밀번호 미변경 + 신규 접속' },
                      ].map(({ feature, importance, desc }) => (
                        <div key={feature}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm text-gray-300">{feature}</span>
                            <span className="text-xs font-mono text-blue-400">{importance}%</span>
                          </div>
                          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-1">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                              style={{ width: `${importance}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-600">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-4 text-gray-300">AI 판단 프로세스</h4>
                    <div className="space-y-4">
                      {[
                        { step: 1, title: '데이터 수집', desc: '실시간 거래 데이터, 사용자 행동 이력, 디바이스 정보 수집', status: 'done' },
                        { step: 2, title: 'sLLM 패턴 분석', desc: '도메인 특화 소형 언어모델이 거래 컨텍스트를 이해하고 패턴 추출', status: 'done' },
                        { step: 3, title: 'RAG 기반 유사 사례 검색', desc: '과거 사기 사례 DB에서 유사 패턴 검색 및 매칭 (유사도: 92%)', status: 'done' },
                        { step: 4, title: '멀티팩터 리스크 스코어링', desc: '6개 특성 기반 가중평균 리스크 점수 산출 (97/100)', status: 'done' },
                        { step: 5, title: '설명 생성 및 알림', desc: '자연어로 판단 근거를 생성하고 운영자에게 즉시 알림', status: 'active' },
                      ].map(({ step, title, desc, status }) => (
                        <div key={step} className="flex gap-3">
                          <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold ${
                            status === 'done' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400 animate-pulse'
                          }`}>
                            {step}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{title}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Lock className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-medium text-blue-400">Federated Learning</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        모든 분석은 엣지 디바이스에서 수행됩니다. 원본 거래 데이터는 외부로 전송되지 않으며,
                        모델 업데이트만 연합학습으로 공유하여 프라이버시를 보호합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
