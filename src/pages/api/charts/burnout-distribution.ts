import type { NextApiRequest, NextApiResponse } from "next";
import { executeQuery } from "@/lib/snowflake";
import { BurnoutDistribution } from "@/types";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = `
      SELECT 
        BURNOUT_RISK_LEVEL,
        COUNT(*) AS COUNT,
        ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER(), 1) AS PERCENTAGE
      FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
      GROUP BY BURNOUT_RISK_LEVEL
      ORDER BY CASE BURNOUT_RISK_LEVEL 
        WHEN 'Low' THEN 1 WHEN 'Medium' THEN 2 WHEN 'High' THEN 3 END
    `;

    const rows = await executeQuery<BurnoutDistribution>(sql);
    res.status(200).json(rows);
  } catch (error) {
    console.error("Burnout distribution API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch burnout distribution",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}