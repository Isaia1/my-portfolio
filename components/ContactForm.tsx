"use client";

import { useState, type FormEvent, type FocusEvent } from "react";

type FormFields = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const initialValues: FormFields = {
  name: "",
  email: "",
  message: "",
};

function validateField(name: keyof FormFields, value: string): string {
  switch (name) {
    case "name":
      if (!value.trim()) return "Name is required.";
      if (value.trim().length < 2) return "Name must be at least 2 characters.";
      if (value.trim().length > 100) return "Name must be under 100 characters.";
      return "";
    case "email":
      if (!value.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
        return "Please enter a valid email address.";
      return "";
    case "message":
      if (!value.trim()) return "Message is required.";
      if (value.trim().length < 10)
        return "Message must be at least 10 characters.";
      if (value.trim().length > 1000)
        return "Message must be under 1,000 characters.";
      return "";
    default:
      return "";
  }
}

function validateForm(values: FormFields): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(values) as (keyof FormFields)[]).forEach((key) => {
    const error = validateField(key, values[key]);
    if (error) errors[key] = error;
  });
  return errors;
}

const fieldClass = (hasError: boolean) =>
  [
    "w-full rounded-lg border bg-surface-hover px-4 py-3 text-sm outline-none transition-all",
    "placeholder:text-muted/60",
    hasError
      ? "border-red-500/60 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
      : "border-border focus:border-accent/50 focus:ring-2 focus:ring-accent/20",
  ].join(" ");

export default function ContactForm() {
  const [values, setValues] = useState<FormFields>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormFields;

    setValues((prev) => ({ ...prev, [field]: value }));
    setIsSuccess(false);

    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const field = name as keyof FormFields;

    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);

    // Simulate submission — replace with your API route or email service
    await new Promise((resolve) => setTimeout(resolve, 1200));

    setIsSubmitting(false);
    setIsSuccess(true);
    setValues(initialValues);
    setTouched({});
    setErrors({});
  };

  const showError = (field: keyof FormFields) =>
    touched[field] && errors[field];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 card-glow sm:space-y-6 sm:p-8"
      aria-label="Contact form"
    >
      {isSuccess && (
        <div
          role="status"
          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        >
          Message sent successfully! I&apos;ll get back to you soon.
        </div>
      )}

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          Name <span className="text-red-400" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Your name"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!showError("name")}
          aria-describedby={showError("name") ? "name-error" : undefined}
          className={fieldClass(!!showError("name"))}
        />
        {showError("name") && (
          <p id="name-error" role="alert" className="mt-1.5 text-sm text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email <span className="text-red-400" aria-hidden="true">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="you@example.com"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!showError("email")}
          aria-describedby={showError("email") ? "email-error" : undefined}
          className={fieldClass(!!showError("email"))}
        />
        {showError("email") && (
          <p id="email-error" role="alert" className="mt-1.5 text-sm text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="message" className="text-sm font-medium">
            Message <span className="text-red-400" aria-hidden="true">*</span>
          </label>
          <span className="text-xs text-muted" aria-live="polite">
            {values.message.length}/1000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          rows={5}
          maxLength={1000}
          placeholder="Tell me about your project..."
          aria-required="true"
          aria-invalid={!!showError("message")}
          aria-describedby={showError("message") ? "message-error" : undefined}
          className={`${fieldClass(!!showError("message"))} min-h-[120px] resize-y sm:min-h-[140px]`}
        />
        {showError("message") && (
          <p id="message-error" role="alert" className="mt-1.5 text-sm text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-accent py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      <p className="text-center text-xs text-muted">
        Fields marked with <span className="text-red-400">*</span> are required.
      </p>
    </form>
  );
}
