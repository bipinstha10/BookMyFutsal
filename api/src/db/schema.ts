import { sql } from "drizzle-orm";
import {
  timestamp,
  integer,
  serial,
  pgTable,
  varchar,
  time,
  date,
  uniqueIndex,
  pgEnum,
} from "drizzle-orm/pg-core";

export const futsalsTable = pgTable("futsals", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  location: varchar({ length: 255 }).notNull(),
  imageURL: varchar({ length: 500 }).notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

// Hourly time slots (same for all futsals)
export const timeSlotsTable = pgTable("time_slots", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  startTime: time("start_time").notNull(),
  endTime: time("end_time").notNull(),
});

export const userRoleEnum = pgEnum("user_role", ["user", "admin"]);

export const usersTable = pgTable("users", {
  id: serial().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 25 }),
  email: varchar({ length: 255 }).notNull().unique(),
  password: varchar({ length: 255 }).notNull(),
  refreshToken: varchar({ length: 255 }),
  role: userRoleEnum().notNull().default("user"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Bookings made by signed-in users
export const bookingsTable = pgTable(
  "bookings",
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    futsalId: integer("futsal_id")
      .notNull()
      .references(() => futsalsTable.id, { onDelete: "cascade" }),
    timeSlotId: integer("time_slot_id")
      .notNull()
      .references(() => timeSlotsTable.id),
    // Empty for bookings made before accounts were linked, or if the user is deleted
    userId: integer("user_id").references(() => usersTable.id, {
      onDelete: "set null",
    }),
    bookingDate: date("booking_date").notNull(),
    customerName: varchar("customer_name", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 50 }),
    status: varchar("status", { length: 50 }).default("booked"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  // Only one active booking per futsal, slot and day (cancelled ones are kept)
  (table) => [
    uniqueIndex("bookings_active_slot_unique")
      .on(table.futsalId, table.timeSlotId, table.bookingDate)
      .where(sql`${table.status} = 'booked'`),
  ]
);
