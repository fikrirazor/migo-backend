/* eslint-disable no-console */
// Register module alias for production builds
if (process.env.NODE_ENV === "production") {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("module-alias/register");
}

import app from "@/app";
import { env } from "@/config/env";

// Start server
const startServer = (): void => {
  try {
    app.listen(env.PORT, () => {
      console.log("🚀 Server is running");
      console.log(`📍 URL: http://localhost:${env.PORT}`);
      console.log(`🌍 Environment: ${env.NODE_ENV}`);
      console.log(`⏰ Started at: ${new Date().toLocaleString()}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
