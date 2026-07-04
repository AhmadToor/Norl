"use client";

import { useCallback, useMemo, useState } from "react";
import { contactSchema, type ContactFormData } from "./contact-schema";

export type ContactState = {
  values: {
    name: string;
    email: string;
    subject: string;
    message: string;
    website: string;
    turnstileToken: string;
  };
  errors: Partial<Record<keyof ContactFormData, string>>;
  status: "idle" | "submitting" | "success" | "error";
  message: string;
};

const initialValues: ContactState["values"] = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
  turnstileToken: "",
};

export function useContact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ContactState["errors"]>({});
  const [status, setStatus] = useState<ContactState["status"]>("idle");
  const [message, setMessage] = useState("");

  const isValid = useMemo(() => {
    const result = contactSchema.safeParse(values);
    return result.success;
  }, [values]);

  const setField = useCallback(
    (field: keyof ContactState["values"], value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    },
    [],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
    setMessage("");
  }, []);

  const submit = useCallback(async () => {
    setStatus("submitting");
    setMessage("");

    const validation = contactSchema.safeParse(values);
    if (!validation.success) {
      const fieldErrors: ContactState["errors"] = {};
      const formatted = validation.error.format();
      for (const [key, value] of Object.entries(formatted) as Array<[
        keyof ContactState["errors"],
        unknown,
      ]>) {
        if (value && typeof value === "object" && "_errors" in value) {
          const issue = (value as { _errors: string[] })._errors[0];
          fieldErrors[key] = issue;
        }
      }
      setErrors(fieldErrors);
      setStatus("error");
      setMessage("Please correct the highlighted fields and try again.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.message || "Unable to send message");
      }

      reset();
      setStatus("success");
      setMessage("Your message was sent successfully. We’ll respond shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again later.",
      );
    }
  }, [reset, values]);

  return {
    values,
    errors,
    status,
    message,
    isValid,
    setField,
    submit,
    reset,
  };
}
