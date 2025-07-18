import dotenv from 'dotenv';
dotenv.config()

// Import Neon’s serverless-compatible connection pool
import { Pool } from '@neondatabase/serverless';

// Import Drizzle's ORM adapter for Neon serverless
import { drizzle } from 'drizzle-orm/neon-serverless';

console.log('DB in db.ts:', process.env.DATABASE_URL);

// Create a connection pool using the database URL from your .env file
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL
});

// Create a Drizzle ORM instance using the Neon pool
// You’ll use `db` to run queries
export const db = drizzle({ client: pool });