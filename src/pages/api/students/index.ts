import type { NextApiRequest, NextApiResponse } from "next";
import { executeQuery } from "@/lib/snowflake";
import { Student, StudentsResponse } from "@/types";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const page = Math.max(1, parseInt(String(req.query.page || "1")));
    const pageSize = Math.min(100, Math.max(10, parseInt(String(req.query.pageSize || "25"))));
    const offset = (page - 1) * pageSize;
    const search = String(req.query.search || "");
    const majorFilter = String(req.query.major || "");
    const yearFilter = String(req.query.year || "");

    let whereConditions: string[] = [];
    
    if (search) {
      whereConditions.push(`(
        CAST(STUDENT_ID AS VARCHAR) LIKE '%${search}%' OR 
        MAJOR_CATEGORY LIKE '%${search}%' OR 
        PRIMARY_USE_CASE LIKE '%${search}%'
      )`);
    }
    
    if (majorFilter) {
      whereConditions.push(`MAJOR_CATEGORY = '${majorFilter}'`);
    }
    
    if (yearFilter) {
      whereConditions.push(`YEAR_OF_STUDY = '${yearFilter}'`);
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(" AND ")}` : "";

    const countSql = `SELECT COUNT(*) AS TOTAL FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT ${whereClause}`;
    const dataSql = `
      SELECT * FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT 
      ${whereClause}
      ORDER BY STUDENT_ID
      LIMIT ${pageSize} OFFSET ${offset}
    `;

    const [countRows, dataRows] = await Promise.all([
      executeQuery<Record<string, unknown>>(countSql),
      executeQuery<Student>(dataSql),
    ]);

    const total = countRows[0]?.TOTAL || 0;

    const response: StudentsResponse = {
      data: dataRows,
      total: Number(total),
      page,
      pageSize,
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Students API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch students",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}