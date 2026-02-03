import { Request, Response, NextFunction } from "express";
import prisma from "@/config/database";
import redis from "@/config/redis";
import { verifyToken } from "@/utils/jwt";

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  try {
    // Get token from headers
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return next({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Verify token
    const decoded = verifyToken(token);

    // Check if user in cache
    const cachedUser = await redis.get(`auth:${decoded.id}`);
    if (cachedUser) {
      req.user = JSON.parse(cachedUser);
      return next();
    }

    // Get user by ID
    const user = await prisma.user.findUnique({
      where: {
        id: decoded.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      return next({
        status: 401,
        message: "Unauthorized",
      });
    }

    // Cache user
    await redis.set(`auth:${decoded.id}`, JSON.stringify(user), "EX", 60 * 60);

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
}
