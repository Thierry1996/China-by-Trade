"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitConsultation } from "@/app/actions/leads";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(6, "Phone is required"),
  company: z.string().optional(),
  country: z.string().min(2, "Country is required"),
  product: z.string().min(3, "Tell us what you want to source"),
  quantity: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function ConsultationForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    try {
      const res = await submitConsultation(data);
      if (res.ok) {
        toast.success("Thanks — we'll be in touch within 24 hours.");
        reset();
      } else {
        toast.error(res.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold">Sourcing Brief</h2>
        <p className="text-sm text-muted-foreground mt-1">
          The more detail, the faster we can quote.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Full name *" error={errors.name?.message}>
          <Input placeholder="Jane Doe" {...register("name")} />
        </Field>
        <Field label="Company" error={errors.company?.message}>
          <Input placeholder="Acme Imports Ltd." {...register("company")} />
        </Field>
        <Field label="Email *" error={errors.email?.message}>
          <Input type="email" placeholder="you@company.com" {...register("email")} />
        </Field>
        <Field label="Phone / WhatsApp *" error={errors.phone?.message}>
          <Input placeholder="+234 ..." {...register("phone")} />
        </Field>
        <Field label="Country *" error={errors.country?.message}>
          <Input placeholder="Nigeria" {...register("country")} />
        </Field>
        <Field label="Estimated budget (USD)" error={errors.budget?.message}>
          <Input placeholder="$15,000" {...register("budget")} />
        </Field>
      </div>

      <Field label="What do you want to source? *" error={errors.product?.message}>
        <Input
          placeholder="e.g. 1,000 pairs of leather safety boots"
          {...register("product")}
        />
      </Field>

      <Field label="Order quantity / MOQ target" error={errors.quantity?.message}>
        <Input placeholder="500 pairs, 1 x 40HQ container..." {...register("quantity")} />
      </Field>

      <Field label="Additional notes" error={errors.message?.message}>
        <Textarea
          rows={4}
          placeholder="Target ports, certifications, timing, branding..."
          {...register("message")}
        />
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Sending…" : "Submit brief"} <Send size={16} />
      </Button>
      <p className="text-[11px] text-muted-foreground text-center">
        We respond within 24 hours. Your data is processed under our{" "}
        <a href="/legal/privacy" className="underline hover:text-foreground">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-[11px] text-red-400">{error}</p>}
    </div>
  );
}
