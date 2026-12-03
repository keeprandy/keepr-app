import {supabase} from './supabaseClient';
import {importPlaceMapLink,placeMapUrl} from './placeMapImport.mjs';
export async function readPlaceMapLink(link){
 const url=placeMapUrl(link);
 try{return importPlaceMapLink(link);}catch(error){
  if(!['maps.apple','maps.app.goo.gl','goo.gl'].includes(url.hostname)&&!url.pathname.startsWith('/p/'))throw error;
  const {data}=await supabase.auth.getSession();if(!data?.session)throw Error('Sign in again to read a shared map link.');
  const response=await fetch('/api/environment/location',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${data.session.access_token}`},body:JSON.stringify({link}),signal:AbortSignal.timeout(20000)});
  const result=await response.json();if(!response.ok||!result.location)throw Error(result.error||'That map link could not be read.');return result.location;
 }
}
