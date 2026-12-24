export interface CodReturnInput {
  orders: number;
  returnedPercent: number;
  /** Courier cost out, courier cost back and packing, in rupees for each parcel. */
  forward: number;
  back: number;
  packing: number;
}

/** The direct cost of returned cash-on-delivery parcels. Damaged goods and missed sales are left out. */
export function codReturnCost({ orders, returnedPercent, forward, back, packing }: CodReturnInput) {
  const parcels = Math.round((orders * returnedPercent) / 100);
  const perParcel = forward + back + packing;
  const monthly = parcels * perParcel;
  return { parcels, perParcel, monthly, yearly: monthly * 12 };
}
