const brands = [
  "NIKE",
  "JORDAN",
  "ADIDAS",
  "HOKA",
  "NEW BALANCE",
  "ASICS",
  "ALLBIRDS",
  "BROOKS",
  "SKECHERS",
  "REEBOK",
  "PUMA",
  "TIMBERLAND",
  "VANS",
  "CONVERSE",
  "UNDER ARMOUR",
  "SALOMON"
];

export function ShoeTicker() {
  const row = [...brands, ...brands];
  return (
    <section className="overflow-hidden border-y border-white/5 py-4">
      <div className="ticker-track flex min-w-max animate-[ticker_25s_linear_infinite] gap-10 px-10">
        {row.map((brand, idx) => (
          <span
            key={`${brand}-${idx}`}
            className={`text-xs font-bold tracking-[4px] ${
              idx % 2 === 0 ? "text-white/50" : "text-white/15"
            }`}
          >
            {brand}
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes ticker {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
