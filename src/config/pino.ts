import pino from "pino-http";

const logger = pino({
  level: process.env.NODE_ENV === "development" ? "debug" : "info",
  transport: {
    targets: [
      {
        target: "pino-pretty",
        options: {
          colorize: true,
        },
      },
      {
        target: "pino/file",
        options: {
          destination: "./logs/app.log",
          mkdir: true,
        },
      },
    ],
  },
});

export default logger;
