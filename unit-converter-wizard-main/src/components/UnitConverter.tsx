import { useState, useMemo } from "react";
import { categories, convert } from "@/lib/units";
import { ArrowLeftRight, Ruler, Weight, Thermometer, Square, Gauge } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Ruler: <Ruler className="w-5 h-5" />,
  Weight: <Weight className="w-5 h-5" />,
  Thermometer: <Thermometer className="w-5 h-5" />,
  Square: <Square className="w-5 h-5" />,
  Gauge: <Gauge className="w-5 h-5" />,
};

const UnitConverter = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [fromUnitId, setFromUnitId] = useState(categories[0].units[0].id);
  const [toUnitId, setToUnitId] = useState(categories[0].units[1].id);
  const [inputValue, setInputValue] = useState("1");

  const category = categories.find((c) => c.id === activeCategoryId)!;
  const fromUnit = category.units.find((u) => u.id === fromUnitId)!;
  const toUnit = category.units.find((u) => u.id === toUnitId)!;

  const result = useMemo(() => {
    const num = parseFloat(inputValue);
    if (isNaN(num)) return "";
    const r = convert(num, fromUnit, toUnit);
    return Number.isInteger(r) ? r.toString() : r.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  }, [inputValue, fromUnit, toUnit]);

  const handleCategoryChange = (id: string) => {
    const cat = categories.find((c) => c.id === id)!;
    setActiveCategoryId(id);
    setFromUnitId(cat.units[0].id);
    setToUnitId(cat.units[1].id);
    setInputValue("1");
  };

  const swapUnits = () => {
    setFromUnitId(toUnitId);
    setToUnitId(fromUnitId);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-background flex flex-col items-center px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">محوّل الوحدات</h1>
        <p className="text-muted-foreground text-lg">حوّل بين الوحدات المختلفة بسهولة وسرعة</p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryChange(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategoryId === cat.id
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-secondary text-secondary-foreground hover:bg-muted"
            }`}
          >
            {iconMap[cat.icon]}
            {cat.name}
          </button>
        ))}
      </div>

      {/* Converter Card */}
      <div className="w-full max-w-lg bg-card rounded-2xl shadow-xl shadow-foreground/5 border border-border p-6 space-y-6">
        {/* From */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">من</label>
          <select
            value={fromUnitId}
            onChange={(e) => setFromUnitId(e.target.value)}
            className="w-full bg-secondary text-secondary-foreground rounded-lg px-4 py-3 text-sm border-0 outline-none focus:ring-2 focus:ring-ring"
          >
            {category.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full bg-background border border-border rounded-lg px-4 py-4 text-2xl font-semibold text-foreground outline-none focus:ring-2 focus:ring-ring transition"
            placeholder="أدخل القيمة"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={swapUnits}
            className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 transition-transform duration-200"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>
        </div>

        {/* To */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">إلى</label>
          <select
            value={toUnitId}
            onChange={(e) => setToUnitId(e.target.value)}
            className="w-full bg-secondary text-secondary-foreground rounded-lg px-4 py-3 text-sm border-0 outline-none focus:ring-2 focus:ring-ring"
          >
            {category.units.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.symbol})
              </option>
            ))}
          </select>
          <div className="w-full bg-muted rounded-lg px-4 py-4 text-2xl font-semibold text-foreground min-h-[60px] flex items-center">
            {result || <span className="text-muted-foreground text-lg">النتيجة</span>}
          </div>
        </div>

        {/* Summary */}
        {result && inputValue && (
          <div className="text-center text-sm text-muted-foreground bg-secondary rounded-lg py-3 px-4">
            {inputValue} {fromUnit.name} = <span className="font-bold text-foreground">{result}</span> {toUnit.name}
          </div>
        )}
      </div>
    </div>
  );
};

export default UnitConverter;
