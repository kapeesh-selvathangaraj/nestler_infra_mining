const H2 = ({ children, light = false, className = "" }) => (
  <h2 className={`fd text-[2.1rem] md:text-[2.6rem] leading-[1.06] font-bold mb-8 ${light ? "text-white" : "text-stone-900"} ${className}`}>
    {children}
  </h2>
);

export default H2;
