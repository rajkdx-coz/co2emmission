import { BaseService } from "..";

export interface Carrier {
    id?: number;
    name: string;
    carrier_code: string;
    transportation_mode: number;
    is_active: boolean;
}

export interface CarrierCreateRequest {
    name: string;
    carrier_code: string;
    transportation_mode: number;
    is_active: boolean;
}

export interface CarrierUpdateRequest {
    name: string;
    carrier_code: string;
    transportation_mode: number;
    is_active: boolean;
}

export class CarrierService extends BaseService {
    protected readonly basePath = "master-data/v1";

    async listCarriers(): Promise<Carrier[]> {
        const data = await this.get<unknown>(this.buildEndpoint("carrier_list"));
        return this.normalizeList<Carrier>(data);
    }

    async createCarrier(data: CarrierCreateRequest): Promise<Carrier> {
        return this.post(this.buildEndpoint("carrier_create"), data);
    }

    async getCarrierDetail(id: number): Promise<Carrier> {
        return this.get(this.buildEndpoint("carrier_detail", id));
    }

    async updateCarrier(id: number, data: CarrierUpdateRequest): Promise<Carrier> {
        return this.put(this.buildEndpoint("carrier_detail", id), data);
    }

    async patchCarrier(id: number, data: Partial<CarrierUpdateRequest>): Promise<Carrier> {
        return this.patch(this.buildEndpoint("carrier_detail", id), data);
    }

    async deleteCarrier(id: number): Promise<void> {
        return this.delete(this.buildEndpoint("carrier_detail", id));
    }
}

export const carrierService = new CarrierService();