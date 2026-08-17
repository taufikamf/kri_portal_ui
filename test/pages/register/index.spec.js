import { shallowMount, createLocalVue } from "@vue/test-utils";
import RegisterPage from "@/pages/register";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("RegisterPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(RegisterPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(RegisterPage.components.Navbar).toStrictEqual(Navbar);
    expect(RegisterPage.components.Button).toStrictEqual(Button);
    expect(RegisterPage.components.MobileHeader).toStrictEqual(MobileHeader);
  });

  it("has elements", () => {
    expect(wrapper.find("div").exists()).toBeTruthy();
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("container");
  });

  it("has methods", () => {
    expect(wrapper.vm.onRegister).toBeDefined();

    wrapper.vm.onRegister();
  });

  // Inspect the raw component options
  it("has data", () => {
    const expected = {
      register: {
        username: "",
        password: "",
        email: "",
        referral: "",
      },
      passwordVisibility: false,
    };

    expect(typeof RegisterPage.data).toBe("function");
    expect(RegisterPage.name).toBe("RegisterPage");
    expect(RegisterPage.data()).toStrictEqual(expected);
  });
});
