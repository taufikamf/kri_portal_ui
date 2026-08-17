import { shallowMount } from "@vue/test-utils";
import ForgotPasswordOtpPage from "@/pages/forgot-password/otp";
import PasswordOtpPage from "@/components/PasswordOtpPage";

describe("ForgotPasswordOtpPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ForgotPasswordOtpPage, {});
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(ForgotPasswordOtpPage.components.PasswordOtpPage).toStrictEqual(
      PasswordOtpPage
    );
  });
});
