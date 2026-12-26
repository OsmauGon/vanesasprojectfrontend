//Este es un compoennte que creamos porque Los hooks no deberían ejecutarse "sueltos", así que normalmente creo un componente invisible.
import { useVisitorTracking } from "../hooks/useVisitorTracking";
 



export const VisitorTracker = () => {
  useVisitorTracking();
 
  return null;
};