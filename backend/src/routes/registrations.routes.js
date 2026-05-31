import { Router } from "express";
import { registerParticipant } from "../services/eventService.js";

export function createRegistrationsRouter(repository) {
  const router = Router();

  router.post("/:id/register", async (request, response, next) => {
    try {
      const result = await registerParticipant(
        request.app.locals.db,
        repository,
        request.params.id,
        request.body
      );

      response.status(201).json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
