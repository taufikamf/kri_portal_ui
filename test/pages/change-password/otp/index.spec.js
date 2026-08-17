import { shallowMount } from "@vue/test-utils";
import ChangePasswordOtpPage from "@/pages/change-password/otp";
import PasswordOtpPage from "@/components/PasswordOtpPage";

describe("ChangePasswordOtpPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ChangePasswordOtpPage, {});
  });

  it("renders", async () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", async () => {
    expect(ChangePasswordOtpPage.components.PasswordOtpPage).toStrictEqual(
      PasswordOtpPage
    );
  });
});
