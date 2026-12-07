__d(function (g, _r, i, _a, m, _e, _d) {
  "use strict";

  let keeprStableStoryComponent;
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
      return keeprStableStoryComponent || (keeprStableStoryComponent = function ArchivedAwareStory(props) {
        return _r(11).createElement(props.route?.params?.retainedChapterId ? _r(3898).default : ae, props);
      });
    }
  });
  var t = e(_r(_d[0])),
    a = e(_r(_d[1])),
    r = e(_r(_d[2])),
    o = _r(_d[3]),
    s = _r(_d[4]),
    l = _r(_d[5]),
    n = _r(_d[6]),
    d = _r(_d[7]),
    c = e(_r(_d[8])),
    u = e(_r(_d[9])),
    p = e(_r(_d[10])),
    f = e(_r(_d[11])),
    h = e(_r(_d[12]));
  _r(_d[13]);
  var y = e(_r(_d[14])),
    b = e(_r(_d[15])),
    x = e(_r(_d[16])),
    j = e(_r(_d[17])),
    S = (e(_r(_d[18])), e(_r(_d[19]))),
    v = e(_r(_d[20])),
    w = _r(_d[21]),
    _ = _r(_d[22]),
    k = _r(_d[23]),
    I = _r(_d[24]),
    P = _r(_d[25]),
    T = _r(_d[26]),
    C = function (e) {
      if (e && e.__esModule) return e;
      var t = {};
      return e && Object.keys(e).forEach(function (a) {
        var r = Object.getOwnPropertyDescriptor(e, a);
        Object.defineProperty(t, a, r.get ? r : {
          enumerable: !0,
          get: function () {
            return e[a];
          }
        });
      }), t.default = e, t;
    }(_r(_d[27])),
    R = _r(_d[28]),
    B = e(R),
    z = _r(_d[29]),
    A = e(_r(_d[30])),
    O = _r(_d[31]),
    M = e(O),
    W = _r(_d[32]),
    N = _r(_d[33]),
    L = _r(_d[34]),
    V = _r(_d[35]),
    D = _r(_d[36]),
    E = _r(_d[37]),
    H = _r(_d[38]),
    K = _r(_d[39]),
    q = e(_r(_d[40])),
    F = e(_r(_d[41])),
    G = e(_r(_d[42])),
    U = e(_r(_d[43])),
    $ = e(_r(_d[44])),
    Y = _r(_d[45]),
    J = e(_r(_d[46])),
    Q = _r(_d[47]),
    X = _r(_d[48]);
  function Z({
    label: e,
    icon: t,
    onPress: a,
    isPrimary: r
  }) {
    return (0, X.jsxs)(j.default, {
      style: [re.chip, r && re.chipPrimary],
      activeOpacity: .85,
      onPress: a,
      children: [t && (0, X.jsx)(l.Ionicons, {
        name: t,
        size: 14,
        color: r ? "white" : k.colors.textSecondary,
        style: {
          marginRight: 6
        }
      }), (0, X.jsx)(x.default, {
        numberOfLines: 1,
        style: [re.chipLabel, r && re.chipLabelPrimary],
        children: e
      })]
    });
  }
  function ee({
    label: e,
    active: t,
    onPress: a
  }) {
    return (0, X.jsx)(j.default, {
      onPress: a,
      activeOpacity: .85,
      style: [re.filterChip, t && re.filterChipActive],
      children: (0, X.jsx)(x.default, {
        style: [re.filterChipLabel, t && re.filterChipLabelActive],
        children: e
      })
    });
  }
  function te({
    item: e,
    onPress: t,
    hasAttachment: a
  }) {
    const r = "service" === e.kind,
      o = r ? "pro" === e.serviceType ? "briefcase-outline" : (e.serviceType, "construct-outline") : "sparkles-outline",
      s = [];
    r && e.systemName && s.push(e.systemName), r && e.provider && s.push(e.provider), !r && e.description && s.push(e.description);
    const n = s.filter(Boolean).join(" \xb7 "),
      d = e.attribution || null;
    return (0, X.jsxs)(j.default, {
      activeOpacity: .85,
      onPress: () => t?.(e),
      style: re.timelineRow,
      children: [(0, X.jsx)(v.default, {
        style: re.timelineIcon,
        children: (0, X.jsx)(l.Ionicons, {
          name: o,
          size: 16,
          color: k.colors.textPrimary
        })
      }), (0, X.jsxs)(v.default, {
        style: {
          flex: 1
        },
        children: [(0, X.jsxs)(v.default, {
          style: re.timelineTopRow,
          children: [(0, X.jsx)(x.default, {
            style: re.timelineTitle,
            numberOfLines: 1,
            children: e.title || (r ? "Service visit" : "Story update")
          }), (0, X.jsx)(x.default, {
            style: re.timelineDate,
            children: e.date ? (0, T.formatKeeprDate)(e.date) : ""
          })]
        }), !!n && (0, X.jsx)(x.default, {
          style: re.timelineSubtitle,
          numberOfLines: 2,
          children: n
        }), !!d && (0, X.jsx)(x.default, {
          style: re.timelineSubtitle,
          numberOfLines: 1,
          children: d
        }), (0, X.jsx)(v.default, {
          style: re.timelineMetaRow,
          children: r ? (0, X.jsxs)(X.Fragment, {
            children: [!!e.cost && (0, X.jsxs)(v.default, {
              style: re.metaPill,
              children: [(0, X.jsx)(l.Ionicons, {
                name: "cash-outline",
                size: 14,
                color: k.colors.textSecondary
              }), (0, X.jsx)(x.default, {
                style: re.metaPillText,
                children: "number" == typeof e.cost ? `$${e.cost.toLocaleString()}` : String(e.cost)
              })]
            }), !!a && (0, X.jsxs)(v.default, {
              style: re.metaPill,
              children: [(0, X.jsx)(l.Ionicons, {
                name: "images-outline",
                size: 14,
                color: k.colors.textSecondary
              }), (0, X.jsx)(x.default, {
                style: re.metaPillText,
                children: "Photos"
              })]
            })]
          }) : (0, X.jsxs)(v.default, {
            style: re.metaPill,
            children: [(0, X.jsx)(l.Ionicons, {
              name: "book-outline",
              size: 14,
              color: k.colors.textSecondary
            }), (0, X.jsx)(x.default, {
              style: re.metaPillText,
              children: "Story"
            })]
          })
        })]
      }), (0, X.jsx)(l.Ionicons, {
        name: "chevron-forward",
        size: 16,
        color: k.colors.textMuted
      })]
    });
  }
  function ae({
    navigation: e,
    route: b
  }) {
    const {
        openConversation: T
      } = (0, o.useKaiContext)(),
      {
        width: ae
      } = (0, S.default)(),
      oe = ae >= 980,
      se = b?.params?.assetId ?? b?.params?.boatId ?? null,
      ie = b?.params?.organizationId || null,
      le = (0, d.useCallback)(async e => {
        if (e) try {
          const {
            data: t,
            error: a
          } = await P.supabase.rpc("get_asset_keepr_progress", {
            p_asset_id: e
          });
          if (a) return console.log("Asset progress load failed", a), void Re(null);
          const r = Array.isArray(t) ? t[0] : t;
          if (!r) return void Re(null);
          const o = (0, R.buildKeeprProgressModel)({
            mode: "asset",
            assetCount: 1,
            systemCount: r.system ? 1 : 0,
            recordCount: r.record ? 1 : 0,
            proofCount: r.proof ? 1 : 0
          });
          Re(o);
        } catch (e) {
          console.warn("Asset progress load failed", e), Re(null);
        } else Re(null);
      }, []),
      {
        assets: ne = [],
        loading: de,
        error: ce
      } = (0, I.useAssets)("boat"),
      [ue, me] = (0, d.useState)(null),
      [pe, fe] = (0, d.useState)(!1),
      he = (0, d.useMemo)(() => {
        const e = Array.isArray(ne) ? ne : [];
        return se ? e.find(e => e.id === se) || (ue?.id === se ? ue : null) : e[0] || null;
      }, [ne, se, ue]),
      [ge, ye] = (0, d.useState)(null),
      be = ge?.id === he?.id ? ge : he,
      [xe, je] = (0, d.useState)(null),
      Se = xe && xe.boatId === be?.id ? xe : null,
      ve = Se?.photos || [],
      we = Se?.documents || [];
    const [manufacturerResource, setManufacturerResource] = (0, d.useState)(null);
    const manufacturerBoatId = be?.id;
    const manufacturerMake = be?.make;
    (0, d.useEffect)(() => {
      if (!manufacturerBoatId || ie && ie !== "null" || typeof manufacturerMake !== "string" || !manufacturerMake.trim()) return;
      let active = true;
      setManufacturerResource(null);
      P.supabase.rpc("get_boat_manufacturer_owner_resource", {
        p_asset_id: manufacturerBoatId
      }).then(({
        data,
        error
      }) => {
        if (active && !error && data?.url) setManufacturerResource({
          ...data,
          boatId: manufacturerBoatId
        });
      });
      return () => {
        active = false;
      };
    }, [manufacturerBoatId, manufacturerMake, ie]);
    (0, d.useEffect)(() => {
      let e = !1;
      return async function () {
        if (!se) return me(null), void fe(!1);
        if ((Array.isArray(ne) ? ne : []).some(e => e.id === se)) return me(null), void fe(!1);
        fe(!0);
        const {
          data: t,
          error: a
        } = await P.supabase.from("assets").select("*").eq("id", se).maybeSingle();
        let r = t || null,
          o = a || null;
        if (!r) {
          const {
            data: e,
            error: t
          } = await P.supabase.rpc("get_authorized_assets", {
            p_asset_type: "boat",
            p_include_deleted: !1
          });
          t && !o && (o = t), r = (e || []).map(e => e?.asset).find(e => e?.id === se) || null;
        }
        if (!r && ie) try {
          const e = await (0, H.getKeeprSpacePortfolio)({
              organizationId: ie,
              search: b?.params?.kac || se,
              limit: 100,
              offset: 0
            }),
            t = (e?.boats || []).find(e => (e?.asset_id || e?.asset?.id || e?.id) === se),
            a = t?.identity || {},
            o = t?.asset || {};
          t && (r = Object.assign({}, o, {
            id: t.asset_id || o.id || t.id,
            name: o.name || t.asset_name || t.name || "Boat",
            type: o.type || "boat",
            kac_id: o.kac_id || t.kac_id || b?.params?.kac || null,
            year: o.year || a.year || null,
            make: o.make || a.make || null,
            model: o.model || a.model || null,
            serial_number: o.serial_number || a.hin || a.serial_number || null,
            hin: o.hin || a.hin || null,
            location: o.location || t?.dealer_relationship?.location_name || t?.service_relationship?.location_name || null,
            hero_image_url: o.hero_image_url || t?.hero_image_url || t?.hero?.url || null,
            metadata: Object.assign({}, o.metadata || {}, {
              keeprspace_projection: t
            })
          }));
        } catch (e) {
          o || (o = e);
        }
        e || (o && !r ? (console.log("BoatStory route asset load error", o), me(null)) : me(r || null), fe(!1));
      }(), () => {
        e = !0;
      };
    }, [ne, se, b?.params?.kac, ie]), (0, d.useEffect)(() => {
      ye(he || null);
    }, [he?.id]);
    const ke = se || be?.id,
      Ie = (0, d.useCallback)(async () => {
        const e = ke;
        if (!e) return;
        const {
          data: t,
          error: a
        } = await P.supabase.from("assets").select("*").eq("id", e).maybeSingle();
        !a && t && ye(t);
      }, [ke]),
      [Pe, Te] = (0, d.useState)(!1),
      [Ce, Re] = (0, d.useState)(null);
    (0, d.useEffect)(() => {
      be?.id && le(be.id);
    }, [be?.id]);
    const [Be, ze] = (0, d.useState)(null),
      [Ae, Oe] = (0, d.useState)(!1),
      Me = (0, d.useRef)(0),
      We = (0, d.useRef)(null);
    (0, d.useEffect)(() => {
      We.current = Be;
    }, [Be]);
    const [Ne, Le] = (0, d.useState)([]),
      [Ve, De] = (0, d.useState)({}),
      [Ee, He] = (0, d.useState)(!1),
      [Ke, qe] = (0, d.useState)(null),
      [Fe, Ge] = (0, d.useState)([]),
      [Ue, $e] = (0, d.useState)(!1),
      [Ye, Je] = (0, d.useState)(null),
      [Qe, Xe] = (0, d.useState)([]),
      [Ze, et] = (0, d.useState)(!1),
      tt = (0, d.useRef)(null),
      [at, rt] = (0, d.useState)(null),
      [ot, st] = (0, d.useState)("all"),
      [it, lt] = (0, d.useState)(!1),
      [nt, dt] = (0, d.useState)(!1),
      [ct, ut] = (0, d.useState)(!1),
      mt = (0, d.useCallback)(async () => {
        const e = Me.current + 1;
        if (Me.current = e, be?.id) {
          Oe(e => !We.current && (e || !0));
          try {
            const t = await (0, D.resolveAssetHeroUri)(be, {
              expiresIn: 1800
            });
            if (Me.current !== e) return;
            ze(e => t || e || be?.hero_image_url || null);
          } catch (t) {
            console.log("BoatStory shared hero resolver error", t), Me.current === e && ze(e => e || be?.hero_image_url || null);
          } finally {
            Me.current === e && Oe(!1);
          }
        } else ze(null);
      }, [be?.hero_image_url, be?.hero_placement_id, be?.id]),
      pt = (0, d.useRef)(null);
    (0, n.useFocusEffect)((0, d.useCallback)(() => {
      ke && pt.current === ke && Ie(), pt.current = ke;
    }, [Ie, ke])), (0, d.useEffect)(() => {
      mt();
    }, [mt]);
    const ft = (0, d.useCallback)(async () => {
      if (!be?.id) return;
      He(!0), $e(!0), qe(null), Je(null);
      const e = be.id;
      try {
        const {
          data: t,
          error: a
        } = await P.supabase.from("service_records").select("*").eq("asset_id", e).order("performed_at", {
          ascending: !1
        });
        if (a) console.error("Error loading boat service history", a), qe("Could not load service history."), Le([]), De({});else {
          const e = t || [];
          if (Le(e), e.length > 0) {
            const t = e.map(e => e.id),
              {
                data: a,
                error: r
              } = await P.supabase.from("service_record_photos").select("service_record_id").in("service_record_id", t);
            if (r) console.error("Error loading attachments for service records", r), De({});else {
              const e = {};
              (a || []).forEach(t => {
                t.service_record_id && (e[t.service_record_id] = !0);
              }), De(e);
            }
          } else De({});
        }
        const {
          data: r,
          error: o
        } = await P.supabase.from("story_events").select("*").eq("asset_id", e).order("occurred_at", {
          ascending: !1
        }).order("created_at", {
          ascending: !1
        });
        o ? (console.error("Error loading boat story events", o), Je("Could not load timeline."), Ge([])) : Ge(r || []);
        const {
          data: s,
          error: l
        } = await P.supabase.from("systems").select("id, name").eq("asset_id", e).order("name", {
          ascending: !0
        });
        l ? (console.error("Error loading systems for boat", l), Xe([])) : Xe(s || []);
      } finally {
        He(!1), $e(!1);
      }
    }, [be?.id]);
    (0, n.useFocusEffect)((0, d.useCallback)(() => {
      be?.id && ft();
    }, [be?.id, ft])), (0, n.useFocusEffect)((0, d.useCallback)(() => {
      const e = be?.id;
      if (!e) return;
      let t = !0;
      return async function () {
        try {
          const a = await (0, V.listAttachmentsForAsset)(e, {
            includeInheritedModelMedia: !0
          });
          if (!t) return;
          const r = (a || []).filter(e => {
              const t = String(e.mime_type || "").toLowerCase(),
                a = e.file_name || e.storage_path || "",
                r = a.split(".").pop()?.toLowerCase();
              return "photo" === e.kind || t.startsWith("image/") || ["jpg", "jpeg", "png", "webp"].includes(r);
            }),
            o = await (0, V.getAttachmentSignedUrls)(r.map(e => e.url ? {} : e));
          if (!t) return;
          const s = r.flatMap((e, t) => {
              const a = e.url || o[t];
              return a ? [{
                id: e.attachment_id || e.id,
                uri: a,
                isShowcase: !!e.is_showcase,
                placementId: e.placement_id || null,
                createdAt: e.created_at || null
              }] : [];
            }),
            l = (a || []).filter(e => "photo" !== e.kind && !String(e.mime_type || "").startsWith("image/"));
          je({
            boatId: e,
            photos: s,
            documents: l
          });
        } catch (e) {
          t && console.warn("Boat Story photos could not load", e);
        }
      }(), () => {
        t = !1;
      };
    }, [be?.id]));
    const ht = () => {
        const t = e => null != e && "" !== e && "null" !== e && "undefined" !== e;
        t(b?.params?.organizationId) || t(b?.params?.workspaceId) || t(b?.params?.relationshipRole) || t(b?.params?.teamMemberType) || t(b?.params?.systemsRole) ? e.canGoBack() ? e.goBack() : e.navigate("Garage") : e.navigate("RootTabs", {
          screen: "Dashboard"
        });
      },
      gt = () => {
        be?.id && e.navigate("BoatShowcase", {
          boatId: be.id,
          assetId: be.id,
          assetName: be.name || "Boat",
          kac: Vt || null,
          organizationId: b?.params?.organizationId || null,
          workspaceId: b?.params?.workspaceId || null,
          relationshipRole: b?.params?.relationshipRole || null,
          teamMemberType: b?.params?.teamMemberType || null,
          systemsRole: b?.params?.systemsRole || null,
          parentRoute: b?.params?.parentRoute || null,
          returnRoute: "BoatStory"
        });
      },
      yt = (t = "all") => {
        be?.id && e.navigate("AssetAttachments", {
          assetId: be.id,
          assetName: be.name || "Boat",
          kac: Vt || null,
          organizationId: b?.params?.organizationId || null,
          workspaceId: b?.params?.workspaceId || null,
          relationshipRole: b?.params?.relationshipRole || null,
          teamMemberType: b?.params?.teamMemberType || null,
          systemsRole: b?.params?.systemsRole || null,
          parentRoute: b?.params?.parentRoute || null,
          returnRoute: "BoatStory",
          sourceType: "boat",
          initialTab: t
        });
      },
      bt = () => yt("file"),
      xt = () => {
        be?.id && e.navigate("RootTabs", {
          screen: "Messages",
          params: (0, N.buildMessagesNavigationParams)({
            scope: "asset",
            assetId: be.id,
            assetName: Nt || be.name || "Boat",
            parentAssetKac: Vt || null,
            launchComposer: !0,
            contextImageUri: Be || null,
            contextType: "Asset",
            backRoute: "BoatStory",
            backParams: {
              boatId: be.id,
              assetId: be.id
            }
          })
        });
      },
      jt = () => {
        be?.id && e.navigate("PublicConfig", {
          assetId: be.id,
          assetName: Nt || be?.name || "Boat"
        });
      },
      St = (0, d.useCallback)(async () => !0, []),
      vt = (0, d.useCallback)(async () => {
        try {
          if (!be?.id) return;
          if (!(await St())) return;
          const {
              data: e
            } = await P.supabase.auth.getUser(),
            t = e?.user?.id;
          if (!t) return void u.default.alert("Not signed in", "Please sign in again.");
          const a = await C.launchImageLibraryAsync({
            mediaTypes: C.MediaTypeOptions.Images,
            quality: .9
          });
          if (a.canceled) return;
          const r = a.assets?.[0];
          if (!r?.uri) return;
          ze(r.uri), Oe(!0), await (0, L.uploadAttachmentFromUri)({
            userId: t,
            assetId: be.id,
            kind: "photo",
            fileUri: r.uri,
            fileName: r.fileName || r.uri.split("/").pop() || "hero.jpg",
            mimeType: r.mimeType || "image/jpeg",
            sizeBytes: r.fileSize || null,
            placements: [{
              target_type: "asset",
              target_id: be.id,
              role: "hero",
              label: "Hero",
              sort_order: 0,
              is_showcase: !0
            }]
          });
          const {
            data: o,
            error: s
          } = await P.supabase.from("attachment_placements").select("id, created_at, attachments!inner(kind, mime_type)").eq("target_type", "asset").eq("target_id", be.id).order("created_at", {
            ascending: !1
          }).limit(20);
          if (s) throw s;
          const l = (o || []).find(e => "photo" === e?.attachments?.kind || (e?.attachments?.mime_type || "").startsWith("image/")) || null;
          l?.id && (await (0, H.setKacHero)({
            assetId: be.id,
            placementId: l.id,
            actorContext: {
              origin: "boat_story_upload_hero"
            }
          })), await Ie(), await mt();
        } catch (e) {
          console.log("uploadHeroPhoto failed", e), (0, K.showHeroError)(e);
          try {
            await mt();
          } catch {}
        } finally {
          Oe(!1);
        }
      }, [be?.id, St, Ie, mt]),
      wt = () => {
        if (!be) return;
        const t = b?.params?.organizationId || null;
        e.navigate("EditAsset", {
          assetId: be.id,
          kac: Vt || null,
          organizationId: t,
          stewardshipId: b?.params?.stewardshipId || null,
          parentRoute: b?.params?.parentRoute || "BoatStory",
          workspaceId: b?.params?.workspaceId || (t ? `org:${t}` : null),
          systemsRole: b?.params?.systemsRole || null
        });
      },
      _t = () => {
        be && e.navigate("AddTimelineRecord", {
          scope: "asset",
          assetId: be.id,
          assetName: be.name || "Boat",
          assetType: "boat"
        });
      },
      kt = () => {
        be && e.navigate("BoatSystems", {
          boatId: be.id,
          assetId: b?.params?.assetId || be.id,
          boatName: be.name || "Boat",
          kac: Vt || null,
          organizationId: b?.params?.organizationId || null,
          workspaceId: b?.params?.workspaceId || null,
          relationshipRole: b?.params?.relationshipRole || null,
          teamMemberType: b?.params?.teamMemberType || null,
          systemsRole: b?.params?.systemsRole || b?.params?.relationshipRole || "owner",
          parentRoute: b?.params?.parentRoute || null
        });
      },
      It = (0, d.useCallback)(e => {
        be?.id && "asset" !== e && ("system" !== e ? "record" !== e ? "proof" !== e || bt() : _t() : kt());
      }, [be?.id, kt, _t, bt]),
      Pt = () => {
        et(!1), e.navigate("AddMarineAsset");
      },
      Tt = () => {
        et(!1), e.navigate("AddAssetChat", {
          assetType: "boat",
          flow: "asset-intake",
          source: "boat-picker-chat"
        });
      },
      Ct = t => {
        et(!1), t?.id && (f.default.configureNext(f.default.Presets.easeInEaseOut), e.navigate({
          name: "BoatStory",
          params: {
            boatId: t.id,
            assetId: t.id,
            boatName: t.name
          },
          merge: !1
        }));
      },
      Rt = (0, d.useMemo)(() => {
        const e = [],
          t = {};
        return (Qe || []).forEach(e => {
          e.id && (t[e.id] = e.name);
        }), (Fe || []).forEach(t => {
          const a = t.event_type || "";
          "service_event" === a || "service_record_created" === a || "service_record_updated" === a || "service_record_deleted" === a || a.startsWith("service_record_") || e.push({
            id: t.id,
            kind: "story",
            eventType: t.event_type || null,
            title: t.title || "Story update",
            description: t.notes || "",
            date: t.occurred_at || t.created_at || new Date().toISOString()
          });
        }), (Ne || []).forEach(a => {
          const r = a.performed_at || a.created_at || a.inserted_at || new Date().toISOString(),
            o = a.system_id && t[a.system_id] ? t[a.system_id] : null;
          e.push({
            id: a.id,
            kind: "service",
            serviceRecordId: a.id,
            title: a.title || "Service visit",
            description: a.notes || "",
            provider: a.location || null,
            attribution: (0, E.formatContributionAttribution)(a),
            serviceType: a.service_type || null,
            systemName: o,
            cost: a.cost,
            date: r
          });
        }), e.sort((e, t) => new Date(t.date).getTime() - new Date(e.date).getTime()), e;
      }, [Fe, Ne, Qe]),
      Bt = (0, d.useMemo)(() => Rt && 0 !== Rt.length ? "all" === ot ? Rt : Rt.filter(e => {
        switch (ot) {
          case "service":
            return "service" === e.kind;
          case "moment":
            return "story" === e.kind && "moment" === e.eventType;
          case "pro":
            return "service" === e.kind && "pro" === String(e.serviceType || "").toLowerCase();
          case "diy":
            return "service" === e.kind && "diy" === String(e.serviceType || "").toLowerCase();
          default:
            return !0;
        }
      }) : [], [Rt, ot]),
      zt = t => {
        if ("service" === t.kind && t.serviceRecordId) return a = t.serviceRecordId, void e.navigate("TimelineRecord", {
          sourceType: "service_record",
          serviceRecordId: a
        });
        var a;
        "story" !== t.kind || e.navigate("TimelineRecord", {
          sourceType: "story_event",
          storyEventId: t.id
        });
      },
      At = Be ? {
        uri: Be
      } : null,
      Ot = {
        boatType: be?.boat_type || be?.type || null,
        year: be?.year || null,
        make: be?.make || null,
        model: be?.model || null,
        lengthFeet: be?.extra_metadata?.length_feet ?? be?.length_feet ?? null,
        hullMaterial: be?.hull_material || null,
        engineType: be?.engine_type || null,
        engineHours: be?.engine_hours || null,
        registrationNumber: be?.registration_number || null,
        serialNumber: be?.serial_number || null,
        estValue: be?.estimated_value || null,
        purchasePrice: be?.purchase_price || null,
        purchaseDate: be?.purchase_date || null,
        location: be?.location || null
      },
      Mt = Object.values(Ot).some(e => e),
      Wt = Ot.location || null,
      Nt = be?.name || "My boat",
      Lt = `${be?.year || ""} ${be?.make || ""} ${be?.model || ""}`.trim() || "Boat",
      Vt = (0, Y.assetKacId)(be) || b?.params?.kac || b?.params?.kacId || b?.params?.kac_id || null,
      Dt = (0, d.useCallback)(() => ({
        assetId: be?.id || null,
        assetName: Nt,
        assetType: "boat",
        kac: Vt || null,
        ownerId: be?.owner_id || null,
        ownerName: be?.owner_display_name || be?.owner_name || be?.owner?.display_name || null
      }), [be?.id, be?.owner_id, Vt, Nt]),
      Et = (0, d.useMemo)(() => (0, O.getAssetKeeprProsFromMetadata)(be), [be]),
      Ht = (0, d.useCallback)(async e => {
        const t = e?.slug || e?.keepr_pro_slug || e?.profile_slug || null;
        if (t) return t;
        const a = e => {
            const t = String(e || "").trim().replace(/^org:/i, "");
            return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t) ? t : null;
          },
          r = (e = []) => [...new Set(e.map(a).filter(Boolean))],
          o = String(e?.name || e?.displayName || e?.display_name || e?.label || "").split(" \xb7 ")[0].trim(),
          s = r([e?.id, e?.keeprProId, e?.keepr_pro_id, e?.keepr_pro_profile_id]),
          l = r([e?.organization_id, e?.organizationId, e?.org_id, e?.orgId, e?.kpcId, e?.kpc_id]),
          n = (e = []) => (e || []).find(e => e?.slug && "claimed" === e?.claimed_state && ["published", "demo"].includes(e?.publish_status))?.slug || null;
        if (!s.length && !l.length && !o) return null;
        try {
          if (s.length) {
            const {
              data: e,
              error: t
            } = await P.supabase.from("keepr_pros").select("slug,claimed_state,publish_status").in("id", s);
            if (t) throw t;
            const a = n(e);
            if (a) return a;
          }
          if (l.length) {
            const {
              data: e,
              error: t
            } = await P.supabase.from("keepr_pros").select("slug,claimed_state,publish_status").in("organization_id", l);
            if (t) throw t;
            const a = n(e);
            if (a) return a;
          }
          if (o) {
            const {
              data: e,
              error: t
            } = await P.supabase.from("keepr_pros").select("slug,claimed_state,publish_status,name").ilike("name", o).limit(10);
            if (t) throw t;
            const a = n(e);
            if (a) return a;
          }
        } catch (e) {
          console.log("KeeprPro claimed profile lookup skipped:", e);
        }
        return null;
      }, []),
      Kt = (0, d.useCallback)(async t => {
        e?.navigate && t?.id && (0, s.openKeeprCompany)(e, {
          pro: t,
          assetId: be?.id,
          assetName: Nt,
          assetType: "boat",
          sourceScreen: "BoatStory"
        }, !0);
      }, [e, be?.id, Nt, Dt, Ht]),
      qt = (0, d.useCallback)(async t => {
        if (!e?.navigate || !be?.id) return;
        let a = null,
          r = null,
          o = null,
          s = t?.organization_id || t?.provider_org_id || null;
        try {
          if (t?.id) {
            const {
              data: e,
              error: r
            } = await P.supabase.from("asset_threads").select("id").eq("asset_id", be.id).eq("keepr_pro_id", t.id).order("updated_at", {
              ascending: !1
            }).limit(1).maybeSingle();
            if (r) throw r;
            a = e?.id || null;
          }
        } catch (e) {
          console.log("KeeprPro thread lookup skipped:", e);
        }
        try {
          if (t?.id && !s) {
            const {
              data: e,
              error: a
            } = await P.supabase.from("keepr_pros").select("organization_id").eq("id", t.id).maybeSingle();
            if (a) throw a;
            s = e?.organization_id || null;
          }
          if (t?.id && s) {
            const {
              data: e,
              error: t
            } = await P.supabase.from("asset_provider_stewardships").select("id,organization_id,keepr_pro_id").eq("asset_id", be.id).eq("organization_id", s).eq("status", "active").eq("access_scope", "service_stewardship").maybeSingle();
            if (t) throw t;
            r = e || null;
            const {
              data: a,
              error: l
            } = await P.supabase.from("org_members").select("user_id").eq("org_id", s).limit(1);
            if (l) throw l;
            o = (a || [])[0]?.user_id || null;
          }
        } catch (e) {
          console.log("KeeprPro relationship lookup skipped:", e);
        }
        if (!a && r?.id && t?.id) try {
          const e = await (0, N.startOwnerKeeprProRelationshipThread)({
            assetId: be.id,
            assetName: Nt || be.name || "Boat",
            kac: Vt || null,
            keeprProId: t.id,
            keeprProName: t?.name || t?.label || "KeeprPro",
            organizationId: s,
            stewardshipId: r.id,
            providerMemberId: o,
            ownerId: be.owner_id || null
          });
          a = e?.thread?.id || null;
        } catch (e) {
          return void u.default.alert("Could not start conversation", e?.message || "Please try again.");
        }
        e.navigate("RootTabs", {
          screen: "Messages",
          params: (0, N.buildMessagesNavigationParams)({
            scope: "asset",
            assetId: be.id,
            assetName: Nt || be.name || "Boat",
            parentAssetKac: Vt || null,
            keeprProId: t?.id || null,
            keeprProName: t?.name || t?.label || "KeeprPro",
            threadId: a,
            backRoute: "BoatStory",
            backParams: {
              boatId: be.id,
              assetId: be.id
            }
          })
        });
      }, [e, be?.id, be?.name, Nt, Vt]),
      Ft = (0, d.useCallback)(async t => {
        const a = await Ht(t);
        if (a) return void e.navigate("PublicKeeprProProfile", {
          slug: a,
          assetContext: Dt()
        });
        const r = (0, W.buildPrivateKeeprProActionPrefill)({
          assetId: be?.id || null,
          assetName: Nt,
          keeprProId: t?.id || null,
          keeprProLabel: t?.name || t?.label || null,
          assignmentScope: "asset",
          sourceScreen: "boat_story"
        });
        e.navigate("CreateReminder", {
          prefill: r,
          assetId: be?.id || null,
          afterSave: "Notifications"
        });
      }, [e, be?.id, Nt, Dt, Ht]),
      Gt = () => {
        if (!be?.id) return;
        const t = (0, z.buildBoatStory)({
          asset: be,
          heroUri: Be,
          records: Rt || [],
          systems: Qe || [],
          attachments: ve || [],
          heroPlacementId: be?.hero_placement_id || null
        });
        e.navigate("KeeprStory", {
          story: t
        });
      },
      Ut = () => {
        if (!he?.id) return;
        const t = {
          assetId: he.id,
          assetType: "boat",
          title: Lt,
          subtitle: "Boat overview",
          heroUri: Be,
          purchaseDate: he.purchase_date || null,
          purchasePrice: he.purchase_price || null,
          estimatedValue: he.estimated_value || null,
          location: he.location || null,
          context: he.notes || "",
          timeline: (Rt || []).map(e => ({
            id: e.id,
            kind: e.kind,
            title: e.title,
            description: e.description,
            date: e.date,
            provider: e.provider || null,
            serviceType: e.serviceType || null,
            systemName: e.systemName || null,
            cost: e.cost ?? null
          }))
        };
        e.navigate("StoryPrint", {
          story: t
        });
      };
    return de || se && pe ? (0, X.jsxs)(w.SafeAreaView, {
      style: _.layoutStyles.screen,
      children: [(0, X.jsxs)(v.default, {
        style: re.centered,
        children: [(0, X.jsx)(c.default, {}), (0, X.jsx)(x.default, {
          style: {
            marginTop: k.spacing.sm
          },
          children: "Loading boat\u2026"
        })]
      }), (0, X.jsx)(F.default, {
        assetType: "boat",
        visible: Pe,
        onClose: () => Te(!1),
        asset: be,
        navigation: e,
        onOpenStorySheet: Ut,
        onOpenKeeprStory: Gt
      })]
    }) : ce ? (0, X.jsxs)(w.SafeAreaView, {
      style: _.layoutStyles.screen,
      children: [(0, X.jsx)(v.default, {
        style: re.centered,
        children: (0, X.jsx)(x.default, {
          style: {
            color: "red"
          },
          children: ce
        })
      }), (0, X.jsx)(F.default, {
        assetType: "boat",
        visible: Pe,
        onClose: () => Te(!1),
        asset: be,
        navigation: e,
        onOpenStorySheet: Ut,
        onOpenKeeprStory: Gt
      })]
    }) : be ? (0, Q.shouldRenderOwnerV41)(b?.params) ? (0, X.jsxs)(X.Fragment, {
      children: [(0, X.jsx)(J.default, {
        continuity: _r(3885).default && X.jsx(_r(3885).default, {
          asset: be,
          assetName: Nt,
          organizationId: b?.params?.organizationId
        }, be.id),
        manufacturerResource: (!ie || ie === "null") && manufacturerResource?.boatId === be?.id ? manufacturerResource : null,
        onNotebooks: () => e.navigate("AssetNotebooks", {
          assetId: be?.id,
          assetName: Nt,
          assetType: "boat"
        }),
        onMore: () => e.navigate("PersonalModule", {
          screen: "PersonalTabs",
          params: {
            screen: "More"
          }
        }),
        onMessages: xt,
        onReports: () => Te(!0),
        onEdit: wt,
        systems: Qe,
        documents: we,
        photos: ve,
        records: Rt,
        sourceHistory: (0, X.jsxs)(X.Fragment, {
          children: [(0, X.jsx)(t.default, {
            assetId: be?.id
          }), (0, X.jsx)(r.default, {
            assetId: be?.id
          })]
        }),
        onRecord: zt,
        onAddStory: _t,
        name: Nt,
        meta: Ot,
        kac: Vt,
        hero: At,
        onBack: ht,
        onCurrent: () => e.setParams(Q.currentStoryParams),
        onGallery: At ? gt : vt,
        onSystems: kt,
        onDocuments: () => yt("all"),
        onKai: () => T({
          assetId: be?.id,
          assetName: Nt
        }),
        actions: (0, X.jsx)(G.default, {
          assetId: be?.id,
          assetName: Nt,
          assetType: "boat",
          navigation: e
        }),
        diagnostics: (0, X.jsx)(U.default, {
          asset: be,
          systems: Qe,
          resources: ve,
          serviceRecords: Ne,
          storyEvents: Fe,
          onOpenSystems: kt,
          onOpenAttachments: bt,
          onOpenTimeline: _t,
          onEditAsset: wt,
          onAskKai: () => T({
            assetId: be?.id,
            assetName: Nt
          })
        }),
        providers: (0, X.jsx)(a.default, {
          inline: true,
          assetId: be?.id,
          organizationId: ie && ie !== "null" ? ie : null,
          savedCompanies: Et,
          onCompanyProfile: Kt,
          onCompanyMessage: qt,
          onCompanyService: Ft
        }),
        publicStory: (0, X.jsx)(A.default, {
          asset: be,
          assetName: Nt,
          onOpenSettings: jt
        }),
        assetId: be.id,
        onSwitchBoat: !b?.params?.organizationId || b.params.organizationId === "null" ? () => et(true) : undefined
      }), (0, X.jsx)(F.default, {
        assetType: "boat",
        visible: Pe,
        onClose: () => Te(!1),
        asset: be,
        navigation: e,
        onOpenStorySheet: Ut,
        onOpenKeeprStory: Gt
      }), (0, X.jsx)(h.default, {
        visible: Ze,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => et(!1),
        children: (0, X.jsx)(v.default, {
          style: re.modalBackdrop,
          children: (0, X.jsxs)(v.default, {
            style: re.modalCard,
            children: [(0, X.jsxs)(v.default, {
              style: re.modalHeaderRow,
              children: [(0, X.jsx)(v.default, {
                style: {
                  flex: 1
                },
                children: (0, X.jsx)(x.default, {
                  style: re.modalTitle,
                  children: "Select boat"
                })
              }), (0, X.jsxs)(j.default, {
                onPress: Tt,
                style: re.modalMiniBtn,
                activeOpacity: .85,
                children: [(0, X.jsx)(l.Ionicons, {
                  name: "chatbubble-ellipses-outline",
                  size: 16,
                  color: k.colors.textPrimary
                }), (0, X.jsx)(x.default, {
                  style: re.modalMiniBtnText,
                  children: "Add Asset with Kai"
                })]
              }), (0, X.jsx)(j.default, {
                onPress: () => et(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, X.jsx)(l.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: k.colors.textMuted
                })
              })]
            }), (0, X.jsx)(y.default, {
              showsVerticalScrollIndicator: !1,
              contentContainerStyle: {
                paddingVertical: k.spacing.sm
              },
              children: ne.map(e => {
                const t = e.id === be?.id;
                return (0, X.jsxs)(j.default, {
                  style: [re.modalBoatRow, t && re.modalBoatRowActive],
                  onPress: () => Ct(e),
                  activeOpacity: .85,
                  children: [(0, X.jsx)(l.Ionicons, {
                    name: "boat-outline",
                    size: 18,
                    color: t ? k.colors.textPrimary : k.colors.textMuted
                  }), (0, X.jsxs)(v.default, {
                    style: {
                      marginLeft: k.spacing.sm,
                      flex: 1
                    },
                    children: [(0, X.jsx)(x.default, {
                      style: re.modalBoatName,
                      numberOfLines: 1,
                      children: e.name || "Untitled boat"
                    }), !!e.location && (0, X.jsx)(x.default, {
                      style: re.modalBoatMeta,
                      numberOfLines: 1,
                      children: e.location
                    })]
                  }), t && (0, X.jsx)(l.Ionicons, {
                    name: "checkmark",
                    size: 18,
                    color: k.colors.accentGreen
                  })]
                }, e.id);
              })
            })]
          })
        })
      })]
    }) : (0, X.jsxs)(w.SafeAreaView, {
      style: _.layoutStyles.screen,
      children: [(0, X.jsxs)(y.default, {
        ref: tt,
        contentContainerStyle: re.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [Q.ownerExperienceV41Enabled && (0, X.jsx)(Z, {
          label: "Owner Overview V4.1",
          icon: "sparkles-outline",
          onPress: () => e.setParams(Object.assign({}, Q.currentStoryParams, {
            ownerOverviewV4: !0,
            ownerOverviewV41: !0
          }))
        }), (0, X.jsxs)(v.default, {
          style: re.headerRow,
          children: [(0, X.jsx)(j.default, {
            onPress: ht,
            style: re.backButton,
            hitSlop: {
              top: 10,
              bottom: 10,
              left: 10,
              right: 10
            },
            children: (0, X.jsx)(l.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: k.colors.textPrimary
            })
          }), (0, X.jsxs)(v.default, {
            style: re.headerTitleCol,
            children: [(0, X.jsxs)(x.default, {
              style: re.headerTitle,
              children: [Nt, " Story"]
            }), (0, X.jsx)(x.default, {
              style: re.headerSubtitle,
              children: "A home for everything you own."
            })]
          })]
        }), (0, X.jsxs)(v.default, {
          style: re.boatPickerRow,
          children: [(0, X.jsx)(v.default, {
            style: {
              flex: 1
            }
          }), (0, X.jsxs)(j.default, {
            style: re.reportsButton,
            activeOpacity: .9,
            onPress: () => Te(!0),
            children: [(0, X.jsx)(l.Ionicons, {
              name: "documents-outline",
              size: 14,
              color: k.colors.textPrimary
            }), (0, X.jsx)(x.default, {
              style: re.reportsButtonText,
              children: "Reports"
            })]
          }), (0, X.jsx)(j.default, {
            style: re.addBoatCircle,
            activeOpacity: .9,
            onPress: Pt,
            children: (0, X.jsx)(l.Ionicons, {
              name: "add-circle",
              size: 35,
              color: "white"
            })
          }), (0, X.jsxs)(j.default, {
            style: re.boatPickerButton,
            activeOpacity: .9,
            onPress: () => et(!0),
            children: [(0, X.jsx)(l.Ionicons, {
              name: "boat-outline",
              size: 14,
              color: k.colors.textPrimary
            }), (0, X.jsx)(x.default, {
              style: re.boatPickerButtonText,
              numberOfLines: 1,
              children: Nt
            }), (0, X.jsx)(l.Ionicons, {
              name: "chevron-down",
              size: 14,
              color: k.colors.textSecondary
            })]
          })]
        }), (0, X.jsx)(v.default, {
          style: re.quickActionsRow,
          children: (0, X.jsxs)(y.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: re.quickActionsScroll,
            children: [(0, X.jsx)(Z, {
              label: "Timeline",
              icon: "time-outline",
              onPress: () => {
                tt.current && null != at && tt.current.scrollTo({
                  y: at - 24,
                  animated: !0
                });
              }
            }), (0, X.jsx)(Z, {
              label: "Systems",
              icon: "grid-outline",
              onPress: kt
            }), (0, X.jsx)(Z, {
              label: "Attachments",
              icon: "attach-outline",
              onPress: () => yt("all")
            }), (0, X.jsx)(Z, {
              label: "Message",
              icon: "chatbubble-ellipses-outline",
              onPress: xt
            }), (0, X.jsx)(Z, {
              label: "Add to Timeline",
              icon: "add-circle-outline",
              onPress: _t
            }), (0, X.jsx)(Z, {
              label: "Edit boat",
              icon: "create-outline",
              onPress: wt
            }), (0, X.jsx)(Z, {
              label: "Transfer",
              icon: "swap-horizontal-outline",
              onPress: () => {
                be?.id && dt(!0);
              }
            }), (0, X.jsx)(Z, {
              label: "Delete boat",
              icon: "trash-outline",
              onPress: () => {
                be?.id && lt(!0);
              }
            })]
          })
        }), (0, X.jsxs)(v.default, {
          style: [re.heroCard, oe && re.heroCardWide],
          children: [(0, X.jsxs)(v.default, {
            style: [re.heroImageWrap, oe && re.heroImageWrapWide],
            children: [At ? (0, X.jsxs)(j.default, {
              activeOpacity: .9,
              onPress: gt,
              style: re.heroTouchable,
              children: [(0, X.jsx)(p.default, {
                source: At,
                style: [re.heroImage, oe && re.heroImageWide],
                resizeMode: "contain"
              }), (0, X.jsx)(v.default, {
                style: re.heroOverlayIcon,
                children: (0, X.jsx)(l.Ionicons, {
                  name: "images-outline",
                  size: 18,
                  color: "white"
                })
              })]
            }) : (0, X.jsxs)(j.default, {
              style: re.heroPlaceholder,
              activeOpacity: .85,
              onPress: vt,
              children: [(0, X.jsx)(l.Ionicons, {
                name: "image-outline",
                size: 28,
                color: k.colors.textMuted
              }), (0, X.jsx)(x.default, {
                style: re.heroPlaceholderText,
                children: "Add Hero Photo"
              })]
            }), Ae && (0, X.jsx)(v.default, {
              style: re.heroSpinner,
              children: (0, X.jsx)(c.default, {
                size: "small",
                color: "white"
              })
            })]
          }), (0, X.jsxs)(v.default, {
            style: [re.heroMeta, oe && re.heroMetaWide],
            children: [(0, X.jsx)(x.default, {
              style: re.heroTitle,
              numberOfLines: 1,
              children: Nt
            }), !!Wt && (0, X.jsx)(x.default, {
              style: re.heroSubtitle,
              numberOfLines: 1,
              children: Wt
            }), !!Mt && (0, X.jsxs)(v.default, {
              style: re.metaGrid,
              children: [!!Ot.year && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Year"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.year
                })]
              }), !!Ot.make && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Make"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.make
                })]
              }), !!Ot.model && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Model"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.model
                })]
              }), !!Ot.lengthFeet && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Length"
                }), (0, X.jsxs)(x.default, {
                  style: re.metaValue,
                  children: [Ot.lengthFeet, " ft"]
                })]
              }), !!Ot.engineHours && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Engine Hours"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Number(Ot.engineHours).toLocaleString()
                })]
              }), !!Ot.engineType && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Engine"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.engineType
                })]
              }), !!Ot.registrationNumber && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Registration"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.registrationNumber
                })]
              }), !!Ot.serialNumber && (0, X.jsxs)(v.default, {
                style: re.metaTile,
                children: [(0, X.jsx)(x.default, {
                  style: re.metaLabel,
                  children: "Serial"
                }), (0, X.jsx)(x.default, {
                  style: re.metaValue,
                  children: Ot.serialNumber
                })]
              })]
            }), !!Ce && (0, X.jsx)(v.default, {
              style: {
                marginTop: k.spacing.md
              },
              children: (0, X.jsx)(B.default, {
                mode: "asset",
                progress: Ce,
                loading: !1,
                onPress: It,
                onStepPress: e => {
                  "system" === e && kt(), "record" === e && _t(), "proof" === e && bt();
                }
              })
            }), Et.length ? Et.map(e => (0, X.jsx)(M.default, {
              keeprPro: e,
              assignmentScope: "asset",
              assetName: Nt,
              relationshipLabel: "Linked Service Partner",
              onRequestService: () => Ft(e),
              onMessage: () => qt(e),
              onViewKeeprPro: () => Kt(e)
            }, e.id || e.name)) : null, (0, X.jsxs)(j.default, {
              style: re.primaryAddBtn,
              onPress: bt,
              children: [(0, X.jsx)(l.Ionicons, {
                name: "attach-outline",
                size: 18,
                color: "#fff"
              }), (0, X.jsx)(x.default, {
                style: re.primaryAddBtnText,
                children: "Add receipts, warranties, docs"
              })]
            }), (0, X.jsx)(A.default, {
              asset: be,
              assetName: Nt,
              onOpenSettings: jt
            })]
          })]
        }), (0, X.jsx)(G.default, {
          assetId: be?.id,
          assetName: Nt,
          assetType: "boat",
          navigation: e
        }), (0, X.jsx)(v.default, {
          children: (0, X.jsx)(U.default, {
            asset: be,
            systems: Qe,
            resources: ve,
            serviceRecords: Ne,
            storyEvents: Fe,
            onOpenSystems: kt,
            onOpenAttachments: bt,
            onOpenTimeline: _t,
            onEditAsset: wt,
            onAskKai: () => T({
              assetId: be?.id,
              assetName: Nt
            })
          })
        }), (0, X.jsxs)(v.default, {
          onLayout: e => rt(e.nativeEvent.layout.y),
          style: re.sectionCard,
          children: [(0, X.jsxs)(v.default, {
            style: re.sectionHeader,
            children: [(0, X.jsx)(x.default, {
              style: re.sectionTitle,
              children: "Timeline"
            }), (0, X.jsx)(v.default, {
              style: {
                flex: 1
              }
            }), (Ee || Ue) && (0, X.jsx)(c.default, {
              size: "small"
            }), (0, X.jsx)(Z, {
              label: "Add To Timeline",
              icon: "add-circle-outline",
              onPress: _t
            })]
          }), (!!Ke || !!Ye) && (0, X.jsx)(x.default, {
            style: re.sectionError,
            children: Ke || Ye || "Could not load timeline."
          }), (0, X.jsxs)(v.default, {
            style: re.filterRow,
            children: [(0, X.jsx)(ee, {
              label: "All",
              active: "all" === ot,
              onPress: () => st("all")
            }), (0, X.jsx)(ee, {
              label: "Service",
              active: "service" === ot,
              onPress: () => st("service")
            }), (0, X.jsx)(ee, {
              label: "Moments",
              active: "moment" === ot,
              onPress: () => st("moment")
            }), (0, X.jsx)(ee, {
              label: "Pro",
              active: "pro" === ot,
              onPress: () => st("pro")
            }), (0, X.jsx)(ee, {
              label: "DIY",
              active: "diy" === ot,
              onPress: () => st("diy")
            })]
          }), 0 === Bt.length ? (0, X.jsx)(v.default, {
            style: {
              paddingVertical: k.spacing.md
            },
            children: (0, X.jsx)(x.default, {
              style: re.emptyTimelineText,
              children: "No timeline items yet. Log your first service record or add a story event."
            })
          }) : (0, X.jsx)(v.default, {
            style: {
              marginTop: k.spacing.sm
            },
            children: Bt.map(e => (0, X.jsx)(te, {
              item: e,
              onPress: zt,
              hasAttachment: "service" === e.kind && !!Ve?.[e.serviceRecordId]
            }, `${e.kind}-${e.id}`))
          })]
        })]
      }), !!be?.id && (0, X.jsx)(q.default, {
        label: "Add a quick event",
        onPress: () => e.navigate("CreateEvent", {
          assetId: be.id,
          assetType: "boat",
          assetName: be.name || "Boat"
        })
      }), (0, X.jsx)(h.default, {
        visible: Ze,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => et(!1),
        children: (0, X.jsx)(v.default, {
          style: re.modalBackdrop,
          children: (0, X.jsxs)(v.default, {
            style: re.modalCard,
            children: [(0, X.jsxs)(v.default, {
              style: re.modalHeaderRow,
              children: [(0, X.jsx)(v.default, {
                style: {
                  flex: 1
                },
                children: (0, X.jsx)(x.default, {
                  style: re.modalTitle,
                  children: "Select boat"
                })
              }), (0, X.jsxs)(j.default, {
                onPress: Tt,
                style: re.modalMiniBtn,
                activeOpacity: .85,
                children: [(0, X.jsx)(l.Ionicons, {
                  name: "chatbubble-ellipses-outline",
                  size: 16,
                  color: k.colors.textPrimary
                }), (0, X.jsx)(x.default, {
                  style: re.modalMiniBtnText,
                  children: "Add Asset with Kai"
                })]
              }), (0, X.jsx)(j.default, {
                onPress: () => et(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, X.jsx)(l.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: k.colors.textMuted
                })
              })]
            }), (0, X.jsx)(y.default, {
              showsVerticalScrollIndicator: !1,
              contentContainerStyle: {
                paddingVertical: k.spacing.sm
              },
              children: ne.map(e => {
                const t = e.id === be?.id;
                return (0, X.jsxs)(j.default, {
                  style: [re.modalBoatRow, t && re.modalBoatRowActive],
                  onPress: () => Ct(e),
                  activeOpacity: .85,
                  children: [(0, X.jsx)(l.Ionicons, {
                    name: "boat-outline",
                    size: 18,
                    color: t ? k.colors.textPrimary : k.colors.textMuted
                  }), (0, X.jsxs)(v.default, {
                    style: {
                      marginLeft: k.spacing.sm,
                      flex: 1
                    },
                    children: [(0, X.jsx)(x.default, {
                      style: re.modalBoatName,
                      numberOfLines: 1,
                      children: e.name || "Untitled boat"
                    }), !!e.location && (0, X.jsx)(x.default, {
                      style: re.modalBoatMeta,
                      numberOfLines: 1,
                      children: e.location
                    })]
                  }), t && (0, X.jsx)(l.Ionicons, {
                    name: "checkmark",
                    size: 18,
                    color: k.colors.accentGreen
                  })]
                }, e.id);
              })
            })]
          })
        })
      }), (0, X.jsx)(h.default, {
        visible: it,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => lt(!1),
        children: (0, X.jsx)(v.default, {
          style: re.modalBackdrop,
          children: (0, X.jsxs)(v.default, {
            style: re.modalCard,
            children: [(0, X.jsxs)(v.default, {
              style: re.modalHeaderRow,
              children: [(0, X.jsx)(x.default, {
                style: re.modalTitle,
                children: "Delete boat?"
              }), (0, X.jsx)(j.default, {
                onPress: () => lt(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, X.jsx)(l.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: k.colors.textMuted
                })
              })]
            }), (0, X.jsx)(x.default, {
              style: re.modalBodyText,
              children: "This will soft-delete the boat (sets deleted_at). You can restore it later from admin tooling if needed."
            }), (0, X.jsxs)(v.default, {
              style: re.modalButtonRow,
              children: [(0, X.jsx)(j.default, {
                style: [re.modalButton, re.modalButtonGhost],
                onPress: () => lt(!1),
                activeOpacity: .85,
                disabled: ct,
                children: (0, X.jsx)(x.default, {
                  style: re.modalButtonGhostText,
                  children: "Cancel"
                })
              }), (0, X.jsx)(j.default, {
                style: [re.modalButton, {
                  backgroundColor: k.colors.danger || "#DC2626"
                }],
                onPress: async () => {
                  if (be?.id) {
                    ut(!0);
                    try {
                      const {
                        error: t
                      } = await P.supabase.from("assets").update({
                        deleted_at: new Date().toISOString()
                      }).eq("id", be.id);
                      if (t) return console.error("soft delete boat error", t), void u.default.alert("Couldn\u2019t delete", t?.message || "Nothing was deleted.");
                      lt(!1), u.default.alert("Deleted", "This boat was removed from your account."), e.reset({
                        index: 0,
                        routes: [{
                          name: "RootTabs",
                          state: {
                            index: 0,
                            routes: [{
                              name: "Dashboard"
                            }]
                          }
                        }]
                      });
                    } catch (e) {
                      console.log("handleConfirmRemove boat error:", e), u.default.alert("Couldn\u2019t delete", e?.message || "Nothing was deleted.");
                    } finally {
                      ut(!1);
                    }
                  }
                },
                activeOpacity: .9,
                disabled: ct,
                children: ct ? (0, X.jsx)(c.default, {
                  color: "white"
                }) : (0, X.jsx)(x.default, {
                  style: re.modalButtonPrimaryText,
                  children: "Delete"
                })
              })]
            })]
          })
        })
      }), (0, X.jsx)(F.default, {
        assetType: "boat",
        visible: Pe,
        onClose: () => Te(!1),
        asset: be,
        navigation: e,
        onOpenStorySheet: Ut,
        onOpenKeeprStory: Gt
      }), (0, X.jsx)($.default, {
        visible: nt,
        onClose: () => dt(!1),
        assetId: be?.id,
        assetType: "boat",
        assetName: Nt
      })]
    }) : (0, X.jsxs)(w.SafeAreaView, {
      style: _.layoutStyles.screen,
      children: [(0, X.jsxs)(v.default, {
        style: re.centered,
        children: [(0, X.jsx)(x.default, {
          style: re.appTitle,
          children: "Keepr \u2013 Add your Boat to Keepr."
        }), (0, X.jsx)(x.default, {
          style: re.appSubtitle,
          children: "This is where the living record of your boat will grow over time."
        }), (0, X.jsx)(x.default, {
          style: re.appSubtitle,
          children: "Your center console, cruiser, sailboat, or runabout \u2014 add them all."
        }), (0, X.jsx)(v.default, {
          style: {
            height: 10
          }
        }), (0, X.jsx)(x.default, {
          style: {
            color: k.colors.textSecondary
          },
          children: "You don\u2019t have a boat added yet."
        }), (0, X.jsx)(v.default, {
          style: {
            height: 14
          }
        }), (0, X.jsxs)(j.default, {
          style: re.emptyPrimaryBtn,
          onPress: Pt,
          activeOpacity: .9,
          children: [(0, X.jsx)(l.Ionicons, {
            name: "add",
            size: 18,
            color: "white"
          }), (0, X.jsx)(x.default, {
            style: re.emptyPrimaryBtnText,
            children: "Add a boat"
          })]
        }), (0, X.jsx)(v.default, {
          style: {
            height: 8
          }
        }), (0, X.jsxs)(j.default, {
          style: re.emptySecondaryBtn,
          onPress: Tt,
          activeOpacity: .9,
          children: [(0, X.jsx)(l.Ionicons, {
            name: "sparkles-outline",
            size: 18,
            color: k.colors.textPrimary
          }), (0, X.jsx)(x.default, {
            style: re.emptySecondaryBtnText,
            children: "Add Asset with Kai"
          })]
        })]
      }), (0, X.jsx)(F.default, {
        assetType: "boat",
        visible: Pe,
        onClose: () => Te(!1),
        asset: be,
        navigation: e,
        onOpenStorySheet: Ut,
        onOpenKeeprStory: Gt
      })]
    });
  }
  const re = b.default.create({
    scrollContent: {
      paddingHorizontal: k.spacing.lg,
      paddingBottom: 2 * k.spacing.xl
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: k.spacing.lg
    },
    appTitle: Object.assign({}, k.typography.title),
    appSubtitle: Object.assign({}, k.typography.subtitle, {
      marginTop: 2
    }),
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: k.spacing.lg,
      marginBottom: k.spacing.sm
    },
    backButton: {
      marginRight: k.spacing.sm,
      paddingRight: k.spacing.sm,
      paddingVertical: 4
    },
    headerTitleCol: {
      flex: 1
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: "800",
      color: k.colors.textPrimary
    },
    headerSubtitle: {
      fontSize: 12,
      color: k.colors.textSecondary,
      marginTop: 2
    },
    boatPickerRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: k.spacing.md,
      gap: k.spacing.sm
    },
    boatPickerLabel: {
      fontSize: 12,
      color: k.colors.textMuted,
      fontWeight: "700"
    },
    boatPickerSubtitle: {
      fontSize: 13,
      color: k.colors.textPrimary,
      fontWeight: "700",
      marginTop: 2
    },
    addBoatCircle: Object.assign({
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: k.colors.brandBlue,
      alignItems: "center",
      justifyContent: "center"
    }, k.shadows.subtle),
    boatPickerButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surface,
      maxWidth: 200
    },
    boatPickerButtonText: {
      fontSize: 12,
      fontWeight: "700",
      color: k.colors.textPrimary,
      maxWidth: 140
    },
    quickActionsRow: {
      marginBottom: k.spacing.md
    },
    quickActionsScroll: {
      paddingRight: k.spacing.lg
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surface,
      marginRight: 8
    },
    chipPrimary: {
      backgroundColor: k.colors.brandBlue,
      borderColor: k.colors.brandBlue
    },
    chipLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: k.colors.textPrimary
    },
    chipLabelPrimary: {
      color: "white"
    },
    heroCard: Object.assign({
      borderRadius: k.radius.xl,
      backgroundColor: k.colors.surface,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      overflow: "hidden"
    }, k.shadows.subtle, {
      marginBottom: k.spacing.lg
    }),
    heroImageWrap: {
      width: "100%",
      aspectRatio: 1.3333333333333333,
      maxHeight: 620,
      overflow: "hidden",
      backgroundColor: "#EEF2F6",
      borderRadius: k.radius.lg
    },
    heroImage: {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      backgroundColor: k.colors.surface,
      borderRadius: k.radius.md
    },
    heroTouchable: {
      width: "100%",
      height: "100%",
      padding: 10,
      backgroundColor: "#EEF2F6"
    },
    heroOverlayIcon: {
      position: "absolute",
      right: 10,
      top: 10,
      backgroundColor: "rgba(15,23,42,0.6)",
      borderRadius: 999,
      padding: 6
    },
    primaryAddBtn: {
      marginTop: 12,
      backgroundColor: k.colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    },
    primaryAddBtnText: {
      color: "#fff",
      fontWeight: "600"
    },
    heroCardWide: {
      flexDirection: "row",
      alignItems: "stretch"
    },
    heroImageWrapWide: {
      width: 0,
      flex: 1.35,
      minHeight: 280
    },
    heroMetaWide: {
      flex: 1
    },
    heroPlaceholder: {
      width: "100%",
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    },
    heroPlaceholderText: {
      color: k.colors.textMuted,
      fontWeight: "700"
    },
    heroSpinner: {
      position: "absolute",
      right: 10,
      bottom: 10,
      backgroundColor: "rgba(15,23,42,0.65)",
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 8
    },
    heroMeta: {
      padding: k.spacing.lg
    },
    heroTitle: {
      fontSize: 18,
      fontWeight: "900",
      color: k.colors.textPrimary
    },
    heroSubtitle: {
      fontSize: 12,
      color: k.colors.textSecondary,
      marginTop: 3
    },
    metaGrid: {
      marginTop: k.spacing.md,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10
    },
    metaTile: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: k.radius.lg,
      backgroundColor: k.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      minWidth: 110
    },
    metaLabel: {
      fontSize: 11,
      color: k.colors.textMuted,
      fontWeight: "800"
    },
    metaValue: {
      fontSize: 13,
      color: k.colors.textPrimary,
      fontWeight: "800",
      marginTop: 3
    },
    sectionCard: Object.assign({
      borderRadius: k.radius.xl,
      backgroundColor: k.colors.surface,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      padding: k.spacing.lg
    }, k.shadows.subtle, {
      marginBottom: k.spacing.xl
    }),
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: k.spacing.sm
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: k.colors.textPrimary
    },
    sectionError: {
      color: "#ef4444",
      marginBottom: k.spacing.sm
    },
    filterRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: k.spacing.sm
    },
    filterChip: {
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surface
    },
    filterChipActive: {
      borderColor: k.colors.brandBlue,
      backgroundColor: k.colors.surfaceSubtle
    },
    filterChipLabel: {
      fontSize: 12,
      fontWeight: "800",
      color: k.colors.textSecondary
    },
    filterChipLabelActive: {
      color: k.colors.textPrimary
    },
    emptyTimelineText: {
      color: k.colors.textSecondary,
      lineHeight: 18
    },
    timelineRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: k.colors.borderSubtle
    },
    timelineIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: k.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 2
    },
    timelineTopRow: {
      flexDirection: "row",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: 10
    },
    timelineTitle: {
      fontSize: 13,
      fontWeight: "900",
      color: k.colors.textPrimary,
      flex: 1
    },
    timelineDate: {
      fontSize: 11,
      color: k.colors.textMuted,
      fontWeight: "700"
    },
    timelineSubtitle: {
      fontSize: 12,
      color: k.colors.textSecondary,
      marginTop: 4,
      lineHeight: 16
    },
    timelineMetaRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 8
    },
    metaPill: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surfaceSubtle
    },
    metaPillText: {
      fontSize: 11,
      fontWeight: "800",
      color: k.colors.textSecondary
    },
    emptyPrimaryBtn: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: k.radius.pill,
      backgroundColor: k.colors.brandBlue
    }, k.shadows.subtle),
    emptyPrimaryBtnText: {
      color: "white",
      fontWeight: "800"
    },
    emptySecondaryBtn: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surface
    }, k.shadows.subtle),
    emptySecondaryBtnText: {
      color: k.colors.textPrimary,
      fontWeight: "800"
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.45)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: k.spacing.lg
    },
    modalCard: {
      backgroundColor: k.colors.surface,
      borderRadius: k.radius.lg,
      padding: k.spacing.lg,
      width: "100%",
      maxWidth: 420,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle
    },
    modalHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: k.spacing.sm,
      alignItems: "center"
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: k.colors.textPrimary
    },
    modalBodyText: {
      fontSize: 12,
      color: k.colors.textSecondary,
      lineHeight: 18,
      marginTop: k.spacing.sm
    },
    modalMiniBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: k.radius.pill,
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surfaceSubtle
    },
    modalMiniBtnText: {
      fontSize: 12,
      fontWeight: "900",
      color: k.colors.textPrimary
    },
    modalBoatRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: k.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: k.colors.borderSubtle
    },
    modalBoatRowActive: {
      backgroundColor: k.colors.surfaceSubtle
    },
    modalBoatName: {
      fontSize: 14,
      fontWeight: "800",
      color: k.colors.textPrimary
    },
    modalBoatMeta: {
      fontSize: 12,
      color: k.colors.textMuted
    },
    modalButtonRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: k.spacing.lg,
      gap: k.spacing.sm
    },
    modalButton: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: k.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      minWidth: 100
    },
    modalButtonGhost: {
      borderWidth: 1,
      borderColor: k.colors.borderSubtle,
      backgroundColor: k.colors.surface
    },
    reportsButton: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: k.radius.pill,
      backgroundColor: k.colors.surface,
      borderWidth: 1,
      borderColor: k.colors.border
    }, k.shadows.sm),
    reportsButtonText: {
      fontSize: 13,
      fontWeight: "800",
      color: k.colors.textPrimary
    }
  });
}, 1590, [3854, 3825, 3849, 1311, 799, 811, 481, 11, 405, 810, 272, 909, 761, 17, 170, 86, 281, 480, 147, 406, 79, 1150, 1398, 783, 1460, 407, 1399, 1294, 1477, 1580, 1556, 1403, 1407, 1414, 958, 803, 1485, 804, 1484, 1578, 1557, 1558, 1559, 1562, 1591, 1502, 1548, 1340, 202]);
