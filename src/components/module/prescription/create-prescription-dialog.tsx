"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { useCreatePrescription } from "@/hooks";
import { getApiErrorMessage } from "@/lib/apiClient";
import type { PrescriptionMedicine } from "@/types";
import { FilePlus2, Loader2, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";

interface CreatePrescriptionDialogProps {
  appointmentId: string | null;
  patientName?: string;
  onClose: () => void;
}

interface MedicineRow extends PrescriptionMedicine {
  rowId: string;
}

export default function CreatePrescriptionDialog({
  appointmentId,
  patientName,
  onClose,
}: CreatePrescriptionDialogProps) {
  const rowSeqRef = useRef(1);
  const makeRow = (): MedicineRow => ({
    rowId: `med-row-${rowSeqRef.current++}`,
    name: "",
    dosage: "",
    duration: "",
    instructions: "",
  });

  const [findings, setFindings] = useState("");
  const [medicines, setMedicines] = useState<MedicineRow[]>(() => [
    { rowId: "med-row-0", name: "", dosage: "", duration: "", instructions: "" },
  ]);

  const { mutate: createRx, isPending } = useCreatePrescription();

  const resetAndClose = () => {
    setFindings("");
    setMedicines([makeRow()]);
    onClose();
  };

  const updateMedicine = (
    rowId: string,
    field: keyof PrescriptionMedicine,
    value: string,
  ) => {
    setMedicines((prev) =>
      prev.map((med) =>
        med.rowId === rowId ? { ...med, [field]: value } : med,
      ),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appointmentId) return;

    if (findings.trim().length < 5) {
      toast.add({
        title: "Findings Required",
        description: "Clinical findings must be at least 5 characters long.",
        type: "error",
      });
      return;
    }

    const cleanedMedicines = medicines
      .map((m) => ({
        name: m.name.trim(),
        dosage: m.dosage.trim(),
        duration: m.duration.trim(),
        instructions: m.instructions?.trim() || undefined,
      }))
      .filter((m) => m.name && m.dosage && m.duration);

    if (cleanedMedicines.length === 0) {
      toast.add({
        title: "Add a Medicine",
        description:
          "Include at least one medicine with name, dosage, and duration.",
        type: "error",
      });
      return;
    }

    createRx(
      {
        appointmentId,
        findings: findings.trim(),
        medicines: cleanedMedicines,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "Prescription Created",
            description:
              "PDF prescription has been generated, saved, and emailed to the patient.",
            type: "success",
          });
          resetAndClose();
        },
        onError: (err) => {
          toast.add({
            title: "Prescription Failed",
            description: getApiErrorMessage(
              err,
              "Could not create prescription.",
            ),
            type: "error",
          });
        },
      },
    );
  };

  return (
    <Dialog
      open={!!appointmentId}
      onOpenChange={(open) => !open && resetAndClose()}
    >
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FilePlus2 className="size-5 text-blue-600" />
            Write Digital Prescription
          </DialogTitle>
          <DialogDescription>
            {patientName
              ? `Create and email a signed PDF prescription for ${patientName}.`
              : "Create and email a signed PDF prescription for this completed visit."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field>
            <FieldLabel htmlFor="rx-findings">Clinical Findings *</FieldLabel>
            <Textarea
              id="rx-findings"
              rows={3}
              value={findings}
              onChange={(e) => setFindings(e.target.value)}
              placeholder="Diagnosis, observations, and clinical advice..."
            />
          </Field>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <FieldLabel>Prescribed Medicines *</FieldLabel>
              <Button
                type="button"
                variant="outline"
                size="xs"
                onClick={() => setMedicines((prev) => [...prev, makeRow()])}
              >
                <Plus className="size-3" />
                Add Medicine
              </Button>
            </div>

            {medicines.map((med, idx) => (
              <div
                key={med.rowId}
                className="rounded-xl border bg-slate-50/70 p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Medicine #{idx + 1}
                  </span>
                  {medicines.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setMedicines((prev) =>
                          prev.filter((item) => item.rowId !== med.rowId),
                        )
                      }
                      className="text-red-500 hover:text-red-700 p-1"
                      aria-label={`Remove medicine ${idx + 1}`}
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <Input
                    placeholder="Medicine name *"
                    value={med.name}
                    onChange={(e) =>
                      updateMedicine(med.rowId, "name", e.target.value)
                    }
                  />
                  <Input
                    placeholder="Dosage (e.g. 500mg 1+0+1) *"
                    value={med.dosage}
                    onChange={(e) =>
                      updateMedicine(med.rowId, "dosage", e.target.value)
                    }
                  />
                  <Input
                    placeholder="Duration (e.g. 5 days) *"
                    value={med.duration}
                    onChange={(e) =>
                      updateMedicine(med.rowId, "duration", e.target.value)
                    }
                  />
                </div>
                <Input
                  placeholder="Instructions (optional, e.g. After meal)"
                  value={med.instructions || ""}
                  onChange={(e) =>
                    updateMedicine(med.rowId, "instructions", e.target.value)
                  }
                />
              </div>
            ))}
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={resetAndClose}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating PDF...
                </>
              ) : (
                "Issue Prescription PDF"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
