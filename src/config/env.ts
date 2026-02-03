/* eslint-disable no-console */
import { z } from "zod";
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Define the schema for environment variables
const envSchema = z.object({
  PORT: z.number().positive().default(3000),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  DATABASE_URL: z
    .string()
    .regex(
      /^postgresql:\/\/.+/,
      "DATABASE_URL must be a valid PostgreSQL connection string",
    ),
  JWT_SECRET: z.string(),
  JWT_EXPIRES_IN: z.string(),
  EMAIL_USER: z.string().email(),
  EMAIL_PASS: z.string(),
  LOG_LEVEL: z.string().default("debug"),
});

// Validate and parse environment variables
const validateEnv = (): Env => {
  try {
    const validated = envSchema.parse({
      PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : undefined,
      NODE_ENV: process.env.NODE_ENV,
      DATABASE_URL: process.env.DATABASE_URL,
      JWT_SECRET: process.env.JWT_SECRET,
      JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN,
      EMAIL_USER: process.env.EMAIL_USER,
      EMAIL_PASS: process.env.EMAIL_PASS,
      LOG_LEVEL: process.env.LOG_LEVEL,
    });

    return validated;
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error("❌ Environment validation failed:");
      error.issues.forEach((issue) =>
        console.error(`  - ${issue.path.join(".")}: ${issue.message}`),
      );
      throw new Error("Invalid environment configuration");
    }
    throw error;
  }
};

// Export validated environment variables
export const env = validateEnv();

// Type-safe environment variables
export type Env = z.infer<typeof envSchema>;
