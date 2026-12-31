import type { FastifyInstance } from "fastify";
import {
  cancelBookingHandler,
  createBookingHandler,
  getAllBookingsHandler,
  getMyBookingsHandler,
} from "./controllers";
import { requireAdmin, verifyJWT } from "../users/hooks";

async function bookingRoutes(server: FastifyInstance) {
  server.post(
    "/futsals/:id/book",
    { preHandler: [verifyJWT] },
    createBookingHandler
  );

  // Everyone's bookings, for admins
  server.get(
    "/bookings",
    { preHandler: [verifyJWT, requireAdmin] },
    getAllBookingsHandler
  );

  // Bookings of the signed-in user
  server.get("/bookings/me", { preHandler: [verifyJWT] }, getMyBookingsHandler);

  server.patch(
    "/bookings/:id/cancel",
    { preHandler: [verifyJWT] },
    cancelBookingHandler
  );
}

export default bookingRoutes;
