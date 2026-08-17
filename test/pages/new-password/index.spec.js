import { shallowMount, createLocalVue } from "@vue/test-utils";
import NewPasswordPage from "@/pages/new-password";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";

import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("NewPasswordPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(NewPasswordPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(NewPasswordPage.components.Navbar).toStrictEqual(Navbar);
    expect(NewPasswordPage.components.Button).toStrictEqual(Button);
    expect(NewPasswordPage.components.MobileHeader).toStrictEqual(MobileHeader);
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
      password: "",
      rePassword: "",
      passwordVisibility: false,
      rePasswordVisibility: false,
    };

    expect(typeof NewPasswordPage.data).toBe("function");
    expect(NewPasswordPage.data()).toStrictEqual(expected);
  });

  it("has methods", () => {
    expect(wrapper.vm.onSubmit).toBeDefined();

    wrapper.vm.onSubmit();
  });
});
