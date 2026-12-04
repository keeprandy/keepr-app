export const CONNECTION_KINDS = Object.freeze({gmail:{scope:'https://www.googleapis.com/auth/gmail.readonly',readOnly:true},google_calendar:{scope:'https://www.googleapis.com/auth/calendar.events.readonly',readOnly:true,implemented:false}});
// Server-only adapter seam. OAuth/token issuance is deliberately unavailable in this fixture preview.
// Google grants mailbox-wide read access; selectedThread is an application-enforced boundary.
export async function readSelectedGmailThread({selectedThread,approvedThread,accessToken},fetcher=fetch) {
  if(!selectedThread || selectedThread!==approvedThread || !accessToken) throw Error('Authorized thread and server credential required');
  const response=await fetcher(`https://gmail.googleapis.com/gmail/v1/users/me/threads/${encodeURIComponent(selectedThread)}?format=full`,{method:'GET',headers:{Authorization:`Bearer ${accessToken}`},signal:AbortSignal.timeout(15000)});
  if(!response.ok) throw Error(response.status===401?'Reconnect required':'Gmail read failed');
  const thread=await response.json();
  if(thread.id!==approvedThread) throw Error('Thread scope mismatch');
  return thread;
}
