const LAST_PAGE_KEY = "veterinet_last_tracked_page";
 
export const shouldTrackPage = (page: string) => {
  const lastPage = sessionStorage.getItem(LAST_PAGE_KEY);
 
  if (lastPage === page) {
    return false;
  }
 
  sessionStorage.setItem(LAST_PAGE_KEY, page);
 
  return true;
};