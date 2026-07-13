export function TrustTicker() {
  const items = [
    "Trusted in Belgavi",
    "100% Natural",
    "Sourced from Local Farms",
    "No Preservatives",
    "Freshly Packed",
    "Zero Additives"
  ];

  return (
    <div className="w-full bg-primary py-3 overflow-hidden border-y border-primary-foreground/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center">
              <span className="text-accent text-[11px] md:text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap">
                {item}
              </span>
              {i < items.length - 1 && (
                <span className="hidden md:inline-block ml-6 text-accent/40">·</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}