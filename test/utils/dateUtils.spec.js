import {
  getDayName,
  getFullYear,
  getMonthName,
  randomDate,
} from "@/utils/dateUtils";

const date = new Date("2020-02-02");

describe("dateUtils", () => {
  it("Get full year", () => {
    const result = getFullYear(date);

    expect(typeof getFullYear).toBe("function");
    expect(result).toBe("2020");
  });

  it("Get month name", () => {
    const result = getMonthName(date);

    expect(typeof getMonthName).toBe("function");
    expect(result).toBe("Februari");
  });

  it("Get day name", () => {
    const result = getDayName(date);

    expect(typeof getDayName).toBe("function");
    expect(result).toBe("Minggu");
  });

  it("Random date", () => {
    expect(typeof randomDate).toBe("function");
  });
});
