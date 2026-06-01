import type { ShipmentCreateRequest } from "@/services/shipment";
import { calculateCo2Kg, getEmissionFactor } from "./shipment-constants";

export type ShipmentFormValues = {
  shipment_number: string;
  customer: number;
  origin_location: number;
  destination_location: number;
  carrier: number;
  transportation_mode: number;
  distance_km: string;
  weight_tonne: string;
  cargo_type: string;
  cargo_temperature_type: string;
  cargo_weight_unit: string;
  container_load_type: string;
  container_type: string;
  quantity: number;
  consider_handling_emission: boolean;
};

export function buildShipmentCreateRequest(
  data: ShipmentFormValues,
): ShipmentCreateRequest {
  const distance = parseFloat(data.distance_km) || 0;
  const weight = parseFloat(data.weight_tonne) || 0;
  const factor = getEmissionFactor(data.transportation_mode);
  const co2 = calculateCo2Kg(distance, weight, data.transportation_mode);

  return {
    shipment_number: data.shipment_number,
    customer: data.customer,
    cargo_type: data.cargo_type,
    cargo_temperature_type: data.cargo_temperature_type,
    cargo_weight_unit: data.cargo_weight_unit,
    container_load_type: data.container_load_type,
    consider_handling_emission: data.consider_handling_emission,
    total_weight_in_tonne: String(weight),
    total_distance_km: String(distance),
    total_co2_kg: String(co2),
    load_details: [
      {
        container_type: data.container_type,
        quantity: data.quantity,
        weight_in_tonne: String(weight),
      },
    ],
    segments: [
      {
        sequence_number: 1,
        transportation_mode: data.transportation_mode,
        freight_type: "container",
        region: "global",
        distance_km: String(distance),
        route_factor: "1",
        calculated_distance_km: String(distance),
        carrier: data.carrier,
        origin_location: data.origin_location,
        destination_location: data.destination_location,
        emission: {
          cargo_weight_tonne: String(weight),
          distance_km: String(distance),
          emission_factor: String(factor),
          load_factor: "1",
          container_adjustment_factor: "1",
          handling_emission_kg: data.consider_handling_emission ? "5" : "0",
          co2_kg: String(co2),
          calculation_metadata: JSON.stringify({
            methodology: "GLEC",
            transportation_mode: data.transportation_mode,
          }),
        },
      },
    ],
  };
}
