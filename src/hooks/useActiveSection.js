import { useState, useEffect } from "react";

/**
 * Custom hook to track active section based on scroll position
 * Returns the ID of the currently visible section
 */
function useActiveSection() {
  const [active, setActive] = useState("");
  
  useEffect(() => {
    const ids = ["about", "products", "approvals", "export", "team", "inquiry"];
    const io = new IntersectionObserver(
      es => es.forEach(e => { 
        if (e.isIntersecting) setActive(e.target.id); 
      }),
      { threshold: 0.3 }
    );
    ids.forEach(id => { 
      const el = document.getElementById(id); 
      if (el) io.observe(el); 
    });
    return () => io.disconnect();
  }, []);
  
  return active;
}

export default useActiveSection;
