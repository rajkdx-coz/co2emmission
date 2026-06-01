import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { RefreshCw, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import { TRANSPORTATION_MODES } from "@/lib/shipment-constants";
import {
  CARGO_TEMPERATURE_TYPES,
  CARGO_TYPES,
  CONTAINER_LOAD_TYPES,
  CONTAINER_TYPES,
} from "@/lib/master-data-constants";
import {
  buildShipmentUpdateRequest,
  shipmentToFormValues,
} from "@/lib/shipment-manifest";
import { shipmentService } from "@/services/shipment";

const positiveId = (label: string) =>
  z.coerce
    .number({ invalid_type_error: `${label} is required` })
    .refine((n) => !Number.isNaN(n) && n > 0, `${label} is required`);

const EditSchema = z.object({
  shipment_number: z.string().min(1),
  customer: positiveId("Customer ID"),
  origin_location: positiveId("Origin location ID"),
  destination_location: positiveId("Destination location ID"),
  carrier: positiveId("Carrier ID"),
  transportation_mode: z.coerce.number().min(1).max(4),
  distance_km: z.string().min(1),
  weight_tonne: z.string().min(1),
  cargo_type: z.string(),
  cargo_temperature_type: z.string(),
  cargo_weight_unit: z.string(),
  container_load_type: z.string(),
  container_type: z.string(),
  quantity: z.coerce.number().min(1),
  consider_handling_emission: z.boolean(),
});

type EditForm = z.infer<typeof EditSchema>;

type ShipmentEditDialogProps = {
  shipmentId: number | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSaved: () => void;
};

export function ShipmentEditDialog({
  shipmentId,
  open,
  onOpenChange,
  onSaved,
}: ShipmentEditDialogProps) {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditForm>({ resolver: zodResolver(EditSchema) });

  useEffect(() => {
    if (!open || shipmentId == null) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const detail = await shipmentService.getShipmentDetail(shipmentId);
        if (!cancelled) reset(shipmentToFormValues(detail));
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load shipment");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, shipmentId, reset]);

  const onSave = handleSubmit(async (data) => {
    if (shipmentId == null) return;
    setSaving(true);
    setError(null);
    try {
      const payload = buildShipmentUpdateRequest(data);
      await shipmentService.updateShipment(shipmentId, payload);
      onSaved();
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update shipment");
    } finally {
      setSaving(false);
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Shipment #{shipmentId}</DialogTitle>
        </DialogHeader>

        {error && (
          <div className="flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin text-slate-300" />
          </div>
        ) : (
          <form onSubmit={onSave} className="space-y-4">
            <FormField label="Shipment Number" error={errors.shipment_number?.message}>
              <input {...register("shipment_number")} className={inputClassName} />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Customer ID" error={errors.customer?.message}>
                <input type="number" {...register("customer")} className={inputClassName} />
              </FormField>
              <FormField label="Carrier ID" error={errors.carrier?.message}>
                <input type="number" {...register("carrier")} className={inputClassName} />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Origin location" error={errors.origin_location?.message}>
                <input type="number" {...register("origin_location")} className={inputClassName} />
              </FormField>
              <FormField label="Destination location" error={errors.destination_location?.message}>
                <input type="number" {...register("destination_location")} className={inputClassName} />
              </FormField>
            </div>
            <FormField label="Transport mode">
              <select {...register("transportation_mode")} className={selectClassName}>
                {TRANSPORTATION_MODES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Distance (km)" error={errors.distance_km?.message}>
                <input {...register("distance_km")} className={inputClassName} />
              </FormField>
              <FormField label="Weight (t)" error={errors.weight_tonne?.message}>
                <input {...register("weight_tonne")} className={inputClassName} />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Cargo type">
                <select {...register("cargo_type")} className={selectClassName}>
                  {CARGO_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Temperature">
                <select {...register("cargo_temperature_type")} className={selectClassName}>
                  {CARGO_TEMPERATURE_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("consider_handling_emission")} className="rounded" />
              <span className="text-[11px] text-slate-600">Include handling emissions</span>
            </label>
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest disabled:opacity-50"
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
