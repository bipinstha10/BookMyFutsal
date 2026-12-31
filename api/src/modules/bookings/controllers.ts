import { eq, and, desc, asc } from "drizzle-orm";

import {
  bookingsTable,
  futsalsTable,
  timeSlotsTable,
  usersTable,
} from "../../db/schema";
import { db } from "../../db";
import { hasSlotStarted } from "../../helpers/time-slots";
import type { FastifyReply, FastifyRequest } from "fastify";

export const createBookingHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const futsalId = Number(id);
  const user = request.user as typeof usersTable.$inferSelect;

  const { timeSlotId, bookingDate, customerName, phone } = request.body as {
    timeSlotId: number;
    bookingDate: string;
    customerName: string;
    phone?: string;
  };

  const [slot] = await db
    .select({ hasStarted: hasSlotStarted(bookingDate) })
    .from(timeSlotsTable)
    .where(eq(timeSlotsTable.id, timeSlotId));

  if (!slot) {
    return reply.code(404).send({
      status: 404,
      message: "Time slot not found",
    });
  }

  if (slot.hasStarted) {
    return reply.code(400).send({
      status: 400,
      message: "This slot has already started",
    });
  }

  // Check existing booking
  const existing = await db
    .select()
    .from(bookingsTable)
    .where(
      and(
        eq(bookingsTable.futsalId, futsalId),
        eq(bookingsTable.timeSlotId, timeSlotId),
        eq(bookingsTable.bookingDate, bookingDate),
        eq(bookingsTable.status, "booked")
      )
    );

  if (existing.length > 0) {
    return reply.code(409).send({
      status: 409,
      message: "This slot is already booked",
    });
  }

  // Insert booking
  const booking = await db
    .insert(bookingsTable)
    .values({
      futsalId,
      timeSlotId,
      userId: user.id,
      bookingDate,
      customerName,
      phone,
    })
    .onConflictDoNothing()
    .returning();

  // Another request booked the slot after the check above
  if (booking.length === 0) {
    return reply.code(409).send({
      status: 409,
      message: "This slot is already booked",
    });
  }

  reply.code(201).send({
    status: 201,
    message: "Booking created successfully",
    data: booking[0],
  });
};

export const getMyBookingsHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const user = request.user as typeof usersTable.$inferSelect;

  const bookings = await db
    .select({
      id: bookingsTable.id,
      bookingDate: bookingsTable.bookingDate,
      customerName: bookingsTable.customerName,
      status: bookingsTable.status,
      futsalName: futsalsTable.name,
      futsalLocation: futsalsTable.location,
      startTime: timeSlotsTable.startTime,
      endTime: timeSlotsTable.endTime,
    })
    .from(bookingsTable)
    .innerJoin(futsalsTable, eq(bookingsTable.futsalId, futsalsTable.id))
    .innerJoin(timeSlotsTable, eq(bookingsTable.timeSlotId, timeSlotsTable.id))
    .where(eq(bookingsTable.userId, user.id))
    .orderBy(desc(bookingsTable.bookingDate), asc(timeSlotsTable.startTime));

  reply.send({
    status: 200,
    message: "Success",
    data: bookings,
  });
};

export const getAllBookingsHandler = async (
  _: FastifyRequest,
  reply: FastifyReply
) => {
  const bookings = await db
    .select({
      id: bookingsTable.id,
      bookingDate: bookingsTable.bookingDate,
      customerName: bookingsTable.customerName,
      phone: bookingsTable.phone,
      status: bookingsTable.status,
      futsalName: futsalsTable.name,
      futsalLocation: futsalsTable.location,
      startTime: timeSlotsTable.startTime,
      endTime: timeSlotsTable.endTime,
      userEmail: usersTable.email,
    })
    .from(bookingsTable)
    .innerJoin(futsalsTable, eq(bookingsTable.futsalId, futsalsTable.id))
    .innerJoin(timeSlotsTable, eq(bookingsTable.timeSlotId, timeSlotsTable.id))
    // Left join keeps bookings that have no user
    .leftJoin(usersTable, eq(bookingsTable.userId, usersTable.id))
    .orderBy(desc(bookingsTable.bookingDate), asc(timeSlotsTable.startTime));

  reply.send({
    status: 200,
    message: "Success",
    data: bookings,
  });
};

export const cancelBookingHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const user = request.user as typeof usersTable.$inferSelect;

  // Users can only cancel their own bookings, admins can cancel any
  const isOwner =
    user.role === "admin" ? undefined : eq(bookingsTable.userId, user.id);

  const cancelled = await db
    .update(bookingsTable)
    .set({ status: "cancelled" })
    .where(
      and(
        eq(bookingsTable.id, Number(id)),
        isOwner,
        eq(bookingsTable.status, "booked")
      )
    )
    .returning({ id: bookingsTable.id });

  if (cancelled.length === 0) {
    return reply.code(404).send({
      status: 404,
      message: "Booking not found",
    });
  }

  reply.send({
    status: 200,
    message: "Booking cancelled successfully",
  });
};
