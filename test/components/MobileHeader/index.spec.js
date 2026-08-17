import MobileHeader from "@/components/MobileHeader";
import { shallowMount } from "@vue/test-utils";

describe("MobileHeader/index.vue", () => {
  let wrapper;
  const props = {
    title: "Test",
    onBack: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(MobileHeader, {
      propsData: props,
    });
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("mobile-header");
  });

  it("has elements", () => {
    expect(wrapper.find("nav").exists()).toBeTruthy();
    expect(wrapper.find("img").exists()).toBeTruthy();
    expect(wrapper.find("h1").exists()).toBeTruthy();
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name MobileHeader", () => {
    expect(MobileHeader.name).toStrictEqual("MobileHeader");
  });

  it("has correct props", () => {
    expect(wrapper.props().title).toStrictEqual(props.title);
    expect(wrapper.props().onBack).toStrictEqual(props.onBack);

    expect(wrapper.text()).toContain(props.title);
  });
});
