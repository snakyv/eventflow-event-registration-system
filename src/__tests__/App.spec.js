import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import App from "../App.vue";

describe("App", () => {
  it("renders main layout correctly", () => {
    const wrapper = mount(App, {
      global: {
        stubs: {
          RouterLink: {
            template: "<a><slot /></a>"
          },
          RouterView: {
            template: "<main data-test='router-view'></main>"
          }
        }
      }
    });

    expect(wrapper.text()).toContain("EventFlow");
    expect(wrapper.text()).toContain("Події");
    expect(wrapper.text()).toContain("Адміністрування");
    expect(wrapper.text()).toContain("Fullstack SPA система");
  });
});
