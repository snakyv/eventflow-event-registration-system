import request from "supertest";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { createApp } from "../src/app.js";
import { openDatabase } from "../src/db/database.js";

let app;
let db;

const validEvent = {
  title: "Frontend Conference",
  description: "Подія для розробників frontend-застосунків.",
  location: "Одеса, конференц-зал 1",
  eventDate: "2026-07-10T10:00:00.000Z",
  capacity: 2
};

beforeEach(async () => {
  db = await openDatabase(":memory:");
  app = await createApp(db);
});

afterEach(async () => {
  await db.close();
});

describe("Events API", () => {
  test("POST /api/events creates an event", async () => {
    const response = await request(app)
      .post("/api/events")
      .send(validEvent)
      .expect(201);

    expect(response.body.data.title).toBe(validEvent.title);
    expect(response.body.data.capacity).toBe(2);
  });

  test("GET /api/events returns events sorted by date", async () => {
    await request(app).post("/api/events").send({
      ...validEvent,
      title: "Later Event",
      eventDate: "2026-09-10T10:00:00.000Z"
    });

    await request(app).post("/api/events").send({
      ...validEvent,
      title: "Earlier Event",
      eventDate: "2026-06-10T10:00:00.000Z"
    });

    const response = await request(app)
      .get("/api/events")
      .expect(200);

    expect(response.body.data[0].title).toBe("Earlier Event");
    expect(response.body.data[1].title).toBe("Later Event");
  });

  test("POST /api/events/:id/register registers participant", async () => {
    const eventResponse = await request(app)
      .post("/api/events")
      .send(validEvent);

    const eventId = eventResponse.body.data.id;

    const response = await request(app)
      .post(`/api/events/${eventId}/register`)
      .send({
        fullName: "Олена Кравчук",
        email: "olena@example.com",
        phone: "+380501112233"
      })
      .expect(201);

    expect(response.body.participant.fullName).toBe("Олена Кравчук");
    expect(response.body.message).toContain("успішно зареєстровані");
  });

  test("registration is blocked when capacity is exceeded", async () => {
    const eventResponse = await request(app)
      .post("/api/events")
      .send({
        ...validEvent,
        capacity: 1
      });

    const eventId = eventResponse.body.data.id;

    await request(app)
      .post(`/api/events/${eventId}/register`)
      .send({
        fullName: "Перший Учасник",
        email: "first@example.com"
      })
      .expect(201);

    const response = await request(app)
      .post(`/api/events/${eventId}/register`)
      .send({
        fullName: "Другий Учасник",
        email: "second@example.com"
      })
      .expect(409);

    expect(response.body.message).toContain("всі місця");
  });

  test("duplicate email registration is blocked", async () => {
    const eventResponse = await request(app)
      .post("/api/events")
      .send(validEvent);

    const eventId = eventResponse.body.data.id;

    await request(app)
      .post(`/api/events/${eventId}/register`)
      .send({
        fullName: "Олена Кравчук",
        email: "olena@example.com"
      })
      .expect(201);

    const response = await request(app)
      .post(`/api/events/${eventId}/register`)
      .send({
        fullName: "Олена Кравчук",
        email: "olena@example.com"
      })
      .expect(409);

    expect(response.body.message).toContain("вже зареєстрований");
  });
});
