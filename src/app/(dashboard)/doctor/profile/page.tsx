"use client";

import AvatarUploadCard from "@/components/module/profile/avatar-upload-card";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useMe, useUpdateDoctorProfile } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import { Loader2, Save, UserCog } from "lucide-react";
import { useEffect, useState } from "react";

export default function DoctorProfilePage() {
  const { data: meData } = useMe();
  const user = meData?.data;
  const doctor = user?.doctors;

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [experienceYears, setExperienceYears] = useState("0");
  const [consultationFee, setConsultationFee] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [address, setAddress] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (!user) return;
    setName(user.name || doctor?.name || "");
    setSpecialization(doctor?.specialization || "");
    setQualifications(doctor?.qualifications || "");
    setExperienceYears(String(doctor?.experienceYears ?? 0));
    setConsultationFee(
      doctor?.consultationFee !== null && doctor?.consultationFee !== undefined
        ? String(doctor.consultationFee)
        : "",
    );
    setContactNumber(doctor?.contactNumber || "");
    setAddress(doctor?.address || "");
    setBio(doctor?.bio || "");
  }, [user, doctor]);

  const { mutate: updateProfile, isPending } = useUpdateDoctorProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const exp = Number(experienceYears);
    if (!Number.isInteger(exp) || exp < 0) {
      toast.add({
        title: "Invalid Experience",
        description: "Experience years must be a non-negative integer.",
        type: "error",
      });
      return;
    }

    const feeValue = consultationFee.trim()
      ? Number(consultationFee)
      : undefined;
    if (feeValue !== undefined && (Number.isNaN(feeValue) || feeValue < 0)) {
      toast.add({
        title: "Invalid Fee",
        description: "Consultation fee cannot be negative.",
        type: "error",
      });
      return;
    }

    updateProfile(
      {
        data: {
          user: {
            ...(name.trim().length >= 2 ? { name: name.trim() } : {}),
          },
          doctor: {
            ...(specialization.trim().length >= 2
              ? { specialization: specialization.trim() }
              : {}),
            ...(qualifications.trim().length >= 2
              ? { qualifications: qualifications.trim() }
              : {}),
            experienceYears: exp,
            ...(feeValue !== undefined ? { consultationFee: feeValue } : {}),
            ...(contactNumber.trim().length >= 10
              ? { contactNumber: contactNumber.trim() }
              : {}),
            ...(address.trim().length >= 3 ? { address: address.trim() } : {}),
            bio: bio.trim(),
          },
        },
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Profile Updated",
            description: "Your physician profile has been saved.",
            type: "success",
          });
        },
        onError: (err) => {
          toast.add({
            title: "Update Failed",
            description: getApiErrorMessage(err, "Could not update profile."),
            type: "error",
          });
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200/80 pb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-700 shadow-skeuo-sm mb-1.5">
          <UserCog className="size-3" />
          <span>Physician Profile</span>
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-900">
          Profile Settings
        </h1>
        <p className="text-xs text-slate-500">
          Keep your public biography, consultation fee, and contact details up
          to date.
        </p>
      </div>

      <AvatarUploadCard />

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-skeuo space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="doc-name">Full Name</FieldLabel>
            <Input
              id="doc-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="doc-specialization">Specialization</FieldLabel>
            <Input
              id="doc-specialization"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="doc-qualifications">Qualifications</FieldLabel>
            <Input
              id="doc-qualifications"
              value={qualifications}
              onChange={(e) => setQualifications(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="doc-experience">Experience (Years)</FieldLabel>
            <Input
              id="doc-experience"
              type="number"
              min={0}
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="doc-fee">Consultation Fee (BDT)</FieldLabel>
            <Input
              id="doc-fee"
              type="number"
              min={0}
              step="0.01"
              value={consultationFee}
              onChange={(e) => setConsultationFee(e.target.value)}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="doc-contact">Contact Number</FieldLabel>
            <Input
              id="doc-contact"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="+8801700000000"
            />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="doc-address">Chamber / Address</FieldLabel>
            <Input
              id="doc-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </Field>
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="doc-bio">Professional Biography</FieldLabel>
            <Textarea
              id="doc-bio"
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={1000}
            />
          </Field>
        </div>

        <div className="flex justify-end border-t pt-4">
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="size-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
