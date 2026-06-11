"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { submitContact } from "@/app/actions/leads";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(10, "Tell us a bit more"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    setBusy(true);
    const res = await submitContact(data);
    setBusy(false);
    if (res.ok) {
      toast.success("Message received. We'll reply shortly.");
      reset();
    } else {
      toast.error(res.error ?? "Something went wrong");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-8 space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold">Send a message</h2>
        <p className="text-sm text-muted-foreground mt-1">
          For general questions. For sourcing briefs, use{" "}
          <a href="/consultation" className="underline">
            Book Consultation
          </a>
          .
        </p>
      </div>

      <div className="space-y-1.5">
        <Label>Name *</Label>
        <Input {...register("name")} />
        {errors.name && <p className="text-[11px] text-red-400">{errors.name.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label>Email *</Label>
        <Input type="email" {...register("email")} />
        {errors.email && <p className="text-[11px] text-red-400">{errors.email.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label>Subject</Label>
        <Input {...register("subject")} />
      </div>

      <div className="space-y-1.5">
        <Label>Message *</Label>
        <Textarea rows={5} {...register("message")} />
        {errors.message && (
          <p className="text-[11px] text-red-400">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={busy}>
        {busy ? "Sending…" : "Send message"} <Send size={16} />
      </Button>
    </form>
  );
}
