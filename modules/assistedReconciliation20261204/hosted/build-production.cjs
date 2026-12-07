// Assemble a complete isolated release. Never rebuild the development checkout.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
cp.execFileSync(process.execPath,[path.join(__dirname,'build.cjs')],{cwd:root,stdio:'inherit'});
const parent=path.join(path.dirname(root),'.local-env');fs.mkdirSync(parent,{recursive:true});
const target=path.join(parent,'production-package-'+Date.now());
cp.execFileSync(process.execPath,[path.join(__dirname,'prepare-production.cjs')],{cwd:root,stdio:'inherit',env:{...process.env,KEEPR_PRODUCTION_PACKAGE:target}});
const destination=path.join(process.cwd(),'.vercel/output');
if(fs.existsSync(destination))fs.renameSync(destination,destination+'-previous-'+Date.now());
fs.mkdirSync(path.dirname(destination),{recursive:true});fs.cpSync(path.join(target,'.vercel/output'),destination,{recursive:true});
console.log('Complete production candidate prepared with existing functions and 15-minute mailbox cron. Publication is separate.');
