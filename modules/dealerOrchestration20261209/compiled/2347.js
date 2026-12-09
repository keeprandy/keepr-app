__d(function (g, _r, _i, _a, m, _e, d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), Object.defineProperty(_e, "default", {
    enumerable: !0,
    get: function () {
      return x;
    }
  });
  var t = _r(d[0]),
    a = e(_r(d[1])),
    s = (e(_r(d[2])), e(_r(d[3])));
  _r(d[4]);
  var r = e(_r(d[5])),
    o = e(_r(d[6])),
    n = e(_r(d[7])),
    i = e(_r(d[8])),
    l = e(_r(d[9])),
    c = e(_r(d[10])),
    u = e(_r(d[11])),
    p = e(_r(d[12])),
    h = _r(d[13]),
    f = _r(d[14]),
    b = _r(d[15]),
    y = _r(d[16]);
  const months = 'January February March April May June July August September October November December'.split(' ');
  const dateInDetroit = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Detroit',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  const dateLabel = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  function dealerKaiIntent(message, now = new Date()) {
    if (!/\b(draft.*follow[ -]?up|follow[ -]?up.*draft)\b/i.test(message) && /\b(plan|plans|wilcare|storage|winter|planning|orchestrat\w*|spring|readiness|next moves?|timing gaps?|care)\b/i.test(message) && !/\b(today|tomorrow|this week|(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}|\d{4}-\d{2}-\d{2})\b/i.test(message)) return {
      kind: 'orchestration'
    };
    const text = message.trim().toLowerCase();
    const calls = /\b(call|follow[ -]?ups?)\b/.test(text);
    const schedule = calls || /\b(due|scheduled|schedule|appointments?)\b/.test(text);
    const today = dateInDetroit.format(now);
    const start = new Date(today + 'T00:00:00Z');
    if (schedule && !Number.isNaN(start.getTime())) {
      const explicit = text.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
      const named = text.match(new RegExp(`\\b(${months.join('|').toLowerCase()})\\s+(\\d{1,2})(?:st|nd|rd|th)?(?:,?\\s+(\\d{4}))?\\b`));
      if (explicit || named) {
        const month = explicit ? Number(explicit[2]) : months.findIndex(m => m.toLowerCase() === named[1]) + 1;
        const day = Number(explicit?.[3] || named[2]);
        let year = Number(explicit?.[1] || named[3] || today.slice(0, 4));
        const makeDate = () => `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        if (!explicit && !named[3] && makeDate() < today) year += 1;
        const date = makeDate();
        const parsed = new Date(date + 'T00:00:00Z');
        if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return {
          kind: 'date_help'
        };
        return {
          kind: 'schedule',
          calls,
          days: [date]
        };
      }
      if (/\b(today|tomorrow|this week)\b/.test(text)) {
        const week = /\bthis week\b/.test(text);
        if (week) start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7);
        if (/\btomorrow\b/.test(text)) start.setUTCDate(start.getUTCDate() + 1);
        const days = Array.from({
          length: week ? 7 : 1
        }, (_, offset) => {
          const day = new Date(start);
          day.setUTCDate(day.getUTCDate() + offset);
          return day.toISOString().slice(0, 10);
        });
        return {
          kind: 'schedule',
          calls,
          days
        };
      }
      if (calls) return {
        kind: 'date_help'
      };
    }
    if (/\b(work queue|needs? (my )?attention|overdue|waiting on (the )?owner)\b/.test(text)) {
      return {
        kind: 'work',
        filter: /\boverdue\b/.test(text) ? {
          timing: 'overdue'
        } : /\bwaiting on (the )?owner\b/.test(text) ? {
          state: 'waiting_owner'
        } : {}
      };
    }
    return null;
  }
  async function readDealerKai(rpc, org, asset, intent) {
    if (intent.kind === 'orchestration' || intent.kind === 'schedule' && !intent.calls) return _r(d[17]).readOrchestrationKai(rpc, org, asset, intent);
    const scope = {
      organizationId: org,
      workspaceId: 'org:' + org,
      ...(asset ? {
        assetId: asset
      } : {})
    };
    const fleetLink = (view, extra) => '/workspace/fleet?' + new URLSearchParams({
      ...scope,
      fleetOpsView: view,
      ...extra
    });
    const workLink = {
      label: 'Open Work Queue',
      href: fleetLink('work')
    };
    const read = async (name, params) => {
      const {
        data,
        error
      } = await rpc(name, params);
      if (error || !Array.isArray(data?.items)) throw Error('Could not read the authorized Dealer Hub or Work Queue. Try again from your dealer workspace.');
      return data;
    };
    if (intent.kind === 'date_help') return {
      text: 'Which date should I check? Try March 19, 2027 or today.',
      links: []
    };
    if (intent.kind === 'work') {
      const queue = await read('fleet_ops_read', {
        p_org: org,
        p_view: 'work',
        p_filter: {
          ...intent.filter,
          ...(asset ? {
            asset_id: asset
          } : {})
        },
        p_limit: 8
      });
      return {
        text: [`Work Queue · ${queue.total} matching items`, ...queue.items.map(row => `${row.asset_name} · ${row.title}${row.due_date ? ' · Due ' + row.due_date : ''}`), ...(queue.has_more ? ['Open the Work Queue for more.'] : [])].join('\n'),
        links: [workLink]
      };
    }
    const schedules = await Promise.all(intent.days.map(day => read('fleet_ops_plan_schedule', {
      p_org: org,
      p_day: day,
      p_asset: asset || null
    })));
    const links = [];
    const lines = [intent.calls ? 'Dealer Hub · Owner follow-ups' : 'Dealer Hub · Planned work and appointments'];
    const followUps = [];
    schedules.forEach((schedule, index) => {
      const day = intent.days[index];
      const count = intent.calls ? schedule.groups?.follow_up || 0 : schedule.total;
      if (intent.days.length > 1 && !count) return;
      lines.push(`${dateLabel.format(new Date(day + 'T00:00:00Z'))} · ${count} ${intent.calls ? 'owner follow-up' : 'Action'}${count === 1 ? '' : 's'}`);
      const rows = schedule.items.filter(row => !intent.calls || row.category === 'follow_up');
      for (const row of rows.slice(0, 8)) {
        const category = {
          follow_up: 'Owner follow-up',
          planned: 'Planned',
          confirmed: 'Confirmed appointment'
        }[row.category];
        lines.push(`${row.owner_name} · ${row.asset_name} · ${row.title}${intent.calls ? '' : ' · ' + category}${row.appointment_time ? ' · ' + row.appointment_time + ' ' + (row.appointment_zone || '') : ''}`);
        if (row.category === 'follow_up') followUps.push({
          ...row,
          day
        });
        links.push({
          label: 'Open Action: ' + row.title,
          href: '/workspace/KeeprProActionDetail?' + new URLSearchParams({
            ...scope,
            assetId: row.asset_id,
            actionId: row.action_id,
            sharedPlanId: row.plan_id
          })
        });
      }
      if (count > Math.min(rows.length, 8)) lines.push('Open Dealer Hub to see all matching Actions.');
      links.push({
        label: 'Open Dealer Hub · ' + day,
        href: fleetLink('schedule', {
          scheduleDay: day
        })
      });
    });
    if (lines.length === 1) lines.push('No dated Actions in Dealer Hub this week.');
    return {
      text: lines.join('\n'),
      links: [...links, workLink],
      followUps
    };
  }
  const dealerDraftKey = 'keepr:dealer-message-draft';
  function makeDealerDraft(row, organizationName) {
    const greeting = row.owner_name === 'Owner not recorded' ? 'Hi' : 'Hi ' + row.owner_name;
    const request = /spring return window and handoff location/i.test(row.title) ? 'Could you let us know what timing and handoff location would work for your spring return? We can confirm the arrangements together.' : 'Could you let us know what works for you so we can coordinate the next step?';
    const text = `${greeting},\n\nWe’re following up from ${organizationName || 'your service team'} on your ${row.asset_name}. In your ${row.plan_name}, we’re checking in on “${row.title}.”\n\n${request}\n\nThanks!`;
    return {
      row,
      text
    };
  }
  async function openDealerDraft(client, org, draft) {
    const {
      row,
      text
    } = draft;
    if (!text.trim() || text.length > 4000) throw Error('Enter a draft of up to 4,000 characters.');
    const [auth, agenda, conversations] = await Promise.all([client.auth.getUser(), client.rpc('fleet_ops_plan_schedule', {
      p_org: org,
      p_day: row.day,
      p_asset: row.asset_id
    }), client.rpc('owner_hub_org_threads', {
      p_org: org
    })]);
    const userId = auth.data?.user?.id;
    if (!userId || agenda.error || conversations.error) throw Error('Could not verify the draft’s access. Try again.');
    const action = agenda.data?.items?.find(item => item.action_id === row.action_id && item.plan_id === row.plan_id && item.asset_id === row.asset_id && item.category === 'follow_up');
    if (!action || action.owner_name !== row.owner_name) throw Error('The shared Action or owner changed. Run the follow-up lookup again.');
    const threads = (conversations.data || []).filter(thread => thread.asset_id === row.asset_id && thread.status === 'open' && thread.source_type === 'owner_hub_contributor' && thread.resource_ref?.organization_id === org);
    const linked = threads.filter(thread => thread.resource_ref?.action_id === row.action_id);
    const general = threads.filter(thread => !thread.resource_ref?.action_id);
    const choices = linked.length ? linked : general;
    if (choices.length !== 1) throw Error('A single authorized owner conversation could not be found. Review the draft here.');
    const threadId = choices[0].id;
    const draftId = crypto.randomUUID();
    const params = {
      organizationId: org,
      workspaceId: 'org:' + org,
      threadId,
      assetId: row.asset_id,
      actionId: row.action_id,
      sharedPlanId: row.plan_id,
      kaiDraft: draftId
    };
    sessionStorage.setItem(dealerDraftKey + ':' + draftId, JSON.stringify({
      ...params,
      userId,
      text,
      createdAt: Date.now()
    }));
    window.location.assign('/workspace/messages?' + new URLSearchParams(params));
  }
  function readDealerDraft(params, userId, authorizedThreads) {
    if (typeof window === 'undefined' || !params?.kaiDraft || !userId) return null;
    const key = dealerDraftKey + ':' + params.kaiDraft;
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return null;
      const draft = JSON.parse(raw);
      if (draft.userId !== userId || Date.now() - draft.createdAt > 600000) {
        sessionStorage.removeItem(key);
        return null;
      }
      if (['organizationId', 'threadId', 'assetId', 'actionId', 'sharedPlanId'].some(name => draft[name] !== params[name])) return null;
      if (!authorizedThreads.some(thread => thread.id === draft.threadId && thread.asset_id === draft.assetId && thread.status === 'open' && thread.resource_ref?.organization_id === draft.organizationId)) return null;
      return draft;
    } catch {
      return null;
    }
  }
  function updateDealerDraft(draftId, text) {
    if (typeof window === 'undefined' || !draftId) return;
    const key = dealerDraftKey + ':' + draftId;
    try {
      if (!text) {
        sessionStorage.removeItem(key);
        return;
      }
      const raw = sessionStorage.getItem(key);
      if (raw) sessionStorage.setItem(key, JSON.stringify({
        ...JSON.parse(raw),
        text
      }));
    } catch {}
  }
  function x({
    visible: e,
    onClose: i,
    onCapture: x,
    assetId: v,
    assetName: j
  }) {
    const {
        currentWorkspace: k
      } = (0, b.useWorkspace)(),
      S = 'keeproem' === k?.workspace_type,
      C = ['keeprpro', 'keeprdealer'].includes(k?.workspace_type) ? k.organization_id || k.org_id || String(k.workspace_id || '').replace(/^org:/, '') : null,
      A = S ? k.organization_id || k.org_id || String(k.workspace_id || '').replace(/^org:/, '') : null,
      I = S ? 'oem_kai_conversations' : 'kai_conversations',
      P = S ? 'oem_kai_conversation_messages' : 'kai_conversation_messages',
      {
        width: z
      } = (0, p.default)(),
      R = z < 768,
      K = (0, h.useSafeAreaInsets)(),
      [T, W] = (0, t.useState)(null),
      [E, L] = (0, t.useState)([]),
      [O, D] = (0, t.useState)(!1),
      [q, H] = (0, t.useState)(''),
      [F, N] = (0, t.useState)(''),
      [U, $] = (0, t.useState)(!1),
      M = T?.id,
      B = T?.name,
      workspaceKnowledge = S && !M,
      workspaceLabel = k?.display_name || k?.name || "OEM",
      [dealerResult, setDealerResult] = (0, t.useState)(null),
      [dealerDraft, setDealerDraft] = (0, t.useState)(null);
    (0, t.useEffect)(() => {
      setDealerResult(null);
      setDealerDraft(null);
    }, [e, C, M]);
    (0, t.useEffect)(() => {
      e && (W(v ? {
        id: v,
        name: j || 'Selected asset'
      } : null), N(''), $(!1));
    }, [e, v, j]), (0, t.useEffect)(() => {
      if (!e) return;
      let t = !0;
      D(!0), H('');
      return (S ? f.supabase.rpc('get_activator_boat_browser', {
        p_filters: {
          oem_org_id: A,
          limit: 100
        }
      }) : C ? f.supabase.rpc('fleet_ops_read', {
        p_org: C,
        p_view: 'fleet',
        p_filter: {
          search: F.trim()
        },
        p_limit: 24
      }) : f.supabase.rpc('get_authorized_assets', {
        p_asset_type: null,
        p_include_deleted: !1
      })).then(({
        data: e,
        error: a
      }) => {
        t && (a ? (H('Your authorized assets could not be loaded. Please try again.'), L([])) : L(S ? (e?.boats || []).filter(e => e.oem_relationship?.organization_id === A && 'active' === e.oem_relationship?.status).map(e => ({
          id: e.asset_id,
          name: e.asset_name,
          type: 'boat'
        })) : C ? e?.items || [] : (e || []).map(e => e.asset).filter(e => e?.id)), D(!1));
      }), () => {
        t = !1;
      };
    }, [e, S, A, C, C ? F : null]);
    const [Y, G] = (0, t.useState)(null),
      [J, V] = (0, t.useState)(!1),
      [Q, X] = (0, t.useState)(''),
      [Z, ee] = (0, t.useState)(100),
      te = (0, t.useRef)(!1),
      [ae, se] = (0, t.useState)([]),
      [re, oe] = (0, t.useState)(''),
      [ne, ie] = (0, t.useState)(!1),
      [le, de] = (0, t.useState)(''),
      ce = (0, t.useRef)(0),
      ue = (0, t.useRef)(null);
    async function pe(e, t) {
      const {
        data: a,
        error: s
      } = await f.supabase.from(P).select('id,role,content,created_at').eq('conversation_id', e).order('sequence', {
        ascending: !1
      }).limit(t);
      if (s) throw s;
      const r = (a || []).reverse().map(e => Object.assign({}, e.content, {
          id: e.id,
          role: e.role
        })),
        o = new Set(r.map(e => e.completedProposal).filter(Boolean));
      return r.map(e => e.proposal ? Object.assign({}, e, {
        done: o.has(e.proposal.proposal_id)
      }) : e);
    }
    async function he(e, t) {
      const {
        data: a,
        error: s
      } = await f.supabase.auth.getUser();
      if (s || !a?.user) throw Error('Sign in to save your conversation.');
      const r = t.map(t => ({
          id: crypto.randomUUID(),
          conversation_id: e,
          owner_id: a.user.id,
          role: t.role,
          content: t
        })),
        {
          error: o
        } = await f.supabase.from(P).insert(r);
      if (o) throw Error('The conversation could not be saved. Please check your connection.');
      return r.map(e => Object.assign({}, e.content, {
        id: e.id
      }));
    }
    async function fe(e) {
      if (te.current || J || !e.trim()) return;
      if (workspaceKnowledge) {
        if (!A) return;
        const gen = ce.current;
        te.current = true;
        ie(true);
        de('');
        try {
          const {
            data
          } = await f.supabase.auth.getSession();
          if (!data.session) throw Error('Sign in to Keepr to ask KAI.');
          const response = await fetch('/api/kai/conversation', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${data.session.access_token}`
            },
            body: JSON.stringify({
              scope: 'workspace_knowledge',
              organization_id: A,
              message: e.trim()
            })
          });
          if (!response.ok) throw Error('KAI could not read this workspace’s resources. Please try again.');
          const result = await response.json();
          if (gen === ce.current) {
            se(previous => [...previous, {
              role: 'user',
              text: e.trim()
            }, {
              role: 'assistant',
              text: result.reply,
              links: result.source_links || []
            }]);
            oe('');
          }
        } catch (error) {
          if (gen === ce.current) de(error.message);
        } finally {
          if (gen === ce.current) {
            te.current = false;
            ie(false);
          }
        }
        return;
      }
      const wantsDraft = C && /\bdraft\b/i.test(e) && /\b(message|email|text|follow[ -]?up)\b/i.test(e),
        intent = C && dealerKaiIntent(wantsDraft ? e + ' follow-up' : e),
        makeDraft = row => makeDealerDraft(row, k?.display_name || k?.name);
      if (wantsDraft && intent?.kind === 'date_help' && dealerResult?.organizationId === C && dealerResult?.assetId === M && dealerResult.followUps?.length === 1) {
        setDealerDraft(makeDraft(dealerResult.followUps[0]));
        oe('');
        de('');
        return;
      }
      setDealerDraft(null);
      if (intent) {
        const generation = ce.current;
        te.current = true;
        ie(true);
        de('');
        oe('');
        setDealerResult(null);
        try {
          const result = await readDealerKai((name, params) => f.supabase.rpc(name, params), C, M, intent);
          if (generation === ce.current) {
            setDealerResult({
              ...result,
              question: e.trim(),
              organizationId: C,
              assetId: M
            });
            if (wantsDraft && result.followUps?.length === 1) setDealerDraft(makeDraft(result.followUps[0]));
          }
        } catch (error) {
          if (generation === ce.current) de(error.message);
        } finally {
          if (generation === ce.current) {
            ie(false);
            te.current = false;
          }
        }
        return;
      }
      setDealerResult(null);
      if (!Y) return;
      const t = ce.current,
        a = Y;
      te.current = !0, ie(!0), de(''), X('Saving\u2026');
      try {
        const s = await pe(a, 100),
          r = await he(a, [{
            role: 'user',
            text: e.trim()
          }]);
        t === ce.current && (se([...s, ...r]), oe(''), X('Message saved \xb7 KAI is replying\u2026'));
        const o = C && e.trim().match(/^apply\s+(.+?)(?:\s+to this boat)?[.!]?$/i);
        if (o) {
          let e = {
            role: 'assistant',
            text: 'Choose the boat before applying a Plan template.'
          };
          if (M) {
            const [t, a] = await Promise.all([f.supabase.rpc('handover_delegation_read', {
              p_asset: M,
              p_org: C
            }), f.supabase.rpc('list_keeprspace_playbooks', {
              p_organization_id: C
            })]);
            if (t.error || a.error) throw Error('Keepr could not verify Plan access for this boat.');
            const s = !0 === t.data?.can_create_care,
              r = (a.data?.playbooks || []).filter(e => e.organization_id === C && !0 === e.metadata?.is_template && e.name.trim().toLowerCase() === o[1].trim().toLowerCase());
            s ? 1 === r.length ? e = {
              role: 'assistant',
              text: `Review \u201c${r[0].name}\u201d for this boat in the Plan editor.`,
              planTemplate: {
                id: r[0].id,
                assetId: M,
                organizationId: C
              }
            } : e.text = r.length ? 'More than one workspace template has that name. Choose the template in Plans.' : 'No reusable template with that name was found in your workspace.' : e.text = 'This boat has not granted your organization permission to contribute Plans.';
          }
          return await he(a, [e]), void (t === ce.current && (se(await pe(a, Z)), X('Saved privately \xb7 Continues across browsers')));
        }
        const resourceRequest = M && !C && !S ? boatResourceRequest(e) : null;
        if (resourceRequest) {
          const systemQuery = systemManufacturerResourceQuery(e);
          const {
            data: systemSource
          } = systemQuery ? await f.supabase.rpc("get_my_system_manufacturer_resource", {
            p_asset_id: M,
            ...systemQuery
          }) : {};
          let reply = systemManufacturerResourceReply(systemSource);
          if (!reply) {
            const {
              data: resources
            } = await f.supabase.rpc("get_my_boat_owner_resources", {
              p_asset_id: M,
              p_for_ai: true
            });
            reply = boatResourceReply(resourceRequest, resources);
          }
          if (reply) {
            await he(a, [reply]);
            if (t === ce.current) {
              se(await pe(a, Z));
              X("Saved privately · Continues across browsers");
            }
            return;
          }
        }
        const manualRequest = M && !C ? benningtonManualRequest(e, s) : null;
        const regalRequest = !C && !S && regalOwnerResourceRequest(e, Boolean(M));
        if (manualRequest || regalRequest) {
          const {
            data: resource
          } = M ? await f.supabase.rpc("get_boat_manufacturer_owner_resource", {
            p_asset_id: M,
            p_for_ai: true,
            ...(S ? {
              p_organization_id: A
            } : {})
          }) : await f.supabase.rpc("get_my_keeprpro_owner_resource", {
            p_brand: "regal",
            p_for_ai: true
          });
          const reply = regalRequest && regalOwnerResourceReply(resource) || manualRequest && benningtonManualReply(manualRequest, resource);
          if (reply) {
            await he(a, [reply]);
            if (t === ce.current) {
              se(await pe(a, Z));
              X("Saved privately · Continues across browsers");
            }
            return;
          }
        }
        const n = s.filter(e => !e.proposal).slice(-10).map(e => ({
            role: e.role,
            content: e.text
          })),
          {
            data: i
          } = await f.supabase.auth.getSession();
        if (!i.session) throw Error('Sign in to Keepr to ask KAI.');
        const l = await fetch('/api/kai/conversation', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${i.session.access_token}`
            },
            body: JSON.stringify(Object.assign({
              asset_id: M
            }, S ? {
              organization_id: A
            } : {}, {
              message: e.trim(),
              history: n
            }))
          }),
          c = await l.json();
        if (!l.ok) throw Error('Your message is saved, but KAI could not reply. Please try again.');
        await he(a, [{
          role: 'assistant',
          text: c.reply || 'Here is the proposed change for your review.',
          sources: c.sources,
          links: c.source_links || []
        }, ...(c.proposals || []).map(e => ({
          role: 'assistant',
          text: 'Review this title change',
          proposal: e
        }))]), t === ce.current && (se(await pe(a, Z)), X('Saved privately \xb7 Continues across browsers'));
      } catch (e) {
        t === ce.current && (de(e.message), X('Check save status above'));
      } finally {
        t === ce.current && (ie(!1), te.current = !1);
      }
    }
    async function ge(e) {
      if (te.current || !Y) return;
      const t = ce.current,
        a = Y;
      te.current = !0, ie(!0), de('');
      try {
        const {
          data: s,
          error: r
        } = await f.supabase.rpc('apply_native_kai_action_title_v1', {
          p_proposal_id: e.proposal_id,
          p_approved: !0
        });
        if (r || !s?.saved) throw Error('The change was not saved. The Action may have changed; ask KAI for a fresh review.');
        const {
          data: o,
          error: n
        } = await f.supabase.from('reminders').select('id,title,status,notes,due_at,updated_at').eq('id', e.action_id).eq('asset_id', M).single();
        if (t !== ce.current) return;
        if (se(t => t.map(t => t.proposal?.proposal_id === e.proposal_id ? Object.assign({}, t, {
          done: !0
        }) : t)), n || o?.title !== e.title) throw Error('Keepr returned a save receipt, but fresh read-back could not confirm the requested title. Do not retry blindly.');
        await he(a, [{
          role: 'assistant',
          text: `Saved and verified from Keepr: \u201c${o.title}\u201d. Only the Action title was changed.`,
          sources: ['Fresh Action read-back'],
          completedProposal: e.proposal_id
        }]), se(await pe(a, Z));
      } catch (e) {
        t === ce.current && de(e.message);
      } finally {
        t === ce.current && (ie(!1), te.current = !1);
      }
    }
    function be(e) {
      const t = new URLSearchParams({
        assetId: M,
        organizationId: C,
        workspaceId: `org:${C}`,
        useTemplate: e.id,
        carePlan: 'true'
      });
      window.location.assign(`/workspace/playbooks?${t}`);
    }
    return (0, t.useEffect)(() => {
      if (!e) return;
      if (workspaceKnowledge) {
        ce.current++;
        se([]);
        G(null);
        oe('');
        de('');
        ie(false);
        te.current = false;
        V(false);
        X('Workspace resources · This session');
        return () => {
          ce.current++;
        };
      }
      let t = !0;
      const a = ++ce.current;
      return se([]), G(null), oe(''), de(''), ie(!1), te.current = !1, V(!0), X('Loading saved conversation\u2026'), (async () => {
        try {
          const {
            data: e,
            error: s
          } = await f.supabase.auth.getUser();
          if (s || !e?.user) throw Error('Sign in to load your KAI conversation.');
          const r = e.user.id,
            o = () => {
              let e = f.supabase.from(I).select('id').eq('owner_id', r).eq('context_key', M || 'all');
              return S ? e.eq('organization_id', A) : e;
            };
          let {
            data: n,
            error: i
          } = await o().maybeSingle();
          if (i) throw i;
          if (!n) {
            const e = await f.supabase.from(I).insert(Object.assign({
              owner_id: r,
              asset_id: M || null
            }, S ? {
              organization_id: A
            } : {})).select('id').single();
            if (e.error && '23505' !== e.error.code) throw e.error;
            if (e.error) {
              const e = await o().single();
              if (e.error) throw e.error;
              n = e.data;
            } else n = e.data;
          }
          const l = await pe(n.id, 100);
          t && a === ce.current && (G(n.id), se(l), ee(100), X('Saved privately \xb7 Continues across browsers'));
        } catch (e) {
          t && (de('Your saved conversation could not be loaded. Please close and reopen Ask KAI to try again.'), X('Not connected to saved history'));
        } finally {
          t && V(!1);
        }
      })(), () => {
        t = !1, ce.current++;
      };
    }, [e, M, S, A]), (0, t.useEffect)(() => {
      if (!e || !Y) return;
      let t = !0;
      const a = async () => {
          if (!te.current) try {
            const e = await pe(Y, Z);
            t && !te.current && se(e);
          } catch {
            t && X('Sync unavailable \xb7 Reopen to retry');
          }
        },
        s = setInterval(a, 8e3);
      return window.addEventListener('focus', a), () => {
        t = !1, clearInterval(s), window.removeEventListener('focus', a);
      };
    }, [e, Y, Z]), (0, t.useEffect)(() => {
      const {
        data: e
      } = f.supabase.auth.onAuthStateChange(e => {
        'SIGNED_OUT' === e && (ce.current++, se([]), oe(''), de(''), ie(!1), L([]), W(null), i());
      });
      return () => e.subscription.unsubscribe();
    }, []), (0, y.jsx)(r.default, {
      visible: e,
      transparent: !0,
      animationType: "fade",
      onRequestClose: i,
      children: (0, y.jsx)(s.default, {
        behavior: 'height',
        style: [_.overlay, R && {
          padding: 0
        }],
        children: (0, y.jsxs)(u.default, {
          style: [_.panel, R && {
            maxWidth: void 0,
            height: '100%',
            borderRadius: 0,
            paddingTop: K.top,
            paddingBottom: K.bottom
          }],
          children: [(0, y.jsxs)(u.default, {
            style: _.header,
            children: [(0, y.jsxs)(u.default, {
              style: {
                flex: 1
              },
              children: [(0, y.jsx)(l.default, {
                style: _.title,
                children: "Ask KAI"
              }), (0, y.jsx)(o.default, {
                accessibilityRole: "button",
                accessibilityLabel: "Choose KAI search context",
                onPress: () => $(!0),
                children: (0, y.jsxs)(l.default, {
                  style: _.link,
                  children: [B || (workspaceKnowledge ? workspaceLabel + " · Workspace knowledge" : C ? "Dealer Fleet & Work Queue" : "All authorized Keepr records"), " \xb7 Change context"]
                })
              })]
            }), (0, y.jsx)(o.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Close Ask KAI",
              onPress: i,
              children: (0, y.jsx)(l.default, {
                style: _.link,
                children: "Close"
              })
            })]
          }), (0, y.jsx)(l.default, {
            style: [_.source, {
              paddingHorizontal: 16,
              paddingVertical: 5
            }],
            children: Q
          }), U ? (0, y.jsxs)(u.default, {
            style: {
              flex: 1,
              padding: 16,
              gap: 12
            },
            children: [(0, y.jsx)(o.default, {
              accessibilityRole: "button",
              onPress: () => {
                W(null), $(!1);
              },
              children: (0, y.jsx)(l.default, {
                style: _.link,
                children: S ? "Search workspace knowledge" : C ? "Search the dealer workspace" : "Search all my authorized records"
              })
            }), (0, y.jsx)(l.default, {
              children: "Or start with an asset:"
            }), (0, y.jsx)(c.default, {
              accessibilityLabel: "Find a KAI asset",
              placeholder: "Find an asset\u2026",
              value: F,
              onChangeText: N,
              style: [_.input, {
                flex: 0,
                maxHeight: 48
              }]
            }), O && (0, y.jsx)(a.default, {}), !!q && (0, y.jsx)(l.default, {
              accessibilityRole: "alert",
              children: q
            }), (0, y.jsxs)(n.default, {
              keyboardShouldPersistTaps: "handled",
              children: [E.filter(e => C || (e.name || '').toLowerCase().includes(F.toLowerCase())).map(e => (0, y.jsxs)(o.default, {
                accessibilityRole: "button",
                onPress: () => {
                  W(e), $(!1);
                },
                style: {
                  padding: 16,
                  borderBottomWidth: 1,
                  borderColor: '#ddd'
                },
                children: [(0, y.jsx)(l.default, {
                  children: e.name || 'Asset'
                }), (0, y.jsx)(l.default, {
                  style: _.source,
                  children: e.asset_type || e.type || 'Asset'
                })]
              }, e.id)), !O && !q && !E.length && (0, y.jsx)(l.default, {
                children: "No authorized assets are available for this account."
              })]
            })]
          }) : (0, y.jsxs)(y.Fragment, {
            children: [(0, y.jsxs)(n.default, {
              ref: ue,
              onContentSizeChange: () => ue.current?.scrollToEnd({
                animated: !0
              }),
              keyboardShouldPersistTaps: "handled",
              style: _.messages,
              contentContainerStyle: {
                gap: 14,
                padding: 16
              },
              children: [ae.length >= Z && (0, y.jsx)(o.default, {
                accessibilityRole: "button",
                onPress: async function () {
                  if (Y && !ne) {
                    V(!0);
                    try {
                      const e = Z + 100;
                      se(await pe(Y, e)), ee(e);
                    } catch {
                      de('Older messages could not be loaded.');
                    } finally {
                      V(!1);
                    }
                  }
                },
                disabled: J || ne,
                children: (0, y.jsx)(l.default, {
                  style: _.link,
                  children: "Load older messages"
                })
              }), J && (0, y.jsx)(a.default, {}), !ae.length && !J && (0, y.jsxs)(y.Fragment, {
                children: [(0, y.jsx)(l.default, {
                  children: workspaceKnowledge ? 'Ask about AI-enabled resources in this workspace.' : S ? 'Ask about this boat\u2019s recorded build, installed Systems and source evidence. KAI can read; it cannot change records or arrange work.' : 'Ask about your authorized Keepr records, assets or scheduled work. Mention an asset by name; KAI can find it across your records.'
                }), (0, y.jsx)(o.default, {
                  accessibilityRole: "button",
                  onPress: () => fe(workspaceKnowledge ? 'Which resources are available in this workspace?' : S ? 'What do the existing records tell us about this exact boat, and what information is missing?' : M ? 'What needs attention on this asset?' : 'What scheduled work needs my attention?'),
                  disabled: ne,
                  children: (0, y.jsx)(l.default, {
                    style: _.link,
                    children: workspaceKnowledge ? "Find workspace resources" : "What needs my attention?"
                  })
                })]
              }), ae.map((e, t) => (0, y.jsxs)(u.default, {
                style: [_.turn, 'user' === e.role && _.owner],
                children: [(0, y.jsx)(l.default, {
                  selectable: !0,
                  children: e.text
                }), C && M && e.planTemplate?.assetId === M && e.planTemplate?.organizationId === C && (0, y.jsx)(o.default, {
                  accessibilityRole: "button",
                  onPress: () => be(e.planTemplate),
                  children: (0, y.jsx)(l.default, {
                    style: _.link,
                    children: "Review Plan template"
                  })
                }), e.sources?.length > 0 && !e.links?.length && (0, y.jsxs)(l.default, {
                  style: _.source,
                  children: ["Sources: ", [...new Set(e.sources)].map(e => e.replaceAll('_', ' ')).join(', ')]
                }), e.links?.map(e => (0, y.jsx)(w, {
                  link: e,
                  workspaceKnowledge
                }, e.source_ref)), e.proposal && (0, y.jsxs)(u.default, {
                  style: {
                    gap: 8
                  },
                  children: [(0, y.jsx)(l.default, {
                    children: B
                  }), (0, y.jsxs)(l.default, {
                    children: ["From: ", e.proposal.old_title]
                  }), (0, y.jsxs)(l.default, {
                    children: ["To: ", e.proposal.title]
                  }), (0, y.jsx)(l.default, {
                    children: "Notes, status and due date stay unchanged."
                  }), (0, y.jsx)(o.default, {
                    accessibilityRole: "button",
                    disabled: ne || e.done || Date.parse(e.proposal.expires_at || '1970-01-01') < Date.now(),
                    onPress: () => ge(e.proposal),
                    style: _.button,
                    children: (0, y.jsx)(l.default, {
                      style: {
                        color: 'white'
                      },
                      children: e.done ? 'Saved' : Date.parse(e.proposal.expires_at || '1970-01-01') < Date.now() ? 'Expired \xb7 Ask KAI for a fresh proposal' : 'Approve this title change'
                    })
                  })]
                })]
              }, e.id || t)), dealerResult?.organizationId === C && dealerResult?.assetId === M && (0, y.jsxs)(y.Fragment, {
                children: [(0, y.jsx)(u.default, {
                  style: [_.turn, _.owner],
                  children: (0, y.jsx)(l.default, {
                    children: dealerResult.question
                  })
                }), (0, y.jsxs)(u.default, {
                  style: _.turn,
                  children: [(0, y.jsx)(l.default, {
                    selectable: true,
                    children: dealerResult.text
                  }), ...(dealerResult.followUps || []).map(row => (0, y.jsx)(o.default, {
                    accessibilityRole: "button",
                    onPress: () => setDealerDraft(makeDealerDraft(row, k?.display_name || k?.name)),
                    children: (0, y.jsx)(l.default, {
                      style: _.link,
                      children: "Draft follow-up for " + row.owner_name
                    })
                  }, row.action_id)), ...dealerResult.links.map(link => (0, y.jsx)(w, {
                    link: {
                      path: link.href,
                      label: link.label
                    }
                  }, link.href))]
                })]
              }), dealerDraft && (0, y.jsxs)(u.default, {
                style: _.turn,
                children: [(0, y.jsx)(l.default, {
                  style: _.title,
                  children: "Review owner follow-up"
                }), (0, y.jsx)(l.default, {
                  children: "To " + dealerDraft.row.owner_name + " · " + dealerDraft.row.asset_name
                }), (0, y.jsx)(l.default, {
                  children: dealerDraft.row.plan_name + " · " + dealerDraft.row.title
                }), (0, y.jsx)(c.default, {
                  accessibilityLabel: "Follow-up draft",
                  value: dealerDraft.text,
                  onChangeText: text => setDealerDraft(previous => ({
                    ...previous,
                    text
                  })),
                  multiline: true,
                  maxLength: 4000,
                  style: [_.input, {
                    minHeight: 160
                  }]
                }), (0, y.jsx)(l.default, {
                  style: _.source,
                  children: "Draft only. Continue to the owner conversation to review and send when ready."
                }), (0, y.jsx)(o.default, {
                  accessibilityRole: "button",
                  disabled: ne || !dealerDraft.text.trim(),
                  onPress: async () => {
                    if (te.current) return;
                    te.current = true;
                    ie(true);
                    de('');
                    try {
                      await openDealerDraft(f.supabase, C, dealerDraft);
                    } catch (error) {
                      de(error.message);
                    } finally {
                      te.current = false;
                      ie(false);
                    }
                  },
                  children: (0, y.jsx)(l.default, {
                    style: _.link,
                    children: "Continue to Messages"
                  })
                }), (0, y.jsx)(o.default, {
                  accessibilityRole: "button",
                  onPress: () => setDealerDraft(null),
                  children: (0, y.jsx)(l.default, {
                    style: _.link,
                    children: "Discard draft"
                  })
                })]
              }), ne && (0, y.jsx)(a.default, {}), !!le && (0, y.jsx)(l.default, {
                accessibilityRole: "alert",
                style: {
                  color: '#a22020'
                },
                children: le
              })]
            }), (0, y.jsxs)(u.default, {
              style: _.composer,
              children: [(0, y.jsx)(c.default, {
                accessibilityLabel: "Message KAI",
                placeholder: "Ask KAI\u2026",
                value: re,
                onChangeText: oe,
                multiline: !0,
                maxLength: 4e3,
                style: _.input
              }), (0, y.jsx)(o.default, {
                accessibilityRole: "button",
                accessibilityLabel: "Send to KAI",
                disabled: ne || J || !Y && !C && !(workspaceKnowledge && A) || !re.trim(),
                onPress: () => fe(re),
                style: _.button,
                children: (0, y.jsx)(l.default, {
                  style: {
                    color: 'white'
                  },
                  children: "Send"
                })
              })]
            })]
          })]
        })
      })
    });
  }
  const REGAL_OWNER_RESOURCES = "https://www.regalboats.com/owners-resources/";
  function regalOwnerResourceRequest(question, hasAsset) {
    if (!hasAsset && !/\bregal\b/i.test(question)) return false;
    const namesResource = /\b(?:owner(?:['’]s|s)?\s+(?:resources?|manuals?)|(?:manufacturer|regal|boat)\s+(?:resources?|manuals?)|manual\s+for\s+(?:my|this)\s+boat)\b/i.test(question);
    const asksForLink = /\b(?:where|find|link|open|show|download|get|look\s+up)\b/i.test(question);
    const asksForContents = /\b(?:read|according|explain|instructions|steps|summari[sz]e)\b/i.test(question);
    return namesResource && asksForLink && !asksForContents;
  }
  function regalOwnerResourceCitation(url) {
    if (typeof url !== 'string') return null;
    const official = /^https:\/\/www\.(?:regalboats\.com\/(?:owners-resources\/?|wp-content\/uploads\/[\w.-]+\.pdf)|volvopenta\.com\/(?:en-us\/)?support(?:\/product-family\/[\w% ().-]+)?\/?)$/i;
    return official.test(url) ? url : null;
  }
  function regalOwnerResourceReply(resource) {
    if (!regalOwnerResourceCitation(resource?.url)) return null;
    return {
      role: "assistant",
      text: "Regal Boats lists owner’s manuals, operating guides, and other support information on its official Owner Resources page.",
      links: [{
        label: resource.title,
        url: resource.url
      }]
    };
  }
  function boatResourceRequest(question) {
    const resource = /\b(?:resources?|manuals?|support|guides?|documentation)\b/i.test(question);
    const lookup = /\b(?:where|find|links?|open|show|download|get|look\s+up|what|which|list)\b/i.test(question);
    const asksForContent = /\b(?:read|according|explain|instructions|steps|summari[sz]e)\b/i.test(question);
    if (!resource || !lookup || asksForContent) return null;
    const systems = /\b(?:volvo|penta|engines?|sterndrives?|installed systems?)\b/i.test(question);
    const boat = /\b(?:regal|3300|boat|hull)\b/i.test(question);
    if (systems && boat) return 'all';
    if (systems) return 'systems';
    return boat || regalOwnerResourceRequest(question, true) ? 'boat' : 'all';
  }
  function boatResourceReply(request, resources) {
    if (!resources || !resources.systems?.length && !resources.boat?.some(entry => entry.detail !== 'Manufacturer resource index')) return null;
    const boat = request !== 'systems' ? resources.boat || [] : [];
    const systems = request !== 'boat' ? resources.systems || [] : [];
    if (!boat.length && !systems.length) return null;
    const describe = entries => entries.map(entry => `${entry.title} (${entry.detail})`).join(' ');
    return {
      role: 'assistant',
      text: [boat.length ? `For the boat: ${describe(boat)}` : '', systems.length ? `For the installed systems: ${describe(systems)}` : ''].filter(Boolean).join('\n\n'),
      links: [...boat, ...systems].map(entry => ({
        label: entry.title,
        url: entry.url
      }))
    };
  }
  function systemManufacturerResourceQuery(question) {
    if (boatResourceRequest(question) !== 'systems') return null;
    const model = question.match(/\b[A-Z]{1,4}\d{1,3}(?:-[A-Z0-9]+){2,}\b/i)?.[0];
    const side = question.match(/\b(port|starboard)\b/i)?.[0].toLowerCase();
    return model ? {
      p_model: model,
      p_side: side || null
    } : null;
  }
  function systemManufacturerResourceReply(resource) {
    if (!regalOwnerResourceCitation(resource?.url)) return null;
    return {
      role: 'assistant',
      text: `${resource.manufacturer} lists the operator’s manual and service and maintenance resources for the ${resource.model} on this model’s support page. Keepr matches it to your ${resource.system_name}.`,
      links: [{
        label: resource.title,
        url: resource.url
      }]
    };
  }
  const OWNER_RESOURCES = "https://www.benningtonmarine.com/en-us/owner-resources/";
  const MANUAL = "https://cdn1.polaris.com/globalassets/bennington/root/warranty/bennington_owners_manual_2024.pdf?v=ca18eb98";
  function benningtonCitationUrl(url) {
    if (url === OWNER_RESOURCES || url === OWNER_RESOURCES.slice(0, -1)) return url;
    if ([MANUAL, MANUAL + "#page=195", MANUAL + "#page=211"].includes(url)) return url;
    return null;
  }
  function benningtonManualRequest(question, history) {
    const recentCitation = history.slice(-8).reverse().find(turn => turn.role === "assistant" && turn.links?.length);
    const hasManualContext = Boolean(recentCitation?.links.some(link => benningtonCitationUrl(link.url)));
    const mentionsManual = /\b(?:owner\W*s?\s*(?:manual|resources)|manufacturer\s+resources|boat\s+manual|manual\s+for\s+my\s+boat|bennington\s+manual)\b/i.test(question);
    const asksForLocation = /\b(?:where|find|link|open|show|download|get|look\s+up)\b/i.test(question);
    const asksAboutContents = /\b(?:read|says?|according|explain|instructions|steps|summari[sz]e)\b/i.test(question);
    const asksAboutCleaning = /\b(?:clean(?:ing)?|wash(?:ing)?|rinse|scrub)\b/i.test(question) && /\b(?:pontoons?|tubes?|hull)\b/i.test(question);
    if (asksAboutCleaning) return {
      intent: "clean",
      hasManualContext
    };
    if (mentionsManual && asksForLocation && !asksAboutContents) return {
      intent: "find",
      hasManualContext
    };
    if ((hasManualContext || mentionsManual) && /\b(?:read|summari[sz]e)\b/i.test(question)) {
      return {
        intent: "read",
        hasManualContext
      };
    }
    if (hasManualContext && /\b(?:manual|that link|that source)\b/i.test(question)) {
      return {
        intent: "read",
        hasManualContext
      };
    }
    return null;
  }
  function benningtonManualReply(request, resource) {
    if (!benningtonCitationUrl(resource?.url)) {
      return request.hasManualContext ? {
        role: "assistant",
        text: "The Bennington resource I cited earlier is unavailable to Ask KAI right now, so I can’t verify an answer against it."
      } : null;
    }
    const ownerResources = {
      label: resource.title,
      url: resource.url
    };
    if (request.intent === "find") {
      return {
        role: "assistant",
        text: "Open the Owner’s Manual section on Bennington’s official Owner Resources page.",
        links: [ownerResources]
      };
    }
    if (request.intent === "clean") {
      return {
        role: "assistant",
        text: "Bennington’s general owner’s manual calls for a fresh-water rinse as soon as possible after using aluminum pontoons in salt, brackish, or polluted water. For routine hull washing, it calls for mild detergent in warm water. It also says to keep cleaning solution out of the water and ask your dealer about products for removing algae or other growth. These are the general manual’s instructions, so check with your dealer for any special coating on your 22M.",
        links: [{
          label: "Bennington owner’s manual, Aluminum Pontoons and Hulls (10-5)",
          url: MANUAL + "#page=195"
        }, {
          label: "Bennington owner’s manual, General Cleaning and Maintenance (10-21)",
          url: MANUAL + "#page=211"
        }]
      };
    }
    return {
      role: "assistant",
      text: "Bennington’s Owner Resources page links to this general owner’s manual. I can cite the sections I’ve checked on aluminum pontoons and hull cleaning. What would you like to know?",
      links: [{
        label: "Bennington owner’s manual (PDF)",
        url: MANUAL
      }, ownerResources]
    };
  }
  function w({
    link: e,
    workspaceKnowledge = false
  }) {
    const localPath = typeof e.path === "string" && e.path.startsWith("/") && !e.path.startsWith("//") ? e.path : null;
    const externalUrl = workspaceKnowledge && typeof e.url === "string" && e.url.startsWith("https://") ? e.url : benningtonCitationUrl(e.url) || regalOwnerResourceCitation(e.url);
    if (!localPath && !externalUrl) return null;
    const t = String(e.label || 'Keepr record').split(' \xb7 '),
      a = t.length > 1 ? t.shift() : null,
      s = t.join(' \xb7 '),
      r = (0, y.jsxs)(y.Fragment, {
        children: [(0, y.jsxs)(u.default, {
          style: {
            flex: 1,
            minWidth: 0,
            gap: 4
          },
          children: [(0, y.jsxs)(l.default, {
            style: {
              fontSize: 11,
              fontWeight: '700',
              color: '#52647a',
              letterSpacing: .5
            },
            children: ["SOURCE", a ? ' \xb7 ' + a : '']
          }), (0, y.jsx)(l.default, {
            style: {
              fontSize: 14,
              lineHeight: 20,
              fontWeight: '600',
              color: '#174a80'
            },
            children: s
          })]
        }), (0, y.jsx)(l.default, {
          style: {
            fontSize: 20,
            color: '#174a80',
            paddingLeft: 12
          },
          children: "\u2197"
        })]
      });
    return (0, y.jsx)("a", {
      href: externalUrl || localPath,
      target: "_blank",
      rel: "noopener noreferrer",
      "aria-label": `Open source: ${e.label}`,
      style: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#edf4fc',
        border: '1px solid #cddff1',
        borderRadius: 12,
        padding: '12px 14px',
        minHeight: 56,
        textDecoration: 'none',
        maxWidth: '100%',
        boxSizing: 'border-box',
        overflowWrap: 'anywhere'
      },
      children: r
    });
  }
  const _ = i.default.create({
    overlay: {
      flex: 1,
      backgroundColor: '#0007',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    },
    panel: {
      backgroundColor: '#fff',
      width: '100%',
      minHeight: 0,
      maxWidth: 760,
      height: '85%',
      borderRadius: 16,
      overflow: 'hidden'
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      borderBottomWidth: 1,
      borderColor: '#ddd'
    },
    title: {
      fontSize: 24,
      fontWeight: '700'
    },
    link: {
      color: '#174a80',
      fontWeight: '600',
      padding: 8
    },
    messages: {
      flex: 1,
      minHeight: 0
    },
    turn: {
      padding: 14,
      backgroundColor: '#f4f5f7',
      borderRadius: 10,
      gap: 8
    },
    owner: {
      backgroundColor: '#e6eef9'
    },
    source: {
      fontSize: 12,
      color: '#556'
    },
    composer: {
      padding: 16,
      flexDirection: 'row',
      gap: 10,
      borderTopWidth: 1,
      borderColor: '#ddd'
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: '#bbb',
      padding: 12,
      borderRadius: 8,
      minHeight: 48,
      maxHeight: 120
    },
    button: {
      padding: 13,
      backgroundColor: '#174a80',
      borderRadius: 8,
      alignSelf: 'flex-start'
    }
  });
}, 2347, [11, 405, 801, 916, 17, 761, 398, 170, 86, 281, 314, 79, 406, 1150, 407, 1499, 202, 7800]);
