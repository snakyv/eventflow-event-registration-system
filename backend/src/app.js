import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { openDatabase } from "./db/database.js";
import { createEventRepository } from "./repositories/eventRepository.js";
import { createEventsRouter } from "./routes/events.routes.js";
import { createRegistrationsRouter } from "./routes/registrations.routes.js";

dotenv.config();

export async function createApp(existingDb = null) {
  const app = express();

  const db = existingDb || await openDatabase();
  const eventRepository = createEventRepository(db);

  app.locals.db = db;
  app.locals.eventRepository = eventRepository;

  app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
  }));

  app.use(express.json());
  app.use(morgan("dev"));

  app.get("/api/health", (request, response) => {
    response.json({
      status: "ok",
      service: "event-registration-backend"
    });
  });

  app.use("/api/events", createEventsRouter(eventRepository));
  app.use("/api/events", createRegistrationsRouter(eventRepository));

  app.use((request, response) => {
    response.status(404).json({
      message: "Маршрут API не знайдено."
    });
  });

  app.use((error, request, response, next) => {
    const statusCode = error.statusCode || 500;

    response.status(statusCode).json({
      message: error.message || "Внутрішня помилка сервера.",
      details: error.details || []
    });
  });

  return app;
}
