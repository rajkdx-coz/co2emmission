import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MasterDataNav } from "@/components/master-data/MasterDataNav";
import { FormField, inputClassName } from "@/components/master-data/FormField";
import { countryService } from "@/services/country";

export const Route = createFileRoute("/(master-data)/country/$id")({
  head: () => ({ meta: [{ title: "Country Detail · Master Data" }] }),
  component: CountryDetailPage,
});

const schema = z.object({
  name: z.string().min(1),
  code: z.string().min(2),
  region: z.string().min(1),
});

type FormValues = z.infer<typeof schema>;

function CountryDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const countryId = Number(id);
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
        const data = await countryService.getCountryDetail(countryId);
        if (!cancelled) {
          reset({ name: data.name, code: data.code, region: data.region });
        }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : "Load failed");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [countryId, reset]);

  const onSave = async (data: FormValues) => {
    setSaving(true);
    setError(null);
    try {
      await countryService.updateCountry(countryId, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async () => {
    if (!confirm("Delete this country?")) return;
    try {
      await countryService.deleteCountry(countryId);
      navigate({ to: "/countries" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title={`Country #${id}`} subtitle="Edit country record" actions={
        <Link to="/countries" className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </Link>
      } />
      <MasterDataNav />
      {error && <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700"><AlertCircle className="w-4 h-4" /> {error}</div>}
      {loading ? <div className="flex justify-center py-16"><RefreshCw className="w-8 h-8 animate-spin text-slate-300" /></div> : (
        <form onSubmit={handleSubmit(onSave)} className="max-w-lg bg-white border border-slate-200 rounded-md p-8 shadow-sm space-y-4">
          <FormField label="Name" error={errors.name?.message}><input {...register("name")} className={inputClassName} /></FormField>
          <FormField label="Code" error={errors.code?.message}><input {...register("code")} className={inputClassName} /></FormField>
          <FormField label="Region" error={errors.region?.message}><input {...register("region")} className={inputClassName} /></FormField>
          <div className="flex gap-3 pt-4">
            <button type="submit" disabled={saving} className="flex-1 py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest">Save</button>
            <button type="button" onClick={onDelete} className="px-4 py-3 border border-red-200 text-red-600 rounded"><Trash2 className="w-4 h-4" /></button>
          </div>
        </form>
      )}
    </div>
  );
}
