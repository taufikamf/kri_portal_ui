import NomorKtpModal from "@/components/InfoAkun/NomorKtpModal";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/NomorKtpModal/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(NomorKtpModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(NomorKtpModal.components.Fragment).toStrictEqual(Fragment);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name NomorKtpModal", () => {
    expect(NomorKtpModal.name).toStrictEqual("NomorKtpModal");
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });
});
