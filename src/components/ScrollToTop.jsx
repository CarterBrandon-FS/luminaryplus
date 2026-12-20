import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { routePath } = useLocation();

  useEffect(() => {
    // when the url path changes, scroll to the top of the page
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }, 0);
  }, [routePath]);

  return null;
}

export default ScrollToTop;
