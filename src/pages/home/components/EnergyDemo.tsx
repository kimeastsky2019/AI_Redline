import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Zap, Sun, Wind, Battery, Thermometer, Activity, Brain,
  Eye, Shield, AlertTriangle, CheckCircle, Clock, Cpu, Leaf, Users,
  TrendingUp, CloudRain, BarChart3, Lock, XCircle, Wrench
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, ComposedChart, ReferenceLine
} from 'recharts';

interface EnergyDemoProps {
  onBack: () => void;
}

// === Mock Data based on NanoGrid-AI project ===

const renewableForecastData = [
  { hour: '06:00', actual: 0.2, predicted: 0.3, lower: 0.1, upper: 0.5 },
  { hour: '07:00', actual: 1.8, predicted: 2.0, lower: 1.2, upper: 2.8 },
  { hour: '08:00', actual: 4.5, predicted: 4.2, lower: 3.0, upper: 5.4 },
  { hour: '09:00', actual: 7.8, predicted: 8.1, lower: 6.5, upper: 9.7 },
  { hour: '10:00', actual: 11.2, predicted: 10.5, lower: 8.8, upper: 12.2 },
  { hour: '11:00', actual: 13.5, predicted: 14.0, lower: 11.5, upper: 16.5 },
  { hour: '12:00', actual: 14.8, predicted: 15.2, lower: 12.8, upper: 17.6 },
  { hour: '13:00', actual: 14.2, predicted: 14.8, lower: 12.0, upper: 17.6 },
  { hour: '14:00', actual: 12.5, predicted: 13.0, lower: 10.5, upper: 15.5 },
  { hour: '15:00', actual: 9.8, predicted: 10.2, lower: 8.0, upper: 12.4 },
  { hour: '16:00', actual: 6.2, predicted: 6.5, lower: 4.8, upper: 8.2 },
  { hour: '17:00', actual: 3.1, predicted: 3.5, lower: 2.2, upper: 4.8 },
  { hour: '18:00', actual: 0.8, predicted: 1.0, lower: 0.3, upper: 1.7 },
];

const behaviorEnergyData = [
  { time: '00:00', hvac: 1.2, lighting: 0.1, appliances: 0.3, ev: 0.0, occupancy: 5 },
  { time: '03:00', hvac: 1.0, lighting: 0.0, appliances: 0.2, ev: 3.5, occupancy: 5 },
  { time: '06:00', hvac: 2.5, lighting: 0.8, appliances: 1.5, ev: 0.0, occupancy: 80 },
  { time: '09:00', hvac: 4.2, lighting: 1.2, appliances: 2.8, ev: 0.0, occupancy: 95 },
  { time: '12:00', hvac: 5.8, lighting: 0.5, appliances: 3.2, ev: 0.0, occupancy: 60 },
  { time: '15:00', hvac: 5.2, lighting: 0.8, appliances: 2.5, ev: 7.2, occupancy: 90 },
  { time: '18:00', hvac: 4.5, lighting: 1.5, appliances: 3.8, ev: 5.0, occupancy: 70 },
  { time: '21:00', hvac: 2.8, lighting: 1.0, appliances: 2.0, ev: 2.0, occupancy: 30 },
];

const maintenancePredictions = [
  {
    id: 1, equipment: 'HVAC 압축기 #A-03', risk: 87, nextService: '3일 후',
    status: 'critical',
    prediction: '베어링 마모로 인한 진동 증가 패턴 감지. 과거 유사 패턴에서 7일 내 고장 확률 87%.',
    xai: 'SHAP 분석: 진동 주파수 증가(기여도 42%), 전류 불균형(28%), 운전 시간 초과(18%), 외기 온도 상관(12%). 유사 장비 3대의 고장 이력과 패턴 매칭됨.',
    hallucination_check: { passed: true, confidence: 0.91, source_count: 47, verified: '센서 데이터 47건, 유지보수 이력 12건 기반 검증 완료' }
  },
  {
    id: 2, equipment: '태양광 인버터 #PV-12', risk: 64, nextService: '14일 후',
    status: 'warning',
    prediction: '출력 효율 3.2% 감소 추세. 먼지 적층 또는 셀 열화 가능성.',
    xai: 'SHAP 분석: 일사량 대비 발전 효율 편차(기여도 55%), 온도 계수 변화(25%), 운영 기간(20%). 계절적 요인 보정 적용됨.',
    hallucination_check: { passed: true, confidence: 0.84, source_count: 23, verified: '발전량 데이터 23일분, 기상 데이터 교차 검증 완료' }
  },
  {
    id: 3, equipment: '배터리 ESS #B-01', risk: 35, nextService: '45일 후',
    status: 'normal',
    prediction: 'SoH(State of Health) 94.2%. 정상 범위 내 열화 진행.',
    xai: 'SHAP 분석: 충방전 사이클 수(기여도 40%), 온도 이력(30%), DoD 패턴(20%), 셀 밸런싱 편차(10%).',
    hallucination_check: { passed: true, confidence: 0.96, source_count: 365, verified: 'BMS 데이터 365일분, 제조사 스펙 기반 검증 완료' }
  },
  {
    id: 4, equipment: '풍력 발전기 #WT-02', risk: 52, nextService: '28일 후',
    status: 'warning',
    prediction: '기어박스 오일 온도 상승 추세 감지. 윤활유 교체 권장.',
    xai: 'SHAP 분석: 오일 온도 추세(기여도 48%), 진동 스펙트럼 변화(32%), 풍속 대비 출력 편차(20%).',
    hallucination_check: { passed: false, confidence: 0.62, source_count: 8, verified: '⚠️ 센서 데이터 8건으로 검증 불충분. 현장 점검 권장.' }
  },
];

const energySourceMix = [
  { name: '태양광', value: 42, color: '#f59e0b' },
  { name: '풍력', value: 18, color: '#06b6d4' },
  { name: '배터리', value: 15, color: '#8b5cf6' },
  { name: '계통 전력', value: 25, color: '#6b7280' },
];

const forecastErrorData = [
  { method: 'NanoGrid-AI\nsLLM-RAG', mae: 3.2, rmse: 4.1 },
  { method: '기존 LSTM\n단독 모델', mae: 7.8, rmse: 10.2 },
  { method: 'Persistence\n방법', mae: 12.5, rmse: 15.8 },
  { method: '기상청\n공식 예보', mae: 9.1, rmse: 12.3 },
];

export const EnergyDemo = ({ onBack }: EnergyDemoProps) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'forecast' | 'maintenance' | 'xai'>('overview');
  const [selectedMaintenance, setSelectedMaintenance] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-emerald-950/20 to-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg">AI sLLM Energy</h1>
                <p className="text-xs text-emerald-400">NanoGrid-AI · Cyber Security Focus</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Edge AI 실행 중
            </span>
            <span className="text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
              Dhaka Pilot Site
            </span>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <div className="flex gap-1 bg-white/5 rounded-xl p-1 w-fit">
          {[
            { key: 'overview', label: 'Overview', icon: BarChart3 },
            { key: 'forecast', label: '공급 예측', icon: Sun },
            { key: 'maintenance', label: '유지보수 예측', icon: Wrench },
            { key: 'xai', label: 'Explainable AI', icon: Eye },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key as typeof activeTab)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === key
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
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

          {/* === OVERVIEW TAB === */}
          {activeTab === 'overview' && (
            <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: '금일 발전량', value: '142.8 kWh', change: '+18.3%', icon: Sun, color: 'text-yellow-400' },
                  { label: '에너지 효율 점수', value: '87.3/100', change: '+2.1', icon: TrendingUp, color: 'text-emerald-400' },
                  { label: '예측 오차 (MAE)', value: '3.2%', change: '-1.8%', icon: Activity, color: 'text-blue-400' },
                  { label: 'CO₂ 감축량', value: '156.7 t', change: '+23.5%', icon: Leaf, color: 'text-green-400' },
                ].map(({ label, value, change, icon: Icon, color }) => (
                  <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <div className="flex items-center justify-between mb-3">
                      <Icon className={`w-5 h-5 ${color}`} />
                      <span className="text-xs text-green-400">{change}</span>
                    </div>
                    <div className="text-2xl font-bold mb-1">{value}</div>
                    <div className="text-xs text-gray-500">{label}</div>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-3 gap-6">
                {/* Behavior-Energy Correlation */}
                <div className="col-span-2 rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-1 flex items-center gap-2">
                    <Users className="w-4 h-4 text-emerald-400" />
                    사용자 행동 기반 에너지 소비 패턴
                  </h3>
                  <p className="text-xs text-gray-500 mb-4">재실 패턴과 에너지 소비의 상관관계를 AI가 학습하여 예측합니다</p>
                  <ResponsiveContainer width="100%" height={250}>
                    <ComposedChart data={behaviorEnergyData}>
                      <defs>
                        <linearGradient id="hvacGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
                      <YAxis yAxisId="left" stroke="#6b7280" fontSize={12} label={{ value: 'kW', angle: -90, position: 'insideLeft', style: { fill: '#6b7280' } }} />
                      <YAxis yAxisId="right" orientation="right" stroke="#6b7280" fontSize={12} label={{ value: '재실률 %', angle: 90, position: 'insideRight', style: { fill: '#6b7280' } }} />
                      <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                      <Area yAxisId="left" type="monotone" dataKey="hvac" stroke="#ef4444" fill="url(#hvacGrad)" name="HVAC" />
                      <Bar yAxisId="left" dataKey="appliances" fill="#3b82f6" opacity={0.7} name="가전기기" />
                      <Bar yAxisId="left" dataKey="ev" fill="#8b5cf6" opacity={0.7} name="EV 충전" />
                      <Line yAxisId="right" type="monotone" dataKey="occupancy" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: '#10b981' }} name="재실률" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>

                {/* Energy Source Mix */}
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    에너지 소스 믹스
                  </h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={energySourceMix} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                        {energySourceMix.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2 mt-2">
                    {energySourceMix.map(({ name, value, color }) => (
                      <div key={name} className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                          <span className="text-gray-400">{name}</span>
                        </div>
                        <span className="font-medium">{value}%</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                    <div className="text-xs text-emerald-400 font-medium mb-1">자급률</div>
                    <div className="text-xl font-bold">75%</div>
                    <p className="text-xs text-gray-500 mt-1">신재생에너지 + ESS 기반</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* === FORECAST TAB === */}
          {activeTab === 'forecast' && (
            <motion.div key="forecast" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-1 flex items-center gap-2">
                  <Sun className="w-5 h-5 text-yellow-400" />
                  신재생에너지 공급 예측 (Weather-Fused Forecasting)
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  sLLM-RAG가 기상 데이터, 과거 발전 이력, 계절 패턴을 융합하여 예측합니다. 불확실성 구간(Confidence Interval)을 함께 제공합니다.
                </p>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={renewableForecastData}>
                    <defs>
                      <linearGradient id="confidenceGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="hour" stroke="#6b7280" fontSize={12} />
                    <YAxis stroke="#6b7280" fontSize={12} label={{ value: 'kW', angle: -90, position: 'insideLeft', style: { fill: '#6b7280' } }} />
                    <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="upper" stroke="none" fill="url(#confidenceGrad)" name="신뢰 구간 상한" />
                    <Area type="monotone" dataKey="lower" stroke="none" fill="transparent" name="신뢰 구간 하한" />
                    <Line type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={2} dot={false} name="AI 예측값" />
                    <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} name="실측값" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              {/* Forecast Accuracy Comparison */}
              <div className="grid grid-cols-2 gap-6">
                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-blue-400" />
                    예측 오차 비교 (MAE / RMSE %)
                  </h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={forecastErrorData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis type="number" stroke="#6b7280" fontSize={12} />
                      <YAxis type="category" dataKey="method" stroke="#6b7280" fontSize={10} width={80} />
                      <Tooltip contentStyle={{ background: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                      <Bar dataKey="mae" fill="#10b981" name="MAE %" radius={[0, 4, 4, 0]} />
                      <Bar dataKey="rmse" fill="#3b82f6" name="RMSE %" radius={[0, 4, 4, 0]} opacity={0.6} />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-gray-500 mt-2">NanoGrid-AI sLLM-RAG: MAE 3.2% (기존 LSTM 대비 59% 오차 감소)</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <CloudRain className="w-4 h-4 text-cyan-400" />
                    예측 영향 요인 (기상 융합)
                  </h3>
                  <div className="space-y-3">
                    {[
                      { factor: '일사량 (GHI)', impact: 89, desc: '태양광 발전의 핵심 변수' },
                      { factor: '구름양 (Cloud Cover)', impact: 76, desc: '급격한 변동의 주요 원인' },
                      { factor: '외기 온도', impact: 62, desc: '패널 효율과 역상관 관계' },
                      { factor: '풍속', impact: 45, desc: '패널 냉각 및 풍력 발전 영향' },
                      { factor: '습도', impact: 28, desc: '패널 표면 오염도와 관련' },
                      { factor: '과거 발전 패턴', impact: 82, desc: '계절/시간대별 발전 이력' },
                    ].map(({ factor, impact, desc }) => (
                      <div key={factor}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-300">{factor}</span>
                          <span className="text-xs font-mono text-emerald-400">{impact}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden mb-0.5">
                          <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${impact}%` }} />
                        </div>
                        <p className="text-xs text-gray-600">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* === MAINTENANCE TAB === */}
          {activeTab === 'maintenance' && (
            <motion.div key="maintenance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-1">예측 유지보수 (Predictive Maintenance)</h3>
                <p className="text-sm text-gray-500 mb-2">
                  sLLM이 설비 데이터를 분석하여 고장을 사전 예측합니다.
                </p>
                <div className="flex items-center gap-4 mb-6 p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                  <Shield className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <p className="text-xs text-gray-400">
                    <span className="text-amber-400 font-medium">할루시네이션 방지:</span> 모든 예측은 실제 센서 데이터와 교차 검증됩니다.
                    데이터 소스가 부족하거나 신뢰도가 낮은 경우 명시적으로 경고하여 잘못된 유지보수 결정을 방지합니다.
                  </p>
                </div>

                <div className="space-y-3">
                  {maintenancePredictions.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedMaintenance(selectedMaintenance === item.id ? null : item.id)}
                      className={`rounded-lg border cursor-pointer transition-all ${
                        item.status === 'critical' ? 'border-red-500/30 bg-red-500/5' :
                        item.status === 'warning' ? 'border-yellow-500/30 bg-yellow-500/5' :
                        'border-emerald-500/30 bg-emerald-500/5'
                      } ${selectedMaintenance === item.id ? 'ring-1 ring-white/20' : ''}`}
                    >
                      <div className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3">
                            {item.status === 'critical' ? <XCircle className="w-5 h-5 text-red-400 mt-0.5" /> :
                             item.status === 'warning' ? <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5" /> :
                             <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />}
                            <div>
                              <p className="font-medium text-sm">{item.equipment}</p>
                              <p className="text-xs text-gray-400 mt-1">{item.prediction}</p>
                              <p className="text-xs text-gray-600 mt-1 flex items-center gap-2">
                                <Clock className="w-3 h-3" /> 다음 정비: {item.nextService}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className={`text-sm font-bold px-3 py-1 rounded-full ${
                              item.risk >= 80 ? 'bg-red-500/20 text-red-400' :
                              item.risk >= 50 ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-emerald-500/20 text-emerald-400'
                            }`}>
                              위험도 {item.risk}%
                            </div>
                          </div>
                        </div>

                        <AnimatePresence>
                          {selectedMaintenance === item.id && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                              <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                                {/* XAI Explanation */}
                                <div>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Eye className="w-4 h-4 text-emerald-400" />
                                    <span className="text-sm font-medium text-emerald-400">XAI 분석 근거</span>
                                  </div>
                                  <p className="text-sm text-gray-400 leading-relaxed bg-white/5 rounded-lg p-3">{item.xai}</p>
                                </div>

                                {/* Hallucination Check */}
                                <div className={`p-3 rounded-lg border ${
                                  item.hallucination_check.passed
                                    ? 'bg-emerald-500/5 border-emerald-500/20'
                                    : 'bg-red-500/5 border-red-500/20'
                                }`}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <Shield className={`w-4 h-4 ${item.hallucination_check.passed ? 'text-emerald-400' : 'text-red-400'}`} />
                                    <span className={`text-xs font-medium ${item.hallucination_check.passed ? 'text-emerald-400' : 'text-red-400'}`}>
                                      할루시네이션 검증: {item.hallucination_check.passed ? 'PASSED' : 'WARNING'}
                                    </span>
                                    <span className="text-xs text-gray-600 ml-auto">
                                      신뢰도: {(item.hallucination_check.confidence * 100).toFixed(0)}% · 소스: {item.hallucination_check.source_count}건
                                    </span>
                                  </div>
                                  <p className="text-xs text-gray-500">{item.hallucination_check.verified}</p>
                                </div>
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

          {/* === XAI TAB === */}
          {activeTab === 'xai' && (
            <motion.div key="xai" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
              <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-emerald-400" />
                  Explainable AI - 에너지 진단의 투명성
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  NanoGrid-AI의 모든 의사결정은 설명 가능합니다.
                  사용자의 행동 예측부터 에너지 공급 예측, 유지보수 권고까지 근거를 투명하게 제시합니다.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {/* Left: Decision Pipeline */}
                  <div>
                    <h4 className="text-sm font-medium mb-4 text-gray-300">AI 의사결정 파이프라인</h4>
                    <div className="space-y-4">
                      {[
                        { step: 1, title: 'IoT 데이터 수집', desc: '온도, 습도, 전력, 재실, 장비 상태 센서 데이터를 Edge Gateway에서 실시간 수집', icon: Activity, color: 'emerald' },
                        { step: 2, title: '행동 패턴 분석', desc: '사용자의 재실 패턴, 가전 사용, 선호 온도 등을 sLLM이 컨텍스트와 함께 이해', icon: Users, color: 'blue' },
                        { step: 3, title: '기상 융합 예측', desc: '기상 데이터 + 과거 발전 이력을 RAG로 검색하여 Weather-Fused 공급 예측 수행', icon: CloudRain, color: 'cyan' },
                        { step: 4, title: '다목적 최적화', desc: '비용, 탄소, 쾌적성, 그리드 안정성을 동시에 고려한 Multi-agent 최적 제어', icon: Brain, color: 'purple' },
                        { step: 5, title: '설명 생성 및 추천', desc: 'sLLM Energy Concierge가 자연어로 에너지 절약 방안과 판단 근거를 설명', icon: Eye, color: 'yellow' },
                      ].map(({ step, title, desc, icon: Icon, color }) => (
                        <div key={step} className="flex gap-3">
                          <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center bg-${color}-500/10`}>
                            <Icon className={`w-5 h-5 text-${color}-400`} />
                          </div>
                          <div>
                            <div className="text-sm font-medium flex items-center gap-2">
                              <span className="text-xs text-gray-600 font-mono">Step {step}</span>
                              {title}
                            </div>
                            <div className="text-xs text-gray-500 mt-0.5">{desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Hallucination Prevention & Security */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium mb-4 text-gray-300">할루시네이션 방지 메커니즘</h4>

                    <div className="p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
                      <h5 className="text-sm font-medium text-amber-400 mb-2 flex items-center gap-2">
                        <Shield className="w-4 h-4" />
                        3단계 검증 프로세스
                      </h5>
                      <div className="space-y-3">
                        {[
                          { level: 'L1: Source Grounding', desc: '모든 예측/추천은 실제 센서 데이터와 RAG 검색 결과에 근거. 근거 없는 생성 차단.', metric: '데이터 소스 최소 10건 요구' },
                          { level: 'L2: Cross-Validation', desc: '예측 결과를 다른 모델(LSTM, 통계 모델)과 교차 검증. 편차 임계값 초과 시 경고.', metric: '교차 검증 일치율 ≥ 80%' },
                          { level: 'L3: Confidence Scoring', desc: '각 예측에 신뢰도 점수 부여. 낮은 신뢰도는 "현장 확인 필요"로 명시.', metric: '신뢰도 ≥ 0.7 이상만 자동 적용' },
                        ].map(({ level, desc, metric }) => (
                          <div key={level} className="bg-white/5 rounded-lg p-3">
                            <div className="text-xs font-medium text-amber-300 mb-1">{level}</div>
                            <p className="text-xs text-gray-400 mb-1">{desc}</p>
                            <p className="text-xs text-gray-600 font-mono">{metric}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Lock className="w-4 h-4 text-emerald-400" />
                        <span className="text-sm font-medium text-emerald-400">Security-by-Design</span>
                      </div>
                      <div className="space-y-2">
                        {[
                          { tech: 'Federated Learning', desc: '사용자 행동 데이터는 건물 내 Edge에서만 학습. 원본 데이터 외부 미전송.' },
                          { tech: 'Edge Computing', desc: '제어 로직은 온프레미스에서 실행. 네트워크 중단 시에도 자율 운영.' },
                          { tech: 'Blockchain', desc: 'P2P 에너지 거래 및 탄소 크레딧 기록의 무결성 보장.' },
                        ].map(({ tech, desc }) => (
                          <div key={tech} className="text-xs">
                            <span className="text-emerald-300 font-medium">{tech}:</span>{' '}
                            <span className="text-gray-400">{desc}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <div className="flex items-center gap-2 mb-2">
                        <Cpu className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-medium text-blue-400">sLLM Energy Concierge</span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        복잡한 대시보드 대신 자연어 대화로 에너지 상태를 파악합니다.
                        "오늘 전기요금이 왜 높았나요?", "내일 태양광 발전량은?",
                        "탄소 발자국을 줄이려면 어떻게 해야 하나요?" 등의
                        질문에 개인화된 답변과 실행 가능한 조치를 제공합니다.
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
