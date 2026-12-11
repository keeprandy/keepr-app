// Bounded source integration only. Never deploy this development checkout.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const moduleRoot=path.dirname(fileURLToPath(import.meta.url));
const root=path.resolve(process.argv.slice(2).find(arg=>!arg.startsWith('--'))||path.join(moduleRoot,'../..'));
const apply=process.argv.includes('--apply');
const require=createRequire(path.join(root,'package.json'));
const parser=require('@babel/parser');
const changes=new Map();
const sha=text=>createHash('sha256').update(text).digest('hex');
function edit(file,needle,replacement){
  const text=changes.get(file)?.after??fs.readFileSync(path.join(root,file),'utf8');
  if(text.includes(replacement))return;
  if(text.split(needle).length!==2)throw Error(`Integration anchor not unique: ${file}: ${needle.slice(0,70)}`);
  changes.set(file,{before:changes.get(file)?.before??text,after:text.replace(needle,replacement)});
}
edit('App.js','import SettingsScreen from "./screens/SettingsScreen";',
  'import SettingsScreen from "./screens/SettingsScreen";\nimport { ProductUpdatesScreen } from "./modules/updatesFeedback20261211/screens";');
edit('App.js','    if (path === "/settings" || path.startsWith("/settings/")) return "PersonalModule";',
  '    if (path === "/whats-new") return "ProductUpdates";\n    if (path === "/settings" || path.startsWith("/settings/")) return "PersonalModule";');
edit('App.js','    KeeprAdminHome: "keepr-admin",','    ProductUpdates: "whats-new",\n    KeeprAdminHome: "keepr-admin",');
edit('App.js','          <RootStack.Screen name="Environment" component={EnvironmentScreen} />',
  '          <RootStack.Screen name="ProductUpdates" component={ProductUpdatesScreen} />\n          <RootStack.Screen name="Environment" component={EnvironmentScreen} />');
edit('components/SidebarNav.js','import {useEngagement} from "../realtor/useEngagement";',
  'import {useEngagement} from "../realtor/useEngagement";\nimport { ProductUpdatesBadge } from "../modules/updatesFeedback20261211/unread";');
edit('components/SidebarNav.js','return [...baseItems.slice(0,1),...extra,...baseItems.slice(1)];',
  'return [...baseItems.slice(0,1),...extra,...baseItems.slice(1),{key:"ProductUpdates",label:"What’s new & feedback",icon:"megaphone-outline"}];');
edit('components/SidebarNav.js','  const go = (key) => {',
  '  const go = (key) => {\n    if(key==="ProductUpdates"){navigationRef.navigate("ProductUpdates");return;}');
edit('components/SidebarNav.js','        {item.key === "Notifications" && badgeText ? (',
  '        {item.key === "ProductUpdates" ? <ProductUpdatesBadge /> : null}\n        {item.key === "Notifications" && badgeText ? (');
edit('components/navigation/MobileNavDrawer.js','const DRAWER_ITEMS = [',
  'import { ProductUpdatesBadge } from "../../modules/updatesFeedback20261211/unread";\n\nconst DRAWER_ITEMS = [\n  { key: "ProductUpdates", label: "What’s new & feedback", icon: "megaphone-outline" },');
edit('components/navigation/MobileNavDrawer.js','    if (item.key === "PlanUpgrade") {',
  '    if (item.key === "ProductUpdates") { parent.navigate("ProductUpdates"); return; }\n    if (item.key === "PlanUpgrade") {');
edit('components/navigation/MobileNavDrawer.js','                {badges[item.key] ? (',
  '                {item.key === "ProductUpdates" ? <ProductUpdatesBadge /> : null}\n                {badges[item.key] ? (');
edit('screens/SettingsScreen.js','        {/* PUBLIC VIEW */}',
  `        <View style={styles.section}><Text style={styles.sectionLabel}>Updates & feedback</Text><View style={styles.card}>
          <Row icon="megaphone-outline" iconBg={colors.surfaceSubtle} title="What's new & feedback" subtitle="See improvements, send an idea, and choose product update emails" onPress={() => navigationRef.navigate("ProductUpdates")} />
        </View></View>
        {/* PUBLIC VIEW */}`);
edit('screens/KeeprAdminHomeScreen.js','import KeeprAdminOwnerDirectory from "./KeeprAdminOwnerDirectory";',
  'import KeeprAdminOwnerDirectory from "./KeeprAdminOwnerDirectory";\nimport { AdminProductUpdatesPanel } from "../modules/updatesFeedback20261211/screens";');
edit('screens/KeeprAdminHomeScreen.js','["realtors", "usage"].includes(', '["realtors", "usage", "feedback"].includes(');
edit('screens/KeeprAdminHomeScreen.js','{section === "usage" ? "Usage & costs"', '{section === "feedback" ? "Updates & feedback" : section === "usage" ? "Usage & costs"');
edit('screens/KeeprAdminHomeScreen.js','[["organizations", "Organizations"], ["owners", "Owner Accounts"], ["realtors", "Realtors"],',
  '[["organizations", "Organizations"], ["owners", "Owner Accounts"], ["realtors", "Realtors"], ["feedback", "Updates & feedback"],');
edit('screens/KeeprAdminHomeScreen.js','{section === "usage" && Platform.OS === "web" ? <KeeprAdminUsageScreen />',
  '{section === "feedback" ? <AdminProductUpdatesPanel /> : section === "usage" && Platform.OS === "web" ? <KeeprAdminUsageScreen />');
const vercelFile='vercel.json',vercelBefore=fs.readFileSync(path.join(root,vercelFile),'utf8'),vercel=JSON.parse(vercelBefore);
let vercelAfter=vercelBefore;
if(!vercel.functions?.['api/product-updates/deliver.js']){
  if(!vercelAfter.includes('"functions": {'))throw Error('Review existing Vercel functions configuration before integration.');
  vercelAfter=vercelAfter.replace('"functions": {','"functions": {\n    "api/product-updates/deliver.js": { "maxDuration": 60 },');
}
if(!(vercel.crons||[]).some(item=>item.path==='/api/product-updates/deliver')){
  if(!vercelAfter.includes('"crons": ['))throw Error('Review existing Vercel cron configuration before integration.');
  vercelAfter=vercelAfter.replace('"crons": [','"crons": [\n    { "path": "/api/product-updates/deliver", "schedule": "*/5 * * * *" },');
}
if(vercelBefore!==vercelAfter)changes.set(vercelFile,{before:vercelBefore,after:vercelAfter});
for(const [file,{after}]of changes){if(file.endsWith('.json'))JSON.parse(after);else parser.parse(after,{sourceType:'module',plugins:['jsx']});}
const endpoints={
  'api/product-updates/deliver.js':"export { deliveryHandler as default } from '../../modules/updatesFeedback20261211/server.mjs';\n",
  'api/product-updates/unsubscribe.js':"export { unsubscribeHandler as default } from '../../modules/updatesFeedback20261211/server.mjs';\n",
};
for(const [file,after]of Object.entries(endpoints)){
  const target=path.join(root,file);
  if(fs.existsSync(target)&&fs.readFileSync(target,'utf8')!==after)throw Error(`Existing endpoint differs: ${file}`);
  if(!fs.existsSync(target))changes.set(file,{before:null,after});
}
const report=[...changes].map(([file,{before,after}])=>({file,beforeSha256:before===null?null:sha(before),afterSha256:sha(after)}));
if(apply&&changes.size){
  const backup=path.join(root,'.local-env/updates-feedback20261211/source-before');
  if(fs.existsSync(path.join(backup,'integration.json')))throw Error('Existing integration receipt; inspect before reapplying.');
  for(const [file,{before,after}]of changes){
    if(before!==null){const saved=path.join(backup,file);fs.mkdirSync(path.dirname(saved),{recursive:true});fs.writeFileSync(saved,before);}
    const target=path.join(root,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,after);
  }
  fs.mkdirSync(backup,{recursive:true});fs.writeFileSync(path.join(backup,'integration.json'),JSON.stringify(report,null,2)+'\n');
}
console.log(JSON.stringify({applied:apply,sourceIntegrationOnly:true,productionChanged:false,files:report},null,2));
