"use client";

import { useEffect, useState, useCallback } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import DataTable from "@/components/DataTable";
import { ErrorMessage } from "@/components/common";
import { Student, StudentsResponse } from "@/types";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(25);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
        search,
      });

      const response = await fetch(`/api/students?${params}`);

      if (!response.ok) {
        throw new Error("Failed to fetch students");
      }

      const data: StudentsResponse = await response.json();
      setStudents(data.data);
      setTotal(data.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, search]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchStudents();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [fetchStudents]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estudiantes</h1>
          <p className="text-gray-500">Explorar datos de estudiantes</p>
        </div>

        {error ? (
          <ErrorMessage message={error} onRetry={fetchStudents} />
        ) : (
          <DataTable
            data={students}
            loading={loading}
            totalCount={total}
            page={page}
            pageSize={pageSize}
            onPageChange={setPage}
            onSearchChange={setSearch}
            searchValue={search}
          />
        )}
      </div>
    </DashboardLayout>
  );
}