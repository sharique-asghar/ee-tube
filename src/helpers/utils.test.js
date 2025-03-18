import {
  capitalize,
  trimAndRemoveExtraSpace,
  decodeHTML,
  formatString,
} from "./utils";

describe("Utility Functions", () => {
  describe("capitalize", () => {
    it("should capitalize the first letter of each word", () => {
      const result = capitalize("hello world");
      expect(result).toBe("Hello World");
    });

    it("should handle single word strings", () => {
      const result = capitalize("hello");
      expect(result).toBe("Hello");
    });

    it("should not handle strings with multiple spaces between words", () => {
      const result = capitalize("hello   world");
      expect(result).toBe("Hello   World");
    });

    it("should return an empty string for an empty input", () => {
      const result = capitalize("");
      expect(result).toBe("");
    });
  });

  describe("trimAndRemoveExtraSpace", () => {
    it("should trim whitespace at the beginning and end", () => {
      const result = trimAndRemoveExtraSpace("   hello world   ");
      expect(result).toBe("hello world");
    });

    it("should remove multiple spaces between words", () => {
      const result = trimAndRemoveExtraSpace("hello    world");
      expect(result).toBe("hello world");
    });

    it("should handle multiple spaces and newlines", () => {
      const result = trimAndRemoveExtraSpace("   hello   \n\n  world   ");
      expect(result).toBe("hello world");
    });

    it("should return an empty string for an empty input", () => {
      const result = trimAndRemoveExtraSpace("");
      expect(result).toBe("");
    });
  });

  describe("decodeHTML", () => {
    it("should decode HTML entities correctly", () => {
      const result = decodeHTML("&quot;Hello World&quot;");
      expect(result).toBe('"Hello World"');
    });

    it("should handle multiple HTML entities in a string", () => {
      const result = decodeHTML("&amp; &lt; &gt;");
      expect(result).toBe("& < >");
    });

    it("should handle a string without HTML entities", () => {
      const result = decodeHTML("Hello World");
      expect(result).toBe("Hello World");
    });

    it("should handle an empty string", () => {
      const result = decodeHTML("");
      expect(result).toBe("");
    });
  });

  describe("formatString", () => {
    it("should decode HTML entities, remove extra spaces, and capitalize the string", () => {
      const result = formatString("   &quot;hello   world&quot;   ");
      expect(result).toBe('"Hello World"');
    });

    it("should format a string with multiple spaces", () => {
      const result = formatString("hello    world  example   ");
      expect(result).toBe("Hello World Example");
    });

    it("should format a string without HTML entities", () => {
      const result = formatString("hello    world");
      expect(result).toBe("Hello World");
    });

    it("should handle an empty string", () => {
      const result = formatString("");
      expect(result).toBe("");
    });
  });
});
