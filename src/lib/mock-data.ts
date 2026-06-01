// Mock data for Carbon Intelligence Platform
export type Mode = "sea" | "road" | "air" | "rail";
export type Shipment = {
  id: string;
  origin: string;
  destination: string;
  mode: Mode;
  weightTons: number;
  distanceKm: number;
  co2Kg: number;
  status: "in-transit" | "delivered" | "scheduled";
  date: string;
};

const EF: Record<Mode, number> = { sea: 0.008, rail: 0.022, road: 0.062, air: 0.602 }; // kg CO2 per ton-km

export const shipments: Shipment[] = [
  ["SHP-10231", "Shanghai", "Rotterdam", "sea", 24000, 19800, "in-transit", "2026-04-28"],
  ["SHP-10232", "Los Angeles", "Chicago", "rail", 1800, 3200, "delivered", "2026-04-22"],
  ["SHP-10233", "Frankfurt", "New York", "air", 12, 6200, "delivered", "2026-04-29"],
  ["SHP-10234", "Hamburg", "Berlin", "road", 22, 290, "delivered", "2026-05-01"],
  ["SHP-10235", "Singapore", "Sydney", "sea", 15800, 6300, "in-transit", "2026-05-02"],
  ["SHP-10236", "Mumbai", "Dubai", "sea", 9200, 1900, "scheduled", "2026-05-06"],
  ["SHP-10237", "Tokyo", "Seoul", "air", 8, 1200, "delivered", "2026-04-30"],
  ["SHP-10238", "Madrid", "Paris", "road", 18, 1270, "in-transit", "2026-05-03"],
  ["SHP-10239", "Houston", "Miami", "rail", 2100, 1900, "delivered", "2026-04-25"],
  ["SHP-10240", "São Paulo", "Buenos Aires", "road", 28, 2400, "in-transit", "2026-05-04"],
].map(([id, origin, destination, mode, weightTons, distanceKm, status, date]) => ({
  id: id as string,
  origin: origin as string,
  destination: destination as string,
  mode: mode as Mode,
  weightTons: weightTons as number,
  distanceKm: distanceKm as number,
  co2Kg: Math.round((weightTons as number) * (distanceKm as number) * EF[mode as Mode]),
  status: status as Shipment["status"],
  date: date as string,
}));

export type CloudService = {
  id: string;
  name: string;
  provider: "AWS" | "Azure" | "GCP";
  region: string;
  type: "compute" | "storage" | "network" | "serverless";
  team: string;
  app: string;
  monthlyKwh: number;
  carbonIntensity: number; // gCO2/kWh
  co2Kg: number;
  costUsd: number;
  utilization: number; // %
};

export const cloudServices: CloudService[] = [
  ["svc-001", "checkout-api", "AWS", "eu-west-1", "compute", "Payments", "Storefront", 4200, 295, 0.62],
  ["svc-002", "image-cdn", "GCP", "us-central1", "network", "Platform", "Storefront", 1800, 480, 0.78],
  ["svc-003", "analytics-warehouse", "AWS", "us-east-1", "storage", "Data", "BI", 9600, 380, 0.55],
  ["svc-004", "ml-training", "Azure", "westus2", "compute", "ML", "Recommender", 14200, 220, 0.41],
  ["svc-005", "auth-service", "AWS", "eu-north-1", "serverless", "Identity", "Storefront", 620, 45, 0.71],
  ["svc-006", "search-cluster", "GCP", "asia-southeast1", "compute", "Search", "Storefront", 5400, 510, 0.49],
  ["svc-007", "logs-archive", "AWS", "us-west-2", "storage", "Platform", "Observability", 3100, 290, 0.18],
  ["svc-008", "edge-functions", "Azure", "northeurope", "serverless", "Platform", "Storefront", 880, 180, 0.83],
].map(([id, name, provider, region, type, team, app, monthlyKwh, ci, utilization]: any) => ({
  id, name, provider, region, type, team, app,
  monthlyKwh, carbonIntensity: ci,
  co2Kg: Math.round((monthlyKwh * ci) / 1000),
  costUsd: Math.round(monthlyKwh * 0.12),
  utilization,
}));

export const trendData = Array.from({ length: 12 }, (_, i) => {
  const month = new Date(2025, 5 + i, 1).toLocaleString("en", { month: "short" });
  return {
    month,
    logistics: Math.round(38 + Math.sin(i / 2) * 8 + i * 1.2),
    cloud: Math.round(22 + Math.cos(i / 3) * 5 + i * 0.6),
  };
});

export const regionIntensity = [
  { region: "eu-north-1 (Stockholm)", provider: "AWS", gco2: 45, label: "Greenest" },
  { region: "westus2 (Washington)", provider: "Azure", gco2: 220, label: "Good" },
  { region: "europe-west1 (Belgium)", provider: "GCP", gco2: 165, label: "Good" },
  { region: "us-east-1 (Virginia)", provider: "AWS", gco2: 380, label: "Average" },
  { region: "asia-southeast1 (Singapore)", provider: "GCP", gco2: 510, label: "High" },
  { region: "ap-south-1 (Mumbai)", provider: "AWS", gco2: 690, label: "High" },
];

export type Recommendation = {
  id: string;
  domain: "logistics" | "cloud";
  title: string;
  detail: string;
  co2SavingKg: number;
  costSavingUsd: number;
  effort: "low" | "medium" | "high";
};

export const recommendations: Recommendation[] = [
  { id: "r1", domain: "logistics", title: "Switch SHP-10233 from air to sea-rail", detail: "Frankfurt → New York via Rotterdam port reduces emissions by 92%.", co2SavingKg: 4120, costSavingUsd: 2800, effort: "medium" },
  { id: "r2", domain: "cloud", title: "Migrate analytics-warehouse to eu-north-1", detail: "Stockholm region carbon intensity is 88% lower than us-east-1.", co2SavingKg: 1600, costSavingUsd: 240, effort: "low" },
  { id: "r3", domain: "cloud", title: "Right-size ml-training cluster", detail: "Switch to spot instances, drop 8 nodes off-peak.", co2SavingKg: 540, costSavingUsd: 1900, effort: "low" },
];

export const totals = {
  logisticsCo2T: shipments.reduce((s, x) => s + x.co2Kg, 0) / 1000,
  cloudCo2T: cloudServices.reduce((s, x) => s + x.co2Kg, 0) / 1000,
  shipments: shipments.length,
  services: cloudServices.length,
  potentialSavingT: recommendations.reduce((s, x) => s + x.co2SavingKg, 0) / 1000,
  costSavingUsd: recommendations.reduce((s, x) => s + x.costSavingUsd, 0),
};

export function fmt(n: number, digits = 1) {
  return n.toLocaleString("en-US", { maximumFractionDigits: digits, minimumFractionDigits: digits });
}

// Multi-Tenant Mock Data
export const organizations = [
  { id: "ORG-001", name: "Cozentus Global Logistics", industry: "3PL / 4PL Logistics", region: "Global", workspaces: 12, users: 48, totalEmissions: 14200 },
  { id: "ORG-002", name: "TechFlow Cloud Services", industry: "SaaS / Cloud", region: "North America", workspaces: 4, users: 15, totalEmissions: 3800 },
  { id: "ORG-003", name: "GreenSupply Chain Co.", industry: "Manufacturing", region: "Europe", workspaces: 8, users: 32, totalEmissions: 8900 },
];

export const workspaces = [
  { id: "WS-101", orgId: "ORG-001", name: "EU Supply Chain", region: "Europe", businessUnit: "Supply Chain", type: "Logistics", emissions: 5400, apps: 14 },
  { id: "WS-102", orgId: "ORG-001", name: "APAC Logistics", region: "Asia-Pacific", businessUnit: "Logistics Ops", type: "Logistics", emissions: 3200, apps: 8 },
  { id: "WS-103", orgId: "ORG-001", name: "US Cloud Ops", region: "North America", businessUnit: "Cloud Infrastructure", type: "Digital", emissions: 1200, apps: 22 },
  { id: "WS-104", orgId: "ORG-002", name: "DevOps North", region: "North America", businessUnit: "Engineering", type: "Digital", emissions: 800, apps: 12 },
];

export const users = [
  { id: "USR-001", name: "Bikash Nishank", email: "bikash@cozentus.com", role: "Admin", workspaces: "All", status: "Active" },
  { id: "USR-002", name: "John Smith", email: "john.s@cozentus.com", role: "Analyst", workspaces: "EU Supply Chain", status: "Active" },
  { id: "USR-003", name: "Sarah Chen", email: "sarah.c@cozentus.com", role: "Operator", workspaces: "APAC Logistics", status: "Inactive" },
  { id: "USR-004", name: "Elena Rodriguez", email: "elena.r@cozentus.com", role: "Analyst", workspaces: "Global Operations", status: "Active" },
];

export const auditLogs = [
  { id: "LOG-001", timestamp: "2026-05-06 02:30", user: "Bikash Nishank", action: "ORG_UPDATE", detail: "Modified emission budget for EU Supply Chain", ip: "192.168.1.10" },
  { id: "LOG-002", timestamp: "2026-05-06 01:45", user: "John Smith", action: "REPORT_GEN", detail: "Generated Q2 ESG Compliance PDF", ip: "10.0.0.42" },
  { id: "LOG-003", timestamp: "2026-05-05 23:12", user: "Bikash Nishank", action: "USER_INVITE", detail: "Invited Sarah Chen to APAC Logistics", ip: "192.168.1.10" },
  { id: "LOG-004", timestamp: "2026-05-05 20:05", user: "System", action: "BUDGET_ALERT", detail: "Budget threshold exceeded in US Cloud Ops", ip: "Internal" },
];
