// Import Drizzle ORM functions for creating PostgreSQL tables and columns
import {
  pgTable,        // Creates a new table
  text,           // Text column (unlimited length)
  varchar,        // Variable character column (with length limit)
  timestamp,      // Date and time column
  jsonb,          // JSON data column (for complex data)
  index,          // Database index for faster queries
  integer,        // Whole number column
  boolean,        // True/false column
  decimal,        // Decimal number column (for precise numbers)
  serial,         // Auto-incrementing number column
} from "drizzle-orm/pg-core";
// For defining relationships between tables
import { relations } from "drizzle-orm";


// ============================================================================
// AUTHENTICATION TABLES 
// ============================================================================

// User storage table - stores information about registered users
export const users = pgTable("users", {
    id: varchar("id").primaryKey().notNull(), // Unique user ID of Fantasy Lines - using crytpo
    email:  varchar("email").unique(),
    firstName: varchar("first_name"),
    lastName: varchar("last_name"),
    tokenBalance: integer("token_balance").default(10000), // Mock tokens for betting (starts with 1000)
    passwordHash: varchar("password_hash", { length: 255 }), // Hashed password
    emailVerified: boolean("email_verified").default(false), // Email verification status
    createdAt: timestamp("created_at").defaultNow(), // When account was created
    updatedAt: timestamp("updated_at").defaultNow(), // When account was last updated
})

//automatically create a typescript type for a row returned from the table of users
export type User = typeof users.$inferSelect

//Infers the shape of data you’re allowed to insert into or update the users table.
export type UpsertUser = typeof users.$inferInsert

// ============================================================================
// FANTASY FOOTBALL LEAGUE TABLES
// ============================================================================


export const leagues = pgTable("leagues", {
  id: varchar("id").primaryKey().notNull(), // External league ID (e.g., from Sleeper)
  platform: varchar("platform").notNull(), // 'sleeper', 'espn', etc.
  name: varchar("name"),
  status: varchar("status"),
  total_rosters: varchar("total_rosters"), //number of teams in the league
  season: varchar("season"),
  sport: varchar("sport"),
  createdAt: timestamp("created_at").defaultNow(),
})

export type League = typeof leagues.$inferSelect

export type UpsertLeague = typeof leagues.$inferInsert

export const userLeagues = pgTable("user_leagues", {
  id: serial("id").primaryKey(), // internal incremented ID
  userId: varchar("user_id").references(() => users.id),
  leagueId: varchar("league_id").references(() => leagues.id)
})

export type UserLeague = typeof userLeagues.$inferSelect

export type UpsertUserLeague = typeof userLeagues.$inferInsert


// ============================================================================
// BET TABLES 
// ============================================================================

export const bets = pgTable("bets", {
  id: varchar("id").primaryKey().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  conclusionAt: timestamp("conclusion_at").defaultNow(),

})