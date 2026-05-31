import { mount } from "@vue/test-utils";
import { describe, expect, test } from "vitest";
import EventCard from "@/components/EventCard.vue";

const event = {
  id: 1,
  title: "Vue Workshop",
  description: "Практичний воркшоп з Vue.js та Vite.",
  location: "Київ",
  eventDate: "2026-08-15T12:00:00.000Z",
  capacity: 20,
  registeredCount: 5
};

describe("EventCard", () => {
  test("renders event information", () => {
    const wrapper = mount(EventCard, {
      props: {
        event
      },
      global: {
        stubs: {
          RouterLink: {
            template: "<a><slot /></a>"
          }
        }
      }
    });

    expect(wrapper.text()).toContain("Vue Workshop");
    expect(wrapper.text()).toContain("Київ");
    expect(wrapper.text()).toContain("Доступно місць: 15");
  });

  test("shows closed registration badge when event is full", () => {
    const wrapper = mount(EventCard, {
      props: {
        event: {
          ...event,
          capacity: 5,
          registeredCount: 5
        }
      },
      global: {
        stubs: {
          RouterLink: {
            template: "<a><slot /></a>"
          }
        }
      }
    });

    expect(wrapper.text()).toContain("Місць немає");
  });
});
