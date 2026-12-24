import FaqAccordion, {
  type FaqItem,
} from "@/components/module/faq/faq-accordion";
import { Button } from "@/components/ui/button";
import { HelpCircle, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ & Help Center — PH HealthCare",
  description:
    "Frequently asked questions about booking appointments, bKash payments, refunds, medical records, prescriptions, and doctor applications.",
};

const FAQ_ITEMS: FaqItem[] = [
  {
    category: "Appointments",
    question: "How do I book an appointment with a doctor?",
    answer:
      "Open the Find Doctors page, choose a verified specialist, and select an open consultation slot on their profile. Sign in with a patient account and complete payment via bKash to confirm your serial number and joining time.",
  },
  {
    category: "Appointments",
    question: "When will I receive my video consultation link?",
    answer:
      "Your video consultation link is securely hidden until payment is confirmed. Once your appointment status changes to Confirmed, the link appears on your My Appointments card and inside your confirmation email/invoice.",
  },
  {
    category: "Appointments",
    question: "Can I cancel a booked appointment and get a refund?",
    answer:
      "Yes. Pending appointments can be cancelled at any time. Confirmed, paid appointments cancelled at least 1 hour before the scheduled start time are eligible for a bKash refund, and you can download the refund receipt PDF afterward.",
  },
  {
    category: "Payments",
    question: "Which payment methods are supported?",
    answer:
      "Consultations are billed transparently in Bangladeshi Taka (BDT) through bKash Tokenized Checkout. You can download your official invoice PDF anytime from My Appointments or My Payments.",
  },
  {
    category: "Payments",
    question: "What happens if my bKash payment fails or is cancelled?",
    answer:
      "Your appointment remains in Pending Payment status so you can safely retry the payment later using the 'Pay with bKash' button inside My Appointments without re-entering doctor details.",
  },
  {
    category: "Records & Rx",
    question: "What file types can I upload as medical records?",
    answer:
      "You can upload PDF, JPG, PNG, or WEBP files up to 10 MB per appointment. Only you and the attending physician assigned to that appointment can view the uploaded report.",
  },
  {
    category: "Records & Rx",
    question: "How do I get my prescription after the consultation?",
    answer:
      "After your doctor marks the session as Completed and writes your digital prescription, a PDF copy is automatically emailed to you and stays permanently available via the Prescription button on My Appointments.",
  },
  {
    category: "Accounts",
    question: "Can doctors or admins sign in with Google?",
    answer:
      "Google sign-in is enabled specifically for patient accounts. Approved doctors and administrators should sign in using their registered email and password.",
  },
  {
    category: "Accounts",
    question: "How do I apply to practice as a doctor on PH HealthCare?",
    answer:
      "Visit the Join as Doctor page, enter your BMDC license number and qualifications, upload your CV/Resume (PDF or image, max 10 MB), and verify your email OTP. Once our board approves your application, your login credentials will be emailed to you.",
  },
  {
    category: "Accounts",
    question: "I forgot my password. How can I reset it?",
    answer:
      "Click 'Forgot password?' on the Sign In page, request a 6-digit OTP to your verified email, and enter the OTP along with a strong new password (8+ characters with upper, lower, number, and special character).",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800 shadow-skeuo-sm">
          <HelpCircle className="size-3.5 text-blue-600" />
          <span>Help Center</span>
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-700 to-teal-600 bg-clip-text text-transparent">
            Questions
          </span>
        </h1>
        <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Quick answers on booking visits, bKash payments, refunds, uploaded
          records, prescriptions, and doctor onboarding.
        </p>
      </div>

      <FaqAccordion items={FAQ_ITEMS} />

      <div className="rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50 p-8 text-center shadow-skeuo-md space-y-4">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
          <MessageSquare className="size-6" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-900">
            Still Have a Question?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Explore our step-by-step guide or reach out to our care concierge
            team directly.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <Link href="/contact">
            <Button>Contact Support</Button>
          </Link>
          <Link href="/how-it-works">
            <Button variant="outline">How It Works</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
