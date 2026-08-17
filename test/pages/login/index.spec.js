import VueRouter from "vue-router";
import { shallowMount, createLocalVue } from "@vue/test-utils";
import LoginPage from "@/pages/login";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";
import MobileHeader from "@/components/MobileHeader";
import Spinner from "@/components/Spinner";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("LoginPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(LoginPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(LoginPage.components.Navbar).toStrictEqual(Navbar);
    expect(LoginPage.components.Button).toStrictEqual(Button);
    expect(LoginPage.components.MobileHeader).toStrictEqual(MobileHeader);
    expect(LoginPage.components.Spinner).toStrictEqual(Spinner);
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
      login: {
        username: "",
        password: "",
      },
      passwordVisibility: false,
    };

    expect(typeof LoginPage.data).toBe("function");
    expect(LoginPage.name).toBe("LoginPage");
    expect(LoginPage.data()).toStrictEqual(expected);
  });

  it("has methods", () => {
    expect(wrapper.vm.onLogin).toBeDefined();
    wrapper.vm.onLogin();
  });
});
