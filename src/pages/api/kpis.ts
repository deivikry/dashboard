import type { NextApiRequest, NextApiResponse } from "next";
import { executeQuery } from "@/lib/snowflake";
import { KPISummary } from "@/types";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = `
      SELECT 
        COUNT(*) AS TOTAL_STUDENTS,
        ROUND(AVG(POST_SEMESTER_GPA - PRE_SEMESTER_GPA), 3) AS AVG_GPA_DELTA,
        ROUND(AVG(WEEKLY_GENAI_HOURS), 2) AS AVG_GENAI_HOURS,
        ROUND(SUM(CASE WHEN BURNOUT_RISK_LEVEL = 'High' THEN 1 ELSE 0 END) * 100.0 / NULLIF(COUNT(*), 0), 1) AS BURNOUT_HIGH_PCT,
        ROUND(AVG(SKILL_RETENTION_SCORE), 1) AS AVG_SKILL_RETENTION,
        (SELECT PRIMARY_USE_CASE 
         FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT 
         GROUP BY PRIMARY_USE_CASE 
         ORDER BY COUNT(*) DESC LIMIT 1) AS TOP_USE_CASE
      FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
    `;

    const rows = await executeQuery<Record<string, unknown>>(sql);
    
    if (rows.length === 0) {
      return res.status(404).json({ error: "No data found" });
    }

    const row = rows[0];
    const kpis: KPISummary = {
      totalStudents: Number(row.TOTAL_STUDENTS) || 0,
      avgGPADelta: Number(row.AVG_GPA_DELTA) || 0,
      avgGenAIHours: Number(row.AVG_GENAI_HOURS) || 0,
      burnoutHighPercent: Number(row.BURNOUT_HIGH_PCT) || 0,
      avgSkillRetention: Number(row.AVG_SKILL_RETENTION) || 0,
      topUseCase: String(row.TOP_USE_CASE) || "N/A",
    };

    res.status(200).json(kpis);
  } catch (error) {
    console.error("KPIs API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch KPIs",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}