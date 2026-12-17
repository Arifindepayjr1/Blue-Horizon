import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

// COUNT(*) is a bigint, which pg returns as a string by default
pg.types.setTypeParser(pg.types.builtins.INT8, Number);

const pgPool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });

// Neon closes idle connections; without a handler that would crash the process
pgPool.on("error", (err) => console.error("Idle database connection error:", err.message));

// Keeps the mysql2 calling convention used by the models:
// "?" placeholders, and [rows] or [{ insertId, affectedRows }] as the result.
const pool = {
    query: async function (sql, params = []) {
        let n = 0;
        let text = sql.replace(/\?/g, () => `$${++n}`);
        if (/^\s*INSERT\b/i.test(text)) text += " RETURNING id";
        const result = await pgPool.query(text, params);
        if (result.command === "SELECT") return [result.rows];
        return [{ affectedRows: result.rowCount, insertId: result.rows[0]?.id }];
    },
};

export default pool;
