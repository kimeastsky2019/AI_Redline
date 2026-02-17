import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { rmfPrinciples, COLORS } from "@/data/dashboard-data";

export function RMFTab() {
    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">
                    위험등급평가서(별첨4) AI RMF 4원칙 평가 체계
                </h2>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {rmfPrinciples.map((p) => (
                        <Card key={p.name} className="overflow-hidden" style={{ borderTop: `4px solid ${p.color}` }}>
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-6">
                                    <div>
                                        <h3 className="text-lg font-bold mb-1" style={{ color: p.color }}>
                                            {p.name} 원칙
                                        </h3>
                                        <p className="text-sm text-slate-500">{p.desc}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-extrabold" style={{ color: p.color }}>
                                            {p.score}
                                        </div>
                                        <div className="text-xs font-medium text-slate-400">{p.items}문항</div>
                                    </div>
                                </div>
                                <div className="relative h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                                    <div
                                        className="absolute left-0 top-0 h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${p.score}%`, backgroundColor: p.color }}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Evaluation Process */}
            <Card>
                <CardContent className="p-8">
                    <h3 className="mb-6 text-lg font-bold text-slate-900">위험등급 평가 프로세스</h3>
                    <div className="relative flex flex-col md:flex-row justify-between gap-4">
                        {/* Connecting Line (Desktop) */}
                        <div className="absolute top-4 left-0 w-full h-0.5 bg-slate-200 hidden md:block -z-10 translate-y-4" />

                        {["평가세트 선정", "AI 위험 식별", "위험등급 산출", "완화조치 수립", "검토 승인"].map((step, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center text-center group">
                                <div
                                    className="w-full max-w-[140px] py-2.5 rounded-lg shadow-sm font-bold text-white text-sm mb-3 relative z-10 transition-transform group-hover:-translate-y-1"
                                    style={{
                                        backgroundColor: [COLORS.navy, COLORS.red, COLORS.amber, COLORS.green, COLORS.teal][i],
                                    }}
                                >
                                    {i + 1}. {step}
                                </div>
                                <div className="text-xs text-slate-500 px-2 leading-relaxed">
                                    {["업종별 Playset\n선택", "32문항 전수\nYes/No 판정", "4원칙별 점수\n100점 환산", "등급별\n조치방안 수립", "거버넌스위원회\n최종 승인"][i]
                                        .split("\n")
                                        .map((l, li) => (
                                            <div key={li}>{l}</div>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Grade levels */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { grade: "허용불가", range: "≥75점", color: COLORS.red, action: "즉시 서비스 중단" },
                    { grade: "고위험", range: "50~74점", color: COLORS.orange, action: "1개월 내 완화조치" },
                    { grade: "중위험", range: "25~49점", color: COLORS.amber, action: "3개월 내 완화조치" },
                    { grade: "저위험", range: "0~24점", color: COLORS.green, action: "모니터링 지속" },
                ].map((g) => (
                    <Card key={g.grade} className="text-center" style={{ borderTop: `4px solid ${g.color}` }}>
                        <CardContent className="p-6">
                            <div className="text-lg font-bold" style={{ color: g.color }}>
                                {g.grade}
                            </div>
                            <div className="my-2 text-2xl font-extrabold text-slate-800">{g.range}</div>
                            <Badge variant="outline" style={{ borderColor: `${g.color}40`, color: COLORS.gray }}>
                                {g.action}
                            </Badge>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
