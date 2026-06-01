
import { BaseService } from "..";


export interface Emission {
    cargo_weight_tonne: string;
    distance_km: string;
    emission_factor: string;
    load_factor: string;
    container_adjustment_factor: string;
    handling_emission_kg: string;
    co2_kg: string;
    calculation_metadata: string;
}

export interface LoadDetail {
    id?: number;
    container_type: string;
    quantity: number;
    weight_in_tonne: string;
}

export interface Segment {
    id?: number;
    emission: Emission;
    sequence_number: number;
    transportation_mode: number;
    freight_type: string;
    region: string;
    distance_km: string;
    route_factor: string;
    calculated_distance_km: string;
    carrier: number;
    origin_location: number;
    destination_location: number;
    shipment_order?: number;
}

export interface Shipment {
    id?: number;
    shipment_number: string;
    load_details: LoadDetail[];
    segments: Segment[];
    customer: number;
    cargo_type: string;
    cargo_temperature_type: string;
    cargo_weight_unit: string;
    container_load_type: string;
    consider_handling_emission: boolean;
    total_weight_in_tonne: string;
    total_distance_km: string;
    total_co2_kg: string;
}

export interface ShipmentCreateRequest {
    shipment_number: string;
    load_details: Omit<LoadDetail, 'id'>[];
    segments: Omit<Segment, 'id' | 'shipment_order'>[];
    customer: number;
    cargo_type: string;
    cargo_temperature_type: string;
    cargo_weight_unit: string;
    container_load_type: string;
    consider_handling_emission: boolean;
    total_weight_in_tonne: string;
    total_distance_km: string;
    total_co2_kg: string;
}

export interface ShipmentUpdateRequest {
    shipment_number: string;
    load_details: Omit<LoadDetail, 'id'>[];
    segments: Omit<Segment, 'id' | 'shipment_order'>[];
    customer: number;
    cargo_type: string;
    cargo_temperature_type: string;
    cargo_weight_unit: string;
    container_load_type: string;
    consider_handling_emission: boolean;
    total_weight_in_tonne: string;
    total_distance_km: string;
    total_co2_kg: string;
}

function normalizeShipmentList(data: unknown): Shipment[] {
    if (Array.isArray(data)) {
        return data as Shipment[];
    }
    if (data && typeof data === "object") {
        const record = data as Record<string, unknown>;
        for (const key of ["results", "data", "items", "shipments"]) {
            if (Array.isArray(record[key])) {
                return record[key] as Shipment[];
            }
        }
    }
    return [];
}

export class ShipmentService extends BaseService {
    protected readonly basePath = "shipment_booking";

    async listShipments(): Promise<Shipment[]> {
        const data = await this.get<unknown>(this.buildEndpoint("shipment_list"));
        return normalizeShipmentList(data);
    }

    async createShipment(data: ShipmentCreateRequest): Promise<Shipment> {
        return this.post(this.buildEndpoint("shipment_create"), data);
    }

    async getShipmentDetail(id: number): Promise<Shipment> {
        return this.get(this.buildEndpoint("shipment_detail", id));
    }

    async updateShipment(id: number, data: ShipmentUpdateRequest): Promise<Shipment> {
        return this.put(this.buildEndpoint("shipment_detail", id), data);
    }

    async patchShipment(id: number, data: Partial<ShipmentUpdateRequest>): Promise<Shipment> {
        return this.patch(this.buildEndpoint("shipment_detail", id), data);
    }

    async deleteShipment(id: number): Promise<void> {
        return this.delete(this.buildEndpoint("shipment_detail", id));
    }
}

export const shipmentService = new ShipmentService();