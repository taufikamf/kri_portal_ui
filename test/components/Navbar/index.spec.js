import Navbar from "@/components/Navbar";
import { shallowMount } from "@vue/test-utils";

describe("Navbar/index.vue", () => {
  let wrapper;
  beforeEach(() => {
    wrapper = shallowMount(Navbar, {});
  });

  // Inspect the raw component options
  it("has data", () => {
    const expected = {
      isShowMenu: false,
      menus: [
        {
          label: "News",
          href: "/news",
        },
        {
          label: "Event",
          href: "/events",
        },
        {
          label: "Program",
          href: "/programs",
        },
        {
          label: "Contact Us",
          href: "/contact-us",
        },
      ],
    };

    expect(typeof Navbar.data).toBe("function");
    expect(Navbar.name).toBe("Navbar");
    expect(Navbar.data()).toStrictEqual(expected);
  });

  // it's also easy to check for the existence of elements
  it("has a button", () => {
    expect(wrapper.find("button").exists()).toBeTruthy();
  });
});
