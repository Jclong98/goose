import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import GToastContainer from "./GToastContainer.vue";

function mountContainer(anchorName = "--toast-anchor") {
  const containers = new Map([[anchorName, document.createElement("div")]]);

  return mount(GToastContainer, {
    props: { anchorName },
    global: { provide: { containers } },
  });
}

describe("GToastContainer", () => {
  it("renders a toast as a GCard", async () => {
    const wrapper = mountContainer();

    wrapper.vm.show("Hello, world!");
    await nextTick();

    expect(wrapper.find(".g-card").exists()).toBe(true);
    expect(wrapper.text()).toBe("Hello, world!");
  });

  it("applies the variant passed to show", async () => {
    const wrapper = mountContainer();

    wrapper.vm.show("Saved", { variant: "success" });
    await nextTick();

    expect(wrapper.find(".g-card").classes()).toContain("--success");
  });

  it("defaults to GCard's surface-1 variant", async () => {
    const wrapper = mountContainer();

    wrapper.vm.show("Hello, world!");
    await nextTick();

    expect(wrapper.find(".g-card").classes()).toContain("--surface-1");
  });
});
