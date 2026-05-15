declare module "snowflake-sdk" {
  export interface ConnectionOptions {
    account: string;
    username: string;
    password: string;
    role?: string;
    warehouse?: string;
    database?: string;
    schema?: string;
  }

  export interface Connection {
    connect(callback: (err: Error | null, conn?: Connection) => void): void;
    execute(options: {
      sqlText: string;
      complete: (err: Error | null, stmt: Statement, rows?: Record<string, unknown>[]) => void;
    }): void;
    isUp(): boolean;
    terminate(callback: () => void): void;
  }

  export interface Statement {
    getColumns(): Column[];
    getRows(): Record<string, unknown>[];
  }

  export interface Column {
    getName(): string;
    getType(): string;
  }

  export interface Snowflake {
    createConnection(options: ConnectionOptions): Connection;
  }

  const snowflake: Snowflake;
  export default snowflake;
}
