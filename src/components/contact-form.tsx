"use client";

import { Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ContactErrors } from "@/lib/contact";

type FormStatus = {
  state: "idle" | "submitting" | "success" | "error";
  message?: string;
  errors?: ContactErrors;
};

const initialStatus: FormStatus = { state: "idle" };

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>(initialStatus);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });
      const result = (await response.json()) as {
        message?: string;
        errors?: ContactErrors;
      };

      if (!response.ok) {
        setStatus({
          state: "error",
          message: result.message ?? "Something went wrong. Please try again.",
          errors: result.errors,
        });
        return;
      }

      form.reset();
      setStatus({ state: "success", message: result.message });
    } catch {
      setStatus({
        state: "error",
        message: "The message could not be sent. Please check your connection and try again.",
      });
    }
  }

  const errorFor = (field: keyof ContactErrors) => status.errors?.[field];

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <FormField label="Your name" name="name" error={errorFor("name")} required />
        <FormField label="Work email" name="email" type="email" error={errorFor("email")} required />
      </div>
      <div className="form-row">
        <FormField label="Company" name="company" error={errorFor("company")} />
        <FormField
          label="Role or opportunity"
          name="opportunity"
          error={errorFor("opportunity")}
          required
        />
      </div>
      <label className="form-field">
        <span>Message <b aria-hidden="true">*</b></span>
        <textarea
          name="message"
          rows={6}
          maxLength={3000}
          aria-invalid={Boolean(errorFor("message"))}
          aria-describedby={errorFor("message") ? "message-error" : undefined}
          placeholder="Share the role, team, location, and anything else that would be useful."
          required
        />
        {errorFor("message") && <small id="message-error">{errorFor("message")}</small>}
      </label>
      <label className="honeypot" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-footer">
        <p>By sending this form, your details will only be used to reply to your enquiry.</p>
        <button className="button button-primary submit-button" type="submit" disabled={status.state === "submitting"}>
          {status.state === "submitting" ? "Sending…" : "Send message"} <Send size={16} aria-hidden="true" />
        </button>
      </div>
      <div
        className={`form-status ${status.state === "success" ? "is-success" : ""} ${status.state === "error" ? "is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </div>
    </form>
  );
}

function FormField({
  label,
  name,
  type = "text",
  error,
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
  required?: boolean;
}) {
  const errorId = `${name}-error`;
  return (
    <label className="form-field">
      <span>{label} {required && <b aria-hidden="true">*</b>}</span>
      <input
        name={name}
        type={type}
        maxLength={type === "email" ? 160 : name === "company" ? 120 : 160}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required={required}
      />
      {error && <small id={errorId}>{error}</small>}
    </label>
  );
}
