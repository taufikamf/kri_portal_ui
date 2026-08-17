import PageIndexOne from "@/components/InfoAkun/NomorModal/PageIndexOne";
import Button from "@/components/Button";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/PageIndexOne/index.vue", () => {
  let wrapper;
  const props = {
    onHide: () => {},
    setPageIndex: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(PageIndexOne, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(PageIndexOne.components.Fragment).toStrictEqual(Fragment);
    expect(PageIndexOne.components.Button).toStrictEqual(Button);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has methods", () => {
    expect(PageIndexOne.methods.onChange).toBeDefined();
    expect(PageIndexOne.methods.onSubmit).toBeDefined();

    wrapper.vm.onChange("1", 0);
    wrapper.vm.onChange("1", 1);
    wrapper.vm.onChange("1", 2);
    wrapper.vm.onChange("1", 3);

    wrapper.vm.onChange("", 0);
    wrapper.vm.onChange("", 1);
    wrapper.vm.onChange("", 2);
    wrapper.vm.onChange("", 3);

    wrapper.vm.onChange("", 4);

    wrapper.vm.onSubmit();
  });

  it("has correct props", () => {
    expect(wrapper.props().setPageIndex).toStrictEqual(props.setPageIndex);
  });
});
