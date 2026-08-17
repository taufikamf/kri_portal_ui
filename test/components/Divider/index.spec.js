import Divider from "@/components/Divider";
import { shallowMount } from "@vue/test-utils";

describe("Divider/index.vue", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Divider, {});
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name Divider", () => {
    expect(Divider.name).toStrictEqual("Divider");
  });

  it("has elements", () => {
    expect(wrapper.find("span").exists()).toBeTruthy();
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("divider");
  });
});
