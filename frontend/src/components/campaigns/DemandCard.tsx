import { Card } from "@/components/ui/Card";

export type Demand = {
  verdict: "STRONG" | "MODERATE" | "WEAK" | "INCONCLUSIVE";
  score: number | null;
  confidence: string;
  warning: string | null;
  sample: { views: number; minViews: number; responses: number; minResponses: number };
};

const VERDICTS = {
  STRONG: { title: "Strong demand", action: "Proceed to launch evaluation", color: "text-green-700" },
  MODERATE: { title: "Moderate demand", action: "Modify and retest", color: "text-amber-700" },
  WEAK: { title: "Weak demand", action: "Stop or rethink the idea", color: "text-red-700" },
  INCONCLUSIVE: { title: "Inconclusive", action: "Extend or rerun the test", color: "text-gray-700" },
};

export function DemandCard({ demand }: { demand: Demand }) {
  const v = VERDICTS[demand.verdict];
  const { sample } = demand;

  return (
    <Card className="mt-6">
      <p className="text-xs text-ink-soft">Demand decision</p>
      <div className="mt-1 flex items-baseline justify-between gap-3">
        <h2 className={`text-xl font-semibold ${v.color}`}>{v.title}</h2>
        {demand.score !== null && (
          <p className="text-2xl font-semibold tabular-nums">{demand.score}/100</p>
        )}
      </div>
      <p className="mt-2 text-sm font-medium">Next step: {v.action}</p>
      {demand.warning && <p className="mt-2 text-sm text-amber-700">{demand.warning}</p>}
      <p className="mt-3 text-xs text-ink-soft">
        Confidence: {demand.confidence}. Views {sample.views} (need {sample.minViews}), purchase
        intent responses {sample.responses} (need {sample.minResponses}).
      </p>
    </Card>
  );
}