import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import { TRANSPORTATION_MODES } from "@/lib/shipment-constants";
import { carrierService } from "@/services/carrier";

export const Route = createFileRoute("/(master-data)/carrier/$id")({
  head: () => ({ meta: [{ title: "Carrier Detail · Master Data" }] }),
  component: CarrierDetailPage,
});

const schema = z.object({
  name: z.string().min(1),
  carrier_code: z.string().min(1),
  transportation_mode: z.coerce.number().min(1).max(4),
  is_active: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

function CarrierDetailPage() {
  const navigate = useNavigate();
  const { id } = Route.useParams();
  const carrierId = Number(id);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await carrierService.getCarrierDetail(carrierId);
        if (!cancelled) {
          reset({
            name: data.name,
            carrier_code: data.carrier_code,
            transportation_mode: data.transportation_mode,
            is_active: data.is_active,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load carrier");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [carrierId, reset]);

  const onSave = async (data: FormValues) => {
    setSaving(true);
    setError(null);
    try {
      await carrierService.updateCarrier(carrierId, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!confirm("Delete this carrier?")) return;
    setSaving(true);
    try {
      await carrierService.deleteCarrier(carrierId);
      navigate({ to: "/carriers" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Carrier #${id}`}
        subtitle="View and edit carrier master record"
        actions={
          <Link
            to="/carriers"
            className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back
          </Link>
        }
      />
      <MasterDataNav />
      {error && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
          <AlertCircle className="w-4 h-4" /> {error}
        </div>
      )}
      {loading ? (
        <div className="flex justify-center py-16">
          <RefreshCw className="w-8 h-8 animate-spin text-slate-300" />
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSave)}
          className="max-w-lg bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-4"
        >
          <FormField label="Name" error={errors.name?.message}>
            <input {...register("name")} className={inputClassName} />
          </FormField>
          <FormField label="Carrier Code" error={errors.carrier_code?.message}>
            <input {...register("carrier_code")} className={inputClassName} />
          </FormField>
          <FormField label="Transportation Mode">
            <select {...register("transportation_mode")} className={selectClassName}>
              {TRANSPORTATION_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </FormField>
          <label className="flex items-center gap-2">
            <input type="checkbox" {...register("is_active")} className="rounded" />
            <span className="text-[11px] font-medium text-slate-600">Active</span>
          </label>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest disabled:opacity-50"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={onDelete}
              disabled={saving}
              className="px-4 py-3 border border-red-200 text-red-600 rounded text-[11px] font-bold uppercase tracking-widest hover:bg-red-50 flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
