const VISITOR_KEY = "veterinet_visitor_id";
 
export const getVisitorId = (): string => {
  let visitorId = localStorage.getItem(VISITOR_KEY);
 
  if (!visitorId) {
    visitorId = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, visitorId);
  }
 
  return visitorId;
};