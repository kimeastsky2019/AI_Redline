import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp, Brain, ArrowRight, Lock, Eye, Activity, Cpu, BarChart3, Leaf, DollarSign } from 'lucide-react';
import heroBg from '@/assets/hero-bg.png';
import financeCardBg from '@/assets/finance-card.png';
import energyCardBg from '@/assets/energy-card.png';

interface LandingPageProps {
  onSelectDomain: (domain: 'finance' | 'energy') => void;
}

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export const LandingPage = ({ onSelectDomain }: LandingPageProps) => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      {/* Hero Section */}
      <header className="relative">
        <div className="absolute inset-0 overflow-hidden z-0">
          <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-slate-50" />
        </div>

        <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">AI Sentinel<span className="text-blue-600"> sLLM</span></span>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-medium bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-slate-200">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Cyber Security Focused</span>
          </div>
        </nav>

        <div className="relative z-10 text-center px-8 pt-20 pb-16 max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-full px-5 py-2 mb-8 text-sm shadow-sm">
              <Lock className="w-4 h-4 text-blue-600" />
              <span className="text-slate-600 font-medium">Privacy-Preserving Edge AI with Federated Learning</span>
            </motion.div>

            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight tracking-tight text-slate-900">
              AI-Powered <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-600">sLLM</span>
              <br />
              with Cyber Security
            </motion.h1>

            <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed">
              Small Language Model 기반의 도메인 특화 AI 시스템.
              <br />
              사이버 보안과 프라이버시를 위한 <span className="font-semibold text-slate-900">Security-by-Design</span> 아키텍처.
            </motion.p>

            <motion.div variants={fadeIn} className="flex flex-wrap justify-center gap-3 text-sm font-semibold text-slate-500">
              {['Federated Learning', 'Edge Computing', 'Explainable AI', 'Zero Trust'].map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white border border-slate-200 rounded-lg shadow-sm">
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Domain Selection Cards */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-3 text-slate-900">Select Your Domain</h2>
          <p className="text-slate-500 text-lg">적용 분야를 선택하여 sLLM 기반 AI 시스템을 체험하세요</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Finance Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group cursor-pointer relative"
            onMouseEnter={() => setHoveredCard('finance')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onSelectDomain('finance')}
          >
            <div className={`relative h-full rounded-3xl border transition-all duration-500 overflow-hidden bg-white ${hoveredCard === 'finance'
                ? 'border-blue-200 shadow-2xl shadow-blue-500/10 scale-[1.02]'
                : 'border-slate-200 shadow-lg'
              }`}>
              {/* Card Background Image */}
              <div className="absolute inset-0 z-0">
                <img src={financeCardBg} alt="Finance" className="w-full h-full object-cover opacity-10 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/40" />
              </div>

              <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center shadow-inner">
                    <DollarSign className="w-8 h-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-slate-900">Finance</h3>
                    <p className="text-blue-600 font-medium">Financial Intelligence</p>
                  </div>
                </div>

                <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                  금융 거래 이상 탐지, 사기 방지, 리스크 분석을 위한 AI 시스템.
                  실시간 트랜잭션 모니터링과 설명 가능한 AI를 통해 투명한 의사결정을 지원합니다.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Shield, label: '이상 거래 탐지', desc: 'Anomaly Detection' },
                    { icon: Eye, label: '사기 방지', desc: 'Fraud Prevention' },
                    { icon: TrendingUp, label: '리스크 예측', desc: 'Risk Prediction' },
                    { icon: BarChart3, label: 'XAI 보고서', desc: 'Transparent AI' },
                  ].map(({ icon: Icon, label, desc }) => (
                    <div key={label} className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:shadow-md transition-all">
                      <Icon className="w-5 h-5 text-blue-600 mb-2" />
                      <div className="text-sm font-bold text-slate-900">{label}</div>
                      <div className="text-xs text-slate-500">{desc}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between text-blue-600 font-bold group-hover:text-blue-700 transition-colors">
                  <span>Finance Demo 시작하기</span>
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Energy Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group cursor-pointer relative"
            onMouseEnter={() => setHoveredCard('energy')}
            onMouseLeave={() => setHoveredCard(null)}
            onClick={() => onSelectDomain('energy')}
          >
            <div className={`relative h-full rounded-3xl border transition-all duration-500 overflow-hidden bg-white ${hoveredCard === 'energy'
                ? 'border-emerald-200 shadow-2xl shadow-emerald-500/10 scale-[1.02]'
                : 'border-slate-200 shadow-lg'
              }`}>
              {/* Card Background Image */}
              <div className="absolute inset-0 z-0">
                <img src={energyCardBg} alt="Energy" className="w-full h-full object-cover opacity-10 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/40" />
              </div>

              <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center shadow-inner">
                    <Zap className="w-8 h-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-slate-900">Energy</h3>
                    <p className="text-emerald-600 font-medium">Sustainable Energy AI</p>
                  </div>
                </div>

                <p className="text-slate-600 mb-8 leading-relaxed flex-grow">
                  NanoGrid-AI 기반 에너지 진단 자동화 시스템.
                  신재생에너지 공급 예측, 유지보수 할루시네이션 방지,
                  설명 가능한 AI로 에너지 효율성을 극대화합니다.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Activity, label: '공급 예측', desc: 'Precise Forecasting' },
                    { icon: Shield, label: '오류 방지', desc: 'Hallucination Guard' },
                    { icon: Cpu, label: 'Edge 제어', desc: 'Secure Computing' },
                    { icon: Leaf, label: '수요 예측', desc: 'Demand Analysis' },
                  ].map(({ icon: Icon, label, desc }) => (
                    <div key={label} className="flex flex-col p-3 rounded-xl bg-slate-50 border border-slate-100 group-hover:bg-white group-hover:shadow-md transition-all">
                      <Icon className="w-5 h-5 text-emerald-600 mb-2" />
                      <div className="text-sm font-bold text-slate-900">{label}</div>
                      <div className="text-xs text-slate-500">{desc}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between text-emerald-600 font-bold group-hover:text-emerald-700 transition-colors">
                  <span>Energy Demo 시작하기</span>
                  <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Architecture Overview (Body Logic) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="rounded-3xl border border-slate-200 bg-white shadow-xl p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500" />

            <motion.h3 variants={fadeIn} className="text-2xl md:text-3xl font-bold mb-10 text-center text-slate-900">
              Shared Architecture: <span className="text-blue-600">Security-by-Design</span>
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Lock, title: 'Federated Learning', desc: '데이터는 로컬에 보관하고 모델만 공유하여 완벽한 프라이버시 보호를 실현합니다.', color: 'text-blue-600', bg: 'bg-blue-50' },
                { icon: Cpu, title: 'Edge Computing', desc: '중앙 서버 의존 없이 실시간 저지연 추론으로 온프레미스 자율 제어를 수행합니다.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                { icon: Brain, title: 'sLLM-RAG', desc: '도메인 특화 소형 언어모델과 검색 증강 생성(RAG)을 결합하여 정확도를 높입니다.', color: 'text-purple-600', bg: 'bg-purple-50' },
                { icon: Eye, title: 'Explainable AI', desc: 'AI의 판단 근거를 투명하게 시각화하여 신뢰할 수 있는 의사결정을 지원합니다.', color: 'text-amber-600', bg: 'bg-amber-50' },
              ].map(({ icon: Icon, title, desc, color, bg }, index) => (
                <motion.div
                  key={title}
                  variants={fadeIn}
                  whileHover={{ y: -5 }}
                  className="text-center group"
                >
                  <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110 shadow-sm`}>
                    <Icon className={`w-8 h-8 ${color}`} />
                  </div>
                  <h4 className="font-bold text-lg mb-3 text-slate-900">{title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed px-2">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-10 text-sm text-slate-400 border-t border-slate-200 bg-slate-50">
        <p className="mb-2 font-medium text-slate-500">GnG International</p>
        <p>AI Sentinel sLLM Platform &middot; Security-by-Design Architecture</p>
      </footer>
    </div>
  );
};
