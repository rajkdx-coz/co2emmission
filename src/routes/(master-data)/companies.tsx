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
import { COMPANY_TYPES } from "@/lib/master-data-constants";
import { companyService } from "@/services/company";

export const Route = createFileRoute("/(master-data)/companies")({
  head: () => ({ meta: [{ title: "Companies · Master Data" }] }),
  component: CompaniesPage,
});

const schema = z.object({
  name: z.string().min(1),
  short_name: z.string().min(1),
  company_type: z.coerce.number().min(1),
  country: z.coerce.number().positive("Country ID required"),
  email: z.string().email().or(z.literal("")),
  phone: z.string(),
  is_active: z.boolean(),
  address: z.string(),
});

type FormValues = z.infer<typeof schema>;

function CompaniesPage() {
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
      short_name: "",
      company_type: 1,
      email: "",
      phone: "",
      is_active: true,
      address: "",
    },
  });

  const loadList = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const items = await companyService.listCompanies();
      setRows(
        items
          .filter((c) => c.id != null)
          .map((c) => ({
            id: c.id!,
            label: c.name,
            subtitle: c.short_name,
          })),
      );
    } catch (err) {
      setListError(err instanceof Error ? err.message : "Failed to load companies");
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
      const created = await companyService.createCompany(data);
      await loadList();
      reset();
      if (created.id) {
        navigate({ to: "/company/$id", params: { id: String(created.id) } });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create company");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Companies"
        subtitle="Customers and partners referenced as shipment customers"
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
            <Plus className="w-4 h-4" /> Create Company
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormField label="Legal Name" error={errors.name?.message}>
              <input {...register("name")} className={inputClassName} />
            </FormField>
            <FormField label="Short Name" error={errors.short_name?.message}>
              <input {...register("short_name")} className={inputClassName} />
            </FormField>
            <div className="grid grid-cols-2 gap-4">
              <FormField label="Company Type">
                <select {...register("company_type")} className={selectClassName}>
                  {COMPANY_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Country ID" error={errors.country?.message}>
                <input type="number" {...register("country")} className={inputClassName} />
              </FormField>
            </div>
            <FormField label="Email" error={errors.email?.message}>
              <input type="email" {...register("email")} className={inputClassName} />
            </FormField>
            <FormField label="Phone">
              <input {...register("phone")} className={inputClassName} />
            </FormField>
            <FormField label="Address">
              <input {...register("address")} className={inputClassName} />
            </FormField>
            <label className="flex items-center gap-2">
              <input type="checkbox" {...register("is_active")} className="rounded" />
              <span className="text-[11px] font-medium text-slate-600">Active</span>
            </label>
            <button type="submit" disabled={submitting} className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest disabled:opacity-50">
              {submitting ? <RefreshCw className="w-4 h-4 animate-spin mx-auto" /> : "Create Company"}
            </button>
          </form>
        </div>
        <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50/50">
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">All Companies</h2>
          </div>
          <MasterDataListTable
            detailRoute="/company/$id"
            rows={rows}
            loading={listLoading}
            emptyMessage="No companies returned from the API."
          />
        </div>
      </div>
    </div>
  );
}
