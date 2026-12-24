"use client";

import AvatarUploadCard from "@/components/module/profile/avatar-upload-card";
import { Badge } from "@/components/ui/badge";
import { useMe } from "@/hooks";
import { UserCog } from "lucide-react";

export default function PatientProfilePage() {
  const { data: meData } = useMe();
  const user = meData?.data;

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700 shadow-skeuo-sm mb-1.5">
          <UserCog className="size-3" />
          <span>Account Settings</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          My Profile
        </h1>
        <p className="text-xs text-slate-500">
          View your account details and update your profile picture.
        </p>
      </div>

      <AvatarUploadCard />

      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Full Name
          </p>
          <p className="mt-1 font-semibold text-slate-900">
            {user?.patient?.name || user?.name || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Email Address
          </p>
          <p className="mt-1 font-semibold text-slate-900">
            {user?.email || "—"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Contact Number
          </p>
          <p className="mt-1 font-semibold text-slate-900">
            {user?.patient?.contactNumber || "Not provided"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Account Status
          </p>
          <div className="mt-1 flex items-center gap-2">
            <Badge variant="softSuccess">{user?.status || "ACTIVE"}</Badge>
            {user?.emailVerified && (
              <Badge variant="softInfo">Email Verified</Badge>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
