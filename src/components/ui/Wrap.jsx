const Wrap = ({ children, className = "" }) => (
  <div className={`max-w-6xl mx-auto w-full px-5 md:px-10 lg:px-12 ${className}`}>{children}</div>
);

export default Wrap;
