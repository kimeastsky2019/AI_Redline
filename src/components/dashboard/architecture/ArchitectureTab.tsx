import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sectors, COLORS } from "@/data/dashboard-data";
import { Zap, Leaf, Landmark, Shield } from "lucide-react";

interface ArchitectureTabProps {
    activeSector: string;
    setActiveSector: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
    smart: <Zap className="h-4 w-4" />,
    renew: <Leaf className="h-4 w-4" />,
    bank: <Landmark className="h-4 w-4" />,
    insur: <Shield className="h-4 w-4" />,
};

export function ArchitectureTab({ activeSector, setActiveSector }: ArchitectureTabProps) {
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-slate-900">AI 거버넌스 시스템 통합 아키텍처</h2>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Service Layer */}
                <Card className="border-t-4" style={{ borderTopColor: COLORS.navy }}>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base text-slate-700">서비스 계층</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {sectors.map((s) => (
                            <div
                                key={s.id}
                                className={`group flex cursor-pointer flex-col rounded-md border p-3 transition-colors hover:bg-slate-50 ${activeSector === s.id ? "bg-slate-50 ring-1 ring-slate-200" : "bg-white"
                                    }`}
                                style={{
                                    borderLeft: `4px solid ${s.color}`,
                                    borderColor: activeSector === s.id ? s.color : undefined,
                                }}
                                onClick={() => setActiveSector(s.id)}
                            >
                                <div className="mb-1 flex items-center gap-2 font-bold text-slate-800">
                                    <span style={{ color: s.color }}>{iconMap[s.id]}</span>
                                    {s.name}
                                </div>
                                <div className="text-xs text-slate-500">{s.sub}</div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Governance Layer */}
                <Card className="border-t-4 lg:col-span-1.5" style={{ borderTopColor: COLORS.orange }}>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base text-slate-700">거버넌스 계층</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="rounded-md border border-orange-200 bg-orange-50/50 p-4">
                            <div className="mb-1 text-sm font-bold text-orange-700">ITSM (서비스관리)</div>
                            <div className="text-xs text-slate-500">
                                요청서 → BA → IT담당 → PMO → 보안 → 수행 → 종료
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-md border border-red-200 bg-red-50/50 p-3 decoration-red-500" style={{ borderTopWidth: 3, borderTopColor: COLORS.red }}>
                                <div className="mb-1 text-xs font-bold text-red-700">안전성평가서</div>
                                <div className="text-[10px] text-slate-500">R-01~R-18</div>
                            </div>
                            <div className="rounded-md border border-amber-200 bg-amber-50/50 p-3" style={{ borderTopWidth: 3, borderTopColor: COLORS.amber }}>
                                <div className="mb-1 text-xs font-bold text-amber-700">위험등급평가서</div>
                                <div className="text-[10px] text-slate-500">AI RMF 32문항</div>
                            </div>
                        </div>

                        <div className="rounded-md border border-blue-200 bg-blue-50/50 p-4">
                            <div className="mb-2 text-sm font-bold text-blue-700">위험관리시스템</div>
                            <div className="flex gap-2">
                                {["계획수립", "등급별검증", "이행/승인"].map((s) => (
                                    <Badge key={s} className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-none shadow-none">
                                        {s}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Decision Layer */}
                <Card className="border-t-4" style={{ borderTopColor: COLORS.green }}>
                    <CardHeader className="pb-3">
                        <CardTitle className="text-base text-slate-700">의사결정 계층</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {[
                            { label: "AI거버넌스 위원회 보고", desc: "위험등급 최종 판정", color: COLORS.orange },
                            { label: "AI 서비스 운영 승인", desc: "허가/조건부/보류", color: COLORS.green },
                            { label: "연간 재평가", desc: "성능·드리프트 감지", color: COLORS.teal },
                            { label: "종료 기준 관리", desc: "위험초과 시 중단", color: COLORS.red },
                        ].map((d, i) => (
                            <div
                                key={i}
                                className="rounded-md border p-3 border-l-4"
                                style={{
                                    borderLeftColor: d.color,
                                    backgroundColor: `${d.color}08`,
                                    borderColor: `${d.color}30`,
                                }}
                            >
                                <div className="mb-0.5 text-xs font-bold text-slate-800">{d.label}</div>
                                <div className="text-[10px] text-slate-500">{d.desc}</div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Data Infrastructure */}
            <Card className="mt-6">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base text-slate-700">데이터 인프라스트럭처 계층</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                        {[
                            { name: "에너지 데이터", desc: "AMI/SCADA/CBS/기상DB", color: COLORS.green },
                            { name: "금융/보험 데이터", desc: "CBS/계약DB/클레임DB", color: COLORS.blue },
                            { name: "AI 모델/학습", desc: "ML/DL 파이프라인·MLOps", color: COLORS.teal },
                            { name: "업무 시스템", desc: "EMS/PMS/CBS/UW시스템", color: COLORS.amber },
                            { name: "모니터링", desc: "AI성능대시보드·드리프트", color: COLORS.red },
                        ].map((inf) => (
                            <div
                                key={inf.name}
                                className="rounded-lg border p-3 text-center transition-all hover:shadow-md"
                                style={{
                                    borderColor: `${inf.color}40`,
                                    borderTopWidth: 3,
                                    borderTopColor: inf.color,
                                }}
                            >
                                <div className="mb-1 text-xs font-bold text-slate-800">{inf.name}</div>
                                <div className="text-[10px] text-slate-500">{inf.desc}</div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
