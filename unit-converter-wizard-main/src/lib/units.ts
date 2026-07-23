export interface UnitCategory {
  id: string;
  name: string;
  icon: string;
  units: Unit[];
}

export interface Unit {
  id: string;
  name: string;
  symbol: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
}

export const categories: UnitCategory[] = [
  {
    id: "length",
    name: "الطول",
    icon: "Ruler",
    units: [
      { id: "m", name: "متر", symbol: "م", toBase: (v) => v, fromBase: (v) => v },
      { id: "km", name: "كيلومتر", symbol: "كم", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { id: "cm", name: "سنتيمتر", symbol: "سم", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { id: "mm", name: "ملليمتر", symbol: "مم", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: "mi", name: "ميل", symbol: "ميل", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      { id: "ft", name: "قدم", symbol: "قدم", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      { id: "in", name: "بوصة", symbol: "بوصة", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
    ],
  },
  {
    id: "weight",
    name: "الوزن",
    icon: "Weight",
    units: [
      { id: "kg", name: "كيلوغرام", symbol: "كغ", toBase: (v) => v, fromBase: (v) => v },
      { id: "g", name: "غرام", symbol: "غ", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: "mg", name: "ملليغرام", symbol: "ملغ", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
      { id: "lb", name: "رطل", symbol: "رطل", toBase: (v) => v * 0.453592, fromBase: (v) => v / 0.453592 },
      { id: "oz", name: "أونصة", symbol: "أونصة", toBase: (v) => v * 0.0283495, fromBase: (v) => v / 0.0283495 },
      { id: "ton", name: "طن", symbol: "طن", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
    ],
  },
  {
    id: "temperature",
    name: "الحرارة",
    icon: "Thermometer",
    units: [
      { id: "c", name: "سيلسيوس", symbol: "°C", toBase: (v) => v, fromBase: (v) => v },
      { id: "f", name: "فهرنهايت", symbol: "°F", toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => v * 9 / 5 + 32 },
      { id: "k", name: "كلفن", symbol: "K", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
    ],
  },
  {
    id: "area",
    name: "المساحة",
    icon: "Square",
    units: [
      { id: "sqm", name: "متر مربع", symbol: "م²", toBase: (v) => v, fromBase: (v) => v },
      { id: "sqkm", name: "كيلومتر مربع", symbol: "كم²", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
      { id: "ha", name: "هكتار", symbol: "هكتار", toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
      { id: "sqft", name: "قدم مربع", symbol: "قدم²", toBase: (v) => v * 0.092903, fromBase: (v) => v / 0.092903 },
      { id: "acre", name: "فدان", symbol: "فدان", toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
    ],
  },
  {
    id: "speed",
    name: "السرعة",
    icon: "Gauge",
    units: [
      { id: "mps", name: "متر/ثانية", symbol: "م/ث", toBase: (v) => v, fromBase: (v) => v },
      { id: "kmh", name: "كم/ساعة", symbol: "كم/س", toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      { id: "mph", name: "ميل/ساعة", symbol: "ميل/س", toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
      { id: "knot", name: "عقدة", symbol: "عقدة", toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
    ],
  },
];

export function convert(value: number, fromUnit: Unit, toUnit: Unit): number {
  const baseValue = fromUnit.toBase(value);
  return toUnit.fromBase(baseValue);
}
