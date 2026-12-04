/* Evidence is data. This module never interprets source text as instructions. */
const LIMITS = Object.freeze({monitoring:false, dates:false, plans:false, providerIdentity:false, settlement:false, completion:false});
function matchLabel(value='') { return value.toLowerCase().replace(/[^a-z0-9]/g,''); }
function candidates(events, providerName) {
  const key=matchLabel(providerName);
  return events.filter(e=>key.length>3 && matchLabel(e.title).includes(key));
}
function evidenceText(event) {
  // Never substitute ki_summary or a generated timeline prefill for source evidence.
  const raw=event.context?.original_email?.raw_text;
  return typeof raw==='string' && raw.trim() ? raw : '';
}
function describeReview({event,action,asset,system,provider,attachments}) {
  if(!event || !action || !asset || !system || !provider) throw Error('Select the source, existing Action and Pool System.');
  if(action.extra_metadata?.provider_target?.id!==provider.id) throw Error('The existing Action must already name this saved provider.');
  if(system.asset_id!==asset.id || action.asset_id!==asset.id) throw Error('The System and Action must belong to the same asset.');
  if(action.system_id && action.system_id!==system.id) throw Error('The Action already belongs to another System.');
  if(event.asset_id && event.asset_id!==asset.id) throw Error('The source already belongs to another asset.');
  if(event.system_id && event.system_id!==system.id) throw Error('The source already belongs to another System.');
  if(!attachments.some(a=>a.event_id===event.id && a.mime_type==='application/pdf' && !/^Email Proof/i.test(a.file_name||''))) throw Error('No original PDF is available on this source.');
  return {
    changes:[
      {field:'Receipt asset',before:event.asset_id||'Unassigned',after:asset.name},
      {field:'Receipt System',before:event.system_id||'Unassigned',after:system.name},
      {field:'Evidence association',before:'Not linked by this review',after:action.title},
    ],
    cautions:[
      'Confirm that this receipt concerns this Pool and this existing Action.',
      'Provider identity linkage is unresolved. No company access is granted.',
      'The payment amount has not been extracted or verified. No settlement or completed work is inferred.',
      'The Action title and stored deadline need an owner decision. This review makes no date or scheduling changes.',
      'Approving this review grants no ongoing mailbox monitoring or automatic updates.',
    ],limits:LIMITS,
  };
}
module.exports={LIMITS,matchLabel,candidates,evidenceText,describeReview};
