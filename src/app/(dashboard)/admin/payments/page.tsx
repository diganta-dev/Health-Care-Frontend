import PaymentsTable from "@/components/module/payments/payments-table";
import { CreditCard } from "lucide-react";

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm mb-1.5">
          <CreditCard className="size-3" />
          <span>Financial Ledger</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Platform Payments & Invoices
        </h1>
        <p className="text-xs text-slate-500">
          Audit all patient bKash payments, refunds, and download official PDF
          invoices or receipts.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo">
        <PaymentsTable isAdmin={true} />
      </div>
    </div>
  );
}
