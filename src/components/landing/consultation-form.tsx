"use client";

import { useId, useState, type FormEvent } from "react";
import { consultationTopics, headcountBands } from "@/content/consultation";
import { site } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

type FieldName =
  | "fullName"
  | "company"
  | "role"
  | "email"
  | "phone"
  | "employees"
  | "topic"
  | "message";

type Errors = Partial<Record<FieldName | "form", string>>;

const FIELD_NAMES: FieldName[] = [
  "fullName",
  "company",
  "role",
  "email",
  "phone",
  "employees",
  "topic",
  "message",
];

export function ConsultationForm({ initialPlan }: { initialPlan?: string }) {
  const baseId = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const fieldId = (name: FieldName) => `${baseId}-${name}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const values = Object.fromEntries(
      FIELD_NAMES.map((name) => [name, String(data.get(name) ?? "").trim()]),
    ) as Record<FieldName, string>;

    const nextErrors: Errors = {};

    if (!values.fullName) nextErrors.fullName = "Please tell us your name.";
    if (!values.company) nextErrors.company = "Please add your organisation.";
    if (!values.role) nextErrors.role = "Please add your role.";
    if (!values.email) {
      nextErrors.email = "Please add a work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please check the email address.";
    }
    if (!values.employees) nextErrors.employees = "Please choose a team size.";
    if (!values.topic) nextErrors.topic = "Please choose a topic.";

    const firstInvalid = FIELD_NAMES.find((name) => nextErrors[name]);
    if (firstInvalid) {
      setErrors(nextErrors);
      const field = form.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    setStatus("submitting");
    setErrors({});

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "consultation", plan: initialPlan, ...values }),
      });

      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrors({
        form: `Something went wrong sending the form. Please email ${site.email} or call ${site.phone}.`,
      });
    }
  }

  if (status === "success") {
    return (
      <div className="panel" role="status" aria-live="polite">
        <div className="eye">Request Received</div>
        <h2 className="panel-title">Thank you — we’ll be in touch.</h2>
        <p className="panel-note">
          We reply within one working day. If it is urgent, call or WhatsApp{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
        <button
          type="button"
          className="btn"
          onClick={() => setStatus("idle")}
        >
          Send another request →
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="panel consult-form"
      aria-labelledby={`${baseId}-heading`}
    >
      <h2 id={`${baseId}-heading`} className="panel-title">
        Request your consultation
      </h2>
      <p className="panel-note">
        A 30-minute conversation about your workforce, sites and priorities. No
        cost, no obligation.
      </p>
      {initialPlan ? (
        <p className="form-plan">
          Enquiry about the <strong>{initialPlan}</strong> programme.
        </p>
      ) : null}

      <div className="form-grid">
        <div className="field">
          <label className="field-label" htmlFor={fieldId("fullName")}>
            Full name
          </label>
          <input
            id={fieldId("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            className="field-input"
            aria-invalid={errors.fullName ? "true" : undefined}
            aria-describedby={
              errors.fullName ? `${fieldId("fullName")}-error` : undefined
            }
          />
          {errors.fullName ? (
            <p
              id={`${fieldId("fullName")}-error`}
              className="field-error"
            >
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={fieldId("company")}>
            Company
          </label>
          <input
            id={fieldId("company")}
            name="company"
            type="text"
            autoComplete="organization"
            className="field-input"
            aria-invalid={errors.company ? "true" : undefined}
            aria-describedby={
              errors.company ? `${fieldId("company")}-error` : undefined
            }
          />
          {errors.company ? (
            <p id={`${fieldId("company")}-error`} className="field-error">
              {errors.company}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={fieldId("role")}>
            Role / job title
          </label>
          <input
            id={fieldId("role")}
            name="role"
            type="text"
            autoComplete="organization-title"
            className="field-input"
            aria-invalid={errors.role ? "true" : undefined}
            aria-describedby={
              errors.role ? `${fieldId("role")}-error` : undefined
            }
          />
          {errors.role ? (
            <p id={`${fieldId("role")}-error`} className="field-error">
              {errors.role}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={fieldId("email")}>
            Work email
          </label>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            className="field-input"
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={
              errors.email ? `${fieldId("email")}-error` : undefined
            }
          />
          {errors.email ? (
            <p id={`${fieldId("email")}-error`} className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label className="field-label" htmlFor={fieldId("phone")}>
            Phone / WhatsApp <span>(optional)</span>
          </label>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field-input"
          />
        </div>

        <div className="field">
          <label className="field-label" htmlFor={fieldId("employees")}>
            Number of employees
          </label>
          <select
            id={fieldId("employees")}
            name="employees"
            defaultValue=""
            className="field-input"
            aria-invalid={errors.employees ? "true" : undefined}
            aria-describedby={
              errors.employees ? `${fieldId("employees")}-error` : undefined
            }
          >
            <option value="" disabled>
              Select…
            </option>
            {headcountBands.map((band) => (
              <option key={band} value={band}>
                {band}
              </option>
            ))}
          </select>
          {errors.employees ? (
            <p id={`${fieldId("employees")}-error`} className="field-error">
              {errors.employees}
            </p>
          ) : null}
        </div>

        <div className="field full">
          <label className="field-label" htmlFor={fieldId("topic")}>
            What would you like to tackle?
          </label>
          <select
            id={fieldId("topic")}
            name="topic"
            defaultValue=""
            className="field-input"
            aria-invalid={errors.topic ? "true" : undefined}
            aria-describedby={
              errors.topic ? `${fieldId("topic")}-error` : undefined
            }
          >
            <option value="" disabled>
              Select…
            </option>
            {consultationTopics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
          {errors.topic ? (
            <p id={`${fieldId("topic")}-error`} className="field-error">
              {errors.topic}
            </p>
          ) : null}
        </div>

        <div className="field full">
          <label className="field-label" htmlFor={fieldId("message")}>
            Anything else we should know? <span>(optional)</span>
          </label>
          <textarea
            id={fieldId("message")}
            name="message"
            rows={4}
            className="field-input"
          />
        </div>
      </div>

      {errors.form ? (
        <p role="alert" className="form-error">
          {errors.form}
        </p>
      ) : null}

      <div className="form-actions">
        <p className="form-fine">
          Your details stay confidential. We never share employee or company
          information.
        </p>
        <button
          type="submit"
          className="btn"
          disabled={status === "submitting"}
        >
          {status === "submitting"
            ? "Sending…"
            : "Request my consultation →"}
        </button>
      </div>
    </form>
  );
}
