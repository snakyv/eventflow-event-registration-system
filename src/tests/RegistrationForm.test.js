import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, test, vi } from "vitest";

vi.mock("@/api/eventsApi", () => ({
  registerParticipant: vi.fn()
}));

import { registerParticipant } from "@/api/eventsApi";
import RegistrationForm from "@/components/RegistrationForm.vue";

const event = {
  id: 1,
  title: "Node.js Meetup",
  capacity: 10,
  registeredCount: 3
};

describe("RegistrationForm", () => {
  test("submits participant data and emits registered event", async () => {
    registerParticipant.mockResolvedValueOnce({
      message: "Успішна реєстрація"
    });

    const wrapper = mount(RegistrationForm, {
      props: {
        event
      }
    });

    await wrapper.find("input[type='text']").setValue("Іван Петренко");
    await wrapper.find("input[type='email']").setValue("ivan@example.com");
    await wrapper.find("input[type='tel']").setValue("+380501112233");

    await wrapper.find("form").trigger("submit.prevent");
    await flushPromises();

    expect(registerParticipant).toHaveBeenCalledWith(1, {
      fullName: "Іван Петренко",
      email: "ivan@example.com",
      phone: "+380501112233"
    });

    expect(wrapper.emitted("registered")).toBeTruthy();
  });

  test("blocks submit when there are no available seats", async () => {
    const wrapper = mount(RegistrationForm, {
      props: {
        event: {
          ...event,
          capacity: 3,
          registeredCount: 3
        }
      }
    });

    await wrapper.find("form").trigger("submit.prevent");

    expect(wrapper.text()).toContain("Реєстрація неможлива");
  });
});
