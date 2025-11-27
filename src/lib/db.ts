import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

// Create Neon serverless client for raw SQL queries
// This matches your existing SQL migration approach
const sql = neon(process.env.DATABASE_URL);

export { sql };
