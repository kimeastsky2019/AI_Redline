import { useState } from "react";
import { COLORS, sectors } from "@/data/dashboard-data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { OverviewTab } from "@/components/dashboard/overview/OverviewTab";
import { FlowTab } from "@/components/dashboard/flow/FlowTab";
import { RiskTab } from "@/components/dashboard/risk/RiskTab";
import { RMFTab } from "@/components/dashboard/rmf/RMFTab";
import { ArchitectureTab } from "@/components/dashboard/architecture/ArchitectureTab";
import { Zap, Leaf, Landmark, Shield } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
    smart: <Zap className="h-4 w-4" />,
    renew: <Leaf className="h-4 w-4" />,
    bank: <Landmark className="h-4 w-4" />,
    insur: <Shield className="h-4 w-4" />,
};

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("overview");
    const [activeSector, setActiveSector] = useState("smart");

    const tabs = [
        { id: "overview", label: "총괄 현황" },
        { id: "flow", label: "서비스 구축 플로우" },
        { id: "risk", label: "위험평가 연동" },
        { id: "rmf", label: "AI RMF 평가" },
        { id: "arch", label: "통합 아키텍처" },
    ];

    return (
        <div className="min-h-screen font-sans bg-slate-50/50">
            {/* Header */}
            <div
                className="text-white shadow-lg"
                style={{
                    background: `linear-gradient(135deg, ${COLORS.navyDark}, ${COLORS.navy})`,
                }}
            >
                <div className="mx-auto max-w-7xl px-6 py-6">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                        <div>
                            <div className="mb-2 text-xs font-bold tracking-widest text-orange-400">
                                AI GOVERNANCE v1.0
                            </div>
                            <h1 className="text-2xl font-bold leading-tight md:text-3xl">
                                AI 거버넌스 서비스 구축 데이터 플로우 대시보드
                            </h1>
                            <p className="mt-2 text-sm text-slate-300">
                                에너지 · 금융 분야 AI 서비스 구축 및 위험평가 연동 프로세스
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {sectors.map((s) => (
                                <button
                                    key={s.id}
                                    onClick={() => setActiveSector(s.id)}
                                    className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${activeSector === s.id
                                            ? "border-opacity-100 bg-white/10 text-white"
                                            : "border-white/20 text-slate-400 hover:bg-white/5 hover:text-white"
                                        }`}
                                    style={{
                                        borderColor: activeSector === s.id ? s.color : undefined,
                                        color: activeSector === s.id ? s.color : undefined,
                                    }}
                                >
                                    {iconMap[s.id]}
                                    {s.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="mt-8 flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
                        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                            <TabsList className="bg-white/10 p-1 text-slate-300 w-auto inline-flex">
                                {tabs.map((t) => (
                                    <TabsTrigger
                                        key={t.id}
                                        value={t.id}
                                        className="data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm px-4"
                                    >
                                        {t.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>
                        </Tabs>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-7xl px-6 py-8">
                {activeTab === "overview" && (
                    <OverviewTab activeSector={activeSector} setActiveSector={setActiveSector} />
                )}
                {activeTab === "flow" && <FlowTab activeSector={activeSector} />}
                {activeTab === "risk" && <RiskTab />}
                {activeTab === "rmf" && <RMFTab />}
                {activeTab === "arch" && (
                    <ArchitectureTab activeSector={activeSector} setActiveSector={setActiveSector} />
                )}
            </div>

            {/* Footer */}
            <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
                MAC AI거버넌스 컨설팅 | AI 서비스 구축 데이터 플로우 v1.0 | 2026.02.15
            </footer>
        </div>
    );
}
