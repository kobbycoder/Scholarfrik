"use client";

import { useState } from "react";

export type FormFieldConfig = {
  id: string;
  sort_order?: number;
  field_key: string;
  label: string;
  field_type: "input" | "radio" | "select" | "textarea";
  placeholder?: string | null;
  is_required?: boolean;
  options?: Array<{ value: string; label: string }> | null;
  help_text?: string | null;
};

interface EventRegistrationFormProps {
  eventId: string;
  fields: FormFieldConfig[];
  currentUserId: string | null;
  onSuccess?: () => void;
}

export default function EventRegistrationForm({
  eventId,
  fields,
  onSuccess,
}: EventRegistrationFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const required = fields.filter((f) => f.is_required !== false);
    for (const f of required) {
      if (!formData[f.field_key]?.trim()) {
        setError(`${f.label} is required`);
        return;
      }
    }
    setSubmitting(true);
    try {
      const res = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ form_data: formData }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error?.message ?? "Registration failed");
        return;
      }
      setSuccess(true);
      onSuccess?.();
    } catch (err) {
      setError(`Something went wrong. Please try again. ${err}`);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="font-semibold text-green-800">You’re registered!</p>
        <p className="mt-1 text-sm text-green-700">We’ll send you updates about this event.</p>
      </div>
    );
  }

  if (fields.length === 0) {
    return (
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
        No registration form configured for this event.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Register for this event</h3>
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</div>
      )}
      {fields.map((field) => (
        <div key={field.id} className="space-y-1">
          <label className="block text-sm font-medium text-gray-700">
            {field.label}
            {field.is_required !== false && <span className="text-red-500"> *</span>}
          </label>
          {field.field_type === "input" && (
            <input
              type="text"
              value={formData[field.field_key] ?? ""}
              onChange={(e) => handleChange(field.field_key, e.target.value)}
              placeholder={field.placeholder ?? undefined}
              required={field.is_required !== false}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-scholarfrik-accent focus:outline-none focus:ring-1 focus:ring-scholarfrik-accent"
            />
          )}
          {field.field_type === "textarea" && (
            <textarea
              value={formData[field.field_key] ?? ""}
              onChange={(e) => handleChange(field.field_key, e.target.value)}
              placeholder={field.placeholder ?? undefined}
              required={field.is_required !== false}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-scholarfrik-accent focus:outline-none focus:ring-1 focus:ring-scholarfrik-accent"
            />
          )}
          {field.field_type === "select" && (
            <select
              value={formData[field.field_key] ?? ""}
              onChange={(e) => handleChange(field.field_key, e.target.value)}
              required={field.is_required !== false}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-scholarfrik-accent focus:outline-none focus:ring-1 focus:ring-scholarfrik-accent"
            >
              <option value="">Select...</option>
              {(field.options ?? []).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
          {field.field_type === "radio" && (
            <div className="flex flex-wrap gap-4 pt-1">
              {(field.options ?? []).map((opt) => (
                <label key={opt.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={field.field_key}
                    value={opt.value}
                    checked={(formData[field.field_key] ?? "") === opt.value}
                    onChange={(e) => handleChange(field.field_key, e.target.value)}
                    className="h-4 w-4 border-gray-300 text-scholarfrik-accent focus:ring-scholarfrik-accent"
                  />
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
          )}
          {field.help_text && (
            <p className="text-xs text-gray-500">{field.help_text}</p>
          )}
        </div>
      ))}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-scholarfrik-accent px-4 py-3 font-medium text-white hover:bg-scholarfrik-accent/90 disabled:opacity-50"
      >
        {submitting ? "Submitting…" : "Submit registration"}
      </button>
    </form>
  );
}
