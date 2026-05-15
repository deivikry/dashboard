"use client";

import DashboardLayout from "@/components/DashboardLayout";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>
          <p className="text-gray-500">Configuración del dashboard</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-4">Variables de Entorno</h2>
          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">SNOWFLAKE_ACCOUNT</span>
              <span className="text-gray-900">FBFHRIC-VJ37978</span>
            </div>
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">SNOWFLAKE_DATABASE</span>
              <span className="text-gray-900">STUDENT_DASHBOARD</span>
            </div>
            <div className="flex justify-between p-2 bg-gray-50 rounded">
              <span className="text-gray-600">SNOWFLAKE_SCHEMA</span>
              <span className="text-gray-900">RAW</span>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Las credenciales reales se almacenan en las variables de entorno de Vercel.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}