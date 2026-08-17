import { shallowMount, createLocalVue } from "@vue/test-utils";
import NewPasswordSuccessPage from "@/pages/new-password/success";
import Navbar from "@/components/Navbar";
import Button from "@/components/Button";

import VueRouter from "vue-router";

const localVue = createLocalVue();
localVue.use(VueRouter);
const router = new VueRouter();

describe("NewPasswordSuccessPage", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(NewPasswordSuccessPage, { localVue, router });
  });

  it("renders", () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", () => {
    expect(NewPasswordSuccessPage.components.Navbar).toStrictEqual(Navbar);
    expect(NewPasswordSuccessPage.components.Button).toStrictEqual(Button);
  });

  it("has elements", () => {
    expect(wrapper.find("section").exists()).toBeTruthy();
    expect(wrapper.find("div").exists()).toBeTruthy();
    expect(wrapper.find("img").exists()).toBeTruthy();
    expect(wrapper.find("h1").exists()).toBeTruthy();
    expect(wrapper.find("h3").exists()).toBeTruthy();
  });

  it("has classes", () => {
    expect(wrapper.classes()).toContain("container-success-page");
  });
});
