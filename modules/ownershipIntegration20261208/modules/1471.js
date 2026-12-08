__d(function (g, r, i, _a, m, _e, d) {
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
      return re;
    }
  });
  var t = r(d[0]),
    o = r(d[1]),
    s = e(r(d[2])),
    a = e(r(d[3])),
    n = e(r(d[4])),
    l = e(r(d[5])),
    c = r(d[6]),
    u = r(d[7]),
    f = e(u),
    h = (r(d[8]), e(r(d[9]))),
    b = e(r(d[10])),
    y = e(r(d[11])),
    p = e(r(d[12]));
  r(d[13]), r(d[14]);
  var x = e(r(d[15])),
    w = e(r(d[16])),
    j = e(r(d[17])),
    S = e(r(d[18])),
    v = e(r(d[19])),
    C = e(r(d[20])),
    R = e(r(d[21])),
    _ = e(r(d[22])),
    I = r(d[23]),
    k = r(d[24]),
    T = r(d[25]),
    B = r(d[26]),
    M = r(d[27]),
    z = r(d[28]),
    P = r(d[29]),
    A = r(d[30]),
    O = r(d[31]),
    W = r(d[32]),
    H = r(d[33]),
    E = e(H),
    D = e(r(d[34])),
    L = r(d[35]),
    F = r(d[36]),
    V = r(d[37]),
    K = e(r(d[38])),
    U = e(r(d[39])),
    N = r(d[40]),
    $ = r(d[41]),
    q = r(d[42]);
  function G(e) {
    return Array.isArray(e) ? [...e].sort((e, t) => {
      const o = "number" == typeof e.sort_rank ? e.sort_rank : null,
        s = "number" == typeof t.sort_rank ? t.sort_rank : null;
      if (null !== o || null !== s) {
        if (null === o) return 1;
        if (null === s) return -1;
        if (o !== s) return o - s;
      }
      const a = e.is_primary || e.primary || e.metadata?.primary ? 1 : 0,
        n = t.is_primary || t.primary || t.metadata?.primary ? 1 : 0;
      if (a !== n) return n - a;
      const l = e.created_at ? new Date(e.created_at).getTime() : 0,
        c = t.created_at ? new Date(t.created_at).getTime() : 0;
      return l !== c ? l - c : (e.name || "").localeCompare(t.name || "");
    }) : [];
  }
  function Y(e) {
    const t = e?.hero_image_url || e?.heroImageUrl || e?.thumbnail_url || e?.image_url || null;
    return t || null;
  }
  function J(e) {
    return "string" == typeof e && /\/storage\/v1\/(?:object|render\/image)\/sign\//.test(e);
  }
  function Q(e) {
    return "commercial" === String(e?.asset_mode || "").toLowerCase();
  }
  function X(e) {
    if (!Q(e)) return null;
    const t = String(e?.commercial_entity || "").trim();
    return t ? `Commercial \xb7 ${t}` : "Commercial";
  }
  async function Z(e) {
    const t = (e || []).map(e => e?.hero_placement_id).filter(Boolean),
      o = Array.from(new Set(t));
    if (!o.length) return {
      immediateMap: {},
      fallbackRows: [],
      stats: {
        requested: 0,
        returned: 0,
        thumbnailBacked: 0,
        signedFallback: 0
      }
    };
    const {
      data: s,
      error: a
    } = await M.supabase.rpc("get_dashboard_hero_attachments", {
      placement_ids: o
    });
    if (a) throw a;
    const n = [],
      l = [];
    for (const e of s || []) {
      const t = e?.placement_id,
        o = e;
      t && o && !o.deleted_at && (!o.thumb_320_url || J(o.thumb_320_url) ? (o.bucket && o.storage_path || o.url) && l.push(o) : n.push([t, o.thumb_320_url]));
    }
    return {
      immediateMap: Object.fromEntries(n),
      fallbackRows: l,
      stats: {
        requested: o.length,
        returned: (s || []).length,
        thumbnailBacked: n.length,
        signedFallback: l.length
      }
    };
  }
  async function ee(e) {
    const t = await (0, B.getAttachmentSignedUrls)(e.map(e => ({
        bucket: e.bucket,
        storage_path: e.thumb_320_path,
        forceRefresh: e.forceRefresh
      }))),
      o = await (0, B.getAttachmentSignedUrls)(e.map((e, o) => ({
        bucket: e.bucket,
        storage_path: t[o] ? null : e.storage_path,
        forceRefresh: e.forceRefresh
      })));
    return e.flatMap((e, s) => {
      const a = t[s] || o[s] || (J(e.url) ? null : e.url);
      return a ? [[e.placement_id, a]] : [];
    });
  }
  function te(e) {
    const t = new Set();
    try {
      const o = e?.getState?.();
      o?.routeNames?.length && o.routeNames.forEach(e => t.add(e));
    } catch {}
    try {
      const o = e?.getParent?.(),
        s = o?.getState?.();
      s?.routeNames?.length && s.routeNames.forEach(e => t.add(e));
    } catch {}
    return t;
  }
  function oe(e, t, o) {
    const s = te(e);
    for (const a of t) if (a && s.has(a)) return e.navigate(a, o), !0;
    for (const s of t) if (s) try {
      return e.navigate(s, o), !0;
    } catch {}
    return !1;
  }
  function re({
    navigation: e,
    route: S
  }) {
    const {
        width: A
      } = (0, R.default)(),
      D = A >= 900,
      {
        user: te,
        initializing: re
      } = (0, T.useAuth)(),
      {
        assets: keeprAllAssets = [],
        loading: fe,
        error: he,
        refetch: ge
      } = (0, k.useAssets)(),
      [keeprPortfolioView, keeprSetPortfolioView] = u.useState(() => r(3880).normalizePortfolioView(S?.params?.portfolioView)),
      keeprRouteSync = u.useEffect(() => {
        if (S?.params?.portfolioView) keeprSetPortfolioView(r(3880).normalizePortfolioView(S.params.portfolioView));
      }, [S?.params?.portfolioView]),
      keeprHandoffs = r(3882).default(),
      keeprRetained = r(3895).useRetainedOwnership(),
      [keeprReviewedRequest, keeprSetReviewedRequest] = u.useState(null),
      ue = u.useMemo(() => r(3880).portfolioAssets(keeprAllAssets, te?.id, keeprPortfolioView), [keeprAllAssets, te?.id, keeprPortfolioView]),
      me = (0, u.useMemo)(() => ue.filter(e => "home" === e?.type), [ue]),
      be = (0, u.useMemo)(() => ue.filter(e => "vehicle" === e?.type), [ue]),
      ye = (0, u.useMemo)(() => ue.filter(e => "boat" === e?.type), [ue]),
      pe = (0, u.useMemo)(() => ue.filter(e => "other" === e?.type), [ue]),
      xe = (0, u.useMemo)(() => G(me), [me]),
      we = (0, u.useMemo)(() => G(be), [be]),
      je = (0, u.useMemo)(() => G(ye), [ye]),
      Se = (0, u.useMemo)(() => G(pe), [pe]),
      [ve, Ce] = (0, u.useState)(!1),
      [Re, Ie] = (0, u.useState)(!1),
      [ke, Te] = (0, u.useState)([]),
      [Be, Me] = (0, u.useState)([]),
      [ze, Pe] = (0, u.useState)([]),
      [Ae, Oe] = (0, u.useState)([]),
      [We, He] = (0, u.useState)({}),
      [Ee, De] = (0, u.useState)(!1),
      [Le, Fe] = (0, u.useState)(0),
      Ve = (0, u.useMemo)(() => (0, F.createDashboardHeroRecovery)({
        loadMetadata: Z,
        signRows: ee,
        publish: ({
          uris: e,
          revision: t,
          resolving: o
        }) => {
          He(e), Fe(t), De(o);
        }
      }), [te?.id]);
    (0, u.useEffect)(() => (Ve.activate(), He({}), () => Ve.dispose()), [Ve]);
    const [Ke, Ue] = (0, u.useState)(null),
      [Ne, $e] = (0, u.useState)(!0),
      [qe, Ge] = (0, u.useState)(!1),
      [Ye, Je] = (0, u.useState)(0),
      [Qe, Xe] = (0, u.useState)(""),
      [Ze, et] = (0, u.useState)(null),
      [tt, ot] = (0, u.useState)(null),
      [rt, st] = (0, u.useState)(!0),
      [at, nt] = (0, u.useState)(!1),
      [it, lt] = (0, u.useState)(0),
      [dt, ct] = (0, u.useState)([]),
      [ut, ft] = (0, u.useState)(null),
      ht = (0, u.useMemo)(() => {
        const e = tt?.asset_count || 0,
          t = tt?.service_record_count || 0,
          o = tt?.service_records_30d || 0;
        return 0 === e ? "no_assets" : e > 0 && 0 === t ? "no_records" : t > 0 && 0 === o ? "stalled" : o > 0 ? "active" : "activation";
      }, [tt]),
      [gt, mt] = (0, u.useState)(!1),
      bt = (0, u.useMemo)(() => (0, H.buildKeeprProgressModel)({
        assetCount: tt?.asset_count,
        systemCount: tt?.system_count,
        recordCount: tt?.service_record_count,
        proofCount: tt?.attachment_count
      }), [tt]),
      [yt, pt] = (0, u.useState)(null),
      [xt, wt] = (0, u.useState)(!1),
      jt = (0, u.useCallback)(async () => {
        if (re) wt(!0);else {
          if (!te?.id) return wt(!1), void pt({
            status: "all_good"
          });
          try {
            wt(!0);
            const {
              data: e,
              error: t
            } = await M.supabase.from("event_inbox").select("asset_id, system_id, context").eq("status", "draft");
            if (t) throw t;
            if (!e || 0 === e.length) return void pt({
              status: "all_good"
            });
            const o = {},
              s = new Set(),
              a = new Set();
            for (const t of e) {
              const e = t?.context?.mode;
              e && (s.add(t.asset_id), a.add(t.system_id), o[e] || (o[e] = {
                assets: new Set(),
                systems: new Set()
              }), o[e].assets.add(t.asset_id), o[e].systems.add(t.system_id));
            }
            pt({
              status: "active",
              totalAssets: s.size,
              totalSystems: a.size,
              modes: o
            });
          } catch (e) {
            console.log("System mode summary error", e);
          } finally {
            wt(!1);
          }
        }
      }, [re, te?.id]),
      St = (0, u.useCallback)(() => {
        e.navigate("Notifications", {
          filter: "draft",
          source: "dashboard"
        });
      }, [e]),
      vt = (0, u.useCallback)(async () => {
        if (!re && te?.id) try {
          const e = await (0, $.listPendingAssetOwnerHandoffs)();
          ct(Array.isArray(e?.handoffs) ? e.handoffs : []);
        } catch (e) {
          console.log("Pending owner handoffs unavailable", e), ct([]);
        } else ct([]);
      }, [re, te?.id]),
      Ct = (0, u.useCallback)(() => {
        if (xt) return null;
        if (!yt) return null;
        if ("active" !== yt.status) return null;
        const e = Number(yt.totalSystems || 0);
        Number(yt.totalAssets || 0);
        return e ? (0, q.jsx)(se, {
          icon: "bandage-outline",
          title: `${e} system${1 === e ? "" : "s"} need attention`,
          subtitle: "Tap to review and complete.",
          onPress: St
        }) : null;
      }, [xt, yt]),
      [Rt, _t] = (0, u.useState)(!1),
      It = (0, u.useMemo)(() => [...xe, ...we, ...je, ...Se], [xe, we, je, Se]),
      kt = keeprAllAssets.length > 0,
      Tt = !re && !fe && !gt && (bt?.complete || !kt);
    (0, u.useEffect)(() => {
      ve || (Te(xe), Me(we), Pe(je), Oe(Se));
    }, [xe, we, je, Se, ve]);
    const Bt = ve ? ke : xe,
      Mt = ve ? Be : we,
      zt = ve ? ze : je,
      Pt = ve ? Ae : Se,
      At = (0, u.useMemo)(() => It.map(e => e?.hero_placement_id).filter(Boolean).sort().join("|"), [It]),
      Ot = (0, u.useRef)(null);
    Ot.current = (e = "initial") => re || !te?.id ? Promise.resolve() : Ve.refresh(It, e), (0, u.useEffect)(() => {
      fe || Ot.current("initial");
    }, [fe, At, Ve]), (0, t.useFocusEffect)((0, u.useCallback)(() => {
      const e = () => Ot.current("return");
      e();
      let t = h.default.currentState;
      const o = h.default.addEventListener("change", o => {
          "active" === o && "active" !== t && e(), t = o;
        }),
        s = () => {
          "visible" === document.visibilityState && e();
        };
      return "undefined" != typeof document && document.addEventListener("visibilitychange", s), () => {
        o.remove(), "undefined" != typeof document && document.removeEventListener("visibilitychange", s);
      };
    }, []));
    const Wt = (0, u.useCallback)(e => {
        const t = e?.hero_placement_id || null;
        return t && We?.[t] ? We[t] : e?.hero_thumb_url && !J(e.hero_thumb_url) ? e.hero_thumb_url : t ? null : Y(e);
      }, [We]),
      Ht = () => e.navigate(P.ROUTES.HOME),
      Et = () => e.navigate(P.ROUTES.GARAGE),
      Dt = () => e.navigate(P.ROUTES.BOATS),
      Lt = (0, u.useCallback)(async e => {
        try {
          if (!e) return void Ue(null);
          const {
            data: t,
            error: o
          } = await M.supabase.from("attachments").select("id, bucket, storage_path, url").eq("id", e).maybeSingle();
          if (o) throw o;
          if (t?.url) return void Ue(t.url);
          if (!t?.bucket || !t?.storage_path) return void Ue(null);
          const s = await (0, B.getSignedUrl)({
            bucket: t.bucket,
            path: t.storage_path,
            expiresIn: 604800
          });
          Ue(s || null);
        } catch (e) {
          console.log("Dashboard avatar signed URL error", e), Ue(null);
        }
      }, [Ue]),
      Ft = (0, u.useCallback)(async () => {
        if (Ze) try {
          const {
            count: e,
            error: t
          } = await M.supabase.from("inbox_items").select("id", {
            count: "exact",
            head: !0
          }).eq("to_user_id", Ze).eq("status", "pending");
          if (t) throw t;
          lt(e || 0);
        } catch {
          lt(0);
        } else lt(0);
      }, [Ze]);
    (0, t.useFocusEffect)((0, u.useCallback)(() => {
      Ft();
    }, [Ft]));
    const Vt = (0, u.useCallback)((e = !1) => {
        const t = e ? ce.avatarImgWide : ce.avatarImg;
        return "string" == typeof Ke && Ke.length > 0 ? (0, q.jsx)(p.default, {
          source: {
            uri: Ke
          },
          style: t,
          onError: () => {
            Ue(null), $e(!1);
          }
        }) : Ne ? (0, q.jsx)(_.default, {
          style: e ? ce.avatarResolvingWide : ce.avatarResolving
        }) : (0, q.jsx)(p.default, {
          source: z.DEFAULT_MEMBER_AVATAR,
          style: t
        });
      }, [Ne, Ke]),
      Kt = (0, u.useCallback)(async () => {
        if (re) return $e(!0), void st(!0);
        try {
          $e(!0);
          const e = te || null;
          if (!e?.id) return Xe(""), Ue(null), $e(!1), et(null), void ot(null);
          et(e.id);
          const {
            data: t,
            error: o
          } = await M.supabase.from("profiles").select("id, full_name, display_name, profile_photo_attachment_id").eq("id", e.id).maybeSingle();
          if (o) throw o;
          Xe(t?.display_name || t?.full_name || ""), t?.profile_photo_attachment_id ? await Lt(t.profile_photo_attachment_id) : Ue(null), $e(!1), st(!0), ot(null);
        } catch (e) {
          console.log("Dashboard identity/achievements load error", e), $e(!1);
        } finally {
          st(!1);
        }
      }, [re, Lt, te?.id]);
    (0, u.useEffect)(() => {
      Kt();
    }, [Kt]), (0, u.useEffect)(() => {
      jt();
    }, [jt]), (0, u.useEffect)(() => {
      vt();
    }, [vt]);
    const Ut = (0, u.useCallback)(async () => {
        try {
          await Promise.all([ge?.(), Kt?.(), jt?.(), vt?.(), keeprHandoffs.refetch(), keeprRetained.reload()]);
        } catch (e) {
          console.log("Dashboard refresh on focus failed", e);
        }
      }, [ge, Kt, jt, vt, keeprHandoffs.refetch, keeprRetained.reload]),
      Nt = (0, u.useCallback)(async e => {
        if (e?.asset_relationship_id) {
          ft(e.asset_relationship_id);
          try {
            await (0, $.acceptAssetOwnerHandoff)({
              assetRelationshipId: e.asset_relationship_id
            }), await Promise.all([ge?.(), vt(), Kt?.()]), y.default.alert("Boat added to your Keepr", `${e.asset_name || e.kac_id || "This boat"} is now in your ownership view.`);
          } catch (e) {
            y.default.alert("Could not accept handoff", e?.message || "Please try again.");
          } finally {
            ft(null);
          }
        }
      }, [Kt, vt, ge]),
      $t = (0, u.useCallback)(async () => {
        Je(e => e + 1), Ge(!0);
        try {
          (0, L.requestMediaRefresh)(), Ot.current("refresh"), await Ut();
        } finally {
          Ge(!1);
        }
      }, [Ut]),
      qt = f.default.useRef(!1),
      latestDashboardReload = f.default.useRef(Ut);
    latestDashboardReload.current = Ut;
    (0, t.useFocusEffect)(f.default.useCallback(() => {
      if (re || !te?.id) return;
      if (!qt.current) {
        qt.current = !0;
        return;
      }
      latestDashboardReload.current();
    }, [re, te?.id]));
    const Gt = (0, u.useCallback)(() => {
        oe(e, ["Profile", "ProfileScreen", "UserProfile", "AccountProfile"], {});
      }, [e]),
      Yt = (t, o) => {
        o?.id && ("home" !== t ? "vehicle" !== t ? "boat" !== t ? "other" === t && e.navigate("OtherAssetStory", {
          assetId: o.id,
          assetName: o.name
        }) : e.navigate("BoatStory", {
          boatId: o.id,
          boatName: o.name
        }) : e.navigate("VehicleStory", {
          vehicleId: o.id,
          vehicleName: o.name
        }) : e.navigate("HomeStory", {
          homeId: o.id,
          homeName: o.name
        }));
      },
      Jt = (0, u.useCallback)(t => e.navigate("AssetGroupDashboard", {
        assetType: t,
        portfolioView: keeprPortfolioView
      }), [e, keeprPortfolioView]),
      Qt = (0, u.useCallback)(() => {
        oe(e, ["AddHomeAsset", "AddHome", "CreateHome", "AddHomeScreen"], {}) || Ht();
      }, [e]),
      Xt = (0, u.useCallback)(() => {
        oe(e, ["AddVehicleAsset", "AddVehicle", "CreateVehicle", "AddVehicleScreen"], {}) || Et();
      }, [e]),
      Zt = (0, u.useCallback)(() => {
        oe(e, ["AddMarineAsset", "AddBoat", "CreateBoat", "AddBoatScreen"], {}) || Dt();
      }, [e]),
      eo = (0, u.useCallback)(() => {
        e.navigate("AddAsset", {
          assetType: "other"
        });
      }, [e]),
      to = (0, u.useCallback)(() => {
        _t(!0);
      }, [Qt, Xt, Zt]),
      oo = (0, u.useCallback)(() => {
        const e = bt?.nextStep;
        if ("asset" !== e) {
          if ("system" === e || "record" === e || "proof" === e) {
            const e = xe?.[0] || we?.[0] || je?.[0] || null;
            if (!e?.id) return void to();
            const t = xe.some(t => t.id === e.id) ? "home" : we.some(t => t.id === e.id) ? "vehicle" : "boat";
            return void Yt(t, e);
          }
          Gt();
        } else to();
      }, [bt, to, xe, we, je, Gt]),
      ro = (0, u.useCallback)((e, t, o) => {
        if (!ve) return;
        const s = e => {
          const s = t + o;
          if (s < 0 || s >= e.length) return e;
          const a = [...e],
            [n] = a.splice(t, 1);
          return a.splice(s, 0, n), a;
        };
        "home" === e ? Te(e => s(e)) : "vehicle" === e ? Me(e => s(e)) : "boat" === e ? Pe(e => s(e)) : "other" === e && Oe(e => s(e));
      }, [ve]),
      so = (0, u.useCallback)(() => {
        Te(xe), Me(we), Pe(je), Oe(Se), Ce(!0);
      }, [xe, we, je, Se]),
      ao = (0, u.useCallback)(() => {
        Ce(!1);
      }, []),
      no = (0, u.useCallback)(async () => {
        try {
          Ie(!0);
          const e = e => e.map((e, t) => ({
              id: e.id,
              sort_rank: t + 1
            })),
            t = [...e(ke), ...e(Be), ...e(ze), ...e(Ae)];
          if (!t.length) return;
          for (const e of t) {
            const {
              error: t
            } = await M.supabase.from("assets").update({
              sort_rank: e.sort_rank
            }).eq("id", e.id);
            if (t) throw t;
          }
          await ge?.();
        } catch (e) {
          console.log("Save asset order error", e), y.default.alert("Couldn't save order", "Please try again.");
        } finally {
          Ie(!1), Ce(!1);
        }
      }, [ke, Be, ze, Ae, ge]),
      io = (0, u.useMemo)(() => {
        const e = [];
        e.push({
          id: "add-asset",
          kind: "add",
          label: "Add"
        });
        const t = (t, o) => {
          e.push({
            id: `${o}-${t.id}`,
            kind: "asset",
            type: o,
            asset: t,
            label: (t?.name || o).slice(0, 12)
          });
        };
        return xe.forEach(e => t(e, "home")), we.forEach(e => t(e, "vehicle")), je.forEach(e => t(e, "boat")), Se.forEach(e => t(e, "other")), e;
      }, [xe, we, je, Se, ve]),
      lo = Pt.slice(0, 20),
      co = Bt.slice(0, 20),
      uo = Mt.slice(0, 20),
      fo = zt.slice(0, 20),
      ho = (0, u.useCallback)(e => {
        const t = e?.owner_id || e?.ownerId || null;
        return {
          isOwner: !!Ze && !!t && t === Ze,
          isShared: !!Ze && !!t && t !== Ze
        };
      }, [Ze]),
      go = [ce.scroll, {
        maxWidth: 1200,
        alignSelf: "center",
        width: "100%"
      }],
      mo = () => {
        (0, V.track)("keepr_effect_opened", {
          source: "dashboard"
        }), e.navigate("KeeprEffect");
      };
    return (0, q.jsxs)(I.SafeAreaView, {
      style: O.layoutStyles.screen,
      children: [(0, q.jsx)(U.default, {
        visible: at,
        onClose: () => nt(!1),
        navigation: e,
        actionsCount: it,
        messagesCount: 0
      }), (0, q.jsxs)(_.default, {
        style: ce.root,
        children: [(0, q.jsx)(ae, {}), (0, q.jsxs)(_.default, {
          style: {
            flex: 1
          },
          children: [(0, q.jsxs)(j.default, {
            contentContainerStyle: go,
            showsVerticalScrollIndicator: !1,
            refreshControl: (0, q.jsx)(w.default, {
              refreshing: qe,
              onRefresh: $t
            }),
            children: [(0, q.jsx)(l.default, {}), (0, q.jsx)(a.default, {}), (0, q.jsx)(n.default, {}), f.default.createElement(r(3872).PreparedBoatArrival, {
              handoffs: dt,
              navigation: e,
              onRefresh: () => {
                ct([]);
                return ge?.();
              }
            }), (0, q.jsx)(_.default, {
              style: ce.headerWrap,
              children: D ? (0, q.jsxs)(_.default, {
                style: ce.headerWebRow,
                children: [(0, q.jsxs)(_.default, {
                  style: ce.headerLeft,
                  children: [(0, q.jsxs)(_.default, {
                    style: ce.headerTopRow,
                    children: [(0, q.jsx)(C.default, {
                      style: D ? ce.avatarBtnWide : ce.avatarBtn,
                      onPress: Gt,
                      activeOpacity: .85,
                      accessibilityRole: "button",
                      accessibilityLabel: "Open profile",
                      children: Vt(D)
                    }), (0, q.jsxs)(_.default, {
                      style: ce.headerTextBlock,
                      children: [(0, q.jsx)(v.default, {
                        style: ce.title,
                        children: "My Keepr\u2122 Home Dashboard"
                      }), (0, q.jsx)(v.default, {
                        style: ce.subtitle,
                        children: "The living story of what you own...and share."
                      })]
                    }), (0, q.jsx)(C.default, {
                      accessibilityRole: "button",
                      accessibilityLabel: "Search Keepr",
                      onPress: () => {
                        o.navigationRef.isReady() && o.navigationRef.dispatch(Object.assign({}, t.StackActions.push('GlobalSearch'), {
                          target: o.navigationRef.getRootState().key
                        }));
                      },
                      style: ce.mobileMenuButton,
                      children: (0, q.jsx)(c.Ionicons, {
                        name: "search-outline",
                        size: 24,
                        color: W.colors.textPrimary
                      })
                    })]
                  }), (0, q.jsxs)(j.default, {
                    horizontal: !0,
                    showsHorizontalScrollIndicator: !1,
                    contentContainerStyle: ce.worldChipsRow,
                    children: [(0, q.jsx)(ne, {
                      icon: "home-outline",
                      label: "Home",
                      count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'home').length,
                      onPress: Ht
                    }), (0, q.jsx)(ne, {
                      icon: "car-outline",
                      label: "Garage",
                      count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'vehicle').length,
                      onPress: Et
                    }), (0, q.jsx)(ne, {
                      icon: "boat-outline",
                      label: "Water",
                      count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'boat').length,
                      onPress: Dt
                    }), (0, q.jsx)(ne, {
                      icon: "share-social-outline",
                      label: "Share Keepr",
                      count: "",
                      onPress: mo
                    })]
                  }), !1, !1, Tt ? (0, q.jsx)(_.default, {
                    style: {
                      marginTop: W.spacing.md,
                      maxWidth: 640
                    },
                    children: (0, q.jsx)(E.default, {
                      progress: bt,
                      loading: rt,
                      onPress: oo,
                      onRestartGuidedSetup: async () => {
                        try {
                          const {
                            data: {
                              user: t
                            }
                          } = await M.supabase.auth.getUser();
                          if (!t) return;
                          await M.supabase.from("profiles").update({
                            onboarding_completed: !1
                          }).eq("id", t.id), e.replace("KaiWelcome");
                        } catch (e) {
                          console.log("Restart onboarding failed", e);
                        }
                      },
                      onDismiss: bt?.complete ? () => mt(!0) : null
                    })
                  }) : null]
                }), (0, q.jsx)(_.default, {
                  style: ce.headerRight,
                  children: (0, q.jsx)(_.default, {
                    style: ce.headerRightCol,
                    children: Ct()
                  })
                })]
              }) : (0, q.jsxs)(_.default, {
                children: [(0, q.jsxs)(_.default, {
                  style: ce.headerMobileTop,
                  children: [(0, q.jsx)(C.default, {
                    style: ce.mobileMenuButton,
                    onPress: () => nt(!0),
                    activeOpacity: .86,
                    accessibilityRole: "button",
                    accessibilityLabel: "Open navigation",
                    children: (0, q.jsx)(c.Ionicons, {
                      name: "menu-outline",
                      size: 24,
                      color: W.colors.textPrimary
                    })
                  }), (0, q.jsx)(C.default, {
                    style: D ? ce.avatarBtnWide : ce.avatarBtn,
                    onPress: Gt,
                    activeOpacity: .85,
                    accessibilityRole: "button",
                    accessibilityLabel: "Open profile",
                    children: Vt(D)
                  }), (0, q.jsx)(C.default, {
                    accessibilityRole: "button",
                    accessibilityLabel: "Search Keepr",
                    onPress: () => {
                      o.navigationRef.isReady() && o.navigationRef.dispatch(Object.assign({}, t.StackActions.push('GlobalSearch'), {
                        target: o.navigationRef.getRootState().key
                      }));
                    },
                    style: ce.mobileMenuButton,
                    children: (0, q.jsx)(c.Ionicons, {
                      name: "search-outline",
                      size: 24,
                      color: W.colors.textPrimary
                    })
                  })]
                }), (0, q.jsx)(v.default, {
                  style: ce.title,
                  children: "My Keepr\u2122 Home Dashboard"
                }), (0, q.jsx)(v.default, {
                  style: ce.subtitle,
                  children: "The living story of what you own....and share."
                }), (0, q.jsxs)(j.default, {
                  horizontal: !0,
                  showsHorizontalScrollIndicator: !1,
                  contentContainerStyle: ce.worldChipsRow,
                  children: [(0, q.jsx)(ne, {
                    icon: "home-outline",
                    label: "Home",
                    count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'home').length,
                    onPress: Ht
                  }), (0, q.jsx)(ne, {
                    icon: "car-outline",
                    label: "Garage",
                    count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'vehicle').length,
                    onPress: Et
                  }), (0, q.jsx)(ne, {
                    icon: "boat-outline",
                    label: "Water",
                    count: !keeprAllAssets.length && (fe || he) ? "" : r(3880).portfolioAssets(keeprAllAssets, te?.id, 'active').filter(asset => asset.type === 'boat').length,
                    onPress: Dt
                  }), (0, q.jsx)(ne, {
                    icon: "share-social-outline",
                    label: "Share Keepr",
                    count: "",
                    onPress: mo
                  })]
                }), Tt && !fe && !he ? (0, q.jsx)(_.default, {
                  style: {
                    marginTop: W.spacing.md
                  },
                  children: (0, q.jsx)(E.default, {
                    progress: bt,
                    loading: rt,
                    onPress: oo,
                    onDismiss: bt?.complete ? () => mt(!0) : null
                  })
                }) : null, !1, !1, Ct(), "activation" === ht && (0, q.jsx)(se, {
                  icon: "add-circle-outline",
                  title: "Start your Keepr",
                  subtitle: "Add your first asset and begin building your ownership story.",
                  onPress: to,
                  subtle: !0
                }), "stalled" === ht && (0, q.jsx)(se, {
                  icon: "time-outline",
                  title: "Keep your story current",
                  subtitle: "Nothing added in the last 30 days.",
                  onPress: () => {
                    (e.getParent?.() || e).navigate(P.ROUTES.CREATE_EVENT || "CreateEvent", {
                      afterSave: "Notifications"
                    });
                  },
                  subtle: !0
                })]
              })
            }), he && ue.length ? (0, q.jsxs)(_.default, {
              style: ce.warnCard,
              children: [(0, q.jsx)(c.Ionicons, {
                name: "warning-outline",
                size: 18,
                color: W.colors.textMuted
              }), (0, q.jsx)(v.default, {
                style: ce.warnText,
                children: "Some items didn\u2019t load. Pull to refresh or try again."
              })]
            }) : null, (0, q.jsx)(s.default, {
              navigation: e,
              refreshKey: Ye,
              initialTab: S?.params?.ownerHubAttentionTab
            }), (0, q.jsxs)(_.default, {
              style: ce.section,
              children: [(0, q.jsxs)(_.default, {
                style: ce.sectionHeaderRow,
                children: [(0, q.jsx)(v.default, {
                  style: ce.cardTitle,
                  children: "Your Assets: Keepr\u2122 enabled!"
                }), (0, q.jsxs)(_.default, {
                  style: ce.sectionHeaderRight,
                  children: [!ve && Ee ? (0, q.jsxs)(_.default, {
                    style: ce.syncRow,
                    children: [(0, q.jsx)(b.default, {
                      size: "small",
                      color: W.colors.textMuted
                    }), (0, q.jsx)(v.default, {
                      style: ce.syncText,
                      children: "Syncing"
                    })]
                  }) : null, (0, q.jsxs)(C.default, {
                    style: ce.refreshBtn,
                    onPress: $t,
                    disabled: qe,
                    activeOpacity: .9,
                    accessibilityRole: "button",
                    accessibilityLabel: "Refresh dashboard",
                    children: [qe ? (0, q.jsx)(b.default, {
                      size: "small",
                      color: W.colors.textMuted
                    }) : (0, q.jsx)(c.Ionicons, {
                      name: "refresh-outline",
                      size: 16,
                      color: W.colors.textMuted
                    }), (0, q.jsx)(v.default, {
                      style: ce.refreshBtnText,
                      children: "Refresh"
                    })]
                  }), (0, q.jsxs)(C.default, {
                    style: ce.iconBtn,
                    onPress: () => {
                      const t = e.getParent?.();
                      (0, N.navigateToInbox)(t || e, (0, N.getLastInboxMode)());
                    },
                    activeOpacity: .9,
                    accessibilityRole: "button",
                    accessibilityLabel: "Notifications",
                    children: [(0, q.jsx)(c.Ionicons, {
                      name: "notifications-outline",
                      size: 26,
                      color: W.colors.textPrimary
                    }), (0, q.jsx)(_.default, {
                      style: ce.dot
                    })]
                  }), ve ? (0, q.jsxs)(_.default, {
                    style: ce.reorderActionsRow,
                    children: [Re && (0, q.jsx)(b.default, {
                      size: "small",
                      color: W.colors.textMuted,
                      style: {
                        marginRight: 6
                      }
                    }), (0, q.jsx)(C.default, {
                      style: [ce.reorderBtn, ce.reorderBtnPrimary],
                      onPress: no,
                      disabled: Re,
                      activeOpacity: .9,
                      children: (0, q.jsx)(v.default, {
                        style: ce.reorderBtnPrimaryText,
                        children: "Save order"
                      })
                    }), (0, q.jsx)(C.default, {
                      style: [ce.reorderBtn, ce.reorderBtnSecondary],
                      onPress: ao,
                      disabled: Re,
                      activeOpacity: .9,
                      children: (0, q.jsx)(v.default, {
                        style: ce.reorderBtnSecondaryText,
                        children: "Cancel"
                      })
                    })]
                  }) : (0, q.jsxs)(C.default, {
                    style: ce.reorderToggle,
                    disabled: keeprPortfolioView !== 'active',
                    onPress: so,
                    activeOpacity: .9,
                    children: [(0, q.jsx)(c.Ionicons, {
                      name: "reorder-three-outline",
                      size: 16,
                      color: W.colors.textMuted
                    }), (0, q.jsx)(v.default, {
                      style: ce.reorderToggleText,
                      children: "Reorder"
                    })]
                  })]
                })]
              }), q.jsxs(q.Fragment, {
                children: [q.jsx(r(3879).default, {
                  value: keeprPortfolioView,
                  onChange: keeprSetPortfolioView,
                  disabled: ve,
                  counts: r(3894).withRetainedPortfolioCounts(r(3880).portfolioCounts(keeprAllAssets, te?.id), keeprAllAssets, te?.id, keeprRetained.rows),
                  incomingHandoffCount: dt.length + keeprHandoffs.requests.filter(x => x.to_user_id === te?.id && x.from_user_id !== te?.id).length
                }), keeprPortfolioView === 'archived' && q.jsx(r(3895).default, {
                  library: keeprRetained,
                  ownedAssetIds: keeprAllAssets.filter(asset => asset.owner_id === te?.id && !asset.deleted_at).map(asset => asset.id),
                  onOpenChapter: chapter => e.navigate(chapter.identity?.type === "vehicle" ? "VehicleStory" : chapter.identity?.type === "other" ? "OtherAssetStory" : "BoatStory", {
                    assetId: chapter.asset_id,
                    boatId: chapter.asset_id,
                    vehicleId: chapter.asset_id,
                    retainedChapterId: chapter.id
                  })
                })]
              }), keeprPortfolioView === 'handoffs' ? q.jsxs(q.Fragment, {
                children: [q.jsx(r(3881).default, {
                  requests: keeprHandoffs.requests,
                  userId: te?.id,
                  error: keeprHandoffs.error,
                  loading: keeprHandoffs.loading,
                  emptyText: dt.length ? '' : 'No pending handoffs.',
                  onOpen: request => request.payload?.reviewed_owner_handoff === 1 ? keeprSetReviewedRequest(request) : N.navigateToInbox(e.getParent?.() || e, N.INBOX_MODES.ACTIONS)
                }), q.jsx(r(3895).OwnershipUpdates, {
                  refreshKey: keeprHandoffs.requests
                }), keeprReviewedRequest && q.jsx(r(3896).default, {
                  request: keeprReviewedRequest,
                  onClose: () => keeprSetReviewedRequest(null),
                  onChanged: async () => {
                    await keeprHandoffs.refetch();
                    await keeprRetained.reload();
                  },
                  onAccepted: async () => {
                    await ge?.();
                    await keeprHandoffs.refetch();
                    await keeprRetained.reload();
                    keeprSetPortfolioView('active');
                  }
                })]
              }) : (0, q.jsx)(j.default, {
                horizontal: !0,
                showsHorizontalScrollIndicator: !1,
                contentContainerStyle: ce.circlesRow,
                children: io.map(e => {
                  if ("add" === e.kind) return (0, q.jsxs)(x.default, {
                    style: ce.circleItem,
                    onPress: to,
                    children: [(0, q.jsx)(_.default, {
                      style: [ce.circle, ce.circleAdd],
                      children: (0, q.jsx)(c.Ionicons, {
                        name: "add",
                        size: 20,
                        color: "#fff"
                      })
                    }), (0, q.jsx)(v.default, {
                      style: ce.circleLabel,
                      numberOfLines: 1,
                      children: "Add Asset"
                    })]
                  }, e.id);
                  const t = Wt(e.asset),
                    o = "home" === e.type ? "home" : "vehicle" === e.type ? "car" : "boat" === e.type ? "boat" : "cube",
                    s = Q(e.asset),
                    {
                      isOwner: a,
                      isShared: n
                    } = ho(e.asset);
                  return (0, q.jsxs)(C.default, {
                    style: ce.circleItem,
                    activeOpacity: .9,
                    onPress: () => Yt(e.type, e.asset),
                    children: [(0, q.jsxs)(_.default, {
                      style: ce.circleWrapper,
                      children: [(0, q.jsx)(_.default, {
                        style: ce.circle,
                        children: "string" == typeof t && t.length > 0 ? (0, q.jsx)(le, {
                          recoveryVersion: Le,
                          onImageError: Ve.markFailed,
                          uri: t,
                          style: ce.circleImg,
                          icon: ("vehicle" === e.type ? "car" : "home" === e.type ? "home" : "boat" === e.type ? "boat" : "cube") + "-outline"
                        }) : (0, q.jsx)(_.default, {
                          style: ce.circleStub,
                          children: (0, q.jsx)(c.Ionicons, {
                            name: "home" === e.type ? "home-outline" : "vehicle" === e.type ? "car-outline" : "boat" === e.type ? "boat-outline" : "cube-outline",
                            size: 48,
                            color: "#fff"
                          })
                        })
                      }), (0, q.jsx)(_.default, {
                        style: ce.circleBadge,
                        children: (0, q.jsx)(c.Ionicons, {
                          name: o,
                          size: 18,
                          color: "#fff"
                        })
                      }), n ? (0, q.jsx)(_.default, {
                        style: ce.circleShareBadge,
                        pointerEvents: "none",
                        children: (0, q.jsx)(c.Ionicons, {
                          name: "share-social-outline",
                          size: 16,
                          color: "#0f172a"
                        })
                      }) : null, a ? (0, q.jsx)(_.default, {
                        style: ce.circleOwnerBadge,
                        pointerEvents: "none",
                        children: (0, q.jsx)(c.Ionicons, {
                          name: "ribbon-outline",
                          size: 16,
                          color: "#0f172a"
                        })
                      }) : null, s ? (0, q.jsx)(_.default, {
                        style: ce.circleModeBadge,
                        pointerEvents: "none",
                        children: (0, q.jsx)(c.Ionicons, {
                          name: "briefcase-outline",
                          size: 18,
                          color: "rgba(15,23,42,0.78)"
                        })
                      }) : null]
                    }), (0, q.jsx)(v.default, {
                      style: ce.circleLabel,
                      numberOfLines: 1,
                      children: e.label
                    })]
                  }, e.id);
                })
              }), (0, q.jsx)(v.default, {
                style: ce.circlesHint,
                children: keeprPortfolioView === 'active' ? "Tip: add a hero photo in Showcase — it becomes your asset thumbnail everywhere." : keeprPortfolioView === 'archived' ? 'Archived assets open in their existing Keepr Story.' : keeprPortfolioView === 'collaborations' ? 'Assets shared with you through a Team or stewardship.' : 'Incoming and outgoing requests use your existing Inbox. Prepared invitations appear above.'
              })]
            }), keeprPortfolioView === 'handoffs' ? null : fe ? (0, q.jsx)(_.default, {
              accessibilityRole: "status",
              style: ce.emptyCard,
              children: (0, q.jsx)(v.default, {
                style: ce.loadingText,
                children: "Loading your assets\u2026"
              })
            }) : he && !ue.length ? (0, q.jsxs)(_.default, {
              accessibilityRole: "alert",
              style: ce.emptyCard,
              children: [(0, q.jsx)(v.default, {
                style: ce.warnText,
                children: "Couldn't load your assets."
              }), (0, q.jsx)(C.default, {
                accessibilityRole: "button",
                onPress: () => ge(),
                style: ce.refreshBtn,
                children: (0, q.jsx)(v.default, {
                  style: ce.refreshBtnText,
                  children: "Retry loading assets"
                })
              })]
            }) : (0, q.jsxs)(q.Fragment, {
              children: [(0, q.jsx)(v.default, {
                style: ce.cardTitle,
                children: "Homes"
              }), (0, q.jsx)(ie, {
                label: "Properties",
                hint: "Homes and Rental Properties",
                icon: "home-outline",
                onViewAll: () => Jt("home"),
                items: co,
                emptyText: keeprPortfolioView === 'active' ? "Add your home to start tracking Home Systems, Repair and Improvements." : 'No assets in ' + keeprPortfolioView + '.',
                renderItem: (e, t) => (() => {
                  const {
                    isOwner: o,
                    isShared: s
                  } = ho(e);
                  return (0, q.jsx)(de, {
                    imageRecoveryVersion: Le,
                    onImageError: Ve.markFailed,
                    title: e?.name || "Home",
                    subtitle: e?.location || "Open story",
                    modeLine: X(e),
                    icon: "home-outline",
                    image: Wt(e),
                    isOwner: o,
                    isShared: s,
                    onPress: () => Yt("home", e),
                    reorderMode: ve,
                    onMoveUp: ve && t > 0 ? () => ro("home", t, -1) : null,
                    onMoveDown: ve && t < co.length - 1 ? () => ro("home", t, 1) : null
                  }, e.id);
                })()
              }), (0, q.jsx)(v.default, {
                style: ce.cardTitle,
                children: "Vehicles"
              }), (0, q.jsx)(ie, {
                label: "In the Garage",
                hint: "Vehicles, Motorcycles, RV's, Golf Cart, Mower...",
                icon: "car-outline",
                onViewAll: () => Jt("vehicle"),
                items: uo,
                emptyText: keeprPortfolioView === 'active' ? "Add a vehicle to log service, warranties, upgrades, and proof." : 'No assets in ' + keeprPortfolioView + '.',
                renderItem: (e, t) => (() => {
                  const {
                    isOwner: o,
                    isShared: s
                  } = ho(e);
                  return (0, q.jsx)(de, {
                    imageRecoveryVersion: Le,
                    onImageError: Ve.markFailed,
                    title: e?.name || "Vehicle",
                    subtitle: e?.make || e?.model ? `${e?.year ? e.year + " " : ""}${e?.make || ""} ${e?.model || ""}`.trim() : "Open story",
                    modeLine: X(e),
                    icon: "car-outline",
                    image: Wt(e),
                    isOwner: o,
                    isShared: s,
                    onPress: () => Yt("vehicle", e),
                    reorderMode: ve,
                    onMoveUp: ve && t > 0 ? () => ro("vehicle", t, -1) : null,
                    onMoveDown: ve && t < uo.length - 1 ? () => ro("vehicle", t, 1) : null
                  }, e.id);
                })()
              }), (0, q.jsx)(v.default, {
                style: ce.cardTitle,
                children: "Boats"
              }), (0, q.jsx)(ie, {
                label: "On the Water",
                hint: "Boats and Water Craft",
                icon: "boat-outline",
                color: W.colors.accentBlue,
                onViewAll: () => Jt("boat"),
                items: fo,
                emptyText: keeprPortfolioView === 'active' ? "Add your boat to capture the story and maintain its value." : 'No assets in ' + keeprPortfolioView + '.',
                renderItem: (e, t) => (() => {
                  const {
                    isOwner: o,
                    isShared: s
                  } = ho(e);
                  return (0, q.jsx)(de, {
                    imageRecoveryVersion: Le,
                    onImageError: Ve.markFailed,
                    title: e?.name || "Boat",
                    subtitle: e?.make || e?.model ? `${e?.year ? e.year + " " : ""}${e?.make || ""} ${e?.model || ""}`.trim() : "Open story",
                    modeLine: X(e),
                    icon: "boat-outline",
                    image: Wt(e),
                    isOwner: o,
                    isShared: s,
                    onPress: () => Yt("boat", e),
                    reorderMode: ve,
                    onMoveUp: ve && t > 0 ? () => ro("boat", t, -1) : null,
                    onMoveDown: ve && t < fo.length - 1 ? () => ro("boat", t, 1) : null
                  }, e.id);
                })()
              }), (0, q.jsx)(v.default, {
                style: ce.cardTitle,
                children: "Other Assets"
              }), (0, q.jsx)(ie, {
                label: "Personal Property",
                hint: "Instruments, collectibles, gear, tools, cameras, and more",
                icon: "cube-outline",
                onViewAll: () => Jt("other"),
                items: lo,
                emptyText: keeprPortfolioView === 'active' ? "Add the things you care about: instruments, gear, collectibles, tools, and personal property." : 'No assets in ' + keeprPortfolioView + '.',
                renderItem: (e, t) => {
                  const {
                    isOwner: o,
                    isShared: s
                  } = ho(e);
                  return (0, q.jsx)(de, {
                    imageRecoveryVersion: Le,
                    onImageError: Ve.markFailed,
                    title: e?.name || "Asset",
                    subtitle: e?.asset_subtype || e?.make || e?.model || "Open story",
                    modeLine: X(e),
                    icon: "cube-outline",
                    image: Wt(e),
                    isOwner: o,
                    isShared: s,
                    onPress: () => Yt("other", e),
                    reorderMode: ve,
                    onMoveUp: ve && t > 0 ? () => ro("other", t, -1) : null,
                    onMoveDown: ve && t < lo.length - 1 ? () => ro("other", t, 1) : null
                  }, e.id);
                }
              })]
            }), (0, q.jsxs)(_.default, {
              style: ce.section,
              children: [(0, q.jsx)(v.default, {
                style: ce.cardTitle,
                children: "KeeprPros"
              }), (0, q.jsx)(v.default, {
                style: ce.cardSub,
                children: "People you trust"
              }), (0, q.jsx)(v.default, {
                style: ce.cardSub,
                children: " "
              }), (0, q.jsxs)(C.default, {
                style: ce.glassCard,
                onPress: () => e.navigate(P.ROUTES.KEEPR_PROS),
                activeOpacity: .92,
                children: [(0, q.jsx)(c.Ionicons, {
                  name: "construct",
                  size: 50,
                  color: W.colors.accentBlue
                }), (0, q.jsx)(_.default, {
                  style: {
                    flex: 1,
                    marginLeft: W.spacing.sm
                  },
                  children: (0, q.jsx)(v.default, {
                    style: ce.cardSub,
                    children: "Mechanics, marinas, pool techs \u2014 that help you care for your assets."
                  })
                }), (0, q.jsx)(c.Ionicons, {
                  name: "chevron-forward",
                  size: 18,
                  color: W.colors.textMuted
                })]
              })]
            }), (0, q.jsx)(_.default, {
              style: {
                height: 90
              }
            })]
          }), (0, q.jsx)(K.default, {
            visible: Rt,
            onClose: () => _t(!1),
            title: "Add an asset",
            onSelectHome: () => {
              _t(!1), Qt();
            },
            onSelectVehicle: () => {
              _t(!1), Xt();
            },
            onSelectBoat: () => {
              _t(!1), Zt();
            },
            onSelectOther: () => {
              _t(!1), eo();
            }
          })]
        })]
      })]
    });
  }
  function se({
    icon: e,
    title: t,
    subtitle: o,
    onPress: s
  }) {
    return (0, q.jsxs)(C.default, {
      style: ce.modeWidget,
      onPress: s,
      activeOpacity: .9,
      children: [(0, q.jsx)(c.Ionicons, {
        name: e,
        size: 22,
        color: W.colors.brandBlue
      }), (0, q.jsxs)(_.default, {
        style: {
          marginLeft: 10,
          flex: 1
        },
        children: [(0, q.jsx)(v.default, {
          style: ce.modeTitle,
          children: t
        }), (0, q.jsx)(v.default, {
          style: ce.modeSubtitle,
          children: o
        })]
      }), (0, q.jsx)(c.Ionicons, {
        name: "chevron-forward",
        size: 16,
        color: W.colors.textMuted
      })]
    });
  }
  function ae() {
    return (0, q.jsxs)(_.default, {
      pointerEvents: "none",
      style: ce.bgWrap,
      children: [(0, q.jsx)(_.default, {
        style: ce.bgMidFade
      }), (0, q.jsx)(_.default, {
        style: ce.bgBottomFade
      })]
    });
  }
  function ne({
    icon: e,
    label: t,
    count: o,
    onPress: s
  }) {
    return (0, q.jsxs)(C.default, {
      style: ce.worldChip,
      onPress: s,
      activeOpacity: .9,
      children: [(0, q.jsx)(c.Ionicons, {
        name: e,
        size: 14,
        color: W.colors.textSecondary
      }), (0, q.jsxs)(v.default, {
        style: ce.worldChipText,
        children: [(0, q.jsx)(v.default, {
          style: ce.worldChipNum,
          children: o
        }), " ", t]
      }), (0, q.jsx)(c.Ionicons, {
        name: "chevron-forward",
        size: 12,
        color: W.colors.textMuted
      })]
    });
  }
  function ie({
    label: e,
    hint: t,
    icon: o,
    onViewAll: s,
    items: a,
    emptyText: n,
    renderItem: l
  }) {
    const u = (a?.length || 0) > 0;
    return (0, q.jsxs)(_.default, {
      style: ce.section,
      children: [(0, q.jsxs)(_.default, {
        style: ce.sectionHeaderRow,
        children: [(0, q.jsxs)(_.default, {
          style: {
            flexDirection: "row",
            alignItems: "center"
          },
          children: [(0, q.jsx)(c.Ionicons, {
            name: o,
            size: 24,
            color: W.colors.textSecondary
          }), (0, q.jsxs)(_.default, {
            style: {
              marginLeft: W.spacing.xs
            },
            children: [(0, q.jsx)(v.default, {
              style: ce.sectionLabel,
              children: e
            }), (0, q.jsx)(v.default, {
              style: ce.sectionHint,
              children: t
            })]
          })]
        }), (0, q.jsxs)(C.default, {
          onPress: s,
          style: ce.viewAllBtn,
          activeOpacity: .9,
          children: [(0, q.jsx)(v.default, {
            style: ce.viewAllText,
            children: "View all"
          }), (0, q.jsx)(c.Ionicons, {
            name: "chevron-forward",
            size: 14,
            color: W.colors.textMuted
          })]
        })]
      }), u ? (0, q.jsx)(_.default, {
        style: {
          marginTop: W.spacing.xs
        },
        children: a.map((e, t) => l(e, t))
      }) : (0, q.jsx)(_.default, {
        style: ce.emptyCard,
        children: (0, q.jsx)(v.default, {
          style: ce.emptyText,
          children: n
        })
      })]
    });
  }
  function le({
    uri: e,
    style: t,
    icon: o
  }) {
    return (0, q.jsx)(D.default, {
      source: {
        uri: e
      },
      style: t,
      fallback: (0, q.jsx)(_.default, {
        style: [S.default.absoluteFillObject, {
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#e8edf3"
        }],
        children: (0, q.jsx)(c.Ionicons, {
          name: o,
          size: 24,
          color: "#64748b"
        })
      }),
      resizeMode: "contain"
    });
  }
  function de({
    imageRecoveryVersion: e,
    onImageError: t,
    title: o,
    subtitle: s,
    modeLine: a,
    icon: n,
    image: l,
    isOwner: u,
    isShared: f,
    onPress: h,
    reorderMode: b,
    onMoveUp: y,
    onMoveDown: p
  }) {
    return (0, q.jsxs)(C.default, {
      style: ce.assetRowCard,
      onPress: b ? void 0 : h,
      activeOpacity: b ? 1 : .92,
      children: [(0, q.jsx)(_.default, {
        style: ce.assetThumb,
        children: "string" == typeof l && l.length > 0 ? (0, q.jsx)(le, {
          recoveryVersion: e,
          onImageError: t,
          uri: l,
          style: ce.assetThumbImg,
          icon: n
        }) : (0, q.jsx)(_.default, {
          style: ce.assetThumbStub,
          children: (0, q.jsx)(c.Ionicons, {
            name: n,
            size: 18,
            color: "#fff"
          })
        })
      }), (0, q.jsxs)(_.default, {
        style: {
          flex: 1
        },
        children: [(0, q.jsxs)(_.default, {
          style: ce.assetRowTitleRow,
          children: [(0, q.jsx)(v.default, {
            style: ce.assetRowTitle,
            numberOfLines: 1,
            children: o
          }), f ? (0, q.jsx)(_.default, {
            style: ce.assetBadge,
            pointerEvents: "none",
            children: (0, q.jsx)(c.Ionicons, {
              name: "share-social-outline",
              size: 14,
              color: W.colors.textMuted
            })
          }) : null, u ? (0, q.jsx)(_.default, {
            style: ce.assetBadge,
            pointerEvents: "none",
            children: (0, q.jsx)(c.Ionicons, {
              name: "ribbon-outline",
              size: 14,
              color: W.colors.textMuted
            })
          }) : null]
        }), (0, q.jsx)(v.default, {
          style: ce.assetRowSub,
          numberOfLines: 1,
          children: s
        }), a ? (0, q.jsxs)(_.default, {
          style: ce.assetModeRow,
          children: [(0, q.jsx)(c.Ionicons, {
            name: "briefcase-outline",
            size: 12,
            color: W.colors.textMuted
          }), (0, q.jsx)(v.default, {
            style: ce.assetModeText,
            numberOfLines: 1,
            children: a
          })]
        }) : null]
      }), (0, q.jsx)(_.default, {
        style: ce.assetRowRight,
        children: b ? (0, q.jsxs)(_.default, {
          style: ce.reorderHandleCol,
          children: [(0, q.jsx)(C.default, {
            onPress: y || void 0,
            disabled: !y,
            style: [ce.reorderArrowBtn, !y && ce.reorderArrowDisabled],
            children: (0, q.jsx)(c.Ionicons, {
              name: "chevron-up",
              size: 14,
              color: y ? W.colors.textMuted : W.colors.borderSubtle
            })
          }), (0, q.jsx)(C.default, {
            onPress: p || void 0,
            disabled: !p,
            style: [ce.reorderArrowBtn, !p && ce.reorderArrowDisabled],
            children: (0, q.jsx)(c.Ionicons, {
              name: "chevron-down",
              size: 14,
              color: p ? W.colors.textMuted : W.colors.borderSubtle
            })
          })]
        }) : (0, q.jsx)(c.Ionicons, {
          name: "chevron-forward",
          size: 18,
          color: W.colors.textMuted
        })
      })]
    });
  }
  const ce = S.default.create({
    root: {
      flex: 1,
      position: "relative",
      backgroundColor: W.colors.background
    },
    scroll: {
      paddingHorizontal: W.spacing.lg,
      paddingTop: W.spacing.sm
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center"
    },
    loadingText: {
      marginTop: W.spacing.sm,
      color: W.colors.textSecondary
    },
    headerWrap: {
      marginBottom: W.spacing.sm
    },
    headerWebRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: W.spacing.md,
      marginBottom: W.spacing.sm
    },
    headerLeft: {
      flex: 1,
      minWidth: 0
    },
    headerRight: {
      justifyContent: "flex-start",
      alignItems: "flex-end"
    },
    headerRightRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: W.spacing.md
    },
    headerRightCol: {
      width: 420,
      maxWidth: "100%",
      gap: W.spacing.sm
    },
    headerTopRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: W.spacing.md,
      paddingVertical: W.spacing.xs,
      marginBottom: W.spacing.sm
    },
    headerTextBlock: {
      flex: 1,
      minWidth: 0
    },
    headerMobileTop: {
      flexDirection: "row",
      alignItems: "center",
      gap: W.spacing.sm,
      marginBottom: W.spacing.sm
    },
    mobileMenuButton: Object.assign({
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center"
    }, A.cardStyles.shadowSoft),
    header: {
      flexDirection: "row",
      marginBottom: 0,
      alignItems: "center"
    },
    avatarBtn: Object.assign({
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center"
    }, A.cardStyles.shadowSoft),
    avatarImg: {
      width: 40,
      height: 40,
      borderRadius: 44,
      alignItems: "center"
    },
    avatarResolving: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "rgba(148, 163, 184, 0.16)"
    },
    avatarStub: {
      width: 88,
      height: 88,
      backgroundColor: "rgba(15,23,42,0.06)",
      alignItems: "center",
      justifyContent: "center"
    },
    title: Object.assign({}, W.typography.title),
    subtitle: Object.assign({}, W.typography.subtitle, {
      marginTop: 2
    }),
    worldChipsRow: {
      paddingTop: W.spacing.sm,
      paddingBottom: 2,
      paddingRight: W.spacing.md,
      gap: W.spacing.xs,
      alignItems: "center"
    },
    worldChip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: W.radius.pill,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      marginRight: 8
    },
    worldChipText: {
      fontSize: 11,
      color: W.colors.textSecondary,
      fontWeight: "700"
    },
    worldChipNum: {
      color: W.colors.textPrimary,
      fontWeight: "900"
    },
    iconBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center"
    },
    dot: {
      position: "absolute",
      top: 7,
      right: 7,
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: "#EF4444"
    },
    warnCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      padding: W.spacing.md,
      borderRadius: W.radius.lg,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      marginBottom: W.spacing.sm
    },
    warnText: {
      flex: 1,
      fontSize: 12,
      color: W.colors.textMuted
    },
    section: {
      marginTop: W.spacing.sm
    },
    sectionLabel: Object.assign({}, W.typography.sectionLabel),
    sectionHint: {
      fontSize: 11,
      color: W.colors.textMuted
    },
    sectionHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 6
    },
    sectionHeaderRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8
    },
    refreshBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: W.radius.pill,
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      backgroundColor: "#ffffff"
    },
    refreshBtnText: {
      fontSize: 12,
      fontWeight: "800",
      color: W.colors.textSecondary
    },
    viewAllBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: W.radius.pill,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle
    },
    viewAllText: {
      fontSize: 11,
      color: W.colors.textMuted,
      fontWeight: "800"
    },
    circleWrapper: {
      width: 80,
      height: 80,
      alignItems: "center",
      justifyContent: "center",
      position: "relative"
    },
    circlesRow: {
      paddingVertical: W.spacing.sm
    },
    circleItem: {
      width: 72,
      marginRight: 10,
      marginLeft: 5,
      alignItems: "center"
    },
    circle: Object.assign({
      width: 76,
      height: 76,
      borderRadius: 38,
      overflow: "hidden",
      borderWidth: 2,
      borderColor: "rgba(32, 60, 137, 0.85)",
      backgroundColor: "rgba(15,23,42,0.18)"
    }, A.cardStyles.shadowSoft),
    circleAdd: {
      backgroundColor: W.colors.brandBlue,
      alignItems: "center",
      justifyContent: "center",
      borderColor: W.colors.brandBlue
    },
    circleImg: {
      width: "100%",
      height: "100%"
    },
    circleStub: {
      width: "100%",
      height: "100%",
      backgroundColor: W.colors.accentBlue,
      alignItems: "center",
      justifyContent: "center"
    },
    circleBadge: {
      position: "absolute",
      right: -2,
      bottom: -2,
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: "rgba(8, 10, 86, 0.85)",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.7)",
      zIndex: 20
    },
    circleShareBadge: {
      position: "absolute",
      left: -2,
      top: -2,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(255, 255, 255, 0.85)",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.7)",
      zIndex: 22
    },
    circleOwnerBadge: {
      position: "absolute",
      left: 26,
      top: -2,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(255, 255, 255, 0.85)",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.7)",
      zIndex: 22
    },
    circleModeBadge: {
      position: "absolute",
      left: -2,
      bottom: -2,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(255, 255, 255, 0.78)",
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.7)",
      zIndex: 21
    },
    circleLabel: {
      marginTop: 6,
      fontSize: 11,
      color: W.colors.textSecondary,
      fontWeight: "700"
    },
    circlesHint: {
      marginTop: 6,
      fontSize: 11,
      color: W.colors.textMuted
    },
    syncRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6
    },
    syncText: {
      fontSize: 11,
      color: W.colors.textMuted,
      fontWeight: "800"
    },
    reorderToggle: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: W.radius.pill,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle
    },
    reorderToggleText: {
      fontSize: 11,
      color: W.colors.textMuted,
      fontWeight: "800",
      marginLeft: 4
    },
    reorderActionsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6
    },
    reorderBtn: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: W.radius.pill,
      borderWidth: 1
    },
    reorderBtnPrimary: {
      backgroundColor: W.colors.brandBlue,
      borderColor: W.colors.brandBlue
    },
    reorderBtnPrimaryText: {
      fontSize: 11,
      color: "#fff",
      fontWeight: "800"
    },
    reorderBtnSecondary: {
      backgroundColor: "#ffffff",
      borderColor: W.colors.borderSubtle
    },
    reorderBtnSecondaryText: {
      fontSize: 11,
      color: W.colors.textMuted,
      fontWeight: "800"
    },
    emptyCard: {
      padding: W.spacing.md,
      borderRadius: W.radius.lg,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle
    },
    emptyText: {
      fontSize: 12,
      color: W.colors.textMuted,
      lineHeight: 18
    },
    assetRowCard: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      padding: W.spacing.md,
      borderRadius: W.radius.lg,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      marginBottom: W.spacing.sm
    }, A.cardStyles.shadowSoft, {
      gap: W.spacing.sm
    }),
    assetThumb: {
      width: 80,
      height: 80,
      borderRadius: 12,
      overflow: "hidden",
      backgroundColor: "rgba(15,23,42,0.15)"
    },
    assetThumbImg: {
      width: "100%",
      height: "100%"
    },
    assetThumbStub: {
      width: "100%",
      height: "100%",
      backgroundColor: W.colors.accentBlue,
      alignItems: "center",
      justifyContent: "center"
    },
    assetRowTitle: {
      fontWeight: "800",
      fontSize: 14,
      color: W.colors.textPrimary
    },
    assetRowTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8
    },
    assetBadge: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: "rgba(15,23,42,0.04)",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center"
    },
    assetRowSub: {
      fontSize: 12,
      color: W.colors.textMuted,
      marginTop: 2
    },
    assetModeRow: {
      marginTop: 6,
      flexDirection: "row",
      alignItems: "center",
      gap: 6
    },
    assetModeText: {
      fontSize: 11,
      color: W.colors.textMuted,
      fontWeight: "700"
    },
    assetRowRight: {
      marginLeft: W.spacing.sm,
      alignItems: "flex-end",
      justifyContent: "center"
    },
    reorderHandleCol: {
      justifyContent: "center",
      alignItems: "center"
    },
    reorderArrowBtn: {
      padding: 2
    },
    reorderArrowDisabled: {
      opacity: .3
    },
    glassCard: Object.assign({}, A.cardStyles.base, {
      flexDirection: "row",
      alignItems: "center",
      padding: W.spacing.md,
      backgroundColor: "#ffffff"
    }),
    ownerHandoffCard: Object.assign({}, A.cardStyles.base, {
      backgroundColor: "#FFFFFF",
      borderColor: "#BFDBFE",
      borderWidth: 1,
      marginBottom: W.spacing.md,
      padding: W.spacing.md
    }),
    ownerHandoffHeader: {
      alignItems: "flex-start",
      flexDirection: "row",
      gap: W.spacing.sm,
      marginBottom: W.spacing.sm
    },
    ownerHandoffEyebrow: {
      color: W.colors.brandBlue,
      fontSize: 11,
      fontWeight: "900",
      textTransform: "uppercase"
    },
    ownerHandoffTitle: {
      color: W.colors.textPrimary,
      fontSize: 16,
      fontWeight: "900"
    },
    ownerHandoffSubtitle: {
      color: W.colors.textMuted,
      fontSize: 12,
      fontWeight: "700",
      marginTop: 2
    },
    ownerHandoffRow: {
      alignItems: "center",
      borderTopColor: W.colors.borderSubtle,
      borderTopWidth: 1,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: W.spacing.sm,
      paddingTop: W.spacing.sm
    },
    ownerHandoffBoat: {
      color: W.colors.textPrimary,
      fontSize: 14,
      fontWeight: "900"
    },
    ownerHandoffMeta: {
      color: W.colors.textMuted,
      fontSize: 12,
      fontWeight: "700",
      marginTop: 2
    },
    ownerHandoffButton: {
      alignItems: "center",
      backgroundColor: W.colors.brandBlue,
      borderRadius: W.radius.sm,
      flexDirection: "row",
      gap: W.spacing.xs,
      minHeight: 38,
      paddingHorizontal: W.spacing.md,
      paddingVertical: W.spacing.sm
    },
    ownerHandoffButtonDisabled: {
      opacity: .65
    },
    ownerHandoffButtonText: {
      color: "#FFFFFF",
      fontSize: 12,
      fontWeight: "900"
    },
    cardTitle: {
      fontWeight: "800",
      paddingTop: W.spacing.md,
      fontSize: 14,
      color: W.colors.textPrimary
    },
    cardSub: {
      fontSize: 12,
      color: W.colors.textMuted,
      marginTop: 2
    },
    fab: Object.assign({
      position: "absolute",
      right: W.spacing.lg,
      bottom: W.spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: W.spacing.sm,
      height: 42,
      borderRadius: 999,
      backgroundColor: "rgba(45, 124, 227, 0.8)"
    }, A.cardStyles.shadowStrong),
    fabText: {
      color: "#fff",
      fontWeight: "700",
      marginLeft: 8
    },
    modeWidget: Object.assign({
      marginTop: W.spacing.md,
      padding: W.spacing.md,
      borderRadius: W.radius.lg,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      flexDirection: "row",
      alignItems: "center"
    }, A.cardStyles.shadowSoft),
    modeTitle: {
      fontWeight: "800",
      fontSize: 14,
      color: W.colors.textPrimary
    },
    modeSubtitle: {
      fontSize: 12,
      color: W.colors.textMuted,
      marginTop: 2
    },
    avatarBtnWide: {
      width: 70,
      height: 70,
      borderRadius: 80,
      overflow: "hidden"
    },
    avatarImgWide: {
      width: 64,
      height: 64
    },
    avatarResolvingWide: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: "rgba(148, 163, 184, 0.16)"
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.35)",
      alignItems: "center",
      justifyContent: "center",
      padding: 16
    },
    modalCard: Object.assign({
      width: "100%",
      maxWidth: 420,
      borderRadius: W.radius.xl || 20,
      backgroundColor: "rgba(255,255,255,0.95)",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      padding: 14
    }, A.cardStyles.shadowStrong),
    modalTitle: {
      fontSize: 14,
      fontWeight: "900",
      color: W.colors.textPrimary,
      marginBottom: 10
    },
    modalBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 14,
      backgroundColor: "rgba(255,255,255,0.75)",
      borderWidth: 1,
      borderColor: W.colors.borderSubtle,
      marginBottom: 10
    },
    modalBtnText: {
      fontSize: 13,
      color: W.colors.textPrimary,
      fontWeight: "800"
    },
    modalCancel: {
      backgroundColor: "rgba(15,23,42,0.06)"
    }
  });
}, 1471, [481, 1303, 1472, 1473, 1474, 1475, 811, 11, 903, 906, 405, 810, 272, 761, 17, 398, 169, 170, 86, 281, 480, 406, 79, 1150, 1460, 602, 803, 407, 1300, 1476, 1450, 1398, 783, 1477, 1478, 1481, 1482, 980, 1449, 1483, 608, 1484, 202]);
