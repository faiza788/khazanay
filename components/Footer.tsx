const linkClass =
  "block text-sm text-white/35 transition-colors duration-300 hover:text-white/90 font-light tracking-wide";

export function Footer() {
  return (
    <footer className="bg-[#050505] overflow-hidden border-t border-white/[0.04]">
      
      {/* Top section */}
      <div className="px-10 pt-16 pb-10">
        <div className="mx-auto max-w-[1200px] grid grid-cols-[1fr_auto] gap-16 items-start">

          {/* Left: Logo + tagline */}
          <div className="flex items-start gap-5">
            {/* Icon mark */}
      
            <div>
              <h4
                className="text-white font-black text-xl tracking-[3px] uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Khazanay
              </h4>
              <p className="text-white/30 text-sm mt-1 leading-relaxed font-light">
                Make Feet<br />Happy.
              </p>
            </div>
          </div>

          {/* Right: Nav columns */}
          <div className="grid grid-cols-4 gap-14">
            <div className="space-y-3">
              <p
                className="text-white/90 font-bold text-xs tracking-[3px] uppercase mb-5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Shop
              </p>
              {["Sneakers", "Running", "Formal", "Kids", "New Arrivals"].map((item) => (
                <a key={item} href="#" className={linkClass}>{item}</a>
              ))}
            </div>

            <div className="space-y-3">
              <p
                className="text-white/90 font-bold text-xs tracking-[3px] uppercase mb-5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Info
              </p>
              {["About Us", "Ultra Klean", "Track Order", "Returns", "FAQs"].map((item) => (
                <a key={item} href="#" className={linkClass}>{item}</a>
              ))}
            </div>

            <div className="space-y-3">
              <p
                className="text-white/90 font-bold text-xs tracking-[3px] uppercase mb-5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                Community
              </p>
              {["Instagram", "Facebook", "WhatsApp", "TikTok"].map((item) => (
                <a key={item} href="#" className={linkClass}>{item}</a>
              ))}
            </div>

            <div className="space-y-3">
              <p
                className="text-white/90 font-bold text-xs tracking-[3px] uppercase mb-5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                About
              </p>
              {["Contact", "Press", "Privacy", "Terms"].map((item) => (
                <a key={item} href="#" className={linkClass}>{item}</a>
              ))}
            </div>

  
          </div>
        </div>
      </div>

      {/* Giant KHAZANAY bleeding off bottom */}
      <div className="select-none pointer-events-none -mb-[0.12em] px-6">
        <p
          className="font-black leading-none whitespace-nowrap uppercase"
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "clamp(80px, 20vw, 240px)",
            letterSpacing: "-0.02em",
            color: "rgba(255,255,255,0.04)",
          }}
        >
          KHAZANAY
        </p>
      </div>

    </footer>
  );
}