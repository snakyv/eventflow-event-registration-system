import { Router } from "express";
import { createHttpError, validateEventPayload } from "../services/eventService.js";

export function createEventsRouter(repository) {
  const router = Router();

  router.get("/", async (request, response, next) => {
    try {
      const events = await repository.findAllSorted();

      response.json({
        data: events
      });
    } catch (error) {
      next(error);
    }
  });

  router.get("/:id", async (request, response, next) => {
    try {
      const event = await repository.findById(request.params.id);

      if (!event) {
        throw createHttpError(404, "Подію не знайдено.");
      }

      response.json({
        data: event
      });
    } catch (error) {
      next(error);
    }
  });

  router.post("/", async (request, response, next) => {
    try {
      const validation = validateEventPayload(request.body);

      if (!validation.isValid) {
        throw createHttpError(400, "Дані події заповнено некоректно.", validation.errors);
      }

      const event = await repository.create(validation.value);

      response.status(201).json({
        data: event,
        message: "Подію успішно створено."
      });
    } catch (error) {
      next(error);
    }
  });

  router.put("/:id", async (request, response, next) => {
    try {
      const validation = validateEventPayload(request.body);

      if (!validation.isValid) {
        throw createHttpError(400, "Дані події заповнено некоректно.", validation.errors);
      }

      const event = await repository.update(request.params.id, validation.value);

      if (!event) {
        throw createHttpError(404, "Подію не знайдено.");
      }

      response.json({
        data: event,
        message: "Подію успішно оновлено."
      });
    } catch (error) {
      next(error);
    }
  });

  router.delete("/:id", async (request, response, next) => {
    try {
      const deleted = await repository.remove(request.params.id);

      if (!deleted) {
        throw createHttpError(404, "Подію не знайдено.");
      }

      response.json({
        message: "Подію успішно видалено."
      });
    } catch (error) {
      next(error);
    }
  });

  router.get("/:id/participants", async (request, response, next) => {
    try {
      const event = await repository.findById(request.params.id);

      if (!event) {
        throw createHttpError(404, "Подію не знайдено.");
      }

      const participants = await repository.findParticipants(request.params.id);

      response.json({
        data: participants
      });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
