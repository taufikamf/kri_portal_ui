import { shallowMount } from "@vue/test-utils";
import DashboardPage from "@/pages/dashboard";
import Navbar from "@/components/Navbar";
import Wallet from "@/components/Wallet";
import MobileHeader from "@/components/MobileHeader";
import Sidebar from "@/components/Sidebar";

describe("DashboardPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(DashboardPage, {});
  });

  it("renders", async () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", async () => {
    expect(DashboardPage.components.Navbar).toStrictEqual(Navbar);
    expect(DashboardPage.components.Wallet).toStrictEqual(Wallet);
    expect(DashboardPage.components.MobileHeader).toStrictEqual(MobileHeader);
    expect(DashboardPage.components.Sidebar).toStrictEqual(Sidebar);
  });

  it("has elements", async () => {
    expect(wrapper.find("div").exists()).toBeTruthy();
  });

  it("has classes", async () => {
    expect(wrapper.classes()).toContain("container-dashboard");
  });

  // Inspect the raw component options
  it("has data", async () => {
    const expected = {
      logoutModalShow: false,
    };

    expect(typeof DashboardPage.data).toBe("function");
    expect(DashboardPage.name).toBe("DashboardPage");
    expect(DashboardPage.data()).toStrictEqual(expected);
  });

  it("has methods", async () => {
    expect(wrapper.vm.onHideLogoutModalShow).toBeDefined();
    wrapper.vm.onHideLogoutModalShow();
  });
});
