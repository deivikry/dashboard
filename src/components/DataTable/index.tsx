"use client";

import React, { useState, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  ColumnDef,
  SortingState,
} from "@tanstack/react-table";
import { ChevronDown, ChevronUp, ChevronsUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import clsx from "clsx";
import { Student } from "@/types";

interface DataTableProps {
  data: Student[];
  loading?: boolean;
  totalCount?: number;
  page?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;
  onSearchChange?: (search: string) => void;
  searchValue?: string;
}

export default function DataTable({
  data,
  loading,
  totalCount = 0,
  page = 1,
  pageSize = 25,
  onPageChange,
  onSearchChange,
  searchValue = "",
}: DataTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns = useMemo<ColumnDef<Student>[]>(
    () => [
      {
        accessorKey: "STUDENT_ID",
        header: "ID",
        cell: ({ getValue }) => getValue<number>(),
      },
      {
        accessorKey: "MAJOR_CATEGORY",
        header: "Carrera",
      },
      {
        accessorKey: "YEAR_OF_STUDY",
        header: "Año",
      },
      {
        accessorKey: "PRE_SEMESTER_GPA",
        header: "GPA Pre",
        cell: ({ getValue }) => getValue<number>().toFixed(2),
      },
      {
        accessorKey: "POST_SEMESTER_GPA",
        header: "GPA Post",
        cell: ({ getValue }) => getValue<number>().toFixed(2),
      },
      {
        accessorKey: "WEEKLY_GENAI_HOURS",
        header: "Horas GenAI",
        cell: ({ getValue }) => getValue<number>().toFixed(1),
      },
      {
        accessorKey: "PRIMARY_USE_CASE",
        header: "Caso de Uso",
      },
      {
        accessorKey: "PROMPT_ENGINEERING_SKILL",
        header: "Skill Prompt",
      },
      {
        accessorKey: "BURNOUT_RISK_LEVEL",
        header: "Burnout",
        cell: ({ getValue }) => {
          const value = getValue<string>();
          return (
            <span
              className={clsx(
                "px-2 py-1 rounded-full text-xs font-medium",
                value === "High" && "bg-red-100 text-red-700",
                value === "Medium" && "bg-yellow-100 text-yellow-700",
                value === "Low" && "bg-green-100 text-green-700"
              )}
            >
              {value}
            </span>
          );
        },
      },
    ],
    []
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    manualPagination: true,
    pageCount: Math.ceil(totalCount / pageSize),
  });

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Buscar estudiantes..."
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>
        <span className="text-sm text-gray-500">
          {totalCount.toLocaleString()} registros
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center gap-2">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === "asc" ? (
                        <ChevronUp size={14} />
                      ) : header.column.getIsSorted() === "desc" ? (
                        <ChevronDown size={14} />
                      ) : (
                        <ChevronsUpDown size={14} className="text-gray-300" />
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              [...Array(10)].map((_, i) => (
                <tr key={i}>
                  {columns.map((_, j) => (
                    <td key={j} className="px-4 py-3">
                      <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-gray-500">
                  No se encontraron estudiantes
                </td>
              </tr>
            ) : (
              table.getRowModel().rows.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className="px-4 py-3 text-sm text-gray-700">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          Página {page} de {totalPages || 1}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange?.(page - 1)}
            disabled={page <= 1}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => onPageChange?.(page + 1)}
            disabled={page >= totalPages}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}