"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import type { ContactFormContent } from "@/lib/payload";
import { useContactForm } from "@/hooks/use-contact-form";

export function ContactForm({ copy }: { copy?: ContactFormContent }) {
  const { status, pending, handleSubmit } = useContactForm(copy);

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-fields">
        <label>
          {copy?.nameLabel || "Full name"}
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
          />
        </label>
        <label>
          {copy?.phoneLabel || "Phone number"}
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            minLength={8}
            maxLength={32}
            placeholder={copy?.phonePlaceholder || "+91 98765 43210"}
          />
        </label>
        <label>
          {copy?.stateLabel || "State"}{" "}
          <span className="optional-label">
            {copy?.stateOptionalLabel || "OPTIONAL"}
          </span>
          <select name="state" defaultValue="">
            <option value="">
              {copy?.statePlaceholder || "Select a state"}
            </option>
            {(copy?.stateOptions || []).map((state, index) => (
              <option key={state.label || index}>{state.label}</option>
            ))}
          </select>
        </label>
        <label className="honeypot" aria-hidden="true">
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="contact-legal-note">
        {copy?.consentText ||
          "By submitting, you agree we may contact you about your project."}
      </p>
      <div className="contact-submit-row">
        <button className="contact-submit" type="submit" disabled={pending}>
          {pending ? (
            <>
              {copy?.sendingLabel || "Sending"}{" "}
              <LoaderCircle size={16} className="spin" aria-hidden="true" />
            </>
          ) : (
            <>
              {copy?.submitLabel || "Submit"}{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </>
          )}
        </button>
        <p className="contact-status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}
