export const COMPANY_TYPES = [
  { id: 1, label: "Customer" },
  { id: 2, label: "Carrier Partner" },
  { id: 3, label: "Supplier" },
] as const;

export const LOCATION_TYPES = [
  { id: 1, label: "Port" },
  { id: 2, label: "Airport" },
  { id: 3, label: "Warehouse" },
  { id: 4, label: "Rail Terminal" },
] as const;

export const CARGO_TYPES = [
  { value: "general", label: "General Cargo" },
  { value: "refrigerated", label: "Refrigerated" },
  { value: "hazardous", label: "Hazardous" },
] as const;

export const CARGO_TEMPERATURE_TYPES = [
  { value: "ambient", label: "Ambient" },
  { value: "chilled", label: "Chilled" },
  { value: "frozen", label: "Frozen" },
] as const;

export const CONTAINER_LOAD_TYPES = [
  { value: "FCL", label: "FCL" },
  { value: "LCL", label: "LCL" },
  { value: "FTL", label: "FTL" },
  { value: "LTL", label: "LTL" },
] as const;

export const CONTAINER_TYPES = [
  { value: "20GP", label: "20GP" },
  { value: "40GP", label: "40GP" },
  { value: "40HC", label: "40HC" },
  { value: "45HC", label: "45HC" },
] as const;
