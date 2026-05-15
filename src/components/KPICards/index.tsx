"use client";

import React from "react";
import { Users, TrendingUp, Clock, AlertTriangle, Brain, Zap } from "lucide-react";
import clsx from "clsx";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

const variantStyles = {
  default: "bg-blue-50 text-blue-600",
  success: "bg-green-50 text-green-600",
  warning: "bg-yellow-50 text-yellow-600",
  danger: "bg-red-50 text-red-600",
};

const variantValueStyles = {
  default: "text-blue-600",
  success: "text-green-600",
  warning: "text-yellow-600",
  danger: "text-red-600",
};

function KPICard({ title, value, subtitle, icon, trend, trendValue, variant = "default" }: KPICardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className={clsx("text-3xl font-bold mt-2", variantValueStyles[variant])}>
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
          )}
          {trend && trendValue && (
            <div className="flex items-center mt-2">
              <span className={clsx(
                "text-sm font-medium",
                trend === "up" ? "text-green-600" : trend === "down" ? "text-red-600" : "text-gray-500"
              )}>
                {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {trendValue}
              </span>
            </div>
          )}
        </div>
        <div className={clsx("p-3 rounded-lg", variantStyles[variant])}>
          {icon}
        </div>
      </div>
    </div>
  );
}

interface KPICardsProps {
  data?: {
    totalStudents: number;
    avgGPADelta: number;
    avgGenAIHours: number;
    burnoutHighPercent: number;
    avgSkillRetention: number;
    topUseCase: string;
  };
  loading?: boolean;
}

export default function KPICards({ data, loading }: KPICardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          </div>
        ))}
      </div>
    );
  }

  const kpis = [
    {
      title: "Total Estudiantes",
      value: data?.totalStudents?.toLocaleString() ?? "—",
      subtitle: "Registrados en el sistema",
      icon: <Users size={24} />,
      variant: "default" as const,
    },
    {
      title: "Delta GPA Promedio",
      value: data?.avgGPADelta != null ? (data.avgGPADelta >= 0 ? `+${data.avgGPADelta}` : data.avgGPADelta.toString()) : "—",
      subtitle: "Cambio post vs pre semestre",
      icon: <TrendingUp size={24} />,
      variant: data?.avgGPADelta != null && data.avgGPADelta >= 0 ? ("success" as const) : ("danger" as const),
      trend: data?.avgGPADelta != null ? (data.avgGPADelta >= 0 ? ("up" as const) : ("down" as const)) : undefined,
      trendValue: data?.avgGPADelta != null ? `${Math.abs(data.avgGPADelta)} pts` : undefined,
    },
    {
      title: "Horas GenAI/Semana",
      value: data?.avgGenAIHours != null ? data.avgGenAIHours.toFixed(1) : "—",
      subtitle: "Uso promedio de IA generativa",
      icon: <Clock size={24} />,
      variant: "default" as const,
    },
    {
      title: "Riesgo Burnout Alto",
      value: data?.burnoutHighPercent != null ? `${data.burnoutHighPercent}%` : "—",
      subtitle: "Porcentaje con riesgo alto",
      icon: <AlertTriangle size={24} />,
      variant: data?.burnoutHighPercent != null && data.burnoutHighPercent > 30 ? ("danger" as const) : ("warning" as const),
    },
    {
      title: "Retención de Skills",
      value: data?.avgSkillRetention != null ? `${data.avgSkillRetention}%` : "—",
      subtitle: "Score promedio de retención",
      icon: <Brain size={24} />,
      variant: data?.avgSkillRetention != null && data.avgSkillRetention >= 70 ? ("success" as const) : ("warning" as const),
    },
    {
      title: "Top Use Case",
      value: data?.topUseCase ?? "—",
      subtitle: "Caso de uso más común",
      icon: <Zap size={24} />,
      variant: "default" as const,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {kpis.map((kpi, index) => (
        <KPICard key={index} {...kpi} />
      ))}
    </div>
  );
}