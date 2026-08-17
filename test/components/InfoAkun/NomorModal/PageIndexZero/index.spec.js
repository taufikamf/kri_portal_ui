import PageIndexZero from "@/components/InfoAkun/NomorModal/PageIndexZero";
import Button from "@/components/Button";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/PageIndexZero/index.vue", () => {
  let wrapper;
  const props = {
    onHide: () => {},
    setPageIndex: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(PageIndexZero, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(PageIndexZero.components.Fragment).toStrictEqual(Fragment);
    expect(PageIndexZero.components.Button).toStrictEqual(Button);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has methods", () => {
    PageIndexZero.computed.isValidNoHp();
  });

  it("has correct props", () => {
    expect(wrapper.props().setPageIndex).toStrictEqual(props.setPageIndex);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });
});
