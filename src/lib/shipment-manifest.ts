import type { Shipment, ShipmentUpdateRequest } from "@/services/shipment";
import { transportationModeLabel } from "@/lib/shipment-constants";
import type { ShipmentFormValues } from "@/lib/build-shipment-request";
import { buildShipmentCreateRequest } from "@/lib/build-shipment-request";
import { shipmentService } from "@/services/shipment";

export type ShipmentStatus = "delivered" | "in-transit" | "scheduled";

export type ManifestRow = {
  numericId: number;
  id: string;
  origin: string;
  destination: string;
  mode: string;
  distanceKm: number;
  weightTons: number;
  co2Kg: number;
  status: ShipmentStatus;
};

export function shipmentToManifestRow(shipment: Shipment): ManifestRow {
  const segment = shipment.segments?.[0];
  const modeId = segment?.transportation_mode ?? 1;
  const shortMode =
    transportationModeLabel(modeId).replace(/\s*\(.*\)$/, "").trim() ||
    `Mode ${modeId}`;

  const numericId = shipment.id ?? 0;

  return {
    numericId,
    id: shipment.shipment_number,
    origin: segment ? `#${segment.origin_location}` : "—",
    destination: segment ? `#${segment.destination_location}` : "—",
    mode: shortMode,
    distanceKm: parseFloat(shipment.total_distance_km) || 0,
    weightTons: parseFloat(shipment.total_weight_in_tonne) || 0,
    co2Kg: parseFloat(shipment.total_co2_kg) || 0,
    status: "scheduled",
  };
}

export function shipmentToFormValues(shipment: Shipment): ShipmentFormValues {
  const segment = shipment.segments?.[0];
  const load = shipment.load_details?.[0];

  return {
    shipment_number: shipment.shipment_number,
    customer: shipment.customer,
    origin_location: segment?.origin_location ?? 0,
    destination_location: segment?.destination_location ?? 0,
    carrier: segment?.carrier ?? 0,
    transportation_mode: segment?.transportation_mode ?? 1,
    distance_km: shipment.total_distance_km || segment?.distance_km || "0",
    weight_tonne: shipment.total_weight_in_tonne || load?.weight_in_tonne || "0",
    cargo_type: shipment.cargo_type,
    cargo_temperature_type: shipment.cargo_temperature_type,
    cargo_weight_unit: shipment.cargo_weight_unit,
    container_load_type: shipment.container_load_type,
    container_type: load?.container_type ?? "40GP",
    quantity: load?.quantity ?? 1,
    consider_handling_emission: shipment.consider_handling_emission,
  };
}

export function buildShipmentUpdateRequest(
  data: ShipmentFormValues,
): ShipmentUpdateRequest {
  return buildShipmentCreateRequest(data);
}

export async function fetchManifestRows(): Promise<ManifestRow[]> {
  const apiShipments = await shipmentService.listShipments();
  return apiShipments
    .filter((s) => s.id != null)
    .map(shipmentToManifestRow);
}
