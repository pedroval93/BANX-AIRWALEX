import { describe, expect, it } from "vitest";
import { HOLDER_NAME_MAX, parseHolderName } from "./holder-name";

describe("parseHolderName", () => {
  it("cleans the spaces the admin typed", () => {
    expect(parseHolderName("  Ana   López ")).toEqual({ name: "Ana López" });
  });

  it("clears the name when the field is left empty", () => {
    expect(parseHolderName("   ")).toEqual({ name: null });
  });

  it("accepts a name as long as fits on the card", () => {
    const longest = "A".repeat(HOLDER_NAME_MAX);
    expect(parseHolderName(longest)).toEqual({ name: longest });
  });

  it("rejects a name that would not fit on the card", () => {
    expect(parseHolderName("A".repeat(HOLDER_NAME_MAX + 1))).toEqual({
      error: `Máximo ${HOLDER_NAME_MAX} caracteres.`,
    });
  });
});
