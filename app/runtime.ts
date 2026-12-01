declare const __PF_PAGES__: boolean;
export const isPages = typeof __PF_PAGES__ !== 'undefined' && __PF_PAGES__;
export const pagesBase = '/pf-poultry-farm';
export const backendOrigin = 'https://pf-poultry-farm-nyanga.the-tasseoma-1204.chatgpt.site';
export function routePath(path:string){
  const route=isPages&&path.startsWith(pagesBase)?path.slice(pagesBase.length):path;
  return route.replace(/\/+$/,'')||'/';
}
export function publicHref(path:string){
  if(!isPages)return path;
  return path==='/admin'?backendOrigin+'/admin':pagesBase+path;
}
export function assetHref(src:string){
  if(!isPages||!src.startsWith('/'))return src;
  return src.startsWith('/api/')?backendOrigin+src:pagesBase+src;
}
export function farmFetch(path:string,options?:RequestInit){
  return fetch(isPages?backendOrigin+path:path,{...options,...(isPages?{credentials:'omit' as RequestCredentials}:{})});
}
