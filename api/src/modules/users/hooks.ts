import type { FastifyReply, FastifyRequest } from "fastify";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import type { usersTable } from "../../db/schema";
import { getUserById } from "./services";

export const verifyJWT = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  try {
    const token =
      request.cookies.accessToken ||
      request?.headers.authorization?.replace("Bearer ", "");

    if (!token) {
      return reply.code(401).send({
        status: 401,
        message: "Unauthorized request",
      });
    }

    const decodedToken = jwt.verify(token, env.ACCESS_TOKEN_SECRET) as any;

    const user = await getUserById(decodedToken.id);

    if (!user) {
      return reply.code(401).send({
        status: 401,
        message: "Invalid access token",
      });
    }

    request.user = user;
  } catch (error) {
    return reply.code(401).send({
      status: 401,
      message: "Invalid access token",
    });
  }
};

// Must run after verifyJWT, which sets request.user
export const requireAdmin = async (
  request: FastifyRequest,
  reply: FastifyReply
) => {
  const user = request.user as typeof usersTable.$inferSelect;

  if (user.role !== "admin") {
    return reply.code(403).send({
      status: 403,
      message: "Admin access required",
    });
  }
};
