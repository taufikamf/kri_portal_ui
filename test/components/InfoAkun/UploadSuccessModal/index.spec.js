import UploadSuccessModal from "@/components/InfoAkun/UploadSuccessModal";
import Button from "@/components/Button";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/UploadSuccessModal/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(UploadSuccessModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(UploadSuccessModal.components.Fragment).toStrictEqual(Fragment);
    expect(UploadSuccessModal.components.Button).toStrictEqual(Button);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });
});
