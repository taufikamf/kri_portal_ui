import NomorModal from "@/components/InfoAkun/NomorModal";
import PageIndexZero from "@/components/InfoAkun/NomorModal/PageIndexZero";
import PageIndexOne from "@/components/InfoAkun/NomorModal/PageIndexOne";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/NomorModal/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(NomorModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(NomorModal.components.Fragment).toStrictEqual(Fragment);
    expect(NomorModal.components.PageIndexZero).toStrictEqual(PageIndexZero);
    expect(NomorModal.components.PageIndexOne).toStrictEqual(PageIndexOne);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name NomorModal", () => {
    expect(NomorModal.name).toStrictEqual("NomorModal");
  });

  it("has methods", () => {
    wrapper.vm.setPageIndex(1);
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });
});
