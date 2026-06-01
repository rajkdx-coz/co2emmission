export const TRANSPORTATION_MODES = [
  { id: 1, key: "truck", label: "Road (Truck)" },
  { id: 2, key: "ship", label: "Sea (Ship)" },
  { id: 3, key: "rail", label: "Rail (Train)" },
  { id: 4, key: "air", label: "Air (Plane)" },
] as const;

/** GLEC emission factors (kg CO2 per tonne-km) */
export const EMISSION_FACTORS: Record<number, number> = {
  1: 0.08,
  2: 0.015,
  3: 0.03,
  4: 0.6,
};

export function getEmissionFactor(modeId: number): number {
  return EMISSION_FACTORS[modeId] ?? 0.08;
}

export function calculateCo2Kg(
  distanceKm: number,
  weightTonne: number,
  modeId: number,
): number {
  return distanceKm * weightTonne * getEmissionFactor(modeId);
}

export function transportationModeLabel(modeId: number): string {
  return TRANSPORTATION_MODES.find((m) => m.id === modeId)?.label ?? `Mode ${modeId}`;
}
