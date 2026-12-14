export const postageSources = {
  parcel: "https://www.indiapost.gov.in/mail%26Parcel/mailproducts/domesticservices/indiapostparcel",
  speed: "https://www.indiapost.gov.in/mail%26Parcel/mailproducts/domesticservices/speedpostparceldomestic",
} as const;

const postageZones = ["Local", "Within state", "Zone / Metro", "Other states"] as const;

export const pinPattern = "[1-9][0-9]{5}";
export const validPin = new RegExp(`^${pinPattern}$`);

export type PostalDirectory = Readonly<Record<string, {
  states: string;
  districts: string;
  office: string;
  officeCount: number;
} | undefined>>;

export function estimateRoute(
  pickup: string,
  delivery: string,
  grams: number,
  directory: PostalDirectory,
) {
  const pickupStates = validPin.test(pickup) ? directory[pickup]?.states : undefined;
  const deliveryStates = validPin.test(delivery) ? directory[delivery]?.states : undefined;
  if (!pickupStates || !deliveryStates) return null;

  const from = pickupStates.split("|");
  const to = deliveryStates.split("|");
  const sameState = from.some((state) => to.includes(state));
  const differentStates = from.some((state) => to.some((destination) => state !== destination));
  // A PIN directory identifies states, but cannot resolve municipality or postal tariff zones.
  const zones = pickup === delivery ? [0] : [
    ...(sameState ? [0, 1] : []),
    ...(differentStates ? [2, 3] : []),
  ];
  const rates = zones.flatMap((zone) => {
    const rate = estimatePostage(grams, zone);
    return rate ? [rate] : [];
  });
  if (!rates.length) return null;
  const range = (service: "parcel" | "speed") => {
    const amounts = rates.map((rate) => rate[service]);
    return { min: Math.min(...amounts), max: Math.max(...amounts) };
  };
  return { pickupStates: from, deliveryStates: to, parcel: range("parcel"), speed: range("speed") };
}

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
