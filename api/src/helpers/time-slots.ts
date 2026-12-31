import { sql } from "drizzle-orm";
import { timeSlotsTable } from "../db/schema";

// Slot times are local to the venues, whatever timezone the server runs in
const VENUE_TIMEZONE = "Asia/Kathmandu";

// True once the slot has started on the given date (YYYY-MM-DD)
export const hasSlotStarted = (date: string) =>
  sql<boolean>`(${date}::date + ${timeSlotsTable.startTime}) at time zone ${VENUE_TIMEZONE} <= now()`;
