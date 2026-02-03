import { User } from "@/generated/prisma/client";

declare global {
  namespace Express {
    interface Request {
      user?: Omit<User, "password">;
      file?: Express.Multer.File;
      files?: Express.Multer.File[];
    }
  }
}
