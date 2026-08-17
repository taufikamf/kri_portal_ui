import { convertToAngka, convertToRupiah } from "@/utils/numberFormat";

const nominal = 100000;
const rupiah = "Rp 100.000";

describe("numberFormat", () => {
  it("Convert To Rupiah", () => {
    expect(typeof convertToRupiah).toBe("function");
    expect(typeof convertToRupiah(rupiah)).toBe("string");
    expect(convertToRupiah(nominal)).toBe(rupiah);
  });

  it("Convert To Angka", () => {
    expect(typeof convertToAngka).toBe("function");
    expect(typeof convertToAngka(rupiah)).toBe("number");
    expect(convertToAngka(rupiah)).toBe(nominal);
  });
});
