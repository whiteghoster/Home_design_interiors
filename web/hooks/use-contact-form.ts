"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import type { ContactFormContent } from "@/lib/payload";

type InquiryResponse = { message?: string };

export function useContactForm(copy?: ContactFormContent) {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const phone = String(values.get("phone") ?? "").trim();
    const state = String(values.get("state") ?? "").trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 8) {
      setStatus(copy?.invalidPhoneMessage || "Please enter a valid phone number.");
      return;
    }

    setPending(true);
    setStatus("");

    const payload = {
      name: String(values.get("name") ?? ""),
      email: `phone+${phoneDigits}@noemail.invalid`,
      phone,
      propertyType: "Apartment",
      bedrooms: 2,
      areaSqFt: 1200,
      scope: "Full home",
      finish: "Balanced",
      message: [
        "Callback requested for an interior design project.",
        state ? `State: ${state}.` : "",
      ]
        .filter(Boolean)
        .join(" "),
      consent: true,
      website: String(values.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as InquiryResponse;
      setStatus(
        response.ok
          ? copy?.successMessage || result.message || "Thanks — your inquiry has been received."
          : copy?.errorMessage || result.message || "Please try again shortly.",
      );
      if (response.ok && !payload.website) form.reset();
    } catch {
      setStatus(
        copy?.errorMessage ||
          "We could not send your inquiry just now. Please try again shortly.",
      );
    } finally {
      setPending(false);
    }
  }

  return { status, pending, handleSubmit };
}
