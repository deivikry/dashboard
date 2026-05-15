import type { NextApiRequest, NextApiResponse } from "next";
import { getConnection } from "@/lib/snowflake";

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  try {
    await getConnection();
    res.status(200).json({ status: "ok", message: "Connected to Snowflake successfully" });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Connection failed",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
