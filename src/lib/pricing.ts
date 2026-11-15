/**
 * Ireland's Taxi Regulation (Small Public Service Vehicle) rules exempt
 * non-commercial lift-sharing from SPSV licensing ONLY while passengers pay
 * no more than their share of the actual cost of the trip (fuel, tolls, etc.)
 * and the driver makes no profit. Everything here enforces that boundary in
 * code, not just in the Terms of Service — see /safety-regulation.
 */

const FLOAT_TOLERANCE = 0.01;

export function maxPricePerSeat(estimatedTripCost: number, seatsTotal: number): number {
  if (seatsTotal <= 0) return 0;
  return Math.round((estimatedTripCost / seatsTotal) * 100) / 100;
}

export function isWithinCostSharingCap(
  pricePerSeat: number,
  seatsTotal: number,
  estimatedTripCost: number
): boolean {
  return pricePerSeat * seatsTotal <= estimatedTripCost + FLOAT_TOLERANCE;
}
