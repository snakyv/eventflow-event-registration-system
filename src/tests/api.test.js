import { describe, expect, test, vi } from "vitest";

vi.mock("@/api/client", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}));

import apiClient from "@/api/client";
import {
  createEvent,
  deleteEvent,
  fetchEvents,
  registerParticipant,
  updateEvent
} from "@/api/eventsApi";

describe("eventsApi", () => {
  test("fetchEvents sends GET request", async () => {
    apiClient.get.mockResolvedValueOnce({
      data: {
        data: [{ id: 1, title: "Test Event" }]
      }
    });

    const result = await fetchEvents();

    expect(apiClient.get).toHaveBeenCalledWith("/events");
    expect(result[0].title).toBe("Test Event");
  });

  test("createEvent sends POST request", async () => {
    const payload = {
      title: "New Event"
    };

    apiClient.post.mockResolvedValueOnce({
      data: {
        data: { id: 1, ...payload }
      }
    });

    const result = await createEvent(payload);

    expect(apiClient.post).toHaveBeenCalledWith("/events", payload);
    expect(result.title).toBe("New Event");
  });

  test("updateEvent sends PUT request", async () => {
    apiClient.put.mockResolvedValueOnce({
      data: {
        data: { id: 1, title: "Updated" }
      }
    });

    const result = await updateEvent(1, {
      title: "Updated"
    });

    expect(apiClient.put).toHaveBeenCalledWith("/events/1", {
      title: "Updated"
    });

    expect(result.title).toBe("Updated");
  });

  test("deleteEvent sends DELETE request", async () => {
    apiClient.delete.mockResolvedValueOnce({
      data: {
        message: "Deleted"
      }
    });

    const result = await deleteEvent(1);

    expect(apiClient.delete).toHaveBeenCalledWith("/events/1");
    expect(result.message).toBe("Deleted");
  });

  test("registerParticipant sends POST request", async () => {
    const participant = {
      fullName: "Анна",
      email: "anna@example.com"
    };

    apiClient.post.mockResolvedValueOnce({
      data: {
        message: "Success"
      }
    });

    const result = await registerParticipant(5, participant);

    expect(apiClient.post).toHaveBeenCalledWith("/events/5/register", participant);
    expect(result.message).toBe("Success");
  });
});
