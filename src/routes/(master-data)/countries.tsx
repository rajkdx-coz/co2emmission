import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, RefreshCw, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName } from "@/components/master-data/FormField";
import {
  MasterDataListTable,
  type MasterDataListRow,
} from "@/components/master-data/MasterDataListTable";
import { countryService } from "@/services/country";

export const Route = createFileRoute("/(master-data)/countries")({
  head: () => ({ meta: [{ title: "Countries · Master Data" }] }),
  component: CountriesPage,
});

const schema = z.object({
  name: z.string().min(1),
  code: z.string().min(2).max(3),
  region: z.string().min(1),
});

type FormValues = z.infer<typeof schema>;

function CountriesPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<MasterDataListRow[]>([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", code: "", region: "" },
  });

  const loadList = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const items = await countryService.listCountries();
      setRows(
        items
          .filter((c) => c.id != null)
          .map((c) => ({
            id: c.id!,
            label: c.name,
            subtitle: `${c.code} · ${c.region}`,
          })),
      );
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Failed to load countries");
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
      const created = await countryService.createCountry(data);
      await loadList();
      reset();
      if (created.id) {
        navigate({ to: "/country/$id", params: { id: String(created.id) } });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create country");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Countries"
        subtitle="Geographic reference data for companies and locations"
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
            <Plus className="w-4 h-4" /> Create Country
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Name" error={errors.name?.message}>
              <input {...register("name")} className={inputClassName} placeholder="Netherlands" />
            </FormField>
            <FormField label="ISO Code" error={errors.code?.message}>
              <input {...register("code")} className={inputClassName} placeholder="NL" />
            </FormField>
            <FormField label="Region" error={errors.region?.message}>
              <input {...register("region")} className={inputClassName} placeholder="Europe" />
            </FormField>
            <button type="submit" disabled={submitting} className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest disabled:opacity-50">
              {submitting ? <RefreshCw className="w-4 h-4 animate-spin mx-auto" /> : "Create Country"}
            </button>
          </form>
        </div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">All Countries</h2>
          </div>
          <MasterDataListTable
            detailRoute="/country/$id"
            rows={rows}
            loading={listLoading}
            emptyMessage="No countries returned from the API."
          />
        </div>
      </div>
    </div>
  );
}
