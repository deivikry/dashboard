"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import KPICards from "@/components/KPICards";
import { GPABarChart, BurnoutDoughnutChart, GenAIHoursBarChart } from "@/components/Charts";
import { ErrorMessage } from "@/components/common";
import { KPISummary, GPABymajor, BurnoutDistribution, GenAIHoursDistribution } from "@/types";

export default function DashboardPage() {
  const [kpis, setKpis] = useState<KPISummary | null>(null);
  const [gpaData, setGpaData] = useState<GPABymajor[]>([]);
  const [burnoutData, setBurnoutData] = useState<BurnoutDistribution[]>([]);
  const [genaiHoursData, setGenaiHoursData] = useState<GenAIHoursDistribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [kpisRes, gpaRes, burnoutRes, genaiRes] = await Promise.all([
        fetch("/api/kpis"),
        fetch("/api/charts/gpa-by-major"),
        fetch("/api/charts/burnout-distribution"),
        fetch("/api/charts/genai-hours-distribution"),
      ]);

      if (!kpisRes.ok || !gpaRes.ok || !burnoutRes.ok || !genaiRes.ok) {
        throw new Error("Failed to fetch data from API");
      }

      const [kpisData, gpaDataResult, burnoutDataResult, genaiDataResult] = await Promise.all([
        kpisRes.json(),
        gpaRes.json(),
        burnoutRes.json(),
        genaiRes.json(),
      ]);

      setKpis(kpisData);
      setGpaData(gpaDataResult);
      setBurnoutData(burnoutDataResult);
      setGenaiHoursData(genaiDataResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500">Resumen del impacto de IA en estudiantes</p>
        </div>

        {error ? (
          <ErrorMessage message={error} onRetry={fetchData} />
        ) : (
          <>
            <KPICards data={kpis || undefined} loading={loading} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GPABarChart data={gpaData} loading={loading} />
              <BurnoutDoughnutChart data={burnoutData} loading={loading} />
            </div>

            <GenAIHoursBarChart data={genaiHoursData} loading={loading} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}