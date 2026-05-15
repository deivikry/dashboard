import snowflake from "snowflake-sdk";

let connection: ReturnType<typeof snowflake.createConnection> | null = null;

function createConnection() {
  if (!process.env.SNOWFLAKE_ACCOUNT || !process.env.SNOWFLAKE_USERNAME || !process.env.SNOWFLAKE_PASSWORD) {
    throw new Error("Missing Snowflake configuration environment variables");
  }

  return snowflake.createConnection({
    account: process.env.SNOWFLAKE_ACCOUNT,
    username: process.env.SNOWFLAKE_USERNAME,
    password: process.env.SNOWFLAKE_PASSWORD,
    role: process.env.SNOWFLAKE_ROLE || "ACCOUNTADMIN",
    warehouse: process.env.SNOWFLAKE_WAREHOUSE || "COMPUTE_WH",
    database: process.env.SNOWFLAKE_DATABASE || "STUDENT_DASHBOARD",
    schema: process.env.SNOWFLAKE_SCHEMA || "RAW",
  });
}

export function getConnection() {
  return new Promise<ReturnType<typeof snowflake.createConnection>>((resolve, reject) => {
    if (connection && connection.isUp()) {
      resolve(connection);
      return;
    }

    const conn = createConnection();

    conn.connect((err: Error | null, conn) => {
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
      complete: (err: Error | null, _stmt, rows) => {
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
