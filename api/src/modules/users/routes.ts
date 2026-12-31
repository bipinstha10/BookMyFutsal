import type { FastifyInstance } from "fastify";
import {
  getCurrentUserHandler,
  loginHandler,
  logoutHandler,
  registerUserHandler,
} from "./controllers";
import { verifyJWT } from "./hooks";

async function userRoutes(server: FastifyInstance) {
  server.post("/", registerUserHandler);

  server.post("/login", loginHandler);

  server.get("/me", { preHandler: [verifyJWT] }, getCurrentUserHandler);

  server.post("/logout", { preHandler: [verifyJWT] }, logoutHandler);
}

export default userRoutes;
