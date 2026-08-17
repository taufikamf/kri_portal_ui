import NotVerifiedModal from "@/components/NotVerifiedModal";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/NotVerifiedModal/index.vue", () => {
  let wrapper;

  window.alert = jest.fn();
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(NotVerifiedModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(NotVerifiedModal.components.Fragment).toStrictEqual(Fragment);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name NotVerifiedModal", () => {
    expect(NotVerifiedModal.name).toStrictEqual("NotVerifiedModal");
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });

  it("has methods", () => {
    wrapper.vm.onBayar();
  });
});
