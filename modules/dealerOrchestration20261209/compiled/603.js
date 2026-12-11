__d(function (g, r, i, _a, m, e, d) {
  "use strict";

  Object.defineProperty(e, '__esModule', {
    value: !0
  }), e.loadOwnerHubRead = async function (s, o = {}) {
    const {
      data: n,
      error: _
    } = await s.auth.getUser();
    if (_) throw _;
    if (!n?.user?.id) throw new Error('Sign in to Keepr');
    const l = await r(1460).loadAuthorizedAssets(n.user.id, null, false, true);
    if (l.error) throw l.error;
    const p = (l.data || []).map(t => t.asset).filter(Boolean).map(({
        id: t,
        name: a,
        type: s,
        kac_id: o
      }) => ({
        id: t,
        name: a,
        type: s,
        kac_id: o
      })),
      u = p.map(t => t.id),
      c = async (t, a) => {
        const o = [];
        for (let n = 0; n < u.length; n += 100) for (let _ = 0;; _ += 250) {
          const {
            data: l,
            error: p
          } = await s.from(t).select(a).in('asset_id', u.slice(n, n + 100)).order('id').range(_, _ + 249);
          if (p) throw p;
          if (o.push(...(l || [])), (l || []).length < 250) break;
        }
        return o;
      },
      [b, h, y, w] = await Promise.all([c('reminders', 'id,title,asset_id,system_id,status,due_at,extra_metadata'), c('playbooks', 'id,name,asset_id,system_id,status,organization_id,metadata,playbook_steps(id,title,status,due_date,metadata,action_id,position,responsible_party,depends_on_step_id)'), c('event_inbox', 'id,asset_id,context'), Promise.resolve(s.rpc('shared_plan_next_moves')).catch(() => ({
        data: null
      }))]),
      f = await s.auth.getUser();
    if (f.error) throw f.error;
    if (f.data?.user?.id !== n.user.id) throw new Error('Session changed; refresh the ownership view');
    const v = new Set(u),
      x = (0, t.calendarActions)(y, p, void 0, b),
      k = new Set(x.map(t => t.id));
    return {
      mode: 'production_read',
      capturedAt: new Date().toISOString(),
      complete: !0,
      assets: p,
      planNextMoves: w.data || [],
      actions: [...x, ...b.filter(t => v.has(t.asset_id) && !k.has(t.id)).map(t => ({
        id: t.id,
        title: t.title,
        asset_id: t.asset_id,
        system_id: t.system_id,
        status: t.status,
        due_at: t.due_at,
        organizationId: t.extra_metadata?.visibility_org_id || null,
        responsibility: t.extra_metadata?.responsible_party_default || null,
        hullVisit: t.extra_metadata?.staging_service_visit || t.extra_metadata?.staging_hull_visit || null,
        timing: {
          state: (0, a.isPlaybookDueDatePending)(t) ? 'pending' : t.due_at ? 'recorded_due_date' : 'not_established',
          estimated_due_at: t.extra_metadata?.playbook_estimated_date || t.extra_metadata?.estimated_due_at || null
        },
        providerLabel: o.providerLabel?.(t) || t.extra_metadata?.provider_target?.label || null,
        responsibleLabel: o.responsibleLabel?.(t) || t.extra_metadata?.responsible_party?.label || null
      }))],
      plans: h.filter(t => v.has(t.asset_id) && !t.metadata?.owner_plan_deleted_at && !(t.organization_id && (!0 === t.metadata?.is_template || 'template' === t.metadata?.playbook_kind))).map(t => ({
        id: t.id,
        name: t.name,
        asset_id: t.asset_id,
        system_id: t.system_id,
        status: t.status,
        organizationId: t.organization_id,
        metadata:t.metadata, steps:(t.playbook_steps||[]).map(step=>({...step,action:b.find(action=>action.id===step.action_id)})),
        actionIds: [...[...(t.playbook_steps || [])].sort((t, a) => t.position - a.position).map(t => t.action_id), ...(t.metadata?.connected_work?.action_ids || [])].filter(Boolean)
      }))
    };
  };
  var t = r(d[0]),
    a = r(d[1]);
}, 603, [3819, 1183]);
