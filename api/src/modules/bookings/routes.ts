import type { FastifyInstance } from "fastify";
import {
  cancelBookingHandler,
  createBookingHandler,
  getMyBookingsHandler,
} from "./controllers";
import { verifyJWT } from "../users/hooks";

async function bookingRoutes(server: FastifyInstance) {
  server.post(
    "/futsals/:id/book",
    { preHandler: [verifyJWT] },
    createBookingHandler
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
