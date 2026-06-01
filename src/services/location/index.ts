import { BaseService } from "..";



export interface Location {
    id?: number;
    name: string;
    code: string;
    unlocode: string;
    iata_code: string;
    city: string;
    state: string;
    address: string;
    latitude: string;
    longitude: string;
    location_type: number;
    country: number;
}

export interface LocationCreateRequest {
    name: string;
    code: string;
    unlocode: string;
    iata_code: string;
    city: string;
    state: string;
    address: string;
    latitude: string;
    longitude: string;
    location_type: number;
    country: number;
}

export interface LocationUpdateRequest {
    name: string;
    code: string;
    unlocode: string;
    iata_code: string;
    city: string;
    state: string;
    address: string;
    latitude: string;
    longitude: string;
    location_type: number;
    country: number;
}

export class LocationService extends BaseService {
    protected readonly basePath = "master-data/v1";

    async listLocations(): Promise<Location[]> {
        const data = await this.get<unknown>(this.buildEndpoint("location_list"));
        return this.normalizeList<Location>(data);
    }

    async createLocation(data: LocationCreateRequest): Promise<Location> {
        return this.post(this.buildEndpoint("location_create"), data);
    }

    async getLocationDetail(id: number): Promise<Location> {
        return this.get(this.buildEndpoint("location_detail", id));
    }

    async updateLocation(id: number, data: LocationUpdateRequest): Promise<Location> {
        return this.put(this.buildEndpoint("location_detail", id), data);
    }

    async patchLocation(id: number, data: Partial<LocationUpdateRequest>): Promise<Location> {
        return this.patch(this.buildEndpoint("location_detail", id), data);
    }

    async deleteLocation(id: number): Promise<void> {
        return this.delete(this.buildEndpoint("location_detail", id));
    }
}

export const locationService = new LocationService();