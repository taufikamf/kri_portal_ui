import NamaLengkapModal from "@/components/InfoAkun/NamaLengkapModal";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/NamaLengkapModal/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(NamaLengkapModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(NamaLengkapModal.components.Fragment).toStrictEqual(Fragment);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name NamaLengkapModal", () => {
    expect(NamaLengkapModal.name).toStrictEqual("NamaLengkapModal");
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });
});
