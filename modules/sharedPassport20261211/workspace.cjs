// Route names/params already supported by the released owner app.
function workspacePath(identity){
 const id=encodeURIComponent(identity.asset_id),name=encodeURIComponent(identity.name||'');
 switch(identity.kind){
  case 'boat':return '/boat/'+id+'/story?boatName='+name;
  case 'vehicle':case 'motorcycle':return '/VehicleStory?vehicleId='+id+'&vehicleName='+name;
  case 'home':return '/HomeStory?homeId='+id+'&homeName='+name;
  default:return '/OtherAssetStory?assetId='+id+'&assetName='+name;
 }
}
function aiWorkspacePath(identity){return '/asset/'+encodeURIComponent(identity.asset_id)+'/ai-context?assetKind='+encodeURIComponent(identity.kind)+'&assetName='+encodeURIComponent(identity.name);}
module.exports={workspacePath,aiWorkspacePath};
