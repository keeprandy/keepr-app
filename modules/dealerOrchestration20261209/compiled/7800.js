__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.assessPlanSequence = assessPlanSequence;
exports.briefing = briefing;
exports.calendarDay = calendarDay;
exports.dayLabel = dayLabel;
exports.projectPlans = projectPlans;
exports.proposalFor = proposalFor;
exports.readFleetCareRollup = readFleetCareRollup;
exports.readOrchestration = readOrchestration;
exports.readOrchestrationKai = readOrchestrationKai;
exports.sendProposal = sendProposal;
exports.shiftDay = shiftDay;
exports.terminal = void 0;
// Shared, authorized projection for the Dealer Hub and KAI. No privileged client.
const terminal = status => ['complete', 'completed', 'skipped', 'cancelled', 'canceled', 'archived', 'deleted'].includes(String(status || '').toLowerCase());
exports.terminal = terminal;
function calendarDay(value) {
  const day = String(value || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const date = new Date(day + 'T12:00:00Z');
  return Number.isFinite(+date) && date.toISOString().slice(0, 10) === day ? day : null;
}
function dayLabel(value) {
  const day = calendarDay(value);
  return day ? new Date(day + 'T12:00:00Z').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
  }) : 'Date to agree';
}
function shiftDay(day, n) {
  const d = new Date(day + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
async function read(rpc, name, args) {
  const {
    data,
    error
  } = await rpc(name, args);
  if (error) throw Error(error.message || 'The authorized workspace could not be read.');
  if (!data) throw Error('Workspace returned no data.');
  return data;
}
function projectPlans(boats, contexts, org, today) {
  const rows = [],
    plans = [],
    prepared = [];
  for (const boat of boats) {
    const context = contexts.get(boat.id);
    if (!context) continue;
    for (const plan of context.plans) {
      if (plan.organization_id !== org || plan.asset_id !== boat.id || !['active', 'draft'].includes(plan.status) || plan.metadata?.is_template === true || plan.metadata?.is_template === 'true' || plan.metadata?.playbook_kind === 'template' || plan.metadata?.owner_plan_deleted_at) continue;
      if (plan.status === 'draft') {
        prepared.push({
          plan_id: plan.id,
          plan_name: plan.name,
          asset_id: boat.id,
          asset_name: boat.name,
          owner_name: boat.owner_name || 'Owner not recorded',
          total: (plan.steps || []).length,
          dated: (plan.steps || []).filter(s => calendarDay(s.due_date)).length,
          anchor: calendarDay(plan.metadata?.playbook_start_date),
          steps: (plan.steps || []).map(s => ({
            id: s.id,
            title: s.title,
            responsible_party: s.responsible_party || 'Responsibility to agree',
            day: calendarDay(s.due_date)
          }))
        });
        continue;
      }
      const shared = context.shared?.plans?.find(p => p.id === plan.id);
      const steps = (plan.steps || []).map(step => {
        const current = shared?.steps?.find(s => s.id === step.id);
        return {
          ...step,
          status: ['complete', 'completed', 'skipped'].includes(step.status) ? step.status : current?.status || step.status,
          action_day: current ? calendarDay(current.due_date) : null,
          shared: !!current
        };
      });
      const open = steps.filter(s => !terminal(s.status)).sort((a, b) => Number(a.position) - Number(b.position));
      const next = context.moves?.find(m => m.plan_id === plan.id && m.first_shared);
      const sequence = assessPlanSequence(steps, today, plan);
      const progress = {
        plan_id: plan.id,
        plan_name: plan.name,
        asset_id: boat.id,
        asset_name: boat.name,
        owner_name: boat.owner_name,
        care: sequence,
        needs_review: sequence.needsReview,
        review_reasons: sequence.reviews,
        complete: steps.filter(s => ['complete', 'completed'].includes(s.status)).length,
        total: steps.length
      };
      plans.push(progress);
      for (const step of open) {
        const dependency = step.depends_on_step_id ? steps.find(s => s.id === step.depends_on_step_id) : null;
        const blocked = !!step.depends_on_step_id && (!dependency || !['complete', 'completed', 'skipped'].includes(dependency.status));
        const due = calendarDay(step.due_date),
          owner = String(step.responsible_party || '').toLowerCase() === 'owner';
        rows.push({
          ...progress,
          id: step.id,
          step_id: step.id,
          action_id: step.action_id || null,
          title: step.title,
          position: step.position,
          day: due,
          time: step.due_time || step.metadata?.due_time || null,
          action_day: step.action_day,
          status: step.status,
          responsible_party: step.responsible_party || 'Responsibility to agree',
          actor: next?.action_id === step.action_id ? next.actor : owner ? 'owner' : 'organization',
          is_next: sequence.next?.id === step.id,
          needs_review: sequence.reviews.some(r => r.id === step.id),
          review_reason: sequence.reviews.find(r => r.id === step.id)?.reason || null,
          blocked,
          blocker: blocked ? dependency?.title || 'Dependency unavailable' : null,
          overdue: !!due && due < today,
          date_gap: step.shared && due !== step.action_day,
          owner_name: boat.owner_name || 'Owner not recorded',
          kac_id: boat.kac_id,
          hin: boat.serial_number || null,
          location: typeof boat.location === 'string' ? boat.location : null,
          source: 'plan',
          shared: step.shared
        });
      }
    }
  }
  return {
    rows,
    plans,
    prepared
  };
}
async function readOrchestration(rpc, org, {
  asset = null,
  cursor = null,
  search = '',
  today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Detroit'
  }).format(new Date())
} = {}) {
  if (!org) throw Error('Choose an organization workspace.');
  const fleet = await read(rpc, 'fleet_ops_read', {
    p_org: org,
    p_view: 'fleet',
    p_filter: {
      ...(asset ? {
        asset_id: asset
      } : {}),
      ...(search.trim() ? {
        search: search.trim().slice(0, 120)
      } : {})
    },
    p_cursor: cursor,
    p_limit: 12
  });
  if (!Array.isArray(fleet.items)) throw Error('The fleet response is incomplete.');
  const contexts = new Map(),
    gaps = [];
  // Bounded workers. Never fetch all 7,000 boats into a browser.
  let index = 0;
  await Promise.all(Array.from({
    length: Math.min(3, fleet.items.length)
  }, async () => {
    while (index < fleet.items.length) {
      const boat = fleet.items[index++];
      try {
        const result = await read(rpc, 'list_keeprspace_playbooks', {
          p_organization_id: org,
          p_asset_id: boat.id,
          p_system_id: null
        });
        const context = {
          plans: result.playbooks || [],
          shared: null,
          moves: []
        };
        contexts.set(boat.id, context);
        if (boat.hub_shared) {
          try {
            context.shared = await read(rpc, 'owner_hub_shared_projection', {
              p_asset: boat.id,
              p_org: org
            });
          } catch {
            gaps.push({
              asset_id: boat.id,
              asset_name: boat.name,
              message: 'Shared Action context could not be refreshed.'
            });
          }
        }
        for (const plan of context.plans.filter(p => p.status === 'active' && p.asset_id === boat.id && p.organization_id === org)) {
          try {
            const moves = await read(rpc, 'shared_plan_next_moves', {
              p_asset: boat.id,
              p_org: org,
              p_plan: plan.id
            });
            if (Array.isArray(moves)) context.moves.push(...moves);
          } catch {
            gaps.push({
              asset_id: boat.id,
              asset_name: boat.name,
              message: 'Shared next move could not be refreshed.'
            });
          }
        }
      } catch (e) {
        gaps.push({
          asset_id: boat.id,
          asset_name: boat.name,
          message: e.message
        });
      }
    }
  }));
  return {
    ...projectPlans(fleet.items, contexts, org, today),
    boats: fleet.items,
    fleet_total: fleet.total,
    has_more: !!fleet.has_more,
    next_cursor: fleet.next_cursor,
    staff: fleet.staff || [],
    gaps,
    organization_id: org,
    read_at: new Date().toISOString()
  };
}
function briefing(snapshot, today) {
  const rows = snapshot.rows,
    next = rows.filter(r => r.is_next && r.care?.bucket !== 'upcoming'),
    waiting = next.filter(r => r.actor === 'owner'),
    blocked = rows.filter(r => r.blocked),
    dates = rows.filter(r => r.date_gap);
  const reviewPlans = snapshot.plans.filter(p => p.needs_review);
  const lines = [`${(snapshot.prepared || []).length} prepared draft Plans awaiting review or activation.`, `${snapshot.plans.length} active Plans across ${snapshot.boats.length} reviewed boats.`, `${next.filter(r => r.actor === 'organization').length} Plans have a team next move; ${waiting.length} have an owner next move.`, `${rows.filter(r => !r.day).length} open steps need a date; ${blocked.length} have an unfinished dependency.`];
  if (reviewPlans.length) lines.push(`${reviewPlans.length} Plans have earlier record gaps; these do not replace the next seasonal commitment.`);
  for (const plan of snapshot.plans.slice(0, 8)) {
    const c = plan.care;
    if (c) lines.push(`${plan.asset_name} · ${c.phase} · ${c.nextLabel}: ${c.next?.title || 'Not recorded'} · ${dayLabel(c.nextDay)}${c.planningDay ? ' · ' + c.planningSource + ': ' + dayLabel(c.planningDay) : ''} · ${c.actionNow}.`);
  }
  if (dates.length) lines.push(`${dates.length} Plan dates differ from the linked Action calendar. Review these before promising timing.`);
  if (snapshot.gaps.length) lines.push(`${snapshot.gaps.length} context reads need a retry. This review is incomplete.`);
  if (snapshot.has_more) lines.push('This is the current fleet page. Review the next boats for the rest of the portfolio.');
  return {
    reviewPlans,
    upcomingPlans: snapshot.plans.filter(p => p.care?.bucket === 'upcoming'),
    planningPlans: snapshot.plans.filter(p => p.care?.bucket === 'planning'),
    activePlans: snapshot.plans.filter(p => p.care?.bucket === 'active'),
    text: lines.join('\n'),
    next,
    waiting,
    blocked,
    dates,
    undated: rows.filter(r => !r.day),
    overdue: rows.filter(r => r.overdue)
  };
}
function proposalFor(row, start, end, notes = '') {
  if (!calendarDay(start) || !calendarDay(end) || end < start) throw Error('Choose a valid service window.');
  return {
    proposal: `${row.title}\n${row.asset_name} · ${row.plan_name}\nProposed service window: ${dayLabel(start)}${end !== start ? ' to ' + dayLabel(end) : ''}.\n${row.blocked ? 'Readiness depends on: ' + row.blocker + '.\n' : ''}${notes.trim()}`.trim(),
    next_step: `Review this window with the owner, then agree the appointment and readiness for ${row.title}.`
  };
}
async function sendProposal(rpc, org, row, approval, start, end, notes = '') {
  if (!row.action_id || approval?.can_propose !== true || approval.organization_id && approval.organization_id !== org) throw Error('This Action is not available for a proposal.');
  const fresh = await read(rpc, 'plan_action_approval', {
    p_action: row.action_id
  });
  if (!fresh.can_propose || (fresh.approval?.revision || 0) !== (approval.approval?.revision || 0) || fresh.action_updated_at !== approval.action_updated_at) throw Error('This Action changed. Reopen it before sending the proposal.');
  const draft = proposalFor(row, start, end, notes);
  return read(rpc, 'plan_action_approval', {
    p_action: row.action_id,
    p_operation: 'propose',
    p_value: {
      revision: fresh.approval?.revision || 0,
      ...draft
    }
  });
}
async function readOrchestrationKai(rpc, org, asset, intent) {
  const snapshot = await readOrchestration(rpc, org, {
    asset
  });
  const fleet = asset ? null : await readFleetCareRollup(rpc, org);
  const scope = {
    organizationId: org,
    workspaceId: 'org:' + org,
    ...(asset ? {
      assetId: asset
    } : {})
  };
  const link = (view, extra = {}) => '/workspace/fleet?' + new URLSearchParams({
    ...scope,
    fleetOpsView: view,
    ...extra
  });
  const lines = ['KAI · Dealer orchestration', ...(fleet ? [`Entire authorized fleet: ${fleet.connected_boats} boats · ${fleet.counts.active} active care · ${fleet.counts.planning} planning windows open · ${fleet.counts.upcoming} future care · ${fleet.counts.review} timing to agree · ${fleet.boats_without_active_plan} without an active Plan.`] : []), briefing(snapshot).text],
    links = [{
      label: 'Open Dealer orchestration',
      href: link('schedule')
    }];
  if (fleet) for (const item of fleet.items.slice(0, 8)) {
    lines.push(`${item.asset_name} · ${item.plan_name} · ${item.bucket} · Planned ${dayLabel(item.planned_date)} · Coordinate ${dayLabel(item.planning_date)}`);
    links.push({
      label: 'Review ' + item.asset_name,
      href: '/workspace/playbooks?' + new URLSearchParams({
        ...scope,
        assetId: item.asset_id,
        playbookId: item.plan_id
      })
    });
  }
  for (const plan of (snapshot.prepared || []).slice(0, 8)) {
    lines.push(`Prepared draft · ${plan.asset_name} · ${plan.plan_name} · ${plan.total} steps · ${plan.dated} dated · ${plan.owner_name}. Not activated; no appointments created.`);
    for (const step of plan.steps.slice(0, 8)) lines.push(`Proposed: ${step.title} · ${step.responsible_party} · ${dayLabel(step.day)}`);
    links.push({
      label: 'Review draft: ' + plan.plan_name,
      href: '/workspace/playbooks?' + new URLSearchParams({
        ...scope,
        assetId: plan.asset_id,
        playbookId: plan.plan_id
      })
    });
  }
  let rows = intent.kind === 'schedule' ? snapshot.rows.filter(r => intent.days.includes(r.day)) : snapshot.rows.filter(r => r.is_next || r.date_gap || r.needs_review);
  if (intent.kind === 'schedule') {
    const schedules = await Promise.all(intent.days.map(p_day => read(rpc, 'fleet_ops_plan_schedule', {
      p_org: org,
      p_day,
      p_asset: asset || null
    })));
    const appointmentRows = schedules.flatMap(s => s.items || []).filter(r => r.category === 'confirmed');
    lines.push(`${rows.length} open Plan steps dated in the requested period on this fleet page; ${appointmentRows.length} confirmed appointments returned on the schedule pages.`);
    for (const row of appointmentRows.slice(0, 8)) lines.push(`Confirmed appointment · ${row.asset_name} · ${row.title} · ${row.day} ${row.appointment_time || ''}`);
    links.push({
      label: 'Open requested schedule',
      href: link('schedule', {
        scheduleDay: intent.days[0]
      })
    });
  }
  for (const row of rows.slice(0, 8)) {
    lines.push(`${row.asset_name} · ${row.title} · ${dayLabel(row.day)} · ${row.needs_review ? 'Earlier record gap' : row.is_next ? row.actor === 'owner' ? 'Owner next' : 'Team next' : 'Upcoming planned work'}${row.blocked ? ' · Depends on ' + row.blocker : ''}${row.date_gap ? ' · Plan and Action dates differ' : ''}`);
    links.push({
      label: 'Open Plan: ' + row.plan_name,
      href: '/workspace/playbooks?' + new URLSearchParams({
        ...scope,
        assetId: row.asset_id,
        playbookId: row.plan_id
      })
    });
  }
  if (!rows.length) lines.push('No matching Plan steps in the reviewed fleet page. This is not proof that the entire fleet has no work.');
  return {
    text: lines.join('\n'),
    links: links.map(link => ({
      ...link,
      path: link.href
    })),
    followUps: []
  };
}
// One clock-aware care model. Historical record gaps do not become today's work.
function assessPlanSequence(steps, asOf = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Detroit'
}).format(new Date()), plan = {}) {
  const state = s => s.action?.status === 'completed' ? 'complete' : s.progress === 'complete' ? 'complete' : s.metadata?.action_status === 'completed' ? 'complete' : s.progress || s.status || s.action?.status;
  const complete = s => ['complete', 'completed'].includes(state(s));
  const done = s => complete(s) || state(s) === 'skipped';
  const completed = steps.filter(complete),
    pending = steps.filter(s => !terminal(state(s))).sort((a, b) => Number(a.position) - Number(b.position));
  const date = s => calendarDay(s?.plan_due_date || s?.due_date || s?.action?.extra_metadata?.playbook_scheduled_date);
  const lastPosition = Math.max(0, ...completed.map(s => Number(s.position) || 0));
  const historical = pending.filter(s => date(s) && date(s) < asOf && Number(s.position) < lastPosition && /call|contact|schedule|pickup|takes? boat|transport|deposit|delivery|handoff|stewardship/i.test(s.title || ''));
  const current = pending.filter(s => !historical.some(h => h.id === s.id));
  const urgent = current.filter(s => state(s) === 'in_progress' || s.action?.status === 'in_progress' || date(s) && date(s) <= asOf);
  const upcoming = current.filter(s => date(s) && date(s) > asOf).sort((a, b) => date(a).localeCompare(date(b)) || Number(a.position) - Number(b.position));
  const next = urgent[0] || upcoming[0] || current[0] || null;
  const dependency = next?.depends_on_step_id ? steps.find(s => s.id === next.depends_on_step_id) : null;
  const blocked = !!next?.depends_on_step_id && (!dependency || !done(dependency));
  const reviews = historical.map(s => ({
    id: s.id,
    title: s.title,
    day: date(s),
    reason: 'An earlier dated step remains open after later progress. Review its record separately from the current care cycle.'
  }));
  const cfg = plan.metadata?.orchestration || {};
  const leadMonths = Number.isInteger(cfg.planning_lead_months) && cfg.planning_lead_months >= 0 && cfg.planning_lead_months <= 12 ? cfg.planning_lead_months : 2;
  const nextDay = date(next),
    future = !!nextDay && nextDay > asOf;
  let planningDay = null;
  if (future) {
    const d = new Date(nextDay + 'T12:00:00Z'),
      original = d.getUTCDate();
    d.setUTCDate(1);
    d.setUTCMonth(d.getUTCMonth() - leadMonths);
    d.setUTCDate(Math.min(original, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
    planningDay = d.toISOString().slice(0, 10);
  }
  const explicitActive = cfg.state === 'active_work';
  const planningOpen = !!planningDay && planningDay <= asOf;
  const phaseMilestone = completed.filter(s => /stor(age|ed)|winteriz|transfer of stewardship|boat exchange|handoff/i.test(s.title || '')).sort((a, b) => Number(b.position) - Number(a.position))[0];
  const storagePhase = cfg.state === 'in_storage' || !!phaseMilestone && /storage|winter/i.test(plan.name || '');
  const stateReported = cfg.state === 'in_storage' && !!cfg.reported_at;
  const phase = storagePhase ? stateReported ? 'In storage' : 'Winter storage care' : explicitActive ? 'Active work' : urgent.length ? 'Care needs attention' : future ? 'Future care planned' : 'Care timing to agree';
  const bucket = explicitActive || urgent.length ? 'active' : planningOpen ? 'planning' : future ? 'upcoming' : 'review';
  return {
    asOf,
    phase,
    phaseBasis: stateReported ? 'Recorded care status · ' + dayLabel(cfg.reported_at) : phaseMilestone ? 'Recorded milestone: ' + phaseMilestone.title : null,
    reported: stateReported,
    next,
    nextDay,
    nextLabel: future ? 'Next planned care' : 'Current coordination',
    upcoming,
    blocked,
    reviews,
    needsReview: reviews.length > 0,
    historicalIds: historical.map(s => s.id),
    bucket,
    planningDay,
    planningOpen,
    leadMonths,
    planningSource: Number.isInteger(cfg.planning_lead_months) ? 'Plan setting' : 'Suggested lead time',
    ownerPrompt: planningDay ? `Agree a target ready date with the service advisor around ${dayLabel(planningDay)}.` : 'Agree the next care window with the service advisor.',
    actionNow: bucket === 'active' ? 'Coordinate active work' : bucket === 'planning' ? 'Agree the target ready date' : future ? 'No coordination due yet' : 'Agree care timing'
  };
}
async function readFleetCareRollup(rpc, org, {
  filter = 'attention',
  after = null,
  asOf = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Detroit'
  }).format(new Date())
} = {}) {
  const {
    data,
    error
  } = await rpc('fleet_care_outlook', {
    p_org: org,
    p_day: asOf,
    p_filter: filter,
    p_after: after,
    p_limit: 24
  });
  if (error) {
    if (error.code === 'PGRST202' || error.code === '42883') return null;
    throw Error(error.message || 'Fleet outlook could not be refreshed.');
  }
  if (!data || data.organization_id !== org || data.scope !== 'entire_authorized_fleet' || !Array.isArray(data.items)) throw Error('Fleet outlook response is incomplete.');
  return data;
}
},7800,[]);
