__d(function (g, r, i, _a, m, e, d) {
  "use strict";

  Object.defineProperty(e, '__esModule', {
    value: !0
  }), Object.defineProperty(e, "OWNER_HUB_GROUPS", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }), e.assetGroup = a, e.ownerHubRows = function (n) {
    const o = new Map((n.planNextMoves || []).map(t => [t.action_id, t])),
      s = new Map(n.assets.map(t => [t.id, t])),
      l = n.actions.filter(t => s.has(t.asset_id)).map(t => Object.assign({}, t, {
        assetLabel: s.get(t.asset_id).name,
        category: {
          home: 'home',
          vehicles: 'garage',
          boats: 'boat',
          others: 'other'
        }[a(s.get(t.asset_id).type)]
      })),
      u = new Set(l.filter(t => ['open', 'pending', 'in_progress'].includes(t.status)).map(t => t.id));
    return (0, t.projectOwnershipCalendar)(l, {
      scheduledDueAt: t => 'estimated' === t.timing?.state || 'pending' === t.timing?.state || 'not_established' === t.timing?.state ? null : t.due_at,
      estimatedDueAt: t => t.timing?.estimated_due_at || null,
      timeZone: n.timeZone || Intl.DateTimeFormat().resolvedOptions().timeZone
    }).map(t => {
      const a = l.find(n => n.id === t.id),
        s = (n.plans || []).find(n => 'active' === n.status && (n.actionIds || []).includes(t.id));
      return r(d[1]).careForRow(Object.assign({}, t, {
        planMove: a.calendarAppointment ? null : o.get(t.id) || null,
        timing: a.hullVisit ? 'confirmed' === a.hullVisit.status ? 'Confirmed' : 'Pending confirmation' : 'tentative' === a.calendarStatus ? 'Tentative' : t.timing,
        sourceEventId: a.sourceEventId || null,
        calendarAppointment: a.calendarAppointment || !1,
        status: a.status,
        systemId: a.system_id || null,
        providerLabel: a.providerLabel || null,
        responsibleLabel: a.responsibleLabel || null,
        planId: a.calendarPlanId || s?.id || null,
        planName: s?.name || null,
        planPosition: a.planPosition || (s?.actionIds || []).indexOf(t.id) + 1 || null,
        nextInPlan: !!s && (s.actionIds || []).find(t => u.has(t)) === t.id
      }),n.plans||[],n.today||new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date()));
    });
  }, e.ownerHubAttention = o, e.ownerHubActionRoute = function ({
    assetId: t,
    day: n,
    title: a = "",
    actionId: o = null,
    systemId: s = null,
    planId: l = null
  }) {
    if (!t) throw new Error('Choose an asset');
    const u = {
      assetId: t
    };
    if (o) u.reminderId = o, u.configure = !1, l && (u.planId = l);else {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(n) || new Date(`${n}T12:00:00Z`).toISOString().slice(0, 10) !== n) throw new Error('Choose a valid date');
      u.prefill = JSON.stringify(Object.assign({
        asset_id: t
      }, s ? {
        system_id: s
      } : {}, {
        title: a,
        due_at: n,
        has_time: !1
      }));
    }
    return '/CreateReminder?' + new URLSearchParams(u);
  }, e.ownerHubAssetRoute = function (t) {
    if (!t?.id) throw new Error('Choose an asset');
    const n = a(t.type),
      o = new URLSearchParams();
    if ('boats' === n) return o.set('boatName', t.name), `/boat/${encodeURIComponent(t.id)}/story?${o}`;
    if ('home' === n) return o.set('homeId', t.id), o.set('homeName', t.name), '/HomeStory?' + o;
    return o.set('vehicles' === n ? 'vehicleId' : 'assetId', t.id), o.set('vehicles' === n ? 'vehicleName' : 'assetName', t.name), ('vehicles' === n ? '/VehicleStory?' : '/OtherAssetStory?') + o;
  }, e.ownerHubNextRows = function (t, n, a = "attention") {
    return o(t, n).filter(t => {
      const advice=r(d[1]).careAttention(t,n,a);if(advice!==null)return advice;const o = t.planMove;
      return 'waiting' === a ? 'organization' === o?.actor && o.first_shared : 'undated' === a ? !t.day : 'upcoming' === a ? t.day && t.day >= n : 'organization' !== o?.actor && (!!o?.owner_input_requested || !('owner' === o?.actor && !t.nextInPlan) && (t.day ? t.day <= n : 'in_progress' === t.status || !t.planId || t.nextInPlan));
    });
  }, e.ownerHubAttentionTab = function (t) {
    return ['attention', 'upcoming', 'undated', 'waiting'].includes(t) ? t : 'attention';
  }, e.ownerHubToday = function (t = Intl.DateTimeFormat().resolvedOptions().timeZone, n = new Date()) {
    const a = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
      timeZone: t,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(n).map(t => [t.type, t.value]));
    return `${a.year}-${a.month}-${a.day}`;
  };
  var t = r(d[0]);
  const n = ['all', 'home', 'vehicles', 'boats', 'others'];
  function a(t) {
    return {
      home: 'home',
      property: 'home',
      vehicle: 'vehicles',
      car: 'vehicles',
      boat: 'boats',
      marine: 'boats'
    }[t] || 'others';
  }
  function o(t, n) {
    const a = t => t.day && t.day < n ? 0 : 'in_progress' === t.status ? 1 : t.day ? 2 : 3;
    return [...t].sort((t, n) => a(t) - a(n) || (t.day || '9999').localeCompare(n.day || '9999') || (t.day || n.day ? 0 : String(t.planId || '').localeCompare(String(n.planId || '')) || (t.planPosition ?? 1e6) - (n.planPosition ?? 1e6)) || t.title.localeCompare(n.title));
  }
}, 605, [606, 7805]);
