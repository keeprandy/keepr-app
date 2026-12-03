import { createClient } from '@supabase/supabase-js';
import { resolvePlaceMapLink } from '../../lib/placeMapImport.mjs';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  if(req.method!=='POST') return res.status(405).json({error:'Use POST to resolve a map link.'});
  const token=req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
  if(!token) return res.status(401).json({error:'Sign in to choose a location.'});
  const url=process.env.SUPABASE_URL||process.env.EXPO_PUBLIC_SUPABASE_URL;
  const key=process.env.SUPABASE_ANON_KEY||process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key)return res.status(503).json({error:'Location lookup is not configured yet.'});
  try {
    const client=createClient(url,key,{auth:{persistSession:false}});
    const {data,error}=await client.auth.getUser(token);
    if(error||!data?.user)return res.status(401).json({error:'Sign in again to choose a location.'});
    const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
    if(typeof body?.link!=='string'||body.link.length>2048)return res.status(400).json({error:'Paste an Apple Maps or Google Maps link.'});
    const location=await resolvePlaceMapLink(body.link);
    return res.status(200).json({location});
  }catch(error){return res.status(400).json({error:'This link could not be resolved. Copy the full selected-place link from Apple Maps or Google Maps, or enter an address manually.'});}
}
