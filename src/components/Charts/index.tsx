"use client";

import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";
import { Bar, Doughnut, Line, Scatter } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

interface GPABarChartProps {
  data?: Array<{
    MAJOR_CATEGORY: string;
    AVG_PRE_GPA: number;
    AVG_POST_GPA: number;
    AVG_GPA_DELTA: number;
    STUDENT_COUNT: number;
  }>;
  loading?: boolean;
}

export function GPABarChart({ data, loading }: GPABarChartProps) {
  if (loading) {
    return <div className="h-full flex items-center justify-center text-gray-400">Cargando...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-400">Sin datos disponibles</div>;
  }

  const chartData = {
    labels: data.map((d) => d.MAJOR_CATEGORY),
    datasets: [
      {
        label: "GPA Pre-Semestre",
        data: data.map((d) => d.AVG_PRE_GPA),
        backgroundColor: "rgba(59, 130, 246, 0.7)",
        borderRadius: 4,
      },
      {
        label: "GPA Post-Semestre",
        data: data.map((d) => d.AVG_POST_GPA),
        backgroundColor: "rgba(16, 185, 129, 0.7)",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const },
      title: { display: true, text: "GPA Promedio por Carrera" },
    },
    scales: {
      y: { min: 0, max: 4, title: { display: true, text: "GPA" } },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-80">
      <Bar data={chartData} options={options} />
    </div>
  );
}

interface BurnoutDoughnutChartProps {
  data?: Array<{
    BURNOUT_RISK_LEVEL: string;
    COUNT: number;
    PERCENTAGE: number;
  }>;
  loading?: boolean;
}

export function BurnoutDoughnutChart({ data, loading }: BurnoutDoughnutChartProps) {
  if (loading) {
    return <div className="h-full flex items-center justify-center text-gray-400">Cargando...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-400">Sin datos disponibles</div>;
  }

  const colors: Record<string, string> = {
    Low: "rgba(34, 197, 94, 0.8)",
    Medium: "rgba(234, 179, 8, 0.8)",
    High: "rgba(239, 68, 68, 0.8)",
  };

  const chartData = {
    labels: data.map((d) => d.BURNOUT_RISK_LEVEL),
    datasets: [
      {
        data: data.map((d) => d.COUNT),
        backgroundColor: data.map((d) => colors[d.BURNOUT_RISK_LEVEL] || "rgba(156, 163, 175, 0.8)"),
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "right" as const },
      title: { display: true, text: "Distribución de Riesgo de Burnout" },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-80">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}

interface GenAIHoursBarChartProps {
  data?: Array<{
    BUCKET: string;
    COUNT: number;
  }>;
  loading?: boolean;
}

export function GenAIHoursBarChart({ data, loading }: GenAIHoursBarChartProps) {
  if (loading) {
    return <div className="h-full flex items-center justify-center text-gray-400">Cargando...</div>;
  }

  if (!data || data.length === 0) {
    return <div className="h-full flex items-center justify-center text-gray-400">Sin datos disponibles</div>;
  }

  const chartData = {
    labels: data.map((d) => d.BUCKET),
    datasets: [
      {
        label: "Número de Estudiantes",
        data: data.map((d) => d.COUNT),
        backgroundColor: "rgba(139, 92, 246, 0.7)",
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Distribución de Horas Semanales de GenAI" },
    },
    scales: {
      y: { title: { display: true, text: "Estudiantes" } },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 h-80">
      <Bar data={chartData} options={options} />
    </div>
  );
}

export { ChartJS, Bar, Doughnut, Line, Scatter };