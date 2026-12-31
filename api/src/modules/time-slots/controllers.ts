import { eq, and } from "drizzle-orm";
import { db } from "../../db";
import { hasSlotStarted } from "../../helpers/time-slots";
import { bookingsTable, timeSlotsTable } from "../../db/schema";
import type { FastifyReply, FastifyRequest } from "fastify";

export const getTimeSlotsHandler = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const { id } = request.params as { id: string };
  const futsalId = Number(id);

  const { date } = request.query as { date: string };
  if (!date) {
    return reply.code(400).send({
      status: 400,
      message: "Query parameter 'date' is required",
      data: [],
    });
  }

  const allSlots = await db
    .select({
      id: timeSlotsTable.id,
      startTime: timeSlotsTable.startTime,
      endTime: timeSlotsTable.endTime,
      hasStarted: hasSlotStarted(date),
    })
    .from(timeSlotsTable)
    .orderBy(timeSlotsTable.startTime);

  const bookedSlots = await db
    .select({ timeSlotId: bookingsTable.timeSlotId })
    .from(bookingsTable)
    .where(
      and(
        eq(bookingsTable.futsalId, futsalId),
        eq(bookingsTable.bookingDate, date),
        eq(bookingsTable.status, "booked")
      )
    );

  const slotsWithStatus = allSlots.map((slot) => {
    const booking = bookedSlots.find((b) => b.timeSlotId === slot.id);

    return {
      id: slot.id,
      startTime: slot.startTime,
      endTime: slot.endTime,
      isBooked: Boolean(booking),
      hasStarted: slot.hasStarted,
    };
  });

  reply.send({
    status: 200,
    message: "Slots fetched successfully",
    data: slotsWithStatus,
  });
};
