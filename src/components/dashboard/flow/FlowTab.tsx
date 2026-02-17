import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { sectors, processSteps, phaseColors, COLORS } from "@/data/dashboard-data";
import { Zap, Leaf, Landmark, Shield, ArrowRight } from "lucide-react";

interface FlowTabProps {
    activeSector: string;
}

const iconMap: Record<string, React.ReactNode> = {
    smart: <Zap className="h-6 w-6" />,
    renew: <Leaf className="h-6 w-6" />,
    bank: <Landmark className="h-6 w-6" />,
    insur: <Shield className="h-6 w-6" />,
};

export function FlowTab({ activeSector }: FlowTabProps) {
    const currentSector = sectors.find((s) => s.id === activeSector);
    const currentProcess = processSteps[activeSector as keyof typeof processSteps];

    if (!currentSector || !currentProcess) return null;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-slate-100 text-slate-700">
                    {iconMap[activeSector]}
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                    {currentSector.name} AI 서비스 구축 플로우
                </h2>
                <Badge style={{ backgroundColor: currentSector.color, color: "#fff" }}>
                    {currentSector.sub}
                </Badge>
            </div>

            <div className="space-y-6">
                {currentProcess.map((phase, pi) => (
                    <Card
                        key={pi}
                        className="overflow-hidden"
                        style={{ borderLeft: `4px solid ${phaseColors[phase.phase as keyof typeof phaseColors]}` }}
                    >
                        <CardContent className="p-6">
                            <div className="mb-6 flex items-center gap-3">
                                <span
                                    className="rounded px-3 py-1 text-sm font-bold text-white shadow-sm"
                                    style={{ backgroundColor: phaseColors[phase.phase as keyof typeof phaseColors] }}
                                >
                                    {phase.phase}
                                </span>
                                <span className="text-sm font-medium text-slate-500">
                                    {phase.steps.length}개 단계
                                </span>
                            </div>

                            <div className="flex gap-4 overflow-x-auto pb-4">
                                {phase.steps.map((step, si) => (
                                    <div key={si} className="relative flex-none" style={{ width: "220px" }}>
                                        <div
                                            className="h-full rounded-lg border bg-white p-4 shadow-sm"
                                            style={{
                                                borderColor: `${phaseColors[phase.phase as keyof typeof phaseColors]}40`,
                                                borderTopWidth: 4,
                                                borderTopColor: phaseColors[phase.phase as keyof typeof phaseColors],
                                            }}
                                        >
                                            <div className="mb-3 text-sm font-bold text-slate-800 line-clamp-2">
                                                {step.name}
                                            </div>
                                            <div className="space-y-2 text-xs">
                                                <div className="flex flex-col">
                                                    <span className="text-slate-400">입력</span>
                                                    <span className="font-medium text-slate-700">{step.input}</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-slate-400">출력</span>
                                                    <span className="font-medium" style={{ color: currentSector.color }}>
                                                        {step.output}
                                                    </span>
                                                </div>
                                                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
                                                    <Badge variant="secondary" className="text-xs bg-slate-100">{step.owner}</Badge>
                                                    <span className="text-xs font-semibold text-amber-600">{step.sla}</span>
                                                </div>
                                            </div>
                                        </div>
                                        {si < phase.steps.length - 1 && (
                                            <div className="absolute top-1/2 -right-6 -translate-y-1/2 text-slate-300 z-10">
                                                <ArrowRight className="h-5 w-5" />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
