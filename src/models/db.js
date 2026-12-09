import pg from 'pg';

const { Pool } = pg;

const connectionString = process.env.DB_URL || process.env.DATABASE_URL;
const isLocalDb =
  connectionString?.includes('localhost') ||
  connectionString?.includes('127.0.0.1');

const pool = new Pool({
  connectionString,
  ssl: isLocalDb ? false : { rejectUnauthorized: false },
});

let db = null;

if (
  process.env.NODE_ENV?.includes('dev') &&
  process.env.ENABLE_SQL_LOGGING === 'true'
) {
  db = {
    async query(text, params) {
      try {
        const res = await pool.query(text, params);
        console.log('Executed query:', { text, rows: res.rowCount });
        return res;
      } catch (error) {
        console.error('Error in query:', { text, error: error.message });
        throw error;
      }
    },
  };
} else {
  db = pool;
}

const testConnection = async () => {
  try {
    const result = await db.query('SELECT NOW() AS current_time');
    console.log('Database connection successful:', result.rows[0].current_time);
    return true;
  } catch (error) {
    console.error('Database connection error:', error.message);
    throw error;
  }
};

export { db, testConnection };
export default db;
