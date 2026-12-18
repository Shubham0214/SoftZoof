"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Plus, Send, Trash2 } from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_CATEGORIES,
  TIMELINE_OPTIONS,
  inquirySchema,
  type InquiryInput,
} from "@backend/validation/schemas";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

export function InquiryForm({ defaultProjectType }: { defaultProjectType?: string }) {
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [refUrlInput, setRefUrlInput] = React.useState("");
  const startedAtRef = React.useRef<number>(Date.now());

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema) as never,
    defaultValues: {
      name: "",
      email: "",
      company: "",
      country: "",
      project_type: defaultProjectType || "Web Applications",
      budget_currency: "USD",
      budget_range: BUDGET_RANGES.USD[1],
      timeline: TIMELINE_OPTIONS[1],
      description: "",
      reference_urls: [],
      website_hp: "",
    },
  });

  const currency = watch("budget_currency");
  const referenceUrls = watch("reference_urls") ?? [];

  React.useEffect(() => {
    setValue("budget_range", BUDGET_RANGES[currency][1]);
  }, [currency, setValue]);

  const addReferenceUrl = () => {
    const trimmed = refUrlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\/.+/i.test(trimmed)) {
      toast.error("Reference URL must start with http:// or https://");
      return;
    }
    if (referenceUrls.length >= 5) {
      toast.error("Maximum 5 reference URLs allowed.");
      return;
    }
    setValue("reference_urls", [...referenceUrls, trimmed], { shouldValidate: true });
    setRefUrlInput("");
  };

  const removeReferenceUrl = (index: number) => {
    setValue(
      "reference_urls",
      referenceUrls.filter((_, i) => i !== index),
      { shouldValidate: true }
    );
  };

  const onSubmit = async (values: InquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          form_started_at: startedAtRef.current,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        const msg = data.error || "Could not submit your inquiry. Please try again.";
        setServerError(msg);
        toast.error(msg);
        return;
      }

      setSubmittedId(data.id ?? "received");
      toast.success("Inquiry submitted successfully!");
      reset();
    } catch {
      const msg = "Network error while submitting your inquiry.";
      setServerError(msg);
      toast.error(msg);
    }
  };

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-[#DFE1DB] bg-white p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8FF48] text-[#111315]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-5 font-heading text-2xl font-bold text-[#17191A]">
          Thank you — we&apos;ve received your inquiry.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#525658]">
          Our team will review your project brief and respond within 1–2
          business days.
        </p>
        <p className="mt-4 font-mono text-xs text-[#777B7B]">
          Reference ID: {submittedId}
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => {
            startedAtRef.current = Date.now();
            setSubmittedId(null);
          }}
        >
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#DFE1DB] bg-white p-6 sm:p-10 space-y-6"
    >
      {/* Honeypot field hidden from human users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Website</label>
        <input
          id="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website_hp")}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {serverError}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="Aarav Sharma" {...register("name")} />
          {errors.name && (
            <p className="text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="aarav@company.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company / Organization</Label>
          <Input
            id="company"
            placeholder="Optional"
            {...register("company")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="country">Country *</Label>
          <Input
            id="country"
            placeholder="India, USA, UK..."
            {...register("country")}
          />
          {errors.country && (
            <p className="text-xs text-red-600">{errors.country.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="project_type">Project Type *</Label>
          <select
            id="project_type"
            {...register("project_type")}
            className="flex h-11 w-full rounded-xl border border-[#DFE1DB] bg-white px-3.5 text-sm text-[#17191A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF48]"
          >
            {PROJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
            <option value="Custom / Multiple">Custom / Multiple</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="timeline">Target Timeline *</Label>
          <select
            id="timeline"
            {...register("timeline")}
            className="flex h-11 w-full rounded-xl border border-[#DFE1DB] bg-white px-3.5 text-sm text-[#17191A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF48]"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="space-y-2">
          <Label>Currency *</Label>
          <div className="grid grid-cols-2 gap-2">
            {(["USD", "INR"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setValue("budget_currency", curr)}
                className={`h-11 rounded-xl border font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  currency === curr
                    ? "border-[#111315] bg-[#111315] text-[#C8FF48]"
                    : "border-[#DFE1DB] bg-white text-[#17191A] hover:bg-[#EEEEEA]"
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="budget_range">Estimated Budget ({currency}) *</Label>
          <select
            id="budget_range"
            {...register("budget_range")}
            className="flex h-11 w-full rounded-xl border border-[#DFE1DB] bg-white px-3.5 text-sm text-[#17191A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF48]"
          >
            {BUDGET_RANGES[currency].map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Project Description *</Label>
        <Textarea
          id="description"
          rows={5}
          placeholder="Tell us about your product goals, core users, key features, or existing systems..."
          {...register("description")}
        />
        {errors.description && (
          <p className="text-xs text-red-600">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="ref_url">Reference URLs (Optional)</Label>
        <div className="flex gap-2">
          <Input
            id="ref_url"
            type="url"
            value={refUrlInput}
            onChange={(e) => setRefUrlInput(e.target.value)}
            placeholder="https://example.com"
          />
          <Button type="button" variant="outline" onClick={addReferenceUrl}>
            <Plus className="h-4 w-4" />
            Add
          </Button>
        </div>
        {referenceUrls.length > 0 && (
          <ul className="mt-2 space-y-1.5">
            {referenceUrls.map((url, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between rounded-lg border border-[#EEEEEA] bg-[#F7F7F2] px-3 py-1.5 text-xs"
              >
                <span className="truncate">{url}</span>
                <button
                  type="button"
                  onClick={() => removeReferenceUrl(idx)}
                  aria-label="Remove reference URL"
                  className="text-[#777B7B] hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Button
        type="submit"
        size="lg"
        variant="primary"
        disabled={isSubmitting}
        className="w-full sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
          </>
        ) : (
          <>
            Submit Project Inquiry <Send className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  );
}
