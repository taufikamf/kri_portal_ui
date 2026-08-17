import { shallowMount, createLocalVue } from "@vue/test-utils";
import ForgotPasswordPage from "@/pages/forgot-password";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";

import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("ForgotPasswordPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ForgotPasswordPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(ForgotPasswordPage.components.Navbar).toStrictEqual(Navbar);
    expect(ForgotPasswordPage.components.Button).toStrictEqual(Button);
    expect(ForgotPasswordPage.components.MobileHeader).toStrictEqual(
      MobileHeader
    );
  });

  it("has elements", () => {
    expect(wrapper.find("div").exists()).toBeTruthy();
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("container");
  });

  // Inspect the raw component options
  it("has data", () => {
    const expected = {
      forgotPassword: {
        email: "",
      },
    };

    expect(typeof ForgotPasswordPage.data).toBe("function");
    expect(ForgotPasswordPage.data()).toStrictEqual(expected);
  });

  it("has methods", () => {
    expect(ForgotPasswordPage.methods.onSubmit).toBeDefined();

    wrapper.vm.onSubmit();
  });
});
