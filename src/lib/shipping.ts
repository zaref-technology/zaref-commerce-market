export const postageSources = {
  parcel: "https://www.indiapost.gov.in/mail%26Parcel/mailproducts/domesticservices/indiapostparcel",
  speed: "https://www.indiapost.gov.in/mail%26Parcel/mailproducts/domesticservices/speedpostparceldomestic",
  pincode: "https://www.indiapost.gov.in/calculate-postage",
} as const;

export const postageZones = ["Local", "Within state", "Zone / Metro", "Other states"] as const;

// India Post published retail tariffs effective 1 August 2026, in INR before GST.
const weightLimits = [500, 1000, 1500, 2000, 3000, 4000, 5000];
const parcelRates = [
  [28, 65, 70, 72],
  [48, 91, 106, 114],
  [60, 117, 142, 171],
  [87, 160, 198, 239],
  [116, 219, 277, 337],
  [145, 268, 344, 420],
  [174, 324, 420, 515],
];
const speedRates = [
  [28, 76, 82, 90],
  [48, 101, 137, 143],
  [60, 130, 182, 228],
  [87, 178, 254, 319],
  [116, 243, 355, 450],
  [145, 298, 441, 560],
  [174, 361, 539, 686],
];

export function estimatePostage(grams: number, zone: number) {
  if (!Number.isInteger(grams) || grams < 1 || grams > 35_000) return null;
  if (!Number.isInteger(zone) || zone < 0 || zone >= postageZones.length) return null;

  const slab = weightLimits.findIndex((limit) => grams <= limit);
  const extraKilos = Math.max(0, Math.ceil((grams - 5000) / 1000));
  const rateIndex = slab === -1 ? weightLimits.length - 1 : slab;
  return {
    parcel: parcelRates[rateIndex][zone] + extraKilos * [30, 50, 70, 90][zone],
    speed: speedRates[rateIndex][zone] + extraKilos * [35, 60, 95, 120][zone],
  };
}
