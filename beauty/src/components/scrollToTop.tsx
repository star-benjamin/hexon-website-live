import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { key, state } = useLocation();

  useEffect(() => {
    // Filter tabs change the URL without moving the page.
    if (state?.keepScroll) return;
    window.scrollTo(0, 0);
  }, [key, state]);

  return null;
}
