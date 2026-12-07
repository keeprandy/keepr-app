__d(function (g, r, i, a, m, e, d) {
  "use strict";

  Object.defineProperty(e, '__esModule', {
    value: !0
  }), e.getKeeprSpacePortfolio = async function ({
    organizationId: s = null,
    search: o = "",
    limit: n = 50,
    offset: p = 0
  } = {}) {
    const {
      data: _,
      error: c
    } = await t.supabase.rpc("get_keeprspace_portfolio", {
      p_organization_id: s,
      p_search: o?.trim?.() || null,
      p_limit: n,
      p_offset: p
    });
    if (c) throw c;
    return _ || {};
  }, e.resolveKeeprSpaceKac = async function ({
    query: s,
    organizationId: o = null
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("resolve_keeprspace_kac", {
      p_query: s?.trim?.() || "",
      p_organization_id: o
    });
    if (p) throw p;
    return n || {
      matches: []
    };
  }, e.connectKeeprSpaceServiceAsset = async function ({
    assetId: s,
    organizationId: o,
    relationshipType: n = "service_provider"
  } = {}) {
    const {
      data: p,
      error: _
    } = await t.supabase.rpc("connect_keeprspace_service_asset", {
      p_asset_id: s,
      p_organization_id: o,
      p_relationship_type: n
    });
    if (_) throw _;
    return p || null;
  }, e.connectKeeprSpaceBoat = async function ({
    assetId: s,
    organizationId: o,
    relationshipPurpose: n = "service",
    operatingStates: p = [],
    relationshipMetadata: _ = {}
  } = {}) {
    const {
      data: c,
      error: l
    } = await t.supabase.rpc("connect_keeprspace_boat", {
      p_asset_id: s,
      p_organization_id: o,
      p_relationship_purpose: n,
      p_operating_states: p,
      p_relationship_metadata: _ || {}
    });
    if (l) throw l;
    return c || null;
  }, e.assignKacDealer = async function ({
    assetId: s,
    dealerOrgId: o,
    relationshipType: n = "assigned_dealer",
    metadata: p = {}
  } = {}) {
    const {
      data: _,
      error: c
    } = await t.supabase.rpc("assign_kac_dealer", {
      p_asset_id: s,
      p_dealer_org_id: o,
      p_relationship_type: n,
      p_metadata: p || {}
    });
    if (c) throw c;
    return _ || null;
  }, e.createKeeprSpaceBoat = async function ({
    organizationId: s,
    boat: o,
    relationshipPurpose: n = "service",
    operatingStates: p = [],
    relationshipMetadata: _ = {}
  } = {}) {
    const {
      data: c,
      error: l
    } = await t.supabase.rpc("create_keeprspace_boat", {
      p_organization_id: s,
      p_boat: o || {},
      p_relationship_purpose: n,
      p_operating_states: p,
      p_relationship_metadata: _ || {}
    });
    if (l) throw l;
    return c || null;
  }, e.removeKeeprSpaceBoatRelationship = async function ({
    assetId: s,
    assetRelationshipId: o,
    stewardshipId: n,
    organizationId: p
  } = {}) {
    if (!s) throw new Error("Missing asset id.");
    if (!p) throw new Error("Missing organization id.");
    const {
      data: _,
      error: c
    } = await t.supabase.rpc("remove_keeprspace_boat", {
      p_asset_id: s,
      p_organization_id: p,
      p_asset_relationship_id: o || null,
      p_stewardship_id: n || null
    });
    if (c) throw c;
    return _ || null;
  }, e.updateKeeprSpaceBoatAsset = async function ({
    assetId: s,
    organizationId: o,
    patch: n = {}
  } = {}) {
    if (!s) throw new Error("Missing asset id.");
    if (!o) throw new Error("Missing organization id.");
    const {
      data: p,
      error: _
    } = await t.supabase.rpc("update_keeprspace_boat_asset", {
      p_asset_id: s,
      p_organization_id: o,
      p_patch: n || {}
    });
    if (_) throw _;
    return p || null;
  }, e.setKacHero = l, e.setKeeprSpaceAssetHero = async function ({
    assetId: t,
    organizationId: s,
    placementId: o,
    actorContext: n = {}
  } = {}) {
    if (!t) throw new Error("Missing asset id.");
    if (!s) throw new Error("Missing organization id.");
    if (!o) throw new Error("Missing placement id.");
    return l({
      assetId: t,
      placementId: o,
      actorContext: Object.assign({}, n || {}, {
        organization_id: s
      })
    });
  }, e.clearKacHero = u, e.clearKeeprSpaceAssetHero = async function ({
    assetId: t,
    organizationId: s,
    actorContext: o = {}
  } = {}) {
    if (!t) throw new Error("Missing asset id.");
    if (!s) throw new Error("Missing organization id.");
    return u({
      assetId: t,
      actorContext: Object.assign({}, o || {}, {
        organization_id: s
      })
    });
  }, e.removeKeeprSpaceBoatAsset = async function ({
    assetId: s,
    organizationId: o
  } = {}) {
    if (!s) throw new Error("Missing asset id.");
    if (!o) throw new Error("Missing organization id.");
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("remove_keeprspace_boat_asset", {
      p_asset_id: s,
      p_organization_id: o
    });
    if (p) throw p;
    return n || null;
  }, e.updateKeeprSpaceServiceProfile = async function ({
    keeprProId: s,
    organizationId: o,
    patch: n
  } = {}) {
    const {
      data: p,
      error: _
    } = await t.supabase.rpc("update_keeprpro_claimed_profile", {
      p_keepr_pro_id: s,
      p_organization_id: o,
      p_patch: n || {}
    });
    if (_) throw _;
    return p || null;
  }, e.updateKeeprSpaceOrgProfile = async function ({
    organizationId: s,
    patch: o
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("update_keeprspace_org_profile", {
      p_organization_id: s,
      p_patch: o || {}
    });
    if (p) throw p;
    return n || null;
  }, e.getKeeprSpaceOrgConfig = async function ({
    organizationId: s
  } = {}) {
    const {
      data: o,
      error: n
    } = await t.supabase.rpc("get_keeprspace_org_config", {
      p_organization_id: s
    });
    if (n) throw n;
    return o || null;
  }, e.upsertKeeprSpaceOrgProfile = async function ({
    organizationId: s,
    patch: o
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("upsert_keeprspace_org_profile", {
      p_organization_id: s,
      p_patch: o || {}
    });
    if (p) throw p;
    return n || null;
  }, e.upsertKeeprSpaceOrgLocation = async function ({
    organizationId: s,
    location: o
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("upsert_keeprspace_org_location", {
      p_organization_id: s,
      p_location: o || {}
    });
    if (p) throw p;
    return n || null;
  }, e.upsertKeeprSpaceOrgTeam = async function ({
    organizationId: s,
    team: o
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("upsert_keeprspace_org_team", {
      p_organization_id: s,
      p_team: o || {}
    });
    if (p) throw p;
    return n || null;
  }, e.upsertKeeprSpaceOrgMemberAssignment = async function ({
    organizationId: s,
    assignment: o
  } = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("upsert_keeprspace_org_member_assignment", {
      p_organization_id: s,
      p_assignment: o || {}
    });
    if (p) throw p;
    return n || null;
  }, e.upsertKeeprSpaceOrgServiceOffering = async function ({
    organizationId: s,
    service: o
  } = {}) {
    const n = c(o || {}),
      {
        data: _,
        error: l
      } = await t.supabase.rpc("upsert_keeprspace_org_service_offering", {
        p_organization_id: s,
        p_service: n
      });
    if (l) throw console.error("KeeprSpace service offering save failed", {
      message: l.message,
      details: l.details,
      hint: l.hint,
      code: l.code,
      payload: n
    }), new Error(p(l, "Could not save service offering."));
    return _ || null;
  }, e.listKeeprSpacePlaybooks = async function ({
    organizationId: s = null,
    assetId: o = null,
    systemId: n = null
  } = {}) {
    const {
      data: p,
      error: _
    } = await t.supabase.rpc("list_keeprspace_playbooks", {
      p_organization_id: s,
      p_asset_id: o,
      p_system_id: n
    });
    if (_) throw _;
    return p || {
      playbooks: []
    };
  }, e.upsertKeeprSpacePlaybook = f, e.activateKeeprSpacePlaybook = async function ({
    playbookId: s
  } = {}) {
    const {
      data: o,
      error: n
    } = await t.supabase.rpc("activate_keeprspace_playbook", {
      p_playbook_id: s
    });
    if (n) throw console.error("KeeprSpace playbook activation failed", {
      message: n.message,
      details: n.details,
      hint: n.hint,
      code: n.code,
      playbookId: s
    }), new Error(p(n, "Could not activate playbook."));
    return o || null;
  }, e.initiateAssetOwnerHandoff = async function ({
    assetId: s,
    ownerEmail: o,
    ownerDisplayName: n = null,
    initiatedByOrgId: p = null
  } = {}) {
    const {
      data: _,
      error: c
    } = await t.supabase.rpc("initiate_asset_owner_handoff", {
      p_asset_id: s,
      p_owner_email: o,
      p_owner_display_name: n,
      p_initiated_by_org_id: p
    });
    if (c) throw c;
    return _ || null;
  }, e.listPendingAssetOwnerHandoffs = async function () {
    const {
      data: s,
      error: o
    } = await t.supabase.rpc("list_pending_asset_owner_handoffs");
    if (o) throw o;
    return s || {
      handoffs: []
    };
  }, e.acceptAssetOwnerHandoff = async function ({
    assetRelationshipId: s
  } = {}) {
    const {
      data: o,
      error: n
    } = await t.supabase.rpc("accept_asset_owner_handoff", {
      p_asset_relationship_id: s
    });
    if (n) throw n;
    return o || null;
  }, e.deactivateKeeprSpacePlaybook = async function ({
    playbookId: s
  } = {}) {
    if (!s) throw new Error("Missing playbook id.");
    const {
      data: o,
      error: n
    } = await t.supabase.from("playbooks").select("\n      id,\n      name,\n      asset_id,\n      system_id,\n      asset_relationship_id,\n      organization_id,\n      owner_user_id,\n      status,\n      created_by_type,\n      source_playbook_id,\n      metadata,\n      steps:playbook_steps(\n        id,\n        position,\n        title,\n        step_type,\n        service_offering_id,\n        responsible_party,\n        due_date,\n        action_id,\n        status,\n        metadata\n      )\n    ").eq("id", s).single();
    if (n) throw n;
    const p = Array.isArray(o?.steps) ? o.steps : [];
    await y((p || []).map(t => t.action_id));
    const _ = await f({
      playbook: {
        id: o.id,
        name: o.name,
        asset_id: o.asset_id,
        system_id: o.system_id || void 0,
        asset_relationship_id: o.asset_relationship_id || void 0,
        organization_id: o.organization_id || void 0,
        owner_user_id: o.owner_user_id || void 0,
        status: "draft",
        created_by_type: o.created_by_type || "organization",
        source_playbook_id: o.source_playbook_id || void 0,
        metadata: Object.assign({}, o?.metadata || {}, {
          deactivated_at: new Date().toISOString(),
          deactivated_from_status: o?.status || null
        }),
        steps: p.map((t, s) => ({
          id: t.id,
          position: t.position || s + 1,
          title: t.title,
          step_type: t.step_type || "action",
          service_offering_id: t.service_offering_id || void 0,
          responsible_party: t.responsible_party || void 0,
          due_date: t.due_date || void 0,
          action_id: t.action_id || void 0,
          status: t.status || "planned",
          metadata: t.metadata || {}
        }))
      }
    });
    return _?.playbook || _ || null;
  }, e.deleteKeeprSpacePlaybook = async function ({
    playbookId: s
  } = {}) {
    if (!s) throw new Error("Missing playbook id.");
    const {
      data: o,
      error: n
    } = await t.supabase.from("playbook_steps").select("action_id").eq("playbook_id", s);
    if (n) throw n;
    await y((o || []).map(t => t.action_id));
    const {
      error: p
    } = await t.supabase.from("playbooks").delete().eq("id", s);
    if (p) throw p;
    return {
      ok: !0
    };
  }, e.searchKeeprSpaceOrganizations = async function (s = "", o = {}) {
    const {
      data: n,
      error: p
    } = await t.supabase.rpc("search_keeprspace_organizations", {
      p_query: s?.trim?.() || "",
      p_workspace_type: o?.workspaceType || null
    });
    if (p) throw p;
    return n || {
      organizations: []
    };
  }, e.upsertKeeprSpaceOrgRelationship = async function ({
    fromOrgId: s,
    toOrgId: o = null,
    toOrgName: n = null,
    relationshipType: p = "represented_brand",
    payload: _ = {}
  } = {}) {
    const {
      data: c,
      error: l
    } = await t.supabase.rpc("upsert_keeprspace_org_relationship", {
      p_from_org_id: s,
      p_to_org_id: o,
      p_to_org_name: n,
      p_relationship_type: p,
      p_payload: _ || {}
    });
    if (l) throw l;
    return c || null;
  };
  var t = r(d[0]),
    s = r(d[1]);
  function o(t) {
    return Array.isArray(t) ? t.filter(Boolean) : "string" == typeof t ? t.split(",").map(t => t.trim()).filter(Boolean) : [];
  }
  function n(t) {
    return Array.isArray(t) ? t.map(t => n(t)).filter(t => void 0 !== t) : t && "object" == typeof t ? Object.entries(t).reduce((t, [s, o]) => {
      const p = n(o);
      return void 0 !== p && (t[s] = p), t;
    }, {}) : void 0 === t ? void 0 : t;
  }
  function p(t, s = "Supabase request failed") {
    return [t?.message, t?.details, t?.hint, t?.code ? `code: ${t.code}` : null].filter(Boolean).join(" | ") || s;
  }
  function _(t) {
    const s = String(t?.message || t?.details || "").toLowerCase();
    return "PGRST202" === t?.code || s.includes("could not find the function");
  }
  function c(t = {}) {
    const s = t.metadata?.service_template || {},
      p = (_ = t.service_items || t.checklist_items || s.service_items || s.checklist_items, Array.isArray(_) ? _.map(t => "string" == typeof t ? {
        label: t.trim()
      } : t && "object" == typeof t ? Object.assign({}, t, {
        label: String(t.label || t.title || t.name || "").trim()
      }) : null).filter(t => t?.label) : "string" == typeof _ ? _.split(/\r?\n/).map(t => t.trim()).filter(Boolean).map(t => ({
        label: t
      })) : []);
    var _;
    const c = {
      template_kind: t.template_kind || t.metadata?.service_template?.template_kind || "service_action_template",
      asset_system_type: t.asset_system_type || t.metadata?.service_template?.asset_system_type || t.supported_asset_types?.[0] || null,
      brand_applicability: t.brand_applicability || t.metadata?.service_template?.brand_applicability || null,
      interval_trigger: t.interval_trigger || t.metadata?.service_template?.interval_trigger || null,
      service_items: p
    };
    return n({
      id: t.id || void 0,
      keepr_pro_id: t.keepr_pro_id || void 0,
      name: t.name || t.owner_facing_label || "",
      slug: t.slug || void 0,
      service_type: t.service_type || "",
      description: t.description || t.owner_facing_description || "",
      owner_facing_label: t.owner_facing_label || t.name || "",
      owner_facing_description: t.owner_facing_description || t.description || "",
      status: t.status || "active",
      visibility: t.visibility || "owner_portal",
      relationship_purposes: o(t.relationship_purposes),
      supported_asset_types: o(t.supported_asset_types),
      authority_state: t.authority_state || "org_managed",
      source_type: t.source_type || void 0,
      source_name: t.source_name || void 0,
      source_url: t.source_url || void 0,
      metadata: Object.assign({}, t.metadata || {}, {
        service_template: c,
        asset_system_type: c.asset_system_type,
        brand_applicability: c.brand_applicability,
        interval_trigger: c.interval_trigger,
        service_items: p
      })
    });
  }
  async function l({
    assetId: o,
    placementId: n,
    actorContext: p = {},
    addToShowcase: keeprAdd = false,
    showcaseConsent: keeprConsent = false
  } = {}) {
    if (!o) throw new Error("Missing asset id.");
    if (!n) throw new Error("Missing placement id.");
    const c = {
      p_asset_id: o,
      p_placement_id: n,
      p_actor_context: p || {}
    };
    if (keeprAdd) c.p_showcase_consent = keeprConsent === true;
    let {
      data: l,
      error: u
    } = await t.supabase.rpc(keeprAdd ? "set_asset_showcase_hero" : "set_asset_hero_placement", c);
    if (!keeprAdd && u && _(u)) ({
      data: l,
      error: u
    } = await t.supabase.rpc("set_asset_hero_placement", {
      p_asset_id: o,
      p_placement_id: n
    }));
    if (u) throw u;
    (0, s.invalidateAssetHeroCache)(o);
    return l || null;
  }
  async function u({
    assetId: o,
    actorContext: n = {}
  } = {}) {
    if (!o) throw new Error("Missing asset id.");
    let {
      data: p,
      error: c
    } = await t.supabase.rpc("clear_asset_hero_placement", {
      p_asset_id: o,
      p_actor_context: n || {}
    });
    if (c && _(c) && ({
      data: p,
      error: c
    } = await t.supabase.rpc("clear_asset_hero_placement", {
      p_asset_id: o
    })), c) throw c;
    return (0, s.invalidateAssetHeroCache)(o), p || null;
  }
  async function f({
    playbook: s
  } = {}) {
    const {
      data: o,
      error: n
    } = await t.supabase.rpc("upsert_keeprspace_playbook", {
      p_playbook: s || {}
    });
    if (n) throw n;
    return o || null;
  }
  async function y(s = []) {
    const o = Array.from(new Set(s.filter(Boolean)));
    if (!o.length) return;
    const {
      data: n,
      error: p
    } = await t.supabase.from("reminders").select("id,status").in("id", o);
    if (p) throw p;
    const _ = (n || []).filter(t => !["completed", "deleted", "archived"].includes(String(t.status || "open").toLowerCase())).map(t => t.id);
    if (!_.length) return;
    const c = new Date().toISOString(),
      {
        error: l
      } = await t.supabase.from("reminders").update({
        status: "archived",
        updated_at: c
      }).in("id", _);
    if (l) throw l;
  }
}, 1484, [407, 1485]);
