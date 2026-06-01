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
import { TRANSPORTATION_MODES } from "@/lib/shipment-constants";
import { carrierService } from "@/services/carrier";

export const Route = createFileRoute("/(master-data)/carriers")({
  head: () => ({ meta: [{ title: "Carriers · Master Data" }] }),
  component: CarriersPage,
});

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  carrier_code: z.string().min(1, "Code is required"),
  transportation_mode: z.coerce.number().min(1).max(4),
  is_active: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

function CarriersPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<MasterDataListRow[]>([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      carrier_code: "",
      transportation_mode: 1,
      is_active: true,
    },
  });

  const loadList = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const items = await carrierService.listCarriers();
      setRows(
        items
          .filter((c) => c.id != null)
          .map((c) => ({
            id: c.id!,
            label: c.name,
            subtitle: c.carrier_code,
          })),
      );
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Failed to load carriers");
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
      const created = await carrierService.createCarrier(data);
      await loadList();
      reset();
      if (created.id) {
        navigate({ to: "/carrier/$id", params: { id: String(created.id) } });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create carrier");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Carriers"
        subtitle="Manage transport carriers used in shipment segments"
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
        <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
          <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Carrier
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Name" error={errors.name?.message}>
              <input {...register("name")} className={inputClassName} placeholder="Maersk Line" />
            </FormField>
            <FormField label="Carrier Code" error={errors.carrier_code?.message}>
              <input {...register("carrier_code")} className={inputClassName} placeholder="MAEU" />
            </FormField>
            <FormField label="Transportation Mode" error={errors.transportation_mode?.message}>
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
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {submitting ? <RefreshCw className="w-4 h-4 animate-spin" /> : "Create Carrier"}
            </button>
          </form>
        </div>

        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">
              All Carriers
            </h2>
            <p className="text-[10px] text-slate-400 mt-1">From carrier_list API</p>
          </div>
          <MasterDataListTable
            detailRoute="/carrier/$id"
            rows={rows}
            loading={listLoading}
            emptyMessage="No carriers returned from the API."
          />
        </div>
      </div>
    </div>
  );
}
