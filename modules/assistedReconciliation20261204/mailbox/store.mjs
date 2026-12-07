import {validScopes} from './scope.mjs';
import {DatabaseSync} from 'node:sqlite';
import {randomBytes,createCipheriv,createDecipheriv,createHash} from 'node:crypto';
export const digest=value=>createHash('sha256').update(value).digest('hex');
export class MailboxStore {
 constructor(file,key){if(!Buffer.isBuffer(key)||key.length!==32)throw Error('Mailbox encryption key required');this.key=key;this.db=new DatabaseSync(file);
  this.db.exec(`PRAGMA journal_mode=WAL;CREATE TABLE IF NOT EXISTS mailbox(owner TEXT PRIMARY KEY,email TEXT NOT NULL,tokens TEXT,revision INTEGER NOT NULL DEFAULT 1,state TEXT NOT NULL,last_sync INTEGER,error TEXT);
  CREATE TABLE IF NOT EXISTS grants(owner TEXT NOT NULL,provider TEXT NOT NULL,emails TEXT NOT NULL,started INTEGER NOT NULL,enabled INTEGER NOT NULL DEFAULT 1,PRIMARY KEY(owner,provider));
  CREATE TABLE IF NOT EXISTS checkpoints(owner TEXT NOT NULL,provider TEXT NOT NULL,started INTEGER NOT NULL,checked_at INTEGER NOT NULL,PRIMARY KEY(owner,provider));
  CREATE TABLE IF NOT EXISTS processed(owner TEXT NOT NULL,account TEXT NOT NULL,message TEXT NOT NULL,outcome TEXT NOT NULL,event_id TEXT,PRIMARY KEY(owner,account,message));`);
 }
 seal(owner,value){const nonce=randomBytes(12),cipher=createCipheriv('aes-256-gcm',this.key,nonce);cipher.setAAD(Buffer.from(owner));const body=Buffer.concat([cipher.update(JSON.stringify(value)),cipher.final()]);return Buffer.concat([nonce,cipher.getAuthTag(),body]).toString('base64');}
 open(owner,encrypted){const bytes=Buffer.from(encrypted,'base64'),cipher=createDecipheriv('aes-256-gcm',this.key,bytes.subarray(0,12));cipher.setAAD(Buffer.from(owner));cipher.setAuthTag(bytes.subarray(12,28));return JSON.parse(Buffer.concat([cipher.update(bytes.subarray(28)),cipher.final()]).toString());}
 connect(owner,email,tokens){this.db.exec('BEGIN IMMEDIATE');try{
   const old=this.db.prepare('SELECT * FROM mailbox WHERE owner=?').get(owner);
   // Reconnection never carries a monitoring grant to another Google account.
   if(old?.email!==email)this.db.prepare('DELETE FROM grants WHERE owner=?').run(owner);
   else this.db.prepare('UPDATE grants SET enabled=0 WHERE owner=?').run(owner);
   this.db.prepare(`INSERT INTO mailbox(owner,email,tokens,state) VALUES(?,?,?,'connected') ON CONFLICT(owner) DO UPDATE SET email=excluded.email,tokens=excluded.tokens,state='connected',error=NULL,last_sync=NULL,revision=mailbox.revision+1`).run(owner,email,this.seal(owner,tokens));this.db.exec('COMMIT');
  }catch(e){this.db.exec('ROLLBACK');throw e;}}
 status(owner){const row=this.db.prepare('SELECT email,state,last_sync,error,revision FROM mailbox WHERE owner=?').get(owner);return row?{...row,grants:this.db.prepare('SELECT provider,emails,started,enabled FROM grants WHERE owner=?').all(owner).map(g=>({...g,emails:JSON.parse(g.emails)}))}:{state:'disconnected',grants:[]};}
 credential(owner){const row=this.db.prepare('SELECT * FROM mailbox WHERE owner=?').get(owner);if(!row||row.state!=='connected'||!row.tokens)throw Error('reconnect_required');return {...row,tokens:this.open(owner,row.tokens)};}
 tokenUpdate(owner,revision,tokens){return this.db.prepare(`UPDATE mailbox SET tokens=? WHERE owner=? AND revision=? AND state='connected'`).run(this.seal(owner,tokens),owner,revision).changes===1;}
 grant(owner,provider,emails,now){this.credential(owner);emails=validScopes(emails);
  const active=this.status(owner).grants.filter(g=>g.enabled);
  if(!active.some(g=>g.provider===provider)&&active.length>=3)throw Error('relationship_limit_reached');
  this.db.prepare(`INSERT INTO grants(owner,provider,emails,started) VALUES(?,?,?,?) ON CONFLICT(owner,provider) DO UPDATE SET emails=excluded.emails,started=excluded.started,enabled=1`).run(owner,provider,JSON.stringify([...new Set(emails.map(e=>e.toLowerCase()))]),now);this.db.prepare('UPDATE mailbox SET revision=revision+1 WHERE owner=?').run(owner);}
 pause(owner,provider){this.db.prepare('UPDATE grants SET enabled=0 WHERE owner=? AND provider=?').run(owner,provider);this.db.prepare('UPDATE mailbox SET revision=revision+1 WHERE owner=?').run(owner);}
 pauseForScopeReview(owner,provider){this.pause(owner,provider);this.db.prepare('UPDATE mailbox SET error=? WHERE owner=?').run('provider_scope_changed',owner);}
 disconnect(owner){this.db.prepare(`UPDATE mailbox SET tokens=NULL,state='disconnected',revision=revision+1,error=NULL WHERE owner=?`).run(owner);this.db.prepare('UPDATE grants SET enabled=0 WHERE owner=?').run(owner);}
 jobs(){return this.db.prepare(`SELECT g.*,m.email,m.revision,c.checked_at AS since FROM grants g JOIN mailbox m ON m.owner=g.owner LEFT JOIN checkpoints c ON c.owner=g.owner AND c.provider=g.provider AND c.started=g.started WHERE g.enabled=1 AND m.state='connected'`).all().map(g=>({...g,emails:JSON.parse(g.emails)}));}
 active(job){return this.db.prepare(`SELECT 1 FROM mailbox m JOIN grants g ON g.owner=m.owner WHERE m.owner=? AND m.revision=? AND m.state='connected' AND g.provider=? AND g.enabled=1 AND g.started=?`).get(job.owner,job.revision,job.provider,job.started)!==undefined;}
 seen(job,id){return !!this.db.prepare('SELECT 1 FROM processed WHERE owner=? AND account=? AND message=?').get(job.owner,job.email,id);}
 record(job,id,outcome,eventId=null){this.db.prepare('INSERT OR IGNORE INTO processed VALUES(?,?,?,?,?)').run(job.owner,job.email,id,outcome,eventId);}
 success(job,now){if(!this.active(job))return;this.db.prepare('INSERT INTO checkpoints VALUES(?,?,?,?) ON CONFLICT(owner,provider) DO UPDATE SET started=excluded.started,checked_at=excluded.checked_at').run(job.owner,job.provider,job.started,now);this.db.prepare(`UPDATE mailbox SET last_sync=?,error=NULL WHERE owner=? AND revision=?`).run(now,job.owner,job.revision);}
 failure(job,code){const safe=['reconnect_required','context_unavailable','gmail_unavailable','daily_read_limit','check_read_limit','check_time_limit'].includes(code)?code:'sync_failed';this.db.prepare(`UPDATE mailbox SET error=?,state=CASE WHEN ?='reconnect_required' THEN 'reconnect_required' ELSE state END WHERE owner=? AND revision=?`).run(safe,safe,job.owner,job.revision);}
 close(){this.db.close();}
}
