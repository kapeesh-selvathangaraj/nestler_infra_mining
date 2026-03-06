import { useEffect } from "react";

/**
 * Custom hook for reveal animations on scroll
 * Uses IntersectionObserver to add 'in' class when elements enter viewport
 */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      es => es.forEach(e => { 
        if (e.isIntersecting) { 
          e.target.classList.add("in"); 
          io.unobserve(e.target); 
        } 
      }),
      { threshold: 0.07 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default useReveal;
