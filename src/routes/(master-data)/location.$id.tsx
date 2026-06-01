import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import { LOCATION_TYPES } from "@/lib/master-data-constants";
import { locationService } from "@/services/location";

export const Route = createFileRoute("/(master-data)/location/$id")({
  head: () => ({ meta: [{ title: "Location Detail · Master Data" }] }),
  component: LocationDetailPage,
});

const schema = z.object({
  name: z.string().min(1),
  code: z.string().min(1),
  unlocode: z.string(),
  iata_code: z.string(),
  city: z.string().min(1),
  state: z.string(),
  address: z.string(),
  latitude: z.string(),
  longitude: z.string(),
  location_type: z.coerce.number().min(1),
  country: z.coerce.number().positive(),
});

type FormValues = z.infer<typeof schema>;

function LocationDetailPage() {
  const navigate = useNavigate();
  const { id } = Route.useParams();
  const locationId = Number(id);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await locationService.getLocationDetail(locationId);
        if (!cancelled) {
          reset(data);
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Load failed");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [locationId, reset]);

  const onSave = async (data: FormValues) => {
    setSaving(true);
    setError(null);
    try {
      await locationService.updateLocation(locationId, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!confirm("Delete this location?")) return;
    try {
      await locationService.deleteLocation(locationId);
      navigate({ to: "/locations" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={`Location #${id}`} subtitle="Edit location master record" actions={
        <Link to="/locations" className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Link>
      } />
      <MasterDataNav />
      {error && <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700"><AlertCircle className="w-4 h-4" /> {error}</div>}
      {loading ? <div className="flex justify-center py-16"><RefreshCw className="w-8 h-8 animate-spin text-slate-300" /></div> : (
        <form onSubmit={handleSubmit(onSave)} className="max-w-xl bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-4">
          <FormField label="Name" error={errors.name?.message}><input {...register("name")} className={inputClassName} /></FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Code" error={errors.code?.message}><input {...register("code")} className={inputClassName} /></FormField>
            <FormField label="UN/LOCODE"><input {...register("unlocode")} className={inputClassName} /></FormField>
          </div>
          <FormField label="IATA"><input {...register("iata_code")} className={inputClassName} /></FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="City" error={errors.city?.message}><input {...register("city")} className={inputClassName} /></FormField>
            <FormField label="State"><input {...register("state")} className={inputClassName} /></FormField>
          </div>
          <FormField label="Address"><input {...register("address")} className={inputClassName} /></FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Latitude"><input {...register("latitude")} className={inputClassName} /></FormField>
            <FormField label="Longitude"><input {...register("longitude")} className={inputClassName} /></FormField>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Type"><select {...register("location_type")} className={selectClassName}>{LOCATION_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></FormField>
            <FormField label="Country ID" error={errors.country?.message}><input type="number" {...register("country")} className={inputClassName} /></FormField>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={saving} className="flex-1 py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest">Save</button>
            <button type="button" onClick={onDelete} className="px-4 py-3 border border-red-200 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
          </div>
        </form>
      )}
    </div>
  );
}
