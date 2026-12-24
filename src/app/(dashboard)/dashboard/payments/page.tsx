import PaymentsTable from "@/components/module/payments/payments-table";
import { CreditCard } from "lucide-react";

export default function PatientPaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 shadow-skeuo-sm mb-1.5">
          <CreditCard className="size-3" />
          <span>Billing & Receipts</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          My Payments & Invoices
        </h1>
        <p className="text-xs text-slate-500">
          Review your bKash consultation payments and download PDF invoices or
          refund receipts.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo">
        <PaymentsTable isAdmin={false} />
      </div>
    </div>
  );
}
