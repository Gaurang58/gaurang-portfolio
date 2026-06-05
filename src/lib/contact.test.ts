import { describe, expect, it } from "vitest";
import { escapeHtml, parseContactSubmission } from "@/lib/contact";

const validSubmission = {
  name: "Alex Recruiter",
  email: "alex@example.com",
  company: "Example Ltd",
  opportunity: "Full-stack engineer",
  message: "I would like to discuss a full-stack engineering opportunity with you.",
  website: "",
};

describe("contact form validation", () => {
  it("accepts and normalises a valid submission", () => {
    const result = parseContactSubmission({ ...validSubmission, email: " ALEX@EXAMPLE.COM " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("alex@example.com");
  });

  it("rejects invalid required fields and honeypot submissions", () => {
    const result = parseContactSubmission({
      ...validSubmission,
      email: "invalid",
      message: "Too short",
      website: "spam.example",
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
      expect(result.errors.website).toBeDefined();
    }
  });

  it("escapes recruiter-supplied HTML", () => {
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
  });
});
