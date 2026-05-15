import type { NextApiRequest, NextApiResponse } from "next";
import { executeQuery } from "@/lib/snowflake";
import { GPABymajor } from "@/types";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const sql = `
      SELECT 
        MAJOR_CATEGORY,
        ROUND(AVG(PRE_SEMESTER_GPA), 2) AS AVG_PRE_GPA,
        ROUND(AVG(POST_SEMESTER_GPA), 2) AS AVG_POST_GPA,
        ROUND(AVG(POST_SEMESTER_GPA - PRE_SEMESTER_GPA), 3) AS AVG_GPA_DELTA,
        COUNT(*) AS STUDENT_COUNT
      FROM STUDENT_DASHBOARD.RAW.STUDENT_AI_IMPACT
      GROUP BY MAJOR_CATEGORY
      ORDER BY MAJOR_CATEGORY
    `;

    const rows = await executeQuery<GPABymajor>(sql);
    res.status(200).json(rows);
  } catch (error) {
    console.error("GPA by major API error:", error);
    res.status(500).json({ 
      error: "Failed to fetch GPA by major data",
      message: error instanceof Error ? error.message : "Unknown error"
    });
  }
}