import { BaseService } from "..";
export interface Company {
    id?: number;
    name: string;
    short_name: string;
    company_type: number;
    country: number;
    email: string;
    phone: string;
    is_active: boolean;
    address: string;
}

export interface CompanyCreateRequest {
    name: string;
    short_name: string;
    company_type: number;
    country: number;
    email: string;
    phone: string;
    is_active: boolean;
    address: string;
}

export interface CompanyUpdateRequest {
    name: string;
    short_name: string;
    company_type: number;
    country: number;
    email: string;
    phone: string;
    is_active: boolean;
    address: string;
}

export class CompanyService extends BaseService {
    protected readonly basePath = "master-data/v1";

    async listCompanies(): Promise<Company[]> {
        const data = await this.get<unknown>(this.buildEndpoint("company_list"));
        return this.normalizeList<Company>(data);
    }

    async createCompany(data: CompanyCreateRequest): Promise<Company> {
        return this.post(this.buildEndpoint("company_create"), data);
    }

    async getCompanyDetail(id: number): Promise<Company> {
        return this.get(this.buildEndpoint("company_detail", id));
    }

    async updateCompany(id: number, data: CompanyUpdateRequest): Promise<Company> {
        return this.put(this.buildEndpoint("company_detail", id), data);
    }

    async patchCompany(id: number, data: Partial<CompanyUpdateRequest>): Promise<Company> {
        return this.patch(this.buildEndpoint("company_detail", id), data);
    }

    async deleteCompany(id: number): Promise<void> {
        return this.delete(this.buildEndpoint("company_detail", id));
    }
}

export const companyService = new CompanyService();