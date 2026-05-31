import { describe, expect, test } from "vitest";
import {
  buildLocalSuccessMessage,
  calculateAvailableSeats,
  canRegister,
  sortEventsByDate
} from "@/services/eventUtils";

describe("eventUtils", () => {
  test("calculateAvailableSeats returns correct number", () => {
    expect(calculateAvailableSeats({
      capacity: 30,
      registeredCount: 12
    })).toBe(18);
  });

  test("canRegister returns false when event is full", () => {
    expect(canRegister({
      capacity: 3,
      registeredCount: 3
    })).toBe(false);
  });

  test("sortEventsByDate sorts events ascending", () => {
    const events = [
      { id: 1, eventDate: "2026-12-01T12:00:00.000Z" },
      { id: 2, eventDate: "2026-01-01T12:00:00.000Z" }
    ];

    expect(sortEventsByDate(events).map((event) => event.id)).toEqual([2, 1]);
  });

  test("buildLocalSuccessMessage creates success text", () => {
    const message = buildLocalSuccessMessage("Марія", "Vue Meetup");

    expect(message).toContain("Марія");
    expect(message).toContain("Vue Meetup");
  });
});
