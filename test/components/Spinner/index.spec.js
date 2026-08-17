import Spinner from "@/components/Spinner";
import { shallowMount } from "@vue/test-utils";

describe("Spinner/index.vue", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(Spinner, {});
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name Spinner", () => {
    expect(Spinner.name).toStrictEqual("Spinner");
  });

  it("has elements", () => {
    expect(wrapper.find("div").exists()).toBeTruthy();
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("spinner-container");
  });
});
