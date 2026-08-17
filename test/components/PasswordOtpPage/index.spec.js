import { shallowMount, createLocalVue } from "@vue/test-utils";
import PasswordOtpPage from "@/components/PasswordOtpPage";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";

import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("PasswordOtpPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(PasswordOtpPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(PasswordOtpPage.components.Navbar).toStrictEqual(Navbar);
    expect(PasswordOtpPage.components.Button).toStrictEqual(Button);
    expect(PasswordOtpPage.components.MobileHeader).toStrictEqual(MobileHeader);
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
      otp: ["", "", "", ""],
    };

    expect(typeof PasswordOtpPage.data).toBe("function");
    expect(PasswordOtpPage.data()).toStrictEqual(expected);
  });

  it("has methods", () => {
    expect(PasswordOtpPage.methods.onChange).toBeDefined();
    expect(PasswordOtpPage.methods.onSubmit).toBeDefined();

    wrapper.vm.onChange("1", 0);
    wrapper.vm.onChange("1", 1);
    wrapper.vm.onChange("1", 2);
    wrapper.vm.onChange("1", 3);

    wrapper.vm.onChange("", 0);
    wrapper.vm.onChange("", 1);
    wrapper.vm.onChange("", 2);
    wrapper.vm.onChange("", 3);

    wrapper.vm.onChange("", 4);

    wrapper.vm.onSubmit();
  });
});
