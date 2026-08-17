import { shallowMount } from "@vue/test-utils";
import InfoAkunPage from "@/pages/dashboard/info-akun";
import Button from "@/components/Button";
import Divider from "@/components/Divider";
import MobileHeader from "@/components/MobileHeader";
import NomorModal from "@/components/InfoAkun/NomorModal";
import NomorKtpModal from "@/components/InfoAkun/NomorKtpModal";
import NamaLengkapModal from "@/components/InfoAkun/NamaLengkapModal";
import UploadSuccessModal from "@/components/InfoAkun/UploadSuccessModal";

describe("InfoAkunPage", () => {
  let wrapper;

  URL.createObjectURL = jest.fn();

  beforeEach(() => {
    wrapper = shallowMount(InfoAkunPage, {});
  });

  it("renders", async () => {
    expect(wrapper.exists()).toBeTruthy();
  });

  it("has components", async () => {
    expect(InfoAkunPage.components.Button).toStrictEqual(Button);
    expect(InfoAkunPage.components.Divider).toStrictEqual(Divider);
    expect(InfoAkunPage.components.NomorModal).toStrictEqual(NomorModal);
    expect(InfoAkunPage.components.MobileHeader).toStrictEqual(MobileHeader);
    expect(InfoAkunPage.components.NomorKtpModal).toStrictEqual(NomorKtpModal);
    expect(InfoAkunPage.components.NamaLengkapModal).toStrictEqual(
      NamaLengkapModal
    );
    expect(InfoAkunPage.components.UploadSuccessModal).toStrictEqual(
      UploadSuccessModal
    );
  });

  it("has elements", async () => {
    expect(wrapper.find("div").exists()).toBeTruthy();
  });

  it("has classes", async () => {
    expect(wrapper.classes()).toContain("container-main-info-akun");
  });

  // Inspect the raw component options
  it("has data", async () => {
    const expected = {
      akun: {
        namaLengkap: "",
        email: "johndoe@gmail.com",
        username: "johndoe20",
        nomorHp: "",
        nomorKtp: "",
        avatar: "",
      },

      selectedKtp: undefined,
      pathKtp: "",
      selectedSelfieKtp: undefined,
      pathSelfieKtp: "",

      // statusKtp: "SUSPEND", // "SUSPEND" || "WAIT_CONFIRM"

      nomorHpModalShow: false,
      successModalShow: false,
      namaModalShow: false,
      nomorKtpModalShow: false,
    };

    expect(typeof InfoAkunPage.data).toBe("function");
    expect(InfoAkunPage.name).toBe("InfoAkunPage");
    expect(InfoAkunPage.data()).toStrictEqual(expected);
  });

  it("has methods", async () => {
    expect(wrapper.vm.selectKtp).toBeDefined();
    expect(wrapper.vm.selectSelfieKtp).toBeDefined();
    expect(wrapper.vm.onHideNomorHpModalShow).toBeDefined();
    expect(wrapper.vm.onHideSuccessModalShow).toBeDefined();
    expect(wrapper.vm.onHideNamaModalShow).toBeDefined();
    expect(wrapper.vm.onHideNomorKtpModalShow).toBeDefined();

    wrapper.vm.selectKtp();
    wrapper.vm.selectSelfieKtp();
    wrapper.vm.onHideNomorHpModalShow();
    wrapper.vm.onHideSuccessModalShow();
    wrapper.vm.onHideNamaModalShow();
    wrapper.vm.onHideNomorKtpModalShow();
  });
});
