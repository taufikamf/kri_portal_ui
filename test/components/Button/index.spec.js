import Button from "@/components/Button";
import { shallowMount } from "@vue/test-utils";

describe("Button/index.vue", () => {
  let wrapper;
  const props = {
    title: "Test",
    onClick: () => {},
    styles: {},
    isDisabled: false,
  };

  beforeEach(() => {
    wrapper = shallowMount(Button, {
      propsData: props,
    });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name Button", () => {
    expect(Button.name).toStrictEqual("Button");
  });

  it("have elements", () => {
    expect(wrapper.find("button").exists()).toBeTruthy();
  });

  it("has correct props", () => {
    expect(wrapper.props().title).toStrictEqual(props.title);
    expect(wrapper.props().onClick).toStrictEqual(props.onClick);
    expect(wrapper.props().styles).toStrictEqual(props.styles);
    expect(wrapper.props().isDisabled).toStrictEqual(props.isDisabled);

    expect(wrapper.text()).toContain(props.title);

    Button.props.onClick.default();
  });
});
