import express, { Application, Request, Response } from "express";
import { errorHandler, notFoundHandler } from "@/middlewares/error";
import { env } from "@/config/env";
import logger from "@/config/pino";
import routes from "@/routes";

// Initialize Express application
const app: Application = express();

// Middleware
app.use(express.json()); // req.body
app.use(express.urlencoded({ extended: true }));
app.use(logger); // req.log

// Expose public folder
app.use(express.static("public"));

// Health check route
app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "Server is running",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// Root route
app.get("/", (_req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to Express TypeScript API",
    version: "1.0.0",
  });
});

// API Routes
app.use("/v1/", routes);

// 404 handler
app.use(notFoundHandler);

// Error handler
app.use(errorHandler);

// export app
export default app;
