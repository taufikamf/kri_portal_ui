import Sidebar from "@/components/Sidebar";
import Wallet from "@/components/Wallet";
import NotVerifiedModal from "@/components/NotVerifiedModal";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("InfoAkun/Sidebar/index.vue", () => {
  let wrapper;
  const props = {
    isShow: true,
    onHide: () => {},
  };

  beforeEach(() => {
    wrapper = shallowMount(Sidebar, {
      propsData: props,
      localVue,
      router,
    });
  });

  it("has components", () => {
    expect(Sidebar.components.Wallet).toStrictEqual(Wallet);
    expect(Sidebar.components.NotVerifiedModal).toStrictEqual(NotVerifiedModal);
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("name Sidebar", () => {
    expect(Sidebar.name).toStrictEqual("Sidebar");
  });

  test("has methods", () => {
    wrapper.vm.onHideNotVerifiedModalShow();
  });
});
