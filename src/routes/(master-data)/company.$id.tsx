import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import { COMPANY_TYPES } from "@/lib/master-data-constants";
import { companyService } from "@/services/company";

export const Route = createFileRoute("/(master-data)/company/$id")({
  head: () => ({ meta: [{ title: "Company Detail · Master Data" }] }),
  component: CompanyDetailPage,
});

const schema = z.object({
  name: z.string().min(1),
  short_name: z.string().min(1),
  company_type: z.coerce.number().min(1),
  country: z.coerce.number().positive(),
  email: z.string(),
  phone: z.string(),
  is_active: z.boolean(),
  address: z.string(),
});

type FormValues = z.infer<typeof schema>;

function CompanyDetailPage() {
  const navigate = useNavigate();
  const { id } = Route.useParams();
  const companyId = Number(id);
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
        const data = await companyService.getCompanyDetail(companyId);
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
  }, [companyId, reset]);

  const onSave = async (data: FormValues) => {
    setSaving(true);
    setError(null);
    try {
      await companyService.updateCompany(companyId, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!confirm("Delete this company?")) return;
    try {
      await companyService.deleteCompany(companyId);
      navigate({ to: "/companies" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={`Company #${id}`} subtitle="Edit company master record" actions={
        <Link to="/companies" className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Link>
      } />
      <MasterDataNav />
      {error && <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700"><AlertCircle className="w-4 h-4" /> {error}</div>}
      {loading ? <div className="flex justify-center py-16"><RefreshCw className="w-8 h-8 animate-spin text-slate-300" /></div> : (
        <form onSubmit={handleSubmit(onSave)} className="max-w-lg bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-4">
          <FormField label="Legal Name" error={errors.name?.message}><input {...register("name")} className={inputClassName} /></FormField>
          <FormField label="Short Name" error={errors.short_name?.message}><input {...register("short_name")} className={inputClassName} /></FormField>
          <FormField label="Type"><select {...register("company_type")} className={selectClassName}>{COMPANY_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select></FormField>
          <FormField label="Country ID" error={errors.country?.message}><input type="number" {...register("country")} className={inputClassName} /></FormField>
          <FormField label="Email"><input {...register("email")} className={inputClassName} /></FormField>
          <FormField label="Phone"><input {...register("phone")} className={inputClassName} /></FormField>
          <FormField label="Address"><input {...register("address")} className={inputClassName} /></FormField>
          <label className="flex items-center gap-2"><input type="checkbox" {...register("is_active")} className="rounded" /><span className="text-[11px] font-medium text-slate-600">Active</span></label>
          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={saving} className="flex-1 py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest">Save</button>
            <button type="button" onClick={onDelete} className="px-4 py-3 border border-red-200 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
          </div>
        </form>
      )}
    </div>
  );
}
