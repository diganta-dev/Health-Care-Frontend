"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.add({
        title: "Incomplete Form",
        description: "Please fill in your name, email, and message.",
        type: "warning",
      });
      return;
    }

    setSubmitted(true);
    toast.add({
      title: "Inquiry Recorded (Preview)",
      description:
        "This contact form is static. For urgent help, call +880 1800 123 456 or email care@ph-healthcare.com.",
      type: "success",
    });
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/50 p-8 text-center space-y-4">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="size-7" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-black text-slate-900">
            Thank You, {name}
          </h3>
          <p className="text-xs text-slate-600 max-w-sm leading-relaxed">
            Your message preview for <strong>{topic}</strong> has been noted.
            Because this page is static, please reach our care desk directly at{" "}
            <span className="font-semibold text-slate-900">
              care@ph-healthcare.com
            </span>{" "}
            or{" "}
            <span className="font-semibold text-slate-900">
              +880 1800 123 456
            </span>
            .
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="contact-name">Full Name</FieldLabel>
          <Input
            id="contact-name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="contact-email">Email Address</FieldLabel>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>
      </div>

      <Field>
        <FieldLabel htmlFor="contact-topic">Topic</FieldLabel>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="h-10 w-full rounded-xl border border-slate-300/80 bg-white px-3 text-sm outline-none focus-visible:border-blue-600 focus-visible:ring-3 focus-visible:ring-blue-500/20"
        >
          <option value="General Support">General Support</option>
          <option value="Appointment Booking">Appointment Booking</option>
          <option value="bKash Billing & Refund">bKash Billing & Refund</option>
          <option value="Doctor Onboarding">Doctor Onboarding</option>
          <option value="Technical Assistance">Technical Assistance</option>
        </select>
      </Field>

      <Field>
        <FieldLabel htmlFor="contact-message">Message</FieldLabel>
        <Textarea
          id="contact-message"
          rows={4}
          placeholder="Tell us how we can assist you..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </Field>

      <Button type="submit" className="w-full sm:w-auto">
        <Send className="size-4" />
        Send Message
      </Button>
      <p className="text-[11px] text-slate-400">
        Note: Static inquiry form preview — for immediate assistance use the
        phone or email details beside this form.
      </p>
    </form>
  );
}
