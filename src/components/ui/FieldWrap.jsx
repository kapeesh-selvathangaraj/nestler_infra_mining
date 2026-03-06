function FieldWrap({ label, req, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="fm text-[9px] tracking-[.17em] text-stone-400 uppercase">
        {label}{req && <span className="text-amber-600 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  );
}

export default FieldWrap;
