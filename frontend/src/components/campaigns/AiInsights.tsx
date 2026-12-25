"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { api } from "@/lib/api";

type Insights = { summary: string; positives: string[]; complaints: string[]; nextStep: string };

export function AiInsights({ campaignId }: { campaignId: string }) {
  const [data, setData] = useState<Insights | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      setData(await api.post<Insights>(`/campaigns/${campaignId}/insights`, {}));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not generate insights.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-semibold">AI insights</h2>
        <Button type="button" onClick={generate} loading={loading} className="text-black">
          Generate AI insights
        </Button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
      {data && (
        <div className="mt-4 space-y-4 text-sm">
          <p>{data.summary}</p>
          {([["Positives", data.positives], ["Complaints", data.complaints]] as const).map(
            ([title, items]) => (
              <div key={title}>
                <h3 className="font-semibold">{title}</h3>
                {items.length === 0 && <p className="text-ink-soft">None found.</p>}
                <ul className="list-disc pl-5">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )
          )}
          <p><span className="font-semibold">Next step:</span> {data.nextStep}</p>
          <p className="text-xs text-ink-soft">AI-generated from your feedback. Check it against the comments.</p>
        </div>
      )}
    </Card>
  );
}