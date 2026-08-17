import LogoutModal from "@/components/InfoAkun/LogoutModal";
import { Fragment } from "vue-fragment";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/LogoutModal/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(LogoutModal, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(LogoutModal.components.Fragment).toStrictEqual(Fragment);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name LogoutModal", () => {
    expect(LogoutModal.name).toStrictEqual("LogoutModal");
  });

  it("has correct props", () => {
    expect(wrapper.props().isShow).toStrictEqual(props.isShow);
    expect(wrapper.props().onHide).toStrictEqual(props.onHide);
  });

  it("has methods", () => {
    wrapper.vm.onLogout();
  });
});
