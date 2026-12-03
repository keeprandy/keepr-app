import {coordinates} from './marineEnvironment.mjs';
import {resolvePlace} from './environmentPlaces.mjs';
// Parse explicit destinations only: a viewport centre is never a saved pin.
export function placeMapUrl(input){
 const text=String(input||'').trim();if(text.length>2048)throw Error('That map link is too long.');
 let url;try{url=new URL(text);}catch{throw Error('Paste an Apple Maps or Google Maps link.');}
 const host=url.hostname;
 const apple=['maps.apple','maps.apple.com'].includes(host);
 const google=['maps.google.com','www.google.com','google.com','maps.app.goo.gl','goo.gl'].includes(host);
 if(url.protocol!=='https:'||url.port||url.username||url.password||(!apple&&!google)||(['www.google.com','google.com'].includes(host)&&!/^\/maps(?:\/|$)/.test(url.pathname))||(host==='goo.gl'&&!url.pathname.startsWith('/maps/')))throw Error('Paste an Apple Maps or Google Maps link.');
 return url;
}
function pair(value){if(!value||!/^[-+]?\d+(?:\.\d+)?\s*,\s*[-+]?\d+(?:\.\d+)?$/.test(value))return null;return coordinates(...value.split(','));}
export function importPlaceMapLink(link){
 const url=placeMapUrl(link),p=url.searchParams,apple=url.hostname.startsWith('maps.apple');
 let point,label,address='';
 if(apple){point=pair(p.get('coordinate')||(p.has('q')?p.get('ll'):null));if(p.has('coordinate')&&!point)throw Error('The selected map pin is incomplete. Copy the full link again.');address=p.get('address')||'';label=p.get('name')||address||p.get('q');}
 else{
  const destination=p.get('destination')||p.get('query')||p.get('q');
  // !3d/!4d identify the selected place. /@lat,lon is just a map camera.
  const data=url.pathname.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  point=data?coordinates(data[1],data[2]):pair(destination);
  const name=url.pathname.match(/\/place\/([^/]+)/);label=name?decodeURIComponent(name[1]).replace(/\+/g,' '):destination;
  if(destination&&!pair(destination))address=destination;
 }
 if(!point&&!address)throw Error('This link does not include a selected pin or address. Open the place in Maps and copy its full link, or enter an address manually.');
 return {...(point||{latitude:null,longitude:null}),label:String(label||'Dropped pin').slice(0,160),address:address.slice(0,500),source:apple?'Apple Maps shared location':'Google Maps shared location'};
}
export async function resolvePlaceMapLink(link,{fetchImpl=fetch}={}){
 let url=placeMapUrl(link);
 for(let hop=0;hop<4;hop++){
  try{return importPlaceMapLink(url.toString());}catch(error){
   const short=['maps.apple','maps.app.goo.gl','goo.gl'].includes(url.hostname)||url.pathname.startsWith('/p/');
   if(!short)throw error;
   const response=await fetchImpl(url.toString(),{redirect:'manual',signal:AbortSignal.timeout(10000)}),location=response.headers.get('location');
   if(![301,302,303,307,308].includes(response.status)||!location)throw error;
   url=placeMapUrl(new URL(location,url).toString());
  }
 }
 throw Error('This map link has too many redirects. Copy the full place link instead.');
}
// Save must consume a pasted link even if the separate preview action was skipped.
export async function placeDraftForSave(draft,link,{readLink=async value=>importPlaceMapLink(value)}={}){
 if(!String(link||'').trim())return {...draft};
 const point=await readLink(link);
 return {...draft,name:!draft.name||draft.name===draft._importedName?point.label:draft.name,_importedName:point.label,address:draft.source_asset_id||draft.parent_place_id?null:point.address,latitude:point.latitude,longitude:point.longitude};
}
export function matchingPlaces(point,places,assets){
 return places.filter(place=>{const p=resolvePlace(place.id,places,assets);if(p.unavailable)return false;
 // Inherited coordinates do not make a garage and its parent the same Place.
 const pin=place.latitude!=null&&place.longitude!=null&&Math.abs(place.latitude-point.latitude)<.000001&&Math.abs(place.longitude-point.longitude)<.000001;
 const address=!place.parent_place_id&&point.address&&p.address&&p.address.trim().toLowerCase()===point.address.trim().toLowerCase()&&p.name.trim().toLowerCase()===point.label.trim().toLowerCase();
 return !!(pin||address);});
}
