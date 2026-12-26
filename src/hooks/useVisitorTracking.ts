import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackVisit } from "../service/visitor.service";
import { shouldTrackPage } from "../utils/shouldTrackt";
 
export const useVisitorTracking = () => {
  console.log("se ejectuto el hook de visitantes")
  const location = useLocation();
 
  useEffect(() => {
  if (!shouldTrackPage(location.pathname)) {
    return;
  }
 
  trackVisit(location.pathname);
}, [location.pathname]);
};