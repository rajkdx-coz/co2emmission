import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Truck,
  ArrowLeft,
  Ship,
  Train,
  CheckCircle2,
  Activity,
  Leaf,
  Plane,
  RefreshCw,
  Save,
  AlertCircle,
} from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { FormField, inputClassName, selectClassName } from "@/components/master-data/FormField";
import {
  TRANSPORTATION_MODES,
  calculateCo2Kg,
  getEmissionFactor,
  transportationModeLabel,
} from "@/lib/shipment-constants";
import {
  CARGO_TEMPERATURE_TYPES,
  CARGO_TYPES,
  CONTAINER_LOAD_TYPES,
  CONTAINER_TYPES,
} from "@/lib/master-data-constants";
import { buildShipmentCreateRequest } from "@/lib/build-shipment-request";
import { shipmentService } from "@/services/shipment";

export const Route = createFileRoute("/new-shipment")({
  head: () => ({ meta: [{ title: "New Shipment · Carbon.IQ" }] }),
  component: NewShipmentPage,
});

const positiveId = (label: string) =>
  z.coerce
    .number({ invalid_type_error: `${label} is required` })
    .refine((n) => !Number.isNaN(n) && n > 0, `${label} is required`);

const NewShipmentSchema = z.object({
  shipment_number: z.string().min(1, "Shipment number is required"),
  customer: positiveId("Customer (company) ID"),
  origin_location: positiveId("Origin location ID"),
  destination_location: positiveId("Destination location ID"),
  carrier: positiveId("Carrier ID"),
  transportation_mode: z.coerce.number().min(1).max(4),
  distance_km: z.string().min(1, "Distance is required"),
  weight_tonne: z.string().min(1, "Weight is required"),
  cargo_type: z.string(),
  cargo_temperature_type: z.string(),
  cargo_weight_unit: z.string(),
  container_load_type: z.string(),
  container_type: z.string(),
  quantity: z.coerce.number().min(1),
  consider_handling_emission: z.boolean(),
});

type NewShipmentForm = z.infer<typeof NewShipmentSchema>;

function NewShipmentPage() {
  const navigate = useNavigate();
  const [calculation, setCalculation] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<NewShipmentForm>({
    resolver: zodResolver(NewShipmentSchema),
    defaultValues: {
      shipment_number: `SHP-${Date.now()}`,
      transportation_mode: 1,
      distance_km: "",
      weight_tonne: "",
      cargo_type: "general",
      cargo_temperature_type: "ambient",
      cargo_weight_unit: "tonne",
      container_load_type: "FCL",
      container_type: "40GP",
      quantity: 1,
      consider_handling_emission: false,
    },
  });

  const currentMode = watch("transportation_mode");

  const updatePreview = (data: Pick<NewShipmentForm, "distance_km" | "weight_tonne" | "transportation_mode">) => {
    const dist = parseFloat(data.distance_km) || 0;
    const weight = parseFloat(data.weight_tonne) || 0;
    setCalculation(calculateCo2Kg(dist, weight, data.transportation_mode));
  };

  /** Local CO₂ preview only — does not call the API. */
  const onCalculate = handleSubmit(async (data) => {
    setLoading(true);
    setApiError(null);
    setSaveSuccess(false);
    try {
      updatePreview(data);
    } finally {
      setLoading(false);
    }
  });

  const handleReset = () => {
    reset({
      shipment_number: `SHP-${Date.now()}`,
      transportation_mode: 1,
      cargo_type: "general",
      cargo_temperature_type: "ambient",
      cargo_weight_unit: "tonne",
      container_load_type: "FCL",
      container_type: "40GP",
      quantity: 1,
      consider_handling_emission: false,
      distance_km: "",
      weight_tonne: "",
    });
    setCalculation(null);
    setSaveSuccess(false);
    setApiError(null);
  };

  /** Validates form and POSTs to shipment_booking/shipment_create. */
  const onCreateShipment = handleSubmit(
    async (data) => {
      setSaving(true);
      setApiError(null);
      setSaveSuccess(false);
      updatePreview(data);

      try {
        const payload = buildShipmentCreateRequest(data);
        await shipmentService.createShipment(payload);
        setSaveSuccess(true);
        setTimeout(() => {
          navigate({ to: "/logistics" });
        }, 1200);
      } catch (err) {
        setApiError(
          err instanceof Error ? err.message : "Failed to create shipment",
        );
      } finally {
        setSaving(false);
      }
    },
    (invalidErrors) => {
      const first = Object.values(invalidErrors)[0];
      const message =
        first && typeof first === "object" && "message" in first
          ? String(first.message)
          : "Please fix the form errors before creating a shipment.";
      setApiError(message);
    },
  );

  const hasValidationErrors = Object.keys(errors).length > 0;

  return (
    <div className="max-w-full mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <PageHeader
        title="New Shipment Booking"
        subtitle="Create a shipment with GLEC-aligned emissions via the shipment booking API"
        actions={
          <div className="flex gap-2">
            <Link
              to="/carriers"
              className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
            >
              Master Data
            </Link>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="btn-secondary flex items-center gap-2 h-9 text-[11px] font-bold uppercase tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back
            </button>
          </div>
        }
      />

      {apiError && (
        <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {apiError}
        </div>
      )}

      {hasValidationErrors && (
        <div className="px-4 py-3 bg-amber-50 border border-amber-200 rounded-md text-sm text-amber-800">
          Fix highlighted fields (company, carrier, location IDs, distance, weight) before
          creating a shipment.
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm">
          <form onSubmit={onCalculate} className="space-y-6" noValidate>
            <FormField label="Shipment Number" error={errors.shipment_number?.message}>
              <input
                type="text"
                {...register("shipment_number")}
                className={inputClassName}
              />
            </FormField>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Customer (Company ID)"
                error={errors.customer?.message}
                hint="From Master Data → Companies"
              >
                <input
                  type="number"
                  min={1}
                  placeholder="e.g. 1"
                  {...register("customer")}
                  className={inputClassName}
                />
              </FormField>
              <FormField
                label="Carrier ID"
                error={errors.carrier?.message}
                hint="From Master Data → Carriers"
              >
                <input
                  type="number"
                  min={1}
                  placeholder="e.g. 12"
                  {...register("carrier")}
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                label="Origin Location ID (POL)"
                error={errors.origin_location?.message}
                hint="Master Data → Locations"
              >
                <input
                  type="number"
                  min={1}
                  placeholder="POL location ID"
                  {...register("origin_location")}
                  className={inputClassName}
                />
              </FormField>
              <FormField
                label="Destination Location ID (POD)"
                error={errors.destination_location?.message}
              >
                <input
                  type="number"
                  min={1}
                  placeholder="POD location ID"
                  {...register("destination_location")}
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                Transport Mode
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRANSPORTATION_MODES.map((mode) => {
                  const icons = { truck: Truck, ship: Ship, rail: Train, air: Plane };
                  const Icon = icons[mode.key];
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setValue("transportation_mode", mode.id, { shouldValidate: true })}
                      className={`flex flex-col items-center justify-center p-4 border rounded transition-all gap-2 ${
                        currentMode === mode.id
                          ? "bg-primary/5 border-primary text-primary"
                          : "bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-center">
                        {mode.label}
                      </span>
                    </button>
                  );
                })}
              </div>
              <input type="hidden" {...register("transportation_mode")} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Distance (km)" error={errors.distance_km?.message}>
                <input
                  type="number"
                  step="any"
                  min={0}
                  placeholder="e.g. 1200"
                  {...register("distance_km")}
                  className={inputClassName}
                />
              </FormField>
              <FormField label="Cargo Weight (tonnes)" error={errors.weight_tonne?.message}>
                <input
                  type="number"
                  step="any"
                  min={0}
                  placeholder="e.g. 24"
                  {...register("weight_tonne")}
                  className={inputClassName}
                />
              </FormField>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField label="Cargo Type">
                <select {...register("cargo_type")} className={selectClassName}>
                  {CARGO_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Temperature">
                <select
                  {...register("cargo_temperature_type")}
                  className={selectClassName}
                >
                  {CARGO_TEMPERATURE_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <FormField label="Load Type">
                <select {...register("container_load_type")} className={selectClassName}>
                  {CONTAINER_LOAD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Container">
                <select {...register("container_type")} className={selectClassName}>
                  {CONTAINER_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Quantity" error={errors.quantity?.message}>
                <input
                  type="number"
                  min={1}
                  {...register("quantity")}
                  className={inputClassName}
                />
              </FormField>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register("consider_handling_emission")}
                className="rounded border-slate-300"
              />
              <span className="text-[11px] font-medium text-slate-600">
                Include handling emissions
              </span>
            </label>

            <div className="pt-4 flex flex-col gap-3">
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-3 border border-slate-200 rounded text-[11px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-colors"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || loading}
                  className="flex-[2] py-3 bg-slate-700 text-white rounded text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {(isSubmitting || loading) ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    "Preview CO₂"
                  )}
                </button>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => void onCreateShipment()}
                className="w-full py-3 bg-primary text-white rounded text-[11px] font-bold uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20 disabled:opacity-50"
              >
                {saving ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Save className="w-4 h-4" />
                )}
                {saving ? "Creating shipment…" : "Create Shipment (API)"}
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          <div
            className={`h-full min-h-[400px] border-2 border-dashed rounded-md flex flex-col items-center justify-center p-12 transition-all ${
              calculation !== null
                ? "bg-success/5 border-success/30"
                : "bg-slate-50 border-slate-200"
            }`}
          >
            {calculation !== null ? (
              <div className="text-center space-y-6 animate-in zoom-in-95 duration-500 w-full">
                <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto border-2 border-success/20">
                  <Leaf className="w-10 h-10 text-success" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-success uppercase tracking-[0.3em] mb-2">
                    {saveSuccess ? "Shipment Created" : "Calculated Footprint"}
                  </div>
                  <div className="text-6xl font-bold text-slate-900 tracking-tighter">
                    {calculation.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}
                  </div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">
                    Kilograms CO₂e
                  </div>
                </div>
                <div className="pt-8 border-t border-success/10 w-full">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4">
                    Methodology
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-left">
                    <div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase">
                        Mode
                      </div>
                      <div className="text-xs font-bold text-slate-700">
                        {transportationModeLabel(currentMode)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase">
                        GLEC Factor
                      </div>
                      <div className="text-xs font-bold text-slate-700">
                        {getEmissionFactor(currentMode)} kg/t-km
                      </div>
                    </div>
                  </div>
                </div>
                {saveSuccess && (
                  <div className="flex items-center justify-center gap-2 text-success text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5" /> Redirecting to manifest…
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                  <Activity className="w-8 h-8 text-slate-300" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                    Awaiting Parameters
                  </h4>
                  <p className="text-[11px] text-slate-400 max-w-[260px] leading-relaxed mx-auto">
                    Fill all master data IDs, then click{" "}
                    <strong>Create Shipment (API)</strong> to POST to{" "}
                    <code className="text-[10px]">shipment_create</code>. Preview CO₂ is
                    optional.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
