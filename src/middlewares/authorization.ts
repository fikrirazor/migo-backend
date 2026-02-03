import { Request, Response, NextFunction } from "express";
import type { Role } from "@/types/roles";

export function authorize(roles: Role[]) {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      // console.log("req.user", req.user);
      req.log.debug("req.user", req.user as any);
      // Check if user exists
      if (!req.user) {
        return next({
          status: 401,
          message: "Unauthorized",
        });
      }

      // check if user's role is in the allowed list
      if (!roles.includes(req.user?.role as Role)) {
        return next({
          status: 403,
          message: "Forbidden",
        });
      }

      // If everything is ok, proceed to the next middleware
      return next();
    } catch (error) {
      return next(error);
    }
  };
}
