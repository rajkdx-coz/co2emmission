import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, RefreshCw, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import {
  MasterDataListTable,
  type MasterDataListRow,
} from "@/components/master-data/MasterDataListTable";
import { LOCATION_TYPES } from "@/lib/master-data-constants";
import { locationService } from "@/services/location";

export const Route = createFileRoute("/(master-data)/locations")({
  head: () => ({ meta: [{ title: "Locations · Master Data" }] }),
  component: LocationsPage,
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

function LocationsPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<MasterDataListRow[]>([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      code: "",
      unlocode: "",
      iata_code: "",
      city: "",
      state: "",
      address: "",
      latitude: "0",
      longitude: "0",
      location_type: 1,
    },
  });

  const loadList = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const items = await locationService.listLocations();
      setRows(
        items
          .filter((l) => l.id != null)
          .map((l) => ({
            id: l.id!,
            label: l.name,
            subtitle: `${l.city} · ${l.code}`,
          })),
      );
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Failed to load locations");
      setRows([]);
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadList();
  }, [loadList]);

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      const created = await locationService.createLocation(data);
      await loadList();
      reset();
      if (created.id) {
        navigate({ to: "/location/$id", params: { id: String(created.id) } });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create location");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Locations"
        subtitle="Ports, airports, and hubs used as shipment origin and destination"
        actions={
          <button
            type="button"
            onClick={() => void loadList()}
            disabled={listLoading}
            className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${listLoading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        }
      />
      <MasterDataNav />
      {(error || listError) && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
          <AlertCircle className="w-4 h-4" /> {error ?? listError}
        </div>
      )}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm max-h-[80vh] overflow-y-auto">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6 flex items-center gap-2 sticky top-0 bg-white pb-2">
            <Plus className="w-4 h-4" /> Create Location
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Name" error={errors.name?.message}>
              <input {...register("name")} className={inputClassName} placeholder="Port of Rotterdam" />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Code" error={errors.code?.message}>
                <input {...register("code")} className={inputClassName} />
              </FormField>
              <FormField label="UN/LOCODE">
                <input {...register("unlocode")} className={inputClassName} placeholder="NLRTM" />
              </FormField>
            </div>
            <FormField label="IATA Code">
              <input {...register("iata_code")} className={inputClassName} />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="City" error={errors.city?.message}>
                <input {...register("city")} className={inputClassName} />
              </FormField>
              <FormField label="State">
                <input {...register("state")} className={inputClassName} />
              </FormField>
            </div>
            <FormField label="Address">
              <input {...register("address")} className={inputClassName} />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Latitude">
                <input {...register("latitude")} className={inputClassName} />
              </FormField>
              <FormField label="Longitude">
                <input {...register("longitude")} className={inputClassName} />
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Location Type">
                <select {...register("location_type")} className={selectClassName}>
                  {LOCATION_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Country ID" error={errors.country?.message}>
                <input type="number" {...register("country")} className={inputClassName} />
              </FormField>
            </div>
            <button type="submit" disabled={submitting} className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest disabled:opacity-50">
              {submitting ? <RefreshCw className="w-4 h-4 animate-spin mx-auto" /> : "Create Location"}
            </button>
          </form>
        </div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">All Locations</h2>
          </div>
          <MasterDataListTable
            detailRoute="/location/$id"
            rows={rows}
            loading={listLoading}
            emptyMessage="No locations returned from the API."
          />
        </div>
      </div>
    </div>
  );
}
