import type { NextApiRequest, NextApiResponse } from "next";
import { executeQuery } from "@/lib/snowflake";
import { GenAIHoursDistribution } from "@/types";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = `
      SELECT 
        CASE 
          WHEN WEEKLY_GENAI_HOURS < 5 THEN '0-5 hrs'
          WHEN WEEKLY_GENAI_HOURS < 10 THEN '5-10 hrs'
          WHEN WEEKLY_GENAI_HOURS < 15 THEN '10-15 hrs'
          WHEN WEEKLY_GENAI_HOURS < 20 THEN '15-20 hrs'
          ELSE '20+ hrs'
        END AS BUCKET,
        COUNT(*) AS COUNT
      FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
      GROUP BY BUCKET
      ORDER BY 
        CASE BUCKET
          WHEN '0-5 hrs' THEN 1
          WHEN '5-10 hrs' THEN 2
          WHEN '10-15 hrs' THEN 3
          WHEN '15-20 hrs' THEN 4
          WHEN '20+ hrs' THEN 5
        END
    `;

    const rows = await executeQuery<GenAIHoursDistribution>(sql);
    res.status(200).json(rows);
  } catch (error) {
    console.error("GenAI hours distribution API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch GenAI hours distribution",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}