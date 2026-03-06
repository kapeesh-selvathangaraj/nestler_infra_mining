const Pill = ({ children, light = false }) => (
  <div className="flex items-center gap-2.5 mb-4">
    <span className={`block w-6 h-px ${light ? "bg-amber-400" : "bg-amber-600"}`} />
    <span className={`fm text-[9.5px] tracking-[.24em] uppercase font-medium ${light ? "text-amber-400" : "text-amber-700"}`}>{children}</span>
  </div>
);

export default Pill;
