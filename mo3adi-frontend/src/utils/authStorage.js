const KEY_ACCESS = "mo3adi_access";
const KEY_REFRESH = "mo3adi_refresh";

export function setTokens({ access, refresh }){
  if (access) localStorage.setItem(KEY_ACCESS, access);
  if (refresh) localStorage.setItem(KEY_REFRESH, refresh);
}
export function clearTokens(){
  localStorage.removeItem(KEY_ACCESS);
  localStorage.removeItem(KEY_REFRESH);
}
export function getAccessToken(){ return localStorage.getItem(KEY_ACCESS); }
export function getRefreshToken(){ return localStorage.getItem(KEY_REFRESH); }
