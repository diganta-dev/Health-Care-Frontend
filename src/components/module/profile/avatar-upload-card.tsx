"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useMe, useUploadProfileImage } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import { Camera, Loader2 } from "lucide-react";
import { useRef } from "react";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export default function AvatarUploadCard() {
  const { data: meData } = useMe();
  const { mutate: uploadAvatar, isPending } = useUploadProfileImage();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const user = meData?.data;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.add({
        title: "Invalid Image Type",
        description: "Upload a JPG, PNG, or WEBP image.",
        type: "error",
      });
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.add({
        title: "Image Too Large",
        description: "Profile image must be 5 MB or smaller.",
        type: "error",
      });
      return;
    }

    uploadAvatar(file, {
      onSuccess: () => {
        toast.add({
          title: "Profile Photo Updated",
          description: "Your new avatar is now live.",
          type: "success",
        });
      },
      onError: (err) => {
        toast.add({
          title: "Upload Failed",
          description: getApiErrorMessage(err, "Could not update profile photo."),
          type: "error",
        });
      },
    });
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo">
      <div className="flex items-center gap-4">
        {user?.imageUrl ? (
          <img
            src={user.imageUrl}
            alt={user.name}
            className="size-16 rounded-2xl object-cover border border-slate-200 shadow-skeuo-sm"
          />
        ) : (
          <div className="flex size-16 items-center justify-center rounded-2xl bg-gradient-to-b from-blue-600 to-blue-700 text-xl font-black text-white shadow-skeuo-btn-primary">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
        )}
        <div>
          <h3 className="text-base font-bold text-slate-900">
            {user?.name || "Account User"}
          </h3>
          <p className="text-xs text-slate-500">{user?.email}</p>
          <p className="text-[11px] text-slate-400 mt-1">
            JPG, PNG, or WEBP • Max 5 MB
          </p>
        </div>
      </div>

      <div>
        <input
          ref={fileRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          className="sr-only"
          onChange={handleFileChange}
        />
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => fileRef.current?.click()}
        >
          {isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Camera className="size-4" />
              Change Photo
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
