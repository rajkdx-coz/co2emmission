import { BaseService } from "..";

export interface Country {
    id?: number;
    name: string;
    code: string;
    region: string;
}

export interface CountryCreateRequest {
    name: string;
    code: string;
    region: string;
}

export interface CountryUpdateRequest {
    name: string;
    code: string;
    region: string;
}

export class CountryService extends BaseService {
    protected readonly basePath = "master-data/v1";

    async listCountries(): Promise<Country[]> {
        const data = await this.get<unknown>(this.buildEndpoint("country_list"));
        return this.normalizeList<Country>(data);
    }

    async createCountry(data: CountryCreateRequest): Promise<Country> {
        return this.post(this.buildEndpoint("country_create"), data);
    }

    async getCountryDetail(id: number): Promise<Country> {
        return this.get(this.buildEndpoint("country_detail", id));
    }

    async updateCountry(id: number, data: CountryUpdateRequest): Promise<Country> {
        return this.put(this.buildEndpoint("country_detail", id), data);
    }

    async patchCountry(id: number, data: Partial<CountryUpdateRequest>): Promise<Country> {
        return this.patch(this.buildEndpoint("country_detail", id), data);
    }

    async deleteCountry(id: number): Promise<void> {
        return this.delete(this.buildEndpoint("country_detail", id));
    }
}

export const countryService = new CountryService();
