// UI review fixture only. Database/privacy behavior is tested separately against
// candidate.sql. No network, email provider, credentials or real account access.
const key='keepr-updates-feedback-ui-review-v1';
const now=()=>new Date().toISOString();
const uuid=()=>globalThis.crypto?.randomUUID?.()||Math.random().toString(36).slice(2);
let state={posts:[{id:'example-post',title:'Your weekly Keepr update',body:'Example post for this local review.\n\nShare the improvements that shipped, explain why they help, and give owners a useful next step.\n\nPublish to What’s new first. Choose separately whether to notify subscribers.',created_at:now(),published_at:now(),version:2}],feedback:[],prefs:{},queued:[]};
try{const saved=localStorage.getItem(key);if(saved)state=JSON.parse(saved);}catch{}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
const error=(message,code='P0001')=>{const e=Error(message);e.code=code;throw e;};
export function offlineService(actor){
  const admin=()=>{if(actor!=='admin')error('Keepr Admin required.','42501');};
  const pref=()=>state.prefs[actor]||(state.prefs[actor]={email_enabled:false});
  const eligible=id=>Object.keys(state.prefs).filter(user=>state.prefs[user].email_enabled&&!state.queued.some(item=>item.user===user&&(item.post===id||Date.now()-item.at<7*86400000)));
  return{
    async feed(before){return{posts:state.posts.filter(post=>post.published_at&&(!before||post.published_at<before)).sort((a,b)=>b.published_at.localeCompare(a.published_at)).slice(0,30),email_enabled:pref().email_enabled};},
    async post(id){return state.posts.find(post=>post.id===id&&post.published_at)||null;},
    async markRead(id){pref().last_read=id;save();},async setEmail(value){pref().email_enabled=value;save();},
    async submit(input){const previous=state.feedback.find(item=>item.user_id===actor&&item.requestId===input.requestId);if(previous)return previous.id;const id=uuid();state.feedback.unshift({...input,id,user_id:actor,submitter_email:actor+'@example.test',status:'new',email_state:'queued',created_at:now()});save();return id;},
    async feedback(before){admin();return state.feedback.filter(item=>!before||item.created_at<before).slice(0,50);},
    async setStatus(id,status,previous){admin();const item=state.feedback.find(item=>item.id===id);if(!item||item.status!==previous)error('Feedback changed. Refresh and try again.','40001');item.status=status;save();},
    async retryAlert(){admin();error('This local fixture never sends email.');},
    async posts(){admin();return [...state.posts].reverse();},
    async save(input){admin();let post=state.posts.find(post=>post.id===input.id);if(post){if(post.published_at||post.version!==input.version)error('Draft changed. Refresh and try again.','40001');Object.assign(post,{title:input.title.trim(),body:input.body.trim(),version:post.version+1});}else{post={id:uuid(),title:input.title.trim(),body:input.body.trim(),version:1,created_at:now(),published_at:null};state.posts.push(post);}save();return{...post};},
    async publish(id,version){admin();const post=state.posts.find(post=>post.id===id);if(!post)error('Update not found.');if(!post.published_at){if(post.version!==version)error('Draft changed.','40001');post.published_at=now();post.version++;save();}return{...post};},
    async notify(id,queue=false){admin();const post=state.posts.find(post=>post.id===id&&post.published_at);if(!post)error('Publish the update first.');const users=eligible(id);if(queue){users.forEach(user=>state.queued.push({user,post:id,at:Date.now()}));save();}return{eligible:users.length,queued:queue?users.length:0,title:post.title,body:post.body};},
  };
}
