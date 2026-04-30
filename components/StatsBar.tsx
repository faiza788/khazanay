const stats = [
  { value: "100+", label: "BRANDS" },
  { value: "98K+", label: "FOLLOWERS" },
  { value: "4", label: "STORES IN PK" },
  { value: "2015", label: "EST." }
];

export function StatsBar() {
  return (
    <section className="border-b border-white/5">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((item, idx) => (
          <div
            key={item.label}
            className={`py-10 text-center ${idx !== stats.length - 1 ? "md:border-r md:border-white/5" : ""}`}
          >
            <p className="text-[56px] font-black leading-none text-white">{item.value}</p>
            <p className="mt-2 text-[10px] uppercase tracking-[3px] text-white/30">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
