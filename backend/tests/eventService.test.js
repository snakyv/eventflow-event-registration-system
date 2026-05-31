import { describe, expect, test } from "vitest";
import {
  calculateAvailableSeats,
  canRegister,
  sortEventsByDate,
  validateEventPayload,
  validateParticipantPayload
} from "../src/services/eventService.js";

describe("eventService", () => {
  test("calculateAvailableSeats returns remaining seats", () => {
    const event = {
      capacity: 10,
      registeredCount: 4
    };

    expect(calculateAvailableSeats(event)).toBe(6);
  });

  test("canRegister returns false when there are no seats", () => {
    const event = {
      capacity: 5,
      registeredCount: 5
    };

    expect(canRegister(event)).toBe(false);
  });

  test("sortEventsByDate sorts events by eventDate ascending", () => {
    const events = [
      { id: 1, eventDate: "2026-07-20T10:00:00.000Z" },
      { id: 2, eventDate: "2026-06-20T10:00:00.000Z" }
    ];

    expect(sortEventsByDate(events).map((event) => event.id)).toEqual([2, 1]);
  });

  test("validateEventPayload rejects invalid event", () => {
    const result = validateEventPayload({
      title: "A",
      description: "short",
      location: "",
      eventDate: "bad-date",
      capacity: 0
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test("validateParticipantPayload accepts correct participant", () => {
    const result = validateParticipantPayload({
      fullName: "Іван Петренко",
      email: "ivan@example.com",
      phone: "+380501112233"
    });

    expect(result.isValid).toBe(true);
    expect(result.value.email).toBe("ivan@example.com");
  });
});
