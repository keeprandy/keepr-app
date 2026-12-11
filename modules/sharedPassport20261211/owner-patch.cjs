const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
function once(source,before,after){assert.equal(source.split(before).length-1,1,'Expected released pattern exactly once');return source.replace(before,after);}
function patchOwner(bundle){
 const modules={};for(const id of [1548,1562])modules[id]=fs.readFileSync(path.join(__dirname,'released',id+'.js'),'utf8');
 let gateway=once(modules[1562],'get:function(){return I}','get:function(){return PassportGateway}');
 gateway=once(gateway,'},1562,[',fs.readFileSync(path.join(__dirname,'owner-gateway.js'),'utf8')+'\n},1562,[');
 let overview=once(modules[1548],'children: [showPublicView && E, y.jsxs','children: [D, y.jsxs');
 overview=once(overview,'children: [!showPublicView && E, y.jsxs','children: [y.jsxs');
 overview=once(overview,`H, (0, y.jsx)(c.default, {
                style: v.intelligenceSurface,
                children: (0, y.jsx)(j, {
                  label: "Keepr Context & enrichment",
                  icon: oe ? 'chevron-up' : 'chevron-down',
                  onPress: () => te(!oe)
                })
              })]`,'H]');
 overview=once(overview,`oe && (0, y.jsx)(c.default, {
            style: v.diagnostics,
            children: D
          }), `,'');
 let next=bundle;const changes=[];for(const [id,after]of [[1548,overview],[1562,gateway]]){next=once(next,modules[id],after);changes.push({id,beforeSha256:hash(modules[id]),afterSha256:hash(after)});}
 return {bundle:next,changes};
}
module.exports={patchOwner};
