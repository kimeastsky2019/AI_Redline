import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sectors, processSteps, rmfPrinciples, COLORS } from "@/data/dashboard-data";
import { Zap, Leaf, Landmark, Shield } from "lucide-react";

interface OverviewTabProps {
    activeSector: string;
    setActiveSector: (id: string) => void;
}

const iconMap: Record<string, React.ReactNode> = {
    smart: <Zap className="h-6 w-6" />,
    renew: <Leaf className="h-6 w-6" />,
    bank: <Landmark className="h-6 w-6" />,
    insur: <Shield className="h-6 w-6" />,
};

export function OverviewTab({ activeSector, setActiveSector }: OverviewTabProps) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {sectors.map((s) => (
                    <Card
                        key={s.id}
                        className={`cursor-pointer transition-transform hover:scale-105 ${activeSector === s.id ? "ring-2 ring-opacity-50" : ""
                            }`}
                        style={{
                            borderLeft: `4px solid ${s.color}`,
                            borderColor: activeSector === s.id ? s.color : undefined,
                        }}
                        onClick={() => setActiveSector(s.id)}
                    >
                        <CardContent className="p-4">
                            <div className="mb-2 text-2xl" style={{ color: s.color }}>
                                {iconMap[s.id]}
                            </div>
                            <div className="mb-1 text-lg font-bold text-slate-800 dark:text-slate-100">
                                {s.name}
                            </div>
                            <div className="mb-3 text-xs text-slate-500">{s.sub}</div>
                            <div className="flex flex-wrap gap-1">
                                <Badge style={{ backgroundColor: `${s.color}20`, color: s.color }}>
                                    {processSteps[s.id as keyof typeof processSteps].reduce(
                                        (a, p) => a + p.steps.length,
                                        0
                                    )}
                                    단계
                                </Badge>
                                <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">
                                    R-01~R-18
                                </Badge>
                                <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">
                                    RMF 32문항
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                {[
                    { label: "관리 분야", value: "4개", color: COLORS.navy },
                    { label: "위험 항목", value: "R-01~R-18", color: COLORS.red },
                    { label: "RMF 문항", value: "32문항", color: COLORS.amber },
                    { label: "평가 만점", value: "100점", color: COLORS.teal },
                    { label: "SLA 총 기간", value: "60~90일", color: COLORS.green },
                ].map((stat, i) => (
                    <Card key={i} className="text-center">
                        <CardContent className="p-4">
                            <div className="text-2xl font-extrabold" style={{ color: stat.color }}>
                                {stat.value}
                            </div>
                            <div className="mt-1 text-xs text-slate-500">{stat.label}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* RMF Principles */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="mb-4 text-sm font-bold text-slate-800">
                        AI RMF 4원칙 평가 체계 (100점 만점)
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {rmfPrinciples.map((p) => (
                            <div
                                key={p.name}
                                className="rounded-lg border p-4 shadow-sm"
                                style={{
                                    borderTop: `3px solid ${p.color}`,
                                    backgroundColor: `${p.color}05`,
                                    borderColor: `${p.color}30`,
                                }}
                            >
                                <div className="text-sm font-bold" style={{ color: p.color }}>
                                    {p.name} 원칙
                                </div>
                                <div className="my-2 text-xl font-extrabold text-slate-800">
                                    {p.items}문항 <span className="text-sm font-normal">({p.score}점)</span>
                                </div>
                                <div className="text-xs text-slate-500">{p.desc}</div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Risk Score Formula */}
            <Card>
                <CardContent className="p-6">
                    <h3 className="mb-3 text-sm font-bold text-slate-800">위험 점수 산출 공식</h3>
                    <div className="rounded-lg bg-red-50 py-4 text-center ring-1 ring-red-100">
                        <div className="font-mono text-sm font-bold text-red-600">
                            (심각성 x 중대성) x (실현가능성 x 빈도) x (1/관리가능성)
                        </div>
                        <div className="mt-4 flex flex-wrap justify-center gap-4">
                            {[
                                { grade: "허용불가", range: "≥75점", color: COLORS.red },
                                { grade: "고위험", range: "50~74점", color: COLORS.orange },
                                { grade: "중위험", range: "25~49점", color: COLORS.amber },
                                { grade: "저위험", range: "0~24점", color: COLORS.green },
                            ].map((g) => (
                                <span
                                    key={g.grade}
                                    className="rounded px-2.5 py-1 text-xs font-semibold"
                                    style={{
                                        backgroundColor: `${g.color}15`,
                                        color: g.color,
                                    }}
                                >
                                    {g.grade}: {g.range}
                                </span>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
