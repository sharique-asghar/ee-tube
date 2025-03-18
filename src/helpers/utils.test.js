import {
  capitalize,
  trimAndRemoveExtraSpace,
  decodeHTML,
  formatString,
  formatDateTime,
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

  describe("formatDateTime", () => {
    it('should return "0 seconds ago" for the current date and time', () => {
      const now = new Date().toISOString();
      expect(formatDateTime(now)).toBe("0 second ago");
    });

    it('should return "1 second ago" for 1 second ago', () => {
      const now = new Date();
      const oneSecondAgo = new Date(now.getTime() - 1000).toISOString();
      expect(formatDateTime(oneSecondAgo)).toBe("1 second ago");
    });

    it('should return "2 seconds ago" for 2 seconds ago', () => {
      const now = new Date();
      const twoSecondsAgo = new Date(now.getTime() - 2000).toISOString();
      expect(formatDateTime(twoSecondsAgo)).toBe("2 seconds ago");
    });

    it('should return "1 minute ago" for 1 minute ago', () => {
      const now = new Date();
      const oneMinuteAgo = new Date(now.getTime() - 60000).toISOString();
      expect(formatDateTime(oneMinuteAgo)).toBe("1 minute ago");
    });

    // Test case for a time difference of 1 hour
    it('should return "1 hour ago" for 1 hour ago', () => {
      const now = new Date();
      const oneHourAgo = new Date(now.getTime() - 3600000).toISOString();
      expect(formatDateTime(oneHourAgo)).toBe("1 hour ago");
    });

    // Test case for a time difference of 1 day
    it('should return "1 day ago" for 1 day ago', () => {
      const now = new Date();
      const oneDayAgo = new Date(now.getTime() - 86400000).toISOString();
      expect(formatDateTime(oneDayAgo)).toBe("1 day ago");
    });

    // Test case for a time difference of 3 days
    it('should return "3 days ago" for 3 days ago', () => {
      const now = new Date();
      const threeDaysAgo = new Date(now.getTime() - 3 * 86400000).toISOString();
      expect(formatDateTime(threeDaysAgo)).toBe("3 days ago");
    });

    // Test case for a time difference of 2 months (approximately 60 days)
    it('should return "2 months ago" for 60 days ago', () => {
      const now = new Date();
      const twoMonthsAgo = new Date(
        now.getTime() - 60 * 86400000
      ).toISOString();
      expect(formatDateTime(twoMonthsAgo)).toBe("2 months ago");
    });

    // Test case for a time difference of 1 year (approximately 365 days)
    it('should return "1 year ago" for 365 days ago', () => {
      const now = new Date();
      const oneYearAgo = new Date(now.getTime() - 365 * 86400000).toISOString();
      expect(formatDateTime(oneYearAgo)).toBe("1 year ago");
    });

    // Test case for a time difference of 2 years (approximately 730 days)
    it('should return "2 years ago" for 730 days ago', () => {
      const now = new Date();
      const twoYearsAgo = new Date(
        now.getTime() - 730 * 86400000
      ).toISOString();
      expect(formatDateTime(twoYearsAgo)).toBe("2 years ago");
    });
  });
});
