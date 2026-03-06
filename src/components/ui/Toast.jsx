import { useEffect } from "react";

function Toast({ msg, onDone }) {
  useEffect(() => { 
    const t = setTimeout(onDone, 4200); 
    return () => clearTimeout(t); 
  }, [onDone]);
  
  return (
    <div className="toast fixed bottom-6 right-6 z-[200] bg-stone-900 text-white px-5 py-4 shadow-2xl flex items-start gap-3 max-w-sm">
      <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center shrink-0 text-[11px] font-bold">✓</span>
      <div>
        <div className="fd text-[15px] font-bold mb-0.5">Inquiry Submitted</div>
        <p className="text-[12px] text-stone-400 font-light leading-relaxed">{msg}</p>
      </div>
    </div>
  );
}

export default Toast;
