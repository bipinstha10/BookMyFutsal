import type { FastifyInstance } from "fastify";
import {
  createFutsalHandler,
  deleteFutsalHandler,
  getFutsalHandler,
  getFutsalsHandler,
  updateFutalHandler,
} from "./controllers";
import { requireAdmin, verifyJWT } from "../users/hooks";

async function futsalRoutes(server: FastifyInstance) {
  // Get all futsals
  server.get("/", getFutsalsHandler);

  // Get single futsal
  server.get("/:id", getFutsalHandler);

  // Create futsal
  server.post("/", { preHandler: [verifyJWT, requireAdmin] }, createFutsalHandler);

  // Delete futsal
  server.delete("/:id", { preHandler: [verifyJWT, requireAdmin] }, deleteFutsalHandler);

  // Update futsal
  server.put("/:id", { preHandler: [verifyJWT, requireAdmin] }, updateFutalHandler);
}

export default futsalRoutes;
