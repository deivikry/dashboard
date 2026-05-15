/* eslint-disable @typescript-eslint/no-explicit-any */
import { Connection, Statement } from "@/types/snowflake-sdk";

declare var snowflake: {
  createConnection: (options: {
    account: string;
    username: string;
    password: string;
    role?: string;
    warehouse?: string;
    database?: string;
    schema?: string;
  }) => Connection;
};

let connection: Connection | null = null;

function createConnection(): Connection {
  if (!process.env.SNOWFLAKE_ACCOUNT || !process.env.SNOWFLAKE_USERNAME || !process.env.SNOWFLAKE_PASSWORD) {
    throw new Error("Missing Snowflake configuration environment variables");
  }

  const conn = snowflake.createConnection({
    account: process.env.SNOWFLAKE_ACCOUNT,
    username: process.env.SNOWFLAKE_USERNAME,
    password: process.env.SNOWFLAKE_PASSWORD,
    role: process.env.SNOWFLAKE_ROLE || "ACCOUNTADMIN",
    warehouse: process.env.SNOWFLAKE_WAREHOUSE || "COMPUTE_WH",
    database: process.env.SNOWFLAKE_DATABASE || "STUDENT_DASHBOARD",
    schema: process.env.SNOWFLAKE_SCHEMA || "RAW",
  });

  return conn;
}

export function getConnection(): Promise<Connection> {
  return new Promise((resolve, reject) => {
    if (connection && connection.isUp()) {
      resolve(connection);
      return;
    }

    const conn = createConnection();

    conn.connect((err: Error | null, conn: Connection | undefined) => {
      if (err) {
        console.error("Failed to connect to Snowflake:", err);
        reject(err);
        return;
      }
      if (conn) {
        connection = conn;
        resolve(conn);
      } else {
        reject(new Error("Connection failed"));
      }
    });
  });
}

export async function executeQuery<T = Record<string, unknown>>(sqlText: string): Promise<T[]> {
  const conn = await getConnection();

  return new Promise((resolve, reject) => {
    conn.execute({
      sqlText,
      complete: (err: Error | null, stmt: Statement, rows?: Record<string, unknown>[]) => {
        if (err) {
          console.error("Query execution failed:", err);
          reject(err);
          return;
        }
        resolve((rows || []) as T[]);
      },
    });
  });
}

export async function executeStatement(sqlText: string): Promise<Statement> {
  const conn = await getConnection();

  return new Promise((resolve, reject) => {
    conn.execute({
      sqlText,
      complete: (err: Error | null, stmt: Statement) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(stmt);
      },
    });
  });
}

export async function closeConnection(): Promise<void> {
  if (connection) {
    return new Promise((resolve) => {
      connection!.terminate(() => {
        connection = null;
        resolve();
      });
    });
  }
}