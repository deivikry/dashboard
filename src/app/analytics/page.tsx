"use client";

import { useEffect, useState, useCallback } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { GPABarChart, BurnoutDoughnutChart } from "@/components/Charts";
import { ErrorMessage } from "@/components/common";
import { GPABymajor, BurnoutDistribution } from "@/types";

export default function AnalyticsPage() {
  const [gpaData, setGpaData] = useState<GPABymajor[]>([]);
  const [burnoutData, setBurnoutData] = useState<BurnoutDistribution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [gpaRes, burnoutRes] = await Promise.all([
        fetch("/api/charts/gpa-by-major"),
        fetch("/api/charts/burnout-distribution"),
      ]);

      if (!gpaRes.ok || !burnoutRes.ok) {
        throw new Error("Failed to fetch analytics data");
      }

      const [gpaDataResult, burnoutDataResult] = await Promise.all([
        gpaRes.json(),
        burnoutRes.json(),
      ]);

      setGpaData(gpaDataResult);
      setBurnoutData(burnoutDataResult);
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
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-500">Análisis detallado del impacto de IA</p>
        </div>

        {error ? (
          <ErrorMessage message={error} onRetry={fetchData} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GPABarChart data={gpaData} loading={loading} />
            <BurnoutDoughnutChart data={burnoutData} loading={loading} />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}