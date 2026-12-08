const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = __dirname;
const changes = [];
function patch(id, edits) {
  const before = fs.readFileSync(path.join(root, 'released', `${id}.js`), 'utf8');
  let after = before;
  for (const [old, replacement] of edits) {
    assert.equal(after.split(old).length - 1, 1, `module ${id}: ambiguous patch ${old.slice(0, 70)}`);
    after = after.replace(old, replacement);
  }
  fs.mkdirSync(path.join(root, 'modules'), {recursive:true});
  fs.writeFileSync(path.join(root, 'modules', `${id}.js`), after);
  const sha = s => crypto.createHash('sha256').update(s).digest('hex');
  changes.push({id, beforeSha256:sha(before), sha256:sha(after)});
}
patch(1629, [
  ['      [wa, Sa] = (0, u.useState)(null),', `      keeprSystemHeroId = Tt === "system" ? kt : It === "system" ? Rt : null,
      keeprChildHeroScope = Boolean(keeprSystemHeroId || Tt === "service_record" || It === "service_record"),
      [keeprSystemHero, keeprSetSystemHero] = (0, u.useState)(null),
      [wa, Sa] = (0, u.useState)(null),`],
  ['        if (!a) return void Sa(null);', `        Sa(null);
        keeprSetSystemHero(null);
        if (!a) return;
        if (keeprSystemHeroId) {
          const result = await R.supabase.from("systems").select("hero_attachment_id").eq("id", keeprSystemHeroId).eq("asset_id", a).maybeSingle();
          if (!e && !result.error) keeprSetSystemHero({systemId: keeprSystemHeroId, attachmentId: result.data?.hero_attachment_id || null});
          return;
        }`],
  ['    }, [a, ge, ca]), (0, u.useEffect)(() => {', '    }, [a, ge, ca, keeprSystemHeroId]), (0, u.useEffect)(() => {'],
  ['        if (!a || !e?._isPhoto || keeprHeroInFlight.current) return;', `        if (!a || !e?._isPhoto || keeprHeroInFlight.current) return;
        if (keeprChildHeroScope && !keeprSystemHeroId) {
          f.default.alert("Choose a hero from its asset or System", "A service record cannot change the parent asset hero.");
          return;
        }`],
  ['          if (!e.is_showcase && !(await re("Make hero and add to Showcase?', `          if (keeprSystemHeroId) {
            _a(true);
            const attachmentId = e.attachment_id || e.id;
            if (!attachmentId || e.is_inherited_model_media) throw new Error("Choose a saved photo for this System.");
            const result = await R.supabase.from("systems")
              .update({hero_attachment_id: attachmentId})
              .eq("id", keeprSystemHeroId).eq("asset_id", a)
              .select("id,hero_attachment_id").single();
            if (result.error) throw result.error;
            if (result.data?.id !== keeprSystemHeroId || result.data?.hero_attachment_id !== attachmentId) throw new Error("The System hero could not be verified.");
            keeprSetSystemHero({systemId: keeprSystemHeroId, attachmentId});
            try { p.default.emit("keepr:attachment:updated", {assetId:a, systemId:keeprSystemHeroId, attachmentId}); } catch {}
            try { await ca(); } catch {}
            return;
          }
          if (!e.is_showcase && !(await re("Make hero and add to Showcase?`],
  ['      }, [a, ds, Ca, ge, ca, De]),', '      }, [a, ds, Ca, ge, ca, De, keeprSystemHeroId, keeprChildHeroScope]),'],
  ['        if (a && Ca) try {', '        if (!keeprChildHeroScope && a && Ca) try {'],
  ['      }, [a, Ca, ge, ca]),', '      }, [a, Ca, ge, ca, keeprChildHeroScope]),'],
  ['        if (!e?._isPhoto) return null;\n        const l = va && s === va,\n          o = Boolean(l && Ca);', `        if (!e?._isPhoto || (keeprChildHeroScope && !keeprSystemHeroId) || (keeprSystemHeroId && e.is_inherited_model_media)) return null;
        const l = keeprSystemHeroId ? keeprSystemHero?.systemId === keeprSystemHeroId && keeprSystemHero?.attachmentId === (e.attachment_id || e.id) : va && s === va,
          o = Boolean(l && Ca && !keeprChildHeroScope);`],
  ['            accessibilityLabel: l ? "Current Hero" : "Make Hero",', '            accessibilityLabel: l ? (keeprSystemHeroId ? "Current System hero" : "Current asset hero") : (keeprSystemHeroId ? "Make System hero" : "Make asset hero"),'],
  ['              children: l ? "Hero" : "Make Hero"', '              children: l ? "Current hero" : keeprSystemHeroId ? "Make System hero" : "Make asset hero"'],
  ['      }, [a, va, ys, fs, Ca, ja]);', '      }, [a, va, ys, fs, Ca, ja, keeprSystemHeroId, keeprChildHeroScope, keeprSystemHero]);'],
  ['        onMakeHero: gs?._isPhoto ? () => fs(gs) : undefined,\n        isCurrentHero: !!gs && !!va && va === le(gs, a),', `        onMakeHero: gs?._isPhoto && (!keeprChildHeroScope || keeprSystemHeroId) && !(keeprSystemHeroId && gs.is_inherited_model_media) ? () => fs(gs) : undefined,
        heroLabel: keeprSystemHeroId ? "Make System hero" : "Make asset hero",
        isCurrentHero: keeprSystemHeroId ? !!gs && keeprSystemHero?.systemId === keeprSystemHeroId && keeprSystemHero?.attachmentId === (gs.attachment_id || gs.id) : !!gs && !!va && va === le(gs, a),`],
  ['\n            children: "Make asset Hero"', '\n            children: "Set hero for this view"'],
  ['                        children: "Make asset Hero"', '                        children: keeprSystemHeroId ? "Make System hero" : "Make asset hero"']
]);
patch(806, [
  ['    onMakeHero: keeprMakeHero,', '    onMakeHero: keeprMakeHero,\n    heroLabel: keeprHeroLabel = "Make asset hero",'],
  ['              accessibilityLabel: keeprCurrentHero ? "Current hero" : "Make hero",', '              accessibilityLabel: keeprCurrentHero ? "Current hero" : keeprHeroLabel,'],
  ['                children: keeprHeroBusy ? "Saving…" : keeprCurrentHero ? "Current hero" : "Make hero"', '                children: keeprHeroBusy ? "Saving…" : keeprCurrentHero ? "Current hero" : keeprHeroLabel']
]);
fs.writeFileSync(path.join(root, 'manifest.json'), JSON.stringify({baseSource:'e7aa6e562f175a862139698ddb74c3c39b6b6fef',database:'jjzjuqxysucqutgjnrkk',changes,databaseMigration:false,deployed:false}, null, 2)+'\n');
console.log(JSON.stringify({patched:changes.map(c=>c.id)}));
