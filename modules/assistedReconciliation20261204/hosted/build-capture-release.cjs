const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const repo=process.env.KEEPR_RELEASE_ROOT||path.resolve(__dirname,'../../..'),temp=fs.mkdtempSync(path.join(process.env.TMPDIR||'/tmp','keepr-mail-capture-'));
cp.execFileSync(process.execPath,[path.join(repo,'scripts/restore-gmail-capture-release.cjs'),path.join(temp,'restored')],{stdio:'inherit'});
const dest=path.join(process.cwd(),'.vercel/output');if(fs.existsSync(dest))fs.renameSync(dest,dest+'-prior-'+Date.now());fs.mkdirSync(path.dirname(dest),{recursive:true});fs.cpSync(path.join(temp,'restored/.vercel/output'),dest,{recursive:true});
