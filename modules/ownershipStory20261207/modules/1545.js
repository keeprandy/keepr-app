__d(function (g, _r, i, _a, m, _e, _d) {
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
      return Y;
    }
  });
  var t = _r(_d[0]),
    r = _r(_d[1]),
    o = e(_r(_d[2])),
    s = e(_r(_d[3])),
    a = _r(_d[4]),
    l = _r(_d[5]),
    n = _r(_d[6]),
    d = _r(_d[7]),
    c = e(_r(_d[8])),
    u = e(_r(_d[9])),
    h = e(_r(_d[10])),
    p = e(_r(_d[11])),
    f = e(_r(_d[12]));
  _r(_d[13]);
  var y = e(_r(_d[14])),
    b = e(_r(_d[15])),
    x = e(_r(_d[16])),
    j = e(_r(_d[17])),
    S = (e(_r(_d[18])), e(_r(_d[19]))),
    v = e(_r(_d[20])),
    w = _r(_d[21]),
    P = _r(_d[22]),
    T = _r(_d[23]),
    C = _r(_d[24]),
    _ = _r(_d[25]),
    k = _r(_d[26]),
    I = function (e) {
      if (e && e.__esModule) return e;
      var t = {};
      return e && Object.keys(e).forEach(function (r) {
        var o = Object.getOwnPropertyDescriptor(e, r);
        Object.defineProperty(t, r, o.get ? o : {
          enumerable: !0,
          get: function () {
            return e[r];
          }
        });
      }), t.default = e, t;
    }(_r(_d[27])),
    R = _r(_d[28]),
    O = e(R),
    B = _r(_d[29]),
    A = e(_r(_d[30])),
    z = _r(_d[31]),
    H = e(z),
    W = _r(_d[32]),
    D = _r(_d[33]),
    L = _r(_d[34]),
    V = _r(_d[35]),
    M = _r(_d[36]),
    N = e(_r(_d[37])),
    E = e(_r(_d[38])),
    K = e(_r(_d[39])),
    q = e(_r(_d[40])),
    F = _r(_d[41]);
  function U({
    label: e,
    icon: t,
    onPress: r,
    isPrimary: o
  }) {
    return (0, F.jsxs)(j.default, {
      style: [J.chip, o && J.chipPrimary],
      activeOpacity: .85,
      onPress: r,
      children: [t && (0, F.jsx)(l.Ionicons, {
        name: t,
        size: 14,
        color: o ? "white" : T.colors.textSecondary,
        style: {
          marginRight: 6
        }
      }), (0, F.jsx)(x.default, {
        numberOfLines: 1,
        style: [J.chipLabel, o && J.chipLabelPrimary],
        children: e
      })]
    });
  }
  function $({
    label: e,
    active: t,
    onPress: r
  }) {
    return (0, F.jsx)(j.default, {
      onPress: r,
      activeOpacity: .85,
      style: [J.filterChip, t && J.filterChipActive],
      children: (0, F.jsx)(x.default, {
        style: [J.filterChipLabel, t && J.filterChipLabelActive],
        children: e
      })
    });
  }
  function G({
    item: e,
    onPress: t,
    hasAttachment: r
  }) {
    const o = "service" === e.kind,
      s = o ? "pro" === e.serviceType ? "briefcase-outline" : (e.serviceType, "construct-outline") : "sparkles-outline",
      a = [];
    o && e.systemName && a.push(e.systemName), o && e.provider && a.push(e.provider), !o && e.description && a.push(e.description);
    const n = a.filter(Boolean).join(" \xb7 "),
      d = e.attribution || null;
    return (0, F.jsxs)(j.default, {
      activeOpacity: .85,
      onPress: () => t?.(e),
      style: J.timelineRow,
      children: [(0, F.jsx)(v.default, {
        style: J.timelineIcon,
        children: (0, F.jsx)(l.Ionicons, {
          name: s,
          size: 16,
          color: T.colors.textPrimary
        })
      }), (0, F.jsxs)(v.default, {
        style: {
          flex: 1
        },
        children: [(0, F.jsxs)(v.default, {
          style: J.timelineTopRow,
          children: [(0, F.jsx)(x.default, {
            style: J.timelineTitle,
            numberOfLines: 1,
            children: e.title || (o ? "Service visit" : "Story update")
          }), (0, F.jsx)(x.default, {
            style: J.timelineDate,
            children: e.dateLabel || (e.date ? (0, k.formatKeeprDate)(e.date) : "")
          })]
        }), !!n && (0, F.jsx)(x.default, {
          style: J.timelineSubtitle,
          numberOfLines: 2,
          children: n
        }), !!d && (0, F.jsx)(x.default, {
          style: J.timelineSubtitle,
          numberOfLines: 1,
          children: d
        }), (0, F.jsx)(v.default, {
          style: J.timelineMetaRow,
          children: o ? (0, F.jsxs)(F.Fragment, {
            children: [!!e.cost && (0, F.jsxs)(v.default, {
              style: J.metaPill,
              children: [(0, F.jsx)(l.Ionicons, {
                name: "cash-outline",
                size: 14,
                color: T.colors.textSecondary
              }), (0, F.jsx)(x.default, {
                style: J.metaPillText,
                children: "number" == typeof e.cost ? `$${e.cost.toLocaleString()}` : String(e.cost)
              })]
            }), !!r && (0, F.jsxs)(v.default, {
              style: J.metaPill,
              children: [(0, F.jsx)(l.Ionicons, {
                name: "images-outline",
                size: 14,
                color: T.colors.textSecondary
              }), (0, F.jsx)(x.default, {
                style: J.metaPillText,
                children: "Photos"
              })]
            })]
          }) : (0, F.jsxs)(v.default, {
            style: J.metaPill,
            children: [(0, F.jsx)(l.Ionicons, {
              name: "book-outline",
              size: 14,
              color: T.colors.textSecondary
            }), (0, F.jsx)(x.default, {
              style: J.metaPillText,
              children: "Story"
            })]
          })
        })]
      }), (0, F.jsx)(l.Ionicons, {
        name: "chevron-forward",
        size: 16,
        color: T.colors.textMuted
      })]
    });
  }
  function Y({
    navigation: e,
    route: b
  }) {
    const {
        openConversation: Y
      } = (0, t.useKaiContext)(),
      {
        width: Q
      } = (0, S.default)(),
      X = Q >= 980,
      Z = b?.params?.assetId ?? b?.params?.homeId ?? null,
      ee = (0, d.useCallback)(async e => {
        if (e) try {
          const {
            data: t,
            error: r
          } = await _.supabase.rpc("get_asset_keepr_progress", {
            p_asset_id: e
          });
          if (r) return console.log("Asset progress load failed", r), void pe(null);
          const o = Array.isArray(t) ? t[0] : t;
          if (!o) return void pe(null);
          const s = (0, R.buildKeeprProgressModel)({
            mode: "asset",
            assetCount: 1,
            systemCount: o.system ? 1 : 0,
            recordCount: o.record ? 1 : 0,
            proofCount: o.proof ? 1 : 0
          });
          pe(s);
        } catch (e) {
          console.warn("Asset progress load failed", e), pe(null);
        } else pe(null);
      }, []),
      {
        assets: te = [],
        loading: re,
        error: oe
      } = (0, C.useAssets)("home"),
      se = (0, d.useMemo)(() => te && 0 !== te.length ? Z ? te.find(e => e.id === Z) || te[0] || null : te[0] : null, [te, Z]),
      [ae, ie] = (0, d.useState)(null),
      le = ae || se,
      [ne, de] = (0, d.useState)([]);
    (0, d.useEffect)(() => {
      ie(se || null);
    }, [se?.id]), (0, d.useEffect)(() => {
      le?.id ? ee(le.id) : pe(null);
    }, [le?.id, ee]);
    const ce = (0, d.useCallback)(async () => {
        if (!le?.id) return;
        const {
          data: e,
          error: t
        } = await _.supabase.from("assets").select("*").eq("id", le.id).maybeSingle();
        !t && e && ie(e);
      }, [le?.id]),
      [ue, me] = (0, d.useState)(!1),
      [he, pe] = (0, d.useState)(null),
      [fe, ge] = (0, d.useState)(null),
      [ye, be] = (0, d.useState)(!1),
      [xe, je] = (0, d.useState)([]),
      [Se, ve] = (0, d.useState)({}),
      [we, Pe] = (0, d.useState)(!1),
      [Te, Ce] = (0, d.useState)(null),
      [ke, Ie] = (0, d.useState)([]),
      [Re, Oe] = (0, d.useState)([]),
      [Be, Ae] = (0, d.useState)(!1),
      [ze, He] = (0, d.useState)(null),
      [We, De] = (0, d.useState)([]),
      [Le, Ve] = (0, d.useState)(!1),
      Me = (0, d.useRef)(null),
      [Ne, Ee] = (0, d.useState)(null),
      [Ke, qe] = (0, d.useState)("all"),
      [Fe, Ue] = (0, d.useState)(!1),
      [$e, Ge] = (0, d.useState)(!1),
      Ye = (0, d.useCallback)(async () => {
        if (!le?.id) return void ge(null);
        const e = le?.hero_placement_id || null;
        if (e) {
          be(!0);
          try {
            const {
              data: t,
              error: r
            } = await _.supabase.from("attachment_placements").select("\n          id,\n          attachment:attachments (\n            bucket,\n            storage_path,\n            url,\n            mime_type,\n            kind,\n            deleted_at\n          )\n        ").eq("id", e).maybeSingle();
            if (r) return console.log("HomeStory hero placement lookup error", r), void ge(le?.hero_image_url || null);
            const o = t?.attachment || null;
            if (!o || o.deleted_at) return void ge(le?.hero_image_url || null);
            if (o.url) return void ge(o.url);
            if (o.bucket && o.storage_path) {
              const e = await (0, V.getSignedUrl)({
                bucket: o.bucket,
                path: o.storage_path
              });
              return void ge(e || le?.hero_image_url || null);
            }
            ge(le?.hero_image_url || null);
          } catch (e) {
            console.log("HomeStory resolveHeroFromPlacement error", e), ge(le?.hero_image_url || null);
          } finally {
            be(!1);
          }
        } else ge(le?.hero_image_url || null);
      }, [le?.id, le?.hero_placement_id, le?.hero_image_url]);
    (0, n.useFocusEffect)((0, d.useCallback)(() => {
      ce(), Ye();
    }, [ce, Ye]));
    const Je = (0, d.useCallback)(async signal => {
      if (!le?.id) return;
      Pe(!0), Ae(!0), Ce(null), He(null);
      const e = le.id;
      try {
        const {
          data: t,
          error: r
        } = await _.supabase.from("service_records").select("*").eq("asset_id", e).order("performed_at", {
          ascending: !1
        }).abortSignal(signal);
        if (signal.aborted) return;
        if (r) console.error("Error loading home service history", r), Ce("Could not load service history."), je([]), ve({});else {
          const e = t || [];
          if (je(e), e.length > 0) {
            const t = e.map(e => e.id),
              {
                data: r,
                error: o
              } = await _.supabase.from("service_record_photos").select("service_record_id").in("service_record_id", t).abortSignal(signal);
            if (signal.aborted) return;
            if (o) console.error("Error loading attachments for service records", o), ve({});else {
              const e = {};
              (r || []).forEach(t => {
                t.service_record_id && (e[t.service_record_id] = !0);
              }), ve(e);
            }
          } else ve({});
        }
        const {
          data: o,
          error: s
        } = await _.supabase.from("story_events").select("*").eq("asset_id", e).order("occurred_at", {
          ascending: !1
        }).order("created_at", {
          ascending: !1
        }).abortSignal(signal);
        if (signal.aborted) return;
        s ? (console.error("Error loading home story events", s), He("Could not load timeline."), Oe([])) : Oe(o || []);
        const {
          data: a,
          error: l
        } = await _.supabase.from("systems").select("id, name").eq("asset_id", e).order("name", {
          ascending: !0
        }).abortSignal(signal);
        if (signal.aborted) return;
        l ? (console.error("Error loading systems for home", l), De([])) : De(a || []);
      } finally {
        if (!signal.aborted) {
          Pe(!1);
          Ae(!1);
        }
      }
    }, [le?.id]);
    (0, n.useFocusEffect)((0, d.useCallback)(() => {
      const controller = new AbortController();
      if (le?.id) Je(controller.signal);
      return () => controller.abort();
    }, [le?.id, Je]));
    (0, n.useFocusEffect)((0, d.useCallback)(() => {
      const homeId = le?.id,
        heroPlacementId = le?.hero_placement_id;
      if (!homeId) return;
      let cancelled = false;
      const controller = new AbortController();
      (async () => {
        try {
          const {
            data,
            error
          } = await _.supabase.from("attachment_placements").select("id,created_at,is_showcase,attachments!inner(kind,mime_type,url,bucket,storage_path,deleted_at)").eq("target_type", "asset").eq("target_id", homeId).eq("is_showcase", true).is("attachments.deleted_at", null).order("created_at", {
            ascending: false
          }).abortSignal(controller.signal);
          if (cancelled) return;
          if (error) throw error;
          const placements = (data || []).map(row => ({
            ...row.attachments,
            is_showcase: row.is_showcase,
            placement_id: row.id,
            created_at: row.created_at
          }));
          const gallery = (placements || []).filter(row => row.is_showcase && (row.kind === "photo" || String(row.mime_type || "").toLowerCase().startsWith("image/")));
          const photos = [],
            seen = new Set();
          for (let offset = 0; offset < gallery.length && !cancelled; offset += 6) {
            const batch = gallery.slice(offset, offset + 6);
            const urls = await (0, V.getAttachmentSignedUrls)(batch.map(row => ({
              bucket: row.bucket,
              storage_path: row.url ? null : row.storage_path
            })), 3600, {
              signal: controller.signal
            });
            if (cancelled) return;
            batch.forEach((row, index) => {
              const uri = row.url || urls[index];
              if (uri && !seen.has(uri)) {
                seen.add(uri);
                photos.push({
                  uri,
                  id: row.placement_id,
                  createdAt: row.created_at || null
                });
              }
            });
            de(photos.map(({
              uri,
              id,
              createdAt
            }) => ({
              uri,
              placement_id: id,
              isHero: heroPlacementId === id,
              created_at: createdAt
            })));
            Ie(photos.map(({
              uri,
              id,
              createdAt
            }) => ({
              id: id || uri,
              uri,
              isShowcase: !0,
              placementId: id || null,
              createdAt
            })));
          }
        } catch (error) {
          if (!cancelled) {
            console.error("Error loading showcase photos", error);
            de([]);
            Ie([]);
          }
        }
      })();
      return () => {
        cancelled = true;
        controller.abort();
      };
    }, [le?.id, le?.hero_placement_id]));
    const Qe = () => {
        e.canGoBack() ? e.goBack() : e.navigate("RootTabs", {
          screen: "Dashboard"
        });
      },
      Xe = () => {
        le && e.navigate("HomeShowcase", {
          homeId: le.id
        });
      },
      Ze = () => {
        le?.id && e.navigate("AssetAttachments", {
          assetId: le.id,
          assetName: le.name || "Home",
          sourceType: "home",
          initialTab: "all"
        });
      },
      et = () => {
        le?.id && e.navigate("RootTabs", {
          screen: "Messages",
          params: (0, D.buildMessagesNavigationParams)({
            scope: "asset",
            assetId: le.id,
            assetName: xt || le.name || "Home",
            parentAssetKac: le.kac_id || le.kac || null,
            launchComposer: !0,
            contextImageUri: fe || null,
            contextType: "Asset",
            backRoute: "HomeStory",
            backParams: {
              homeId: le.id,
              assetId: le.id
            }
          })
        });
      },
      tt = () => {
        le?.id && e.navigate("PublicConfig", {
          assetId: le.id,
          assetName: xt || le?.name || "Home"
        });
      },
      rt = (0, d.useCallback)(async () => !0, []),
      ot = (0, d.useCallback)(async () => {
        try {
          if (!le?.id) return;
          if (!(await rt())) return;
          const {
              data: e
            } = await _.supabase.auth.getUser(),
            t = e?.user?.id;
          if (!t) return void u.default.alert("Not signed in", "Please sign in again.");
          const r = await I.launchImageLibraryAsync({
            mediaTypes: I.MediaTypeOptions.Images,
            quality: .9
          });
          if (r.canceled) return;
          const o = r.assets?.[0];
          if (!o?.uri) return;
          ge(o.uri), be(!0), await (0, L.uploadAttachmentFromUri)({
            userId: t,
            assetId: le.id,
            kind: "photo",
            fileUri: o.uri,
            fileName: o.fileName || o.uri.split("/").pop() || "hero.jpg",
            mimeType: o.mimeType || "image/jpeg",
            sizeBytes: o.fileSize || null,
            placements: [{
              target_type: "asset",
              target_id: le.id,
              role: "hero",
              label: "Hero",
              sort_order: 0,
              is_showcase: !0
            }]
          });
          const {
            data: s,
            error: a
          } = await _.supabase.from("attachment_placements").select("id, created_at, attachments!inner(kind, mime_type)").eq("target_type", "asset").eq("target_id", le.id).order("created_at", {
            ascending: !1
          }).limit(20);
          if (a) throw a;
          const l = (s || []).find(e => "photo" === e?.attachments?.kind || (e?.attachments?.mime_type || "").startsWith("image/")) || null;
          if (l?.id) {
            const {
              error: e
            } = await _.supabase.from("assets").update({
              hero_placement_id: l.id
            }).eq("id", le.id);
            if (e) throw e;
          }
          await ce(), await Ye();
        } catch (e) {
          console.log("uploadHeroPhoto failed", e), u.default.alert("Upload failed", e?.message || "Could not set hero photo.");
          try {
            await Ye();
          } catch {}
        } finally {
          be(!1);
        }
      }, [le?.id, rt, ce, Ye]),
      st = () => {
        le && e.navigate("EditAsset", {
          assetId: le.id
        });
      },
      at = () => {
        le && e.navigate("AddTimelineRecord", {
          scope: "asset",
          assetId: le.id,
          assetName: le.name || "Home",
          assetType: "home"
        });
      },
      it = () => {
        le && e.navigate("MyHomeSystems", {
          homeId: le.id,
          homeName: le.name || "Home"
        });
      },
      lt = (0, d.useCallback)(e => {
        le?.id && "asset" !== e && ("system" !== e ? "record" !== e ? "proof" !== e || Ze() : at() : it());
      }, [le?.id, it, at, Ze]),
      nt = () => {
        Ve(!1), e.navigate("AddHomeAsset");
      },
      dt = () => {
        Ve(!1), e.navigate("AddAssetChat", {
          assetType: "home",
          flow: "asset-intake",
          source: "home-picker-chat"
        });
      },
      ct = t => {
        Ve(!1), t?.id && (p.default.configureNext(p.default.Presets.easeInEaseOut), e.navigate("HomeStory", {
          homeId: t.id
        }));
      },
      ut = (0, d.useMemo)(() => {
        const e = [],
          t = {};
        return (We || []).forEach(e => {
          e.id && (t[e.id] = e.name);
        }), (Re || []).forEach(t => {
          const r = t.event_type || "";
          if ("service_event" === r || "service_record_created" === r || "service_record_updated" === r || "service_record_deleted" === r || r.startsWith("service_record_")) return;
          const o = t.title || "",
            s = o.toLowerCase(),
            a = s.includes("built") || s.includes("finished") || s.includes("renovated") || s.includes("remodeled");
          e.push({
            id: t.id,
            kind: "story",
            eventType: r,
            title: o,
            description: t.description || "",
            date: t.occurred_at || t.created_at || new Date().toISOString(),
            signal: {
              type: a ? "upgrade" : "story",
              isUpgrade: a,
              isHighValue: !1
            }
          });
        }), (xe || []).forEach(r => {
          const o = r.performed_at || r.created_at || r.inserted_at || new Date().toISOString(),
            s = r.system_id && t[r.system_id] ? t[r.system_id] : null,
            a = r.title || "Service visit",
            l = a.toLowerCase(),
            n = l.includes("install") || l.includes("replace") || l.includes("upgrade") || l.includes("remodel") || l.includes("build") || l.includes("new"),
            d = l.includes("service") || l.includes("clean") || l.includes("inspect") || l.includes("repair");
          e.push({
            id: r.id,
            kind: "service",
            serviceRecordId: r.id,
            dateLabel: r.extra_metadata?.date_label || null,
            title: a,
            description: r.notes || "",
            provider: r.location || null,
            attribution: (0, M.formatContributionAttribution)(r),
            serviceType: r.service_type || null,
            systemName: s,
            cost: r.cost,
            date: o,
            signal: {
              type: n ? "upgrade" : d ? "maintenance" : "other",
              isUpgrade: n,
              isMaintenance: d,
              isHighValue: Number(r.cost || 0) > 5e3
            }
          });
        }), e.sort((e, t) => new Date(t.date).getTime() - new Date(e.date).getTime()), e;
      }, [Re, xe, We]),
      mt = (0, d.useMemo)(() => ut && 0 !== ut.length ? "all" === Ke ? ut : ut.filter(e => {
        switch (Ke) {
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
      }) : [], [ut, Ke]),
      ht = t => {
        if ("service" === t.kind && t.serviceRecordId) return r = t.serviceRecordId, void e.navigate("TimelineRecord", {
          sourceType: "service_record",
          serviceRecordId: r
        });
        var r;
        "story" !== t.kind || e.navigate("TimelineRecord", {
          sourceType: "story_event",
          storyEventId: t.id
        });
      },
      pt = fe ? {
        uri: fe
      } : null,
      ft = {
        homeType: le?.home_type || le?.type,
        yearBuilt: le?.year_built,
        squareFeet: le?.square_feet,
        beds: le?.bedrooms,
        baths: le?.bathrooms,
        lotSize: le?.lot_size,
        estValue: le?.estimated_value,
        purchasePrice: le?.purchase_price,
        purchaseDate: le?.purchase_date,
        location: le?.location || le?.address_line1 || le?.city || null
      },
      gt = Object.values(ft).some(e => e),
      yt = e => {
        if (!e && 0 !== e) return null;
        if ("number" == typeof e) return `$${e.toLocaleString()}`;
        const t = String(e);
        return t.startsWith("$") ? t : `$${t}`;
      },
      bt = ft.location || null,
      xt = le?.name || "My home",
      jt = (0, d.useMemo)(() => (0, z.getAssetKeeprProsFromMetadata)(le), [le]),
      St = (0, d.useCallback)(t => {
        e?.navigate && t?.id && (0, r.openKeeprCompany)(e, {
          pro: t,
          assetId: le?.id,
          assetName: xt,
          assetType: "home",
          sourceScreen: "HomeStory"
        }, !0);
      }, [e, le?.id, xt]),
      vt = (0, d.useCallback)(t => {
        const r = (0, W.buildPrivateKeeprProActionPrefill)({
          assetId: le?.id || null,
          assetName: xt,
          keeprProId: t?.id || null,
          keeprProLabel: t?.name || t?.label || null,
          assignmentScope: "asset",
          sourceScreen: "home_story"
        });
        e.navigate("CreateReminder", {
          prefill: r,
          assetId: le?.id || null,
          afterSave: "Notifications"
        });
      }, [e, le?.id, xt]),
      wt = (t = "StoryPrint") => {
        if (!le) return;
        const r = [...ut].sort((e, t) => new Date(t.date).getTime() - new Date(e.date).getTime());
        let o = [];
        try {
          o = (0, B.buildHighlights)(r.filter(e => !!e.signal && (e.signal.isUpgrade || e.signal.isHighValue || "upgrade" === e.signal.type)));
        } catch (e) {
          console.log("buildHighlights failed", e), o = [];
        }
        const s = r.reduce((e, t) => {
            const r = t?.cost,
              o = "number" == typeof r ? r : null != r && "" !== r ? Number(String(r).replace(/[$,]/g, "")) : 0;
            return Number.isFinite(o) ? e + o : e;
          }, 0),
          a = (o.length, o[0], (We || []).map(e => {
            const t = r.filter(t => !!t.systemName && String(t.systemName).trim().toLowerCase() === String(e.name).trim().toLowerCase()),
              o = t[0] || null,
              s = t.reduce((e, t) => "service" === t.kind && Se?.[t.serviceRecordId] ? e + 1 : e, 0),
              a = t.reduce((e, t) => {
                const r = t?.cost,
                  o = "number" == typeof r ? r : null != r && "" !== r ? Number(String(r).replace(/[$,]/g, "")) : 0;
                return Number.isFinite(o) ? e + o : e;
              }, 0);
            return {
              id: e.id,
              name: e.name,
              lastEventTitle: o?.title || null,
              lastEventDate: o?.date || null,
              proofCount: s,
              spend: a,
              packageId: e.id,
              hasActivity: t.length > 0
            };
          }).filter(e => e.hasActivity || e.proofCount > 0 || e.spend > 0).sort((e, t) => {
            const r = e.spend || 0,
              o = t.spend || 0;
            if (o !== r) return o - r;
            const s = e.lastEventDate ? new Date(e.lastEventDate).getTime() : 0;
            return (t.lastEventDate ? new Date(t.lastEventDate).getTime() : 0) - s;
          }).slice(0, 8)),
          l = {
            title: xt,
            subtitle: ft.homeType || null,
            heroUri: fe || null,
            context: le?.notes || null,
            purchaseDate: ft.purchaseDate || null,
            purchasePrice: ft.purchasePrice || null,
            estimatedValue: ft.estValue || null,
            location: bt || null,
            timeline: r,
            documentedSpend: s,
            systems: a,
            highlights: o,
            proofPhotos: ne.length > 0 ? ne : fe ? [{
              uri: fe,
              role: "hero"
            }] : []
          };
        console.log("GO TO STORY:", t), console.log("BUILT STORY:", l), e.navigate(t, {
          story: l
        });
      };
    if (re) return (0, F.jsxs)(w.SafeAreaView, {
      style: P.layoutStyles.screen,
      children: [(0, F.jsxs)(v.default, {
        style: J.centered,
        children: [(0, F.jsx)(c.default, {}), (0, F.jsx)(x.default, {
          style: {
            marginTop: T.spacing.sm
          },
          children: "Loading home\u2026"
        })]
      }), (0, F.jsx)(E.default, {
        assetType: "home",
        visible: ue,
        onClose: () => me(!1),
        asset: le,
        navigation: e,
        onOpenStorySheet: () => wt("StoryPrint"),
        onOpenKeeprStory: () => wt("KeeprStory")
      })]
    });
    if (oe) return (0, F.jsx)(w.SafeAreaView, {
      style: P.layoutStyles.screen,
      children: (0, F.jsx)(v.default, {
        style: J.centered,
        children: (0, F.jsx)(x.default, {
          style: {
            color: "red"
          },
          children: oe
        })
      })
    });
    if (!le) return (0, F.jsxs)(w.SafeAreaView, {
      style: P.layoutStyles.screen,
      children: [(0, F.jsxs)(v.default, {
        style: J.centered,
        children: [(0, F.jsx)(x.default, {
          style: J.appTitle,
          children: "Keepr \u2013 Add your Home to Keepr."
        }), (0, F.jsx)(x.default, {
          style: J.appSubtitle,
          children: "This is where the living record of your home will grow over time."
        }), (0, F.jsx)(x.default, {
          style: J.appSubtitle,
          children: "Your personal residence, rental properties, or Up North Cabin - Add them All."
        }), (0, F.jsx)(v.default, {
          style: {
            height: 10
          }
        }), (0, F.jsx)(x.default, {
          style: {
            color: T.colors.textSecondary
          },
          children: "You don\u2019t have a home added yet."
        }), (0, F.jsx)(v.default, {
          style: {
            height: 14
          }
        }), (0, F.jsxs)(j.default, {
          style: J.emptyPrimaryBtn,
          onPress: nt,
          activeOpacity: .9,
          children: [(0, F.jsx)(l.Ionicons, {
            name: "add",
            size: 18,
            color: "white"
          }), (0, F.jsx)(x.default, {
            style: J.emptyPrimaryBtnText,
            children: "Add a home"
          })]
        }), (0, F.jsx)(v.default, {
          style: {
            height: 8
          }
        }), (0, F.jsxs)(j.default, {
          style: J.emptySecondaryBtn,
          onPress: dt,
          activeOpacity: .9,
          children: [(0, F.jsx)(l.Ionicons, {
            name: "sparkles-outline",
            size: 18,
            color: T.colors.textPrimary
          }), (0, F.jsx)(x.default, {
            style: J.emptySecondaryBtnText,
            children: "Add Asset with Kai"
          })]
        })]
      }), (0, F.jsx)(E.default, {
        assetType: "home",
        visible: ue,
        onClose: () => me(!1),
        asset: le,
        navigation: e,
        onOpenStorySheet: () => wt("StoryPrint"),
        onOpenKeeprStory: () => wt("KeeprStory")
      })]
    });
    if ((0, a.shouldRenderOwnerV41)(b?.params)) {
      const t = () => e.setParams(a.currentStoryParams);
      return (0, F.jsxs)(F.Fragment, {
        children: [(0, F.jsx)(s.default, {
          onNotebooks: () => e.navigate("AssetNotebooks", {
            assetId: le?.id,
            assetName: xt,
            assetType: "home"
          }),
          onMore: () => e.navigate("PersonalModule", {
            screen: "PersonalTabs",
            params: {
              screen: "More"
            }
          }),
          assetType: "home",
          name: xt,
          meta: ft,
          kac: le?.kac_id || le?.kac,
          hero: pt,
          systems: We,
          photos: ke,
          records: ut,
          onBack: Qe,
          onCurrent: t,
          onGallery: pt ? Xe : ot,
          onSystems: it,
          onDocuments: Ze,
          onRecord: ht,
          onAddStory: at,
          onKai: () => Y({
            assetId: le?.id,
            assetName: xt
          }),
          onMessages: et,
          onEdit: st,
          onReports: () => me(!0),
          actions: (0, F.jsxs)(F.Fragment, {
            children: [(0, F.jsx)(o.default, {
              navigation: e,
              assetId: le?.id
            }), (0, F.jsx)(K.default, {
              assetId: le?.id,
              assetName: xt,
              assetType: "home",
              navigation: e
            })]
          }),
          providers: jt.length ? jt.map(e => (0, F.jsx)(H.default, {
            keeprPro: e,
            assignmentScope: "asset",
            assetName: xt,
            relationshipLabel: "Linked Service Partner",
            onRequestService: () => vt(e),
            onViewKeeprPro: () => St(e)
          }, e.id || e.name)) : null,
          diagnostics: (0, F.jsx)(q.default, {
            asset: le,
            systems: We,
            resources: ke,
            serviceRecords: xe,
            storyEvents: Re,
            onOpenSystems: it,
            onOpenAttachments: Ze,
            onOpenTimeline: at,
            onEditAsset: st,
            onAskKai: () => Y({
              assetId: le?.id,
              assetName: xt
            })
          }),
          publicStory: (0, F.jsx)(A.default, {
            asset: le,
            assetName: xt,
            onOpenSettings: tt
          }),
          onSwitchBoat: !b?.params?.organizationId || b.params.organizationId === "null" ? () => Ve(true) : undefined
        }), (0, F.jsx)(E.default, {
          assetType: "home",
          visible: ue,
          onClose: () => me(!1),
          asset: le,
          navigation: e,
          onOpenStorySheet: () => wt("StoryPrint"),
          onOpenKeeprStory: () => wt("KeeprStory")
        }), (0, F.jsx)(f.default, {
          visible: Le,
          transparent: !0,
          animationType: "fade",
          onRequestClose: () => Ve(!1),
          children: (0, F.jsx)(v.default, {
            style: J.modalBackdrop,
            children: (0, F.jsxs)(v.default, {
              style: J.modalCard,
              children: [(0, F.jsxs)(v.default, {
                style: J.modalHeaderRow,
                children: [(0, F.jsx)(v.default, {
                  style: {
                    flex: 1
                  },
                  children: (0, F.jsx)(x.default, {
                    style: J.modalTitle,
                    children: "Select home"
                  })
                }), (0, F.jsxs)(j.default, {
                  onPress: dt,
                  style: J.modalMiniBtn,
                  activeOpacity: .85,
                  children: [(0, F.jsx)(l.Ionicons, {
                    name: "chatbubble-ellipses-outline",
                    size: 16,
                    color: T.colors.textPrimary
                  }), (0, F.jsx)(x.default, {
                    style: J.modalMiniBtnText,
                    children: "Add Asset with Kai"
                  })]
                }), (0, F.jsx)(j.default, {
                  onPress: () => Ve(!1),
                  style: {
                    marginLeft: 6
                  },
                  children: (0, F.jsx)(l.Ionicons, {
                    name: "close-outline",
                    size: 22,
                    color: T.colors.textMuted
                  })
                })]
              }), (0, F.jsx)(y.default, {
                showsVerticalScrollIndicator: !1,
                contentContainerStyle: {
                  paddingVertical: T.spacing.sm
                },
                children: te.map(e => {
                  const t = e.id === le?.id;
                  return (0, F.jsxs)(j.default, {
                    style: [J.modalHomeRow, t && J.modalHomeRowActive],
                    onPress: () => ct(e),
                    activeOpacity: .85,
                    children: [(0, F.jsx)(l.Ionicons, {
                      name: "home-outline",
                      size: 18,
                      color: t ? T.colors.textPrimary : T.colors.textMuted
                    }), (0, F.jsxs)(v.default, {
                      style: {
                        marginLeft: T.spacing.sm,
                        flex: 1
                      },
                      children: [(0, F.jsx)(x.default, {
                        style: J.modalHomeName,
                        numberOfLines: 1,
                        children: e.name || "Untitled home"
                      }), !!e.location && (0, F.jsx)(x.default, {
                        style: J.modalHomeMeta,
                        numberOfLines: 1,
                        children: e.location
                      })]
                    }), t && (0, F.jsx)(l.Ionicons, {
                      name: "checkmark",
                      size: 18,
                      color: T.colors.accentGreen
                    })]
                  }, e.id);
                })
              })]
            })
          })
        })]
      });
    }
    return (0, F.jsxs)(w.SafeAreaView, {
      style: P.layoutStyles.screen,
      children: [(0, F.jsxs)(y.default, {
        ref: Me,
        contentContainerStyle: J.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, F.jsxs)(v.default, {
          style: J.headerRow,
          children: [(0, F.jsx)(j.default, {
            onPress: Qe,
            style: J.backButton,
            hitSlop: {
              top: 10,
              bottom: 10,
              left: 10,
              right: 10
            },
            children: (0, F.jsx)(l.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: T.colors.textPrimary
            })
          }), (0, F.jsxs)(v.default, {
            style: J.headerTitleCol,
            children: [(0, F.jsxs)(x.default, {
              style: J.headerTitle,
              children: [xt, " Story"]
            }), a.ownerExperienceV41Enabled && (0, F.jsx)(j.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Owner Overview V4.1",
              onPress: () => e.setParams({
                ownerOverviewV4: !0,
                ownerOverviewV41: !0
              }),
              children: (0, F.jsx)(x.default, {
                style: J.headerSubtitle,
                children: "Owner Overview V4.1"
              })
            }), (0, F.jsx)(x.default, {
              style: J.headerSubtitle,
              children: "A home for everything you own."
            })]
          })]
        }), (0, F.jsxs)(v.default, {
          style: J.homePickerRow,
          children: [(0, F.jsx)(v.default, {
            style: {
              flex: 1
            }
          }), (0, F.jsxs)(j.default, {
            style: J.reportsButton,
            activeOpacity: .9,
            onPress: () => me(!0),
            children: [(0, F.jsx)(l.Ionicons, {
              name: "documents-outline",
              size: 14,
              color: T.colors.textPrimary
            }), (0, F.jsx)(x.default, {
              style: J.reportsButtonText,
              children: "Reports"
            })]
          }), (0, F.jsx)(j.default, {
            style: J.addHomeCircle,
            activeOpacity: .9,
            onPress: nt,
            children: (0, F.jsx)(l.Ionicons, {
              name: "add-circle",
              size: 35,
              color: "white"
            })
          }), (0, F.jsxs)(j.default, {
            style: J.homePickerButton,
            activeOpacity: .9,
            onPress: () => Ve(!0),
            children: [(0, F.jsx)(l.Ionicons, {
              name: "home-outline",
              size: 14,
              color: T.colors.textPrimary
            }), (0, F.jsx)(x.default, {
              style: J.homePickerButtonText,
              numberOfLines: 1,
              children: xt
            }), (0, F.jsx)(l.Ionicons, {
              name: "chevron-down",
              size: 14,
              color: T.colors.textSecondary
            })]
          })]
        }), (0, F.jsx)(v.default, {
          style: J.quickActionsRow,
          children: (0, F.jsxs)(y.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: J.quickActionsScroll,
            children: [(0, F.jsx)(U, {
              label: "Timeline",
              icon: "time-outline",
              onPress: () => {
                Me.current && null != Ne && Me.current.scrollTo({
                  y: Ne - 24,
                  animated: !0
                });
              }
            }), (0, F.jsx)(U, {
              label: "Systems",
              icon: "grid-outline",
              onPress: it
            }), (0, F.jsx)(U, {
              label: "Attachments",
              icon: "attach-outline",
              onPress: Ze
            }), (0, F.jsx)(U, {
              label: "Message",
              icon: "chatbubble-ellipses-outline",
              onPress: et
            }), (0, F.jsx)(U, {
              label: "Add to Timeline",
              icon: "add-circle-outline",
              onPress: at
            }), (0, F.jsx)(U, {
              label: "Edit home",
              icon: "create-outline",
              onPress: st
            }), (0, F.jsx)(U, {
              label: "Delete home",
              icon: "trash-outline",
              onPress: () => {
                le?.id && Ue(!0);
              }
            })]
          })
        }), (0, F.jsxs)(v.default, {
          style: [J.heroCard, X && J.heroCardWide],
          children: [(0, F.jsxs)(v.default, {
            style: [J.heroImageWrap, X && J.heroImageWrapWide],
            children: [pt ? (0, F.jsxs)(j.default, {
              activeOpacity: .9,
              onPress: Xe,
              style: J.heroTouchable,
              children: [(0, F.jsx)(h.default, {
                source: pt,
                style: [J.heroImage, X && J.heroImageWide],
                resizeMode: "cover"
              }), (0, F.jsx)(v.default, {
                style: J.heroOverlayIcon,
                children: (0, F.jsx)(l.Ionicons, {
                  name: "images-outline",
                  size: 18,
                  color: "white"
                })
              })]
            }) : (0, F.jsxs)(j.default, {
              style: J.heroPlaceholder,
              activeOpacity: .85,
              onPress: ot,
              children: [(0, F.jsx)(l.Ionicons, {
                name: "image-outline",
                size: 28,
                color: T.colors.textMuted
              }), (0, F.jsx)(x.default, {
                style: J.heroPlaceholderText,
                children: "Add Hero Photo"
              })]
            }), ye && (0, F.jsx)(v.default, {
              style: J.heroSpinner,
              children: (0, F.jsx)(c.default, {
                size: "small",
                color: "white"
              })
            })]
          }), (0, F.jsxs)(v.default, {
            style: [J.heroMeta, X && J.heroMetaWide],
            children: [(0, F.jsx)(x.default, {
              style: J.heroTitle,
              numberOfLines: 1,
              children: xt
            }), !!bt && (0, F.jsx)(x.default, {
              style: J.heroSubtitle,
              numberOfLines: 1,
              children: bt
            }), !!gt && (0, F.jsxs)(v.default, {
              style: J.metaGrid,
              children: [!!ft.yearBuilt && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Year Built"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: ft.yearBuilt
                })]
              }), !!ft.squareFeet && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Sq ft"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: ft.squareFeet
                })]
              }), !!ft.beds && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Beds"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: ft.beds
                })]
              }), !!ft.baths && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Baths"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: ft.baths
                })]
              }), !!ft.purchaseDate && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Purchased"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: (0, k.formatKeeprDate)(ft.purchaseDate)
                })]
              }), !!ft.purchasePrice && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Paid"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: yt(ft.purchasePrice)
                })]
              }), !!ft.estValue && (0, F.jsxs)(v.default, {
                style: J.metaTile,
                children: [(0, F.jsx)(x.default, {
                  style: J.metaLabel,
                  children: "Est. value"
                }), (0, F.jsx)(x.default, {
                  style: J.metaValue,
                  children: yt(ft.estValue)
                })]
              })]
            }), !!he && (0, F.jsx)(v.default, {
              style: {
                marginTop: T.spacing.md
              },
              children: (0, F.jsx)(O.default, {
                mode: "asset",
                progress: he,
                loading: !1,
                onPress: lt,
                onStepPress: e => {
                  "system" === e && it(), "record" === e && at(), "proof" === e && Ze();
                }
              })
            }), jt.length ? jt.map(e => (0, F.jsx)(H.default, {
              keeprPro: e,
              assignmentScope: "asset",
              assetName: xt,
              relationshipLabel: "Linked Service Partner",
              onRequestService: () => vt(e),
              onViewKeeprPro: () => St(e)
            }, e.id || e.name)) : null, (0, F.jsxs)(j.default, {
              style: J.primaryAddBtn,
              onPress: Ze,
              children: [(0, F.jsx)(l.Ionicons, {
                name: "attach-outline",
                size: 18,
                color: "#fff"
              }), (0, F.jsx)(x.default, {
                style: J.primaryAddBtnText,
                children: "Add receipts, warranties, docs"
              })]
            }), (0, F.jsx)(A.default, {
              asset: le,
              assetName: xt || le?.name || "this home",
              onOpenSettings: tt
            })]
          })]
        }), (0, F.jsx)(K.default, {
          assetId: le?.id,
          assetName: xt,
          assetType: "home",
          navigation: e
        }), (0, F.jsx)(q.default, {
          asset: le,
          systems: We,
          resources: ke,
          serviceRecords: xe,
          storyEvents: Re,
          onOpenSystems: it,
          onOpenAttachments: Ze,
          onOpenTimeline: at,
          onEditAsset: st,
          onAskKai: () => Y({
            assetId: le?.id,
            assetName: xt
          })
        }), (0, F.jsxs)(v.default, {
          onLayout: e => Ee(e.nativeEvent.layout.y),
          style: J.sectionCard,
          children: [(0, F.jsxs)(v.default, {
            style: J.sectionHeader,
            children: [(0, F.jsx)(x.default, {
              style: J.sectionTitle,
              children: "Timeline"
            }), (0, F.jsx)(v.default, {
              style: {
                flex: 1
              }
            }), (we || Be) && (0, F.jsx)(c.default, {
              size: "small"
            }), (0, F.jsx)(U, {
              label: "Add To Timeline",
              icon: "add-circle-outline",
              onPress: at
            })]
          }), (!!Te || !!ze) && (0, F.jsx)(x.default, {
            style: J.sectionError,
            children: Te || ze || "Could not load timeline."
          }), (0, F.jsxs)(v.default, {
            style: J.filterRow,
            children: [(0, F.jsx)($, {
              label: "All",
              active: "all" === Ke,
              onPress: () => qe("all")
            }), (0, F.jsx)($, {
              label: "Service",
              active: "service" === Ke,
              onPress: () => qe("service")
            }), (0, F.jsx)($, {
              label: "Moments",
              active: "moment" === Ke,
              onPress: () => qe("moment")
            }), (0, F.jsx)($, {
              label: "Pro",
              active: "pro" === Ke,
              onPress: () => qe("pro")
            }), (0, F.jsx)($, {
              label: "DIY",
              active: "diy" === Ke,
              onPress: () => qe("diy")
            })]
          }), 0 === mt.length ? (0, F.jsx)(v.default, {
            style: {
              paddingVertical: T.spacing.md
            },
            children: (0, F.jsx)(x.default, {
              style: J.emptyTimelineText,
              children: "No timeline items yet. Log your first service record or add a story event."
            })
          }) : (0, F.jsx)(v.default, {
            style: {
              marginTop: T.spacing.sm
            },
            children: mt.map(e => (0, F.jsx)(G, {
              item: e,
              onPress: ht,
              hasAttachment: "service" === e.kind && !!Se?.[e.serviceRecordId]
            }, `${e.kind}-${e.id}`))
          })]
        })]
      }), !!le?.id && (0, F.jsx)(N.default, {
        label: "Add a quick event",
        onPress: () => e.navigate("CreateEvent", {
          assetId: le.id,
          assetType: "home",
          assetName: le.name || "Home"
        })
      }), (0, F.jsx)(f.default, {
        visible: Le,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => Ve(!1),
        children: (0, F.jsx)(v.default, {
          style: J.modalBackdrop,
          children: (0, F.jsxs)(v.default, {
            style: J.modalCard,
            children: [(0, F.jsxs)(v.default, {
              style: J.modalHeaderRow,
              children: [(0, F.jsx)(v.default, {
                style: {
                  flex: 1
                },
                children: (0, F.jsx)(x.default, {
                  style: J.modalTitle,
                  children: "Select home"
                })
              }), (0, F.jsxs)(j.default, {
                onPress: dt,
                style: J.modalMiniBtn,
                activeOpacity: .85,
                children: [(0, F.jsx)(l.Ionicons, {
                  name: "chatbubble-ellipses-outline",
                  size: 16,
                  color: T.colors.textPrimary
                }), (0, F.jsx)(x.default, {
                  style: J.modalMiniBtnText,
                  children: "Add Asset with Kai"
                })]
              }), (0, F.jsx)(j.default, {
                onPress: () => Ve(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, F.jsx)(l.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: T.colors.textMuted
                })
              })]
            }), (0, F.jsx)(y.default, {
              showsVerticalScrollIndicator: !1,
              contentContainerStyle: {
                paddingVertical: T.spacing.sm
              },
              children: te.map(e => {
                const t = e.id === le?.id;
                return (0, F.jsxs)(j.default, {
                  style: [J.modalHomeRow, t && J.modalHomeRowActive],
                  onPress: () => ct(e),
                  activeOpacity: .85,
                  children: [(0, F.jsx)(l.Ionicons, {
                    name: "home-outline",
                    size: 18,
                    color: t ? T.colors.textPrimary : T.colors.textMuted
                  }), (0, F.jsxs)(v.default, {
                    style: {
                      marginLeft: T.spacing.sm,
                      flex: 1
                    },
                    children: [(0, F.jsx)(x.default, {
                      style: J.modalHomeName,
                      numberOfLines: 1,
                      children: e.name || "Untitled home"
                    }), !!e.location && (0, F.jsx)(x.default, {
                      style: J.modalHomeMeta,
                      numberOfLines: 1,
                      children: e.location
                    })]
                  }), t && (0, F.jsx)(l.Ionicons, {
                    name: "checkmark",
                    size: 18,
                    color: T.colors.accentGreen
                  })]
                }, e.id);
              })
            })]
          })
        })
      }), (0, F.jsx)(f.default, {
        visible: Fe,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => Ue(!1),
        children: (0, F.jsx)(v.default, {
          style: J.modalBackdrop,
          children: (0, F.jsxs)(v.default, {
            style: J.modalCard,
            children: [(0, F.jsxs)(v.default, {
              style: J.modalHeaderRow,
              children: [(0, F.jsx)(x.default, {
                style: J.modalTitle,
                children: "Delete home?"
              }), (0, F.jsx)(j.default, {
                onPress: () => Ue(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, F.jsx)(l.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: T.colors.textMuted
                })
              })]
            }), (0, F.jsx)(x.default, {
              style: J.modalBodyText,
              children: "This will soft-delete the home (sets deleted_at). You can restore it later from admin tooling if needed."
            }), (0, F.jsxs)(v.default, {
              style: J.modalButtonRow,
              children: [(0, F.jsx)(j.default, {
                style: [J.modalButton, J.modalButtonGhost],
                onPress: () => Ue(!1),
                activeOpacity: .85,
                disabled: $e,
                children: (0, F.jsx)(x.default, {
                  style: J.modalButtonGhostText,
                  children: "Cancel"
                })
              }), (0, F.jsx)(j.default, {
                style: [J.modalButton, {
                  backgroundColor: T.colors.danger || "#DC2626"
                }],
                onPress: async () => {
                  if (le?.id) {
                    Ge(!0);
                    try {
                      const {
                        error: t
                      } = await _.supabase.from("assets").update({
                        deleted_at: new Date().toISOString()
                      }).eq("id", le.id);
                      if (t) return console.error("soft delete home error", t), void u.default.alert("Couldn\u2019t delete", t?.message || "Nothing was deleted.");
                      Ue(!1), u.default.alert("Deleted", "This home was removed from your account."), e.reset({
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
                      console.log("handleConfirmRemove home error:", e), u.default.alert("Couldn\u2019t delete", e?.message || "Nothing was deleted.");
                    } finally {
                      Ge(!1);
                    }
                  }
                },
                activeOpacity: .9,
                disabled: $e,
                children: $e ? (0, F.jsx)(c.default, {
                  color: "white"
                }) : (0, F.jsx)(x.default, {
                  style: J.modalButtonPrimaryText,
                  children: "Delete"
                })
              })]
            })]
          })
        })
      }), (0, F.jsx)(E.default, {
        assetType: "home",
        visible: ue,
        onClose: () => me(!1),
        asset: le,
        navigation: e,
        onOpenStorySheet: () => wt("StoryPrint"),
        onOpenKeeprStory: () => wt("KeeprStory")
      })]
    });
  }
  const J = b.default.create({
    scrollContent: {
      paddingHorizontal: T.spacing.lg,
      paddingBottom: 2 * T.spacing.xl
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: T.spacing.lg
    },
    appTitle: Object.assign({}, T.typography.title),
    appSubtitle: Object.assign({}, T.typography.subtitle, {
      marginTop: 2
    }),
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: T.spacing.lg,
      marginBottom: T.spacing.sm
    },
    backButton: {
      marginRight: T.spacing.sm,
      paddingRight: T.spacing.sm,
      paddingVertical: 4
    },
    headerTitleCol: {
      flex: 1
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: "800",
      color: T.colors.textPrimary
    },
    headerSubtitle: {
      fontSize: 12,
      color: T.colors.textSecondary,
      marginTop: 2
    },
    homePickerRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: T.spacing.md,
      gap: T.spacing.sm
    },
    homePickerLabel: {
      fontSize: 12,
      color: T.colors.textMuted,
      fontWeight: "700"
    },
    homePickerSubtitle: {
      fontSize: 13,
      color: T.colors.textPrimary,
      fontWeight: "700",
      marginTop: 2
    },
    addHomeCircle: Object.assign({
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: T.colors.brandBlue,
      alignItems: "center",
      justifyContent: "center"
    }, T.shadows.subtle),
    homePickerButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surface,
      maxWidth: 200
    },
    homePickerButtonText: {
      fontSize: 12,
      fontWeight: "700",
      color: T.colors.textPrimary,
      maxWidth: 140
    },
    quickActionsRow: {
      marginBottom: T.spacing.md
    },
    quickActionsScroll: {
      paddingRight: T.spacing.lg
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surface,
      marginRight: 8
    },
    chipPrimary: {
      backgroundColor: T.colors.brandBlue,
      borderColor: T.colors.brandBlue
    },
    chipLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: T.colors.textPrimary
    },
    chipLabelPrimary: {
      color: "white"
    },
    heroCard: Object.assign({
      borderRadius: T.radius.xl,
      backgroundColor: T.colors.surface,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      overflow: "hidden"
    }, T.shadows.subtle, {
      marginBottom: T.spacing.lg
    }),
    heroImageWrap: {
      width: "100%",
      aspectRatio: 1.3333333333333333,
      maxHeight: 620,
      overflow: "hidden",
      backgroundColor: T.colors.surfaceSubtle,
      borderRadius: T.radius.lg
    },
    heroImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    },
    heroTouchable: {
      width: "100%",
      height: "100%"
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
      backgroundColor: T.colors.primary,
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
      color: T.colors.textMuted,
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
      padding: T.spacing.lg
    },
    heroTitle: {
      fontSize: 18,
      fontWeight: "900",
      color: T.colors.textPrimary
    },
    heroSubtitle: {
      fontSize: 12,
      color: T.colors.textSecondary,
      marginTop: 3
    },
    metaGrid: {
      marginTop: T.spacing.md,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10
    },
    metaTile: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: T.radius.lg,
      backgroundColor: T.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      minWidth: 110
    },
    metaLabel: {
      fontSize: 11,
      color: T.colors.textMuted,
      fontWeight: "800"
    },
    metaValue: {
      fontSize: 13,
      color: T.colors.textPrimary,
      fontWeight: "800",
      marginTop: 3
    },
    sectionCard: Object.assign({
      borderRadius: T.radius.xl,
      backgroundColor: T.colors.surface,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      padding: T.spacing.lg
    }, T.shadows.subtle, {
      marginBottom: T.spacing.xl
    }),
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: T.spacing.sm
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: T.colors.textPrimary
    },
    sectionError: {
      color: "#ef4444",
      marginBottom: T.spacing.sm
    },
    filterRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: T.spacing.sm
    },
    filterChip: {
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surface
    },
    filterChipActive: {
      borderColor: T.colors.brandBlue,
      backgroundColor: T.colors.surfaceSubtle
    },
    filterChipLabel: {
      fontSize: 12,
      fontWeight: "800",
      color: T.colors.textSecondary
    },
    filterChipLabelActive: {
      color: T.colors.textPrimary
    },
    emptyTimelineText: {
      color: T.colors.textSecondary,
      lineHeight: 18
    },
    timelineRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: T.colors.borderSubtle
    },
    timelineIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: T.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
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
      color: T.colors.textPrimary,
      flex: 1
    },
    timelineDate: {
      fontSize: 11,
      color: T.colors.textMuted,
      fontWeight: "700"
    },
    timelineSubtitle: {
      fontSize: 12,
      color: T.colors.textSecondary,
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
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surfaceSubtle
    },
    metaPillText: {
      fontSize: 11,
      fontWeight: "800",
      color: T.colors.textSecondary
    },
    emptyPrimaryBtn: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: T.radius.pill,
      backgroundColor: T.colors.brandBlue
    }, T.shadows.subtle),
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
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surface
    }, T.shadows.subtle),
    emptySecondaryBtnText: {
      color: T.colors.textPrimary,
      fontWeight: "800"
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.45)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: T.spacing.lg
    },
    modalCard: {
      backgroundColor: T.colors.surface,
      borderRadius: T.radius.lg,
      padding: T.spacing.lg,
      width: "100%",
      maxWidth: 420,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle
    },
    modalHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: T.spacing.sm,
      alignItems: "center"
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: T.colors.textPrimary
    },
    modalBodyText: {
      fontSize: 12,
      color: T.colors.textSecondary,
      lineHeight: 18,
      marginTop: T.spacing.sm
    },
    modalMiniBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: T.radius.pill,
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surfaceSubtle
    },
    modalMiniBtnText: {
      fontSize: 12,
      fontWeight: "900",
      color: T.colors.textPrimary
    },
    modalHomeRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: T.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: T.colors.borderSubtle
    },
    modalHomeRowActive: {
      backgroundColor: T.colors.surfaceSubtle
    },
    modalHomeName: {
      fontSize: 14,
      fontWeight: "800",
      color: T.colors.textPrimary
    },
    modalHomeMeta: {
      fontSize: 12,
      color: T.colors.textMuted
    },
    modalButtonRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: T.spacing.lg,
      gap: T.spacing.sm
    },
    modalButton: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: T.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      minWidth: 100
    },
    modalButtonGhost: {
      borderWidth: 1,
      borderColor: T.colors.borderSubtle,
      backgroundColor: T.colors.surface
    },
    reportsButton: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: T.radius.pill,
      backgroundColor: T.colors.surface,
      borderWidth: 1,
      borderColor: T.colors.border
    }, T.shadows.sm),
    reportsButtonText: {
      fontSize: 13,
      fontWeight: "800",
      color: T.colors.textPrimary
    }
  });
}, 1545, [1311, 799, 1546, 1548, 1340, 811, 481, 11, 405, 810, 272, 909, 761, 17, 170, 86, 281, 480, 147, 406, 79, 1150, 1398, 783, 1460, 407, 1399, 1294, 1477, 1555, 1556, 1403, 1407, 1414, 958, 803, 804, 1557, 1558, 1559, 1562, 202]);
