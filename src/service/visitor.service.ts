
//Este es el Servicio para enviar los datos al backend


import { visitPost } from "../backend-endpoints";
import { getVisitorId } from "../utils/visitor";
 
export const trackVisit = async (page: string) => {
  try {
    await fetch(visitPost, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        visitorId: getVisitorId(),
        page,
        language: navigator.language,
        userAgent: navigator.userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    });
  } catch (error) {
    console.error("Error tracking visit", error);
  }
};