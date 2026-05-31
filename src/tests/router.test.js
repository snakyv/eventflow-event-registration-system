import { createMemoryHistory, createRouter } from "vue-router";
import { describe, expect, test } from "vitest";
import { routes } from "@/router";

describe("router", () => {
  test("contains required routes", () => {
    const paths = routes.map((route) => route.path);

    expect(paths).toContain("/");
    expect(paths).toContain("/events/:id");
    expect(paths).toContain("/admin");
  });

  test("navigates to admin route", async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes
    });

    await router.push("/admin");
    await router.isReady();

    expect(router.currentRoute.value.name).toBe("admin");
  });

  test("navigates to event details route", async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes
    });

    await router.push("/events/10");
    await router.isReady();

    expect(router.currentRoute.value.name).toBe("event-details");
    expect(router.currentRoute.value.params.id).toBe("10");
  });
});
