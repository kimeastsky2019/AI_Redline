import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { riskItems, sectors, COLORS } from "@/data/dashboard-data";
import { cn } from "@/lib/utils";

export function RiskTab() {
    const [selectedRisk, setSelectedRisk] = useState<string | null>(null);

    return (
        <div className="space-y-6">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                    안전성평가서(별첨3-2) 위험항목 × 분야별 매핑
                </h2>
                <p className="text-sm text-slate-500">
                    각 위험 항목이 특정 산업 분야와 얼마나 밀접한 관련이 있는지 보여줍니다.
                </p>
            </div>

            <Card>
                <CardContent className="p-0 overflow-auto">
                    <table className="w-full border-collapse text-sm text-left">
                        <thead>
                            <tr className="bg-slate-900 text-white">
                                <th className="px-4 py-3 font-semibold w-24">위험항목</th>
                                <th className="px-4 py-3 font-semibold">위험 설명</th>
                                <th className="px-4 py-3 font-semibold w-24 text-center">분류</th>
                                {sectors.map((s) => (
                                    <th key={s.id} className="px-4 py-3 font-semibold w-24 text-center">
                                        {s.name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {riskItems.map((r, ri) => (
                                <tr
                                    key={r.id}
                                    className={cn(
                                        "cursor-pointer transition-colors border-b border-slate-100 last:border-0",
                                        selectedRisk === r.id ? "bg-blue-50" : "hover:bg-slate-50",
                                        ri % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                                    )}
                                    onClick={() => setSelectedRisk(selectedRisk === r.id ? null : r.id)}
                                >
                                    <td className="px-4 py-3 font-bold text-red-600">{r.id}</td>
                                    <td className="px-4 py-3 font-medium text-slate-700">{r.name}</td>
                                    <td className="px-4 py-3 text-center">
                                        <Badge
                                            variant="outline"
                                            className={cn(
                                                "font-normal",
                                                r.cat === "악용"
                                                    ? "text-red-600 border-red-200 bg-red-50"
                                                    : "text-amber-600 border-amber-200 bg-amber-50"
                                            )}
                                        >
                                            {r.cat}
                                        </Badge>
                                    </td>
                                    {["smart", "renew", "bank", "insur"].map((sid) => {
                                        const val = r[sid as keyof typeof r] as number;
                                        const sectorColor = sectors.find(s => s.id === sid)?.color;
                                        return (
                                            <td key={sid} className="px-4 py-3 text-center">
                                                <div className="flex justify-center">
                                                    <span
                                                        className={cn(
                                                            "inline-flex h-8 w-8 items-center justify-center rounded-full text-lg font-bold transition-all",
                                                        )}
                                                        style={{
                                                            backgroundColor: val === 3 ? `${sectorColor}20` : "transparent",
                                                            color: val === 3 ? sectorColor : "#e2e8f0",
                                                        }}
                                                    >
                                                        {val === 3 ? "●" : "○"}
                                                    </span>
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>

            <div className="rounded-md bg-red-50 p-3 text-xs font-semibold text-red-700 border border-red-200">
                ● 높은 관련성 | ○ 보통 관련성 | 위험 점수: (심각성×중대성)×(실현가능성×빈도)×(1/관리가능성)
            </div>
        </div>
    );
}
