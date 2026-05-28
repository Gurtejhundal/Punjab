export function Footer() {
  const meta = [
    "system_status: active",
    "build_mode: product + interface + automation",
    "location_context: Punjab / India",
    "contact_node: available",
  ];

  return (
    <footer className="border-t border-dust/12 bg-base px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted md:grid-cols-4">
        {meta.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </footer>
  );
}
