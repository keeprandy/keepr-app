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
        return _r(11).createElement(props.route?.params?.retainedChapterId ? _r(3898).default : J, props);
      });
    }
  });
  var t = _r(_d[0]),
    r = _r(_d[1]),
    o = _r(_d[2]),
    s = e(_r(_d[3])),
    a = _r(_d[4]),
    l = _r(_d[5]),
    n = _r(_d[6]),
    d = e(_r(_d[7])),
    c = e(_r(_d[8])),
    u = e(_r(_d[9])),
    h = e(_r(_d[10])),
    p = (e(_r(_d[11])), e(_r(_d[12])));
  _r(_d[13]);
  var f = e(_r(_d[14])),
    y = e(_r(_d[15])),
    x = e(_r(_d[16])),
    b = e(_r(_d[17])),
    v = (e(_r(_d[18])), e(_r(_d[19]))),
    j = e(_r(_d[20])),
    S = _r(_d[21]),
    w = _r(_d[22]),
    P = _r(_d[23]),
    T = _r(_d[24]),
    C = _r(_d[25]),
    k = _r(_d[26]),
    _ = _r(_d[27]),
    I = _r(_d[28]),
    R = function (e) {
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
    }(_r(_d[29])),
    V = _r(_d[30]),
    O = e(V),
    z = e(_r(_d[31])),
    A = _r(_d[32]),
    B = e(A),
    W = _r(_d[33]),
    L = _r(_d[34]),
    M = _r(_d[35]),
    N = _r(_d[36]),
    D = _r(_d[37]),
    H = e(_r(_d[38])),
    E = e(_r(_d[39])),
    K = e(_r(_d[40])),
    q = e(_r(_d[41])),
    F = _r(_d[42]),
    U = _r(_d[43]);
  function G({
    label: e,
    icon: t,
    onPress: r,
    isPrimary: s
  }) {
    return (0, U.jsxs)(b.default, {
      style: [Q.chip, s && Q.chipPrimary],
      activeOpacity: .85,
      onPress: r,
      children: [t && (0, U.jsx)(o.Ionicons, {
        name: t,
        size: 14,
        color: s ? "white" : P.colors.textSecondary,
        style: {
          marginRight: 6
        }
      }), (0, U.jsx)(x.default, {
        numberOfLines: 1,
        style: [Q.chipLabel, s && Q.chipLabelPrimary],
        children: e
      })]
    });
  }
  function $({
    label: e,
    active: t,
    onPress: r
  }) {
    return (0, U.jsx)(b.default, {
      onPress: r,
      activeOpacity: .85,
      style: [Q.filterChip, t && Q.filterChipActive],
      children: (0, U.jsx)(x.default, {
        style: [Q.filterChipLabel, t && Q.filterChipLabelActive],
        children: e
      })
    });
  }
  function Y({
    item: e,
    onPress: t,
    hasAttachment: r
  }) {
    const s = "service" === e.kind,
      a = s ? "pro" === e.serviceType ? "briefcase-outline" : (e.serviceType, "construct-outline") : "sparkles-outline",
      l = [];
    s && e.systemName && l.push(e.systemName), s && e.provider && l.push(e.provider), !s && e.description && l.push(e.description);
    const n = l.filter(Boolean).join(" \xb7 "),
      d = e.attribution || null;
    return (0, U.jsxs)(b.default, {
      activeOpacity: .85,
      onPress: () => t?.(e),
      style: Q.timelineRow,
      children: [(0, U.jsx)(j.default, {
        style: Q.timelineIcon,
        children: (0, U.jsx)(o.Ionicons, {
          name: a,
          size: 16,
          color: P.colors.textPrimary
        })
      }), (0, U.jsxs)(j.default, {
        style: {
          flex: 1
        },
        children: [(0, U.jsxs)(j.default, {
          style: Q.timelineTopRow,
          children: [(0, U.jsx)(x.default, {
            style: Q.timelineTitle,
            numberOfLines: 1,
            children: e.title || (s ? "Service visit" : "Story update")
          }), (0, U.jsx)(x.default, {
            style: Q.timelineDate,
            children: e.date ? (0, I.formatKeeprDate)(e.date) : ""
          })]
        }), !!n && (0, U.jsx)(x.default, {
          style: Q.timelineSubtitle,
          numberOfLines: 2,
          children: n
        }), !!d && (0, U.jsx)(x.default, {
          style: Q.timelineSubtitle,
          numberOfLines: 1,
          children: d
        }), (0, U.jsx)(j.default, {
          style: Q.timelineMetaRow,
          children: s ? (0, U.jsxs)(U.Fragment, {
            children: [!!e.cost && (0, U.jsxs)(j.default, {
              style: Q.metaPill,
              children: [(0, U.jsx)(o.Ionicons, {
                name: "cash-outline",
                size: 14,
                color: P.colors.textSecondary
              }), (0, U.jsx)(x.default, {
                style: Q.metaPillText,
                children: "number" == typeof e.cost ? `$${e.cost.toLocaleString()}` : String(e.cost)
              })]
            }), !!r && (0, U.jsxs)(j.default, {
              style: Q.metaPill,
              children: [(0, U.jsx)(o.Ionicons, {
                name: "images-outline",
                size: 14,
                color: P.colors.textSecondary
              }), (0, U.jsx)(x.default, {
                style: Q.metaPillText,
                children: "Photos"
              })]
            })]
          }) : (0, U.jsxs)(j.default, {
            style: Q.metaPill,
            children: [(0, U.jsx)(o.Ionicons, {
              name: "book-outline",
              size: 14,
              color: P.colors.textSecondary
            }), (0, U.jsx)(x.default, {
              style: Q.metaPillText,
              children: "Story"
            })]
          })
        })]
      }), (0, U.jsx)(o.Ionicons, {
        name: "chevron-forward",
        size: 16,
        color: P.colors.textMuted
      })]
    });
  }
  function J({
    navigation: e,
    route: y
  }) {
    const {
        openConversation: I
      } = (0, t.useKaiContext)(),
      {
        width: J
      } = (0, v.default)(),
      X = J >= 980,
      Z = y?.params?.assetId ?? y?.params?.vehicleId ?? null,
      ee = (0, n.useCallback)(async e => {
        if (e) try {
          const {
            data: t,
            error: r
          } = await C.supabase.rpc("get_asset_keepr_progress", {
            p_asset_id: e
          });
          if (r) return console.log("Asset progress load failed", r), void he(null);
          const o = Array.isArray(t) ? t[0] : t;
          if (!o) return void he(null);
          const s = (0, V.buildKeeprProgressModel)({
            mode: "asset",
            assetCount: 1,
            systemCount: o.system ? 1 : 0,
            recordCount: o.record ? 1 : 0,
            proofCount: o.proof ? 1 : 0
          });
          he(s);
        } catch (e) {
          console.warn("Asset progress load failed", e), he(null);
        } else he(null);
      }, []),
      {
        assets: te = [],
        loading: re,
        error: oe
      } = (0, T.useAssets)("vehicle"),
      se = () => {
        if (!ie?.id) return;
        const t = (0, F.buildVehicleStory)({
          asset: ie,
          heroUri: ge,
          records: ct || [],
          systems: Be || [],
          attachments: pe || [],
          heroPlacementId: ie?.hero_placement_id || null
        });
        e.navigate("KeeprStory", {
          story: t
        });
      },
      ie = (0, n.useMemo)(() => te && 0 !== te.length ? Z ? te.find(e => e.id === Z) || te[0] || null : te[0] : null, [te, Z]),
      [ae, le] = (0, n.useState)(null),
      ne = ae || ie;
    (0, n.useEffect)(() => {
      le(ie || null);
    }, [ie?.id]);
    const de = (0, n.useCallback)(async () => {
        if (!ne?.id) return;
        const {
          data: e,
          error: t
        } = await C.supabase.from("assets").select("*").eq("id", ne.id).maybeSingle();
        !t && e && le(e);
      }, [ne?.id]),
      [ce, ue] = (0, n.useState)(!1),
      [me, he] = (0, n.useState)(null),
      [pe, fe] = (0, n.useState)([]);
    (0, n.useEffect)(() => {
      ne?.id ? ee(ne.id) : he(null);
    }, [ne?.id, ee]);
    const [ge, ye] = (0, n.useState)(null),
      [xe, be] = (0, n.useState)(!1),
      [ve, je] = (0, n.useState)([]),
      [Se, we] = (0, n.useState)({}),
      [Pe, Te] = (0, n.useState)(!1),
      [Ce, ke] = (0, n.useState)(null),
      [Ie, Re] = (0, n.useState)([]),
      [Ve, Oe] = (0, n.useState)(!1),
      [ze, Ae] = (0, n.useState)(null),
      [Be, We] = (0, n.useState)([]),
      [Le, Me] = (0, n.useState)(!1),
      Ne = (0, n.useRef)(null),
      [De, He] = (0, n.useState)(null),
      [Ee, Ke] = (0, n.useState)("all"),
      [qe, Fe] = (0, n.useState)(!1),
      [Ue, Ge] = (0, n.useState)(!1),
      $e = (0, n.useCallback)(async () => {
        if (!ne?.id) return void ye(null);
        const e = ne?.hero_placement_id || null;
        if (e) {
          be(!0);
          try {
            const {
              data: t,
              error: r
            } = await C.supabase.from("attachment_placements").select("\n          id,\n          attachment:attachments (\n            bucket,\n            storage_path,\n            url,\n            mime_type,\n            kind,\n            deleted_at\n          )\n        ").eq("id", e).maybeSingle();
            if (r) return console.log("VehicleStory hero placement lookup error", r), void ye(ne?.hero_image_url || null);
            const o = t?.attachment || null;
            if (!o || o.deleted_at) return void ye(ne?.hero_image_url || null);
            if (o.url) return void ye(o.url);
            if (o.bucket && o.storage_path) {
              const e = await (0, N.getSignedUrl)({
                bucket: o.bucket,
                path: o.storage_path
              });
              return void ye(e || ne?.hero_image_url || null);
            }
            ye(ne?.hero_image_url || null);
          } catch (e) {
            console.log("VehicleStory resolveHeroFromPlacement error", e), ye(ne?.hero_image_url || null);
          } finally {
            be(!1);
          }
        } else ye(ne?.hero_image_url || null);
      }, [ne?.id, ne?.hero_placement_id, ne?.hero_image_url]);
    (0, l.useFocusEffect)((0, n.useCallback)(() => {
      de();
    }, [de])), (0, l.useFocusEffect)((0, n.useCallback)(() => {
      $e();
    }, [$e]));
    const Ye = (0, n.useCallback)(async () => {
      if (!ne?.id) return;
      Te(!0), Oe(!0), ke(null), Ae(null);
      const e = ne.id;
      try {
        const {
          data: t,
          error: r
        } = await C.supabase.from("service_records").select("*").eq("asset_id", e).order("performed_at", {
          ascending: !1
        });
        if (r) console.error("Error loading vehicle service history", r), ke("Could not load service history."), je([]), we({});else {
          const e = t || [];
          if (je(e), e.length > 0) {
            const t = e.map(e => e.id),
              {
                data: r,
                error: o
              } = await C.supabase.from("service_record_photos").select("service_record_id").in("service_record_id", t);
            if (o) console.error("Error loading attachments for service records", o), we({});else {
              const e = {};
              (r || []).forEach(t => {
                t.service_record_id && (e[t.service_record_id] = !0);
              }), we(e);
            }
          } else we({});
        }
        const {
          data: o,
          error: s
        } = await C.supabase.from("story_events").select("*").eq("asset_id", e).order("occurred_at", {
          ascending: !1
        }).order("created_at", {
          ascending: !1
        });
        s ? (console.error("Error loading vehicle story events", s), Ae("Could not load timeline."), Re([])) : Re(o || []);
        const {
          data: a,
          error: l
        } = await C.supabase.from("systems").select("id, name").eq("asset_id", e).order("name", {
          ascending: !0
        });
        l ? (console.error("Error loading systems for vehicle", l), We([])) : We(a || []);
      } finally {
        Te(!1), Oe(!1);
      }
      try {
        const t = await (0, N.listAttachmentsForTarget)("asset", e),
          r = [];
        for (const e of t || []) {
          const t = e.kind || "",
            o = String(e.mime_type || "").toLowerCase(),
            s = e.file_name || e.storage_path || "",
            a = s.split(".").pop()?.toLowerCase() || "";
          if (!("photo" === t || o.startsWith("image/") || ["jpg", "jpeg", "png", "webp"].includes(a))) continue;
          let l = e.url || null;
          if (!l && e.bucket && e.storage_path) try {
            l = await (0, N.getSignedUrl)({
              bucket: e.bucket,
              path: e.storage_path
            });
          } catch (e) {
            console.log("VehicleStory attachment signed URL error", e);
          }
          l && r.push({
            id: e.attachment_id || e.id,
            uri: l,
            isShowcase: !!e.is_showcase,
            placementId: e.placement_id || null,
            createdAt: e.created_at || null
          });
        }
        fe(r);
      } catch (e) {
        console.log("VehicleStory attachment load error", e), fe([]);
      }
    }, [ne?.id]);
    (0, l.useFocusEffect)((0, n.useCallback)(() => {
      ne?.id && Ye();
    }, [ne?.id, Ye]));
    const Je = () => {
        e.canGoBack() ? e.goBack() : e.navigate("RootTabs", {
          screen: "Dashboard"
        });
      },
      Qe = () => {
        ne && e.navigate("VehicleShowcase", {
          vehicleId: ne.id
        });
      },
      Xe = () => {
        ne?.id && e.navigate("AssetAttachments", {
          assetId: ne.id,
          assetName: ne.name || "Vehicle",
          sourceType: "vehicle",
          initialTab: "all"
        });
      },
      Ze = () => {
        ne?.id && e.navigate("RootTabs", {
          screen: "Messages",
          params: (0, L.buildMessagesNavigationParams)({
            scope: "asset",
            assetId: ne.id,
            assetName: yt || ne.name || "Vehicle",
            parentAssetKac: ne.kac_id || ne.kac || null,
            launchComposer: !0,
            contextImageUri: ge || null,
            contextType: "Asset",
            backRoute: "VehicleStory",
            backParams: {
              vehicleId: ne.id,
              assetId: ne.id
            }
          })
        });
      },
      et = (0, n.useCallback)(async () => !0, []),
      tt = (0, n.useCallback)(async () => {
        try {
          if (!ne?.id) return;
          if (!(await et())) return;
          const {
              data: e
            } = await C.supabase.auth.getUser(),
            t = e?.user?.id;
          if (!t) return void c.default.alert("Not signed in", "Please sign in again.");
          const r = await R.launchImageLibraryAsync({
            mediaTypes: R.MediaTypeOptions.Images,
            quality: .9
          });
          if (r.canceled) return;
          const o = r.assets?.[0];
          if (!o?.uri) return;
          ye(o.uri), be(!0), await (0, M.uploadAttachmentFromUri)({
            userId: t,
            assetId: ne.id,
            kind: "photo",
            fileUri: o.uri,
            fileName: o.fileName || o.uri.split("/").pop() || "hero.jpg",
            mimeType: o.mimeType || "image/jpeg",
            sizeBytes: o.fileSize || null,
            placements: [{
              target_type: "asset",
              target_id: ne.id,
              role: "hero",
              label: "Hero",
              sort_order: 0,
              is_showcase: !0
            }]
          });
          const {
            data: s,
            error: a
          } = await C.supabase.from("attachment_placements").select("id, created_at, attachments!inner(kind, mime_type)").eq("target_type", "asset").eq("target_id", ne.id).order("created_at", {
            ascending: !1
          }).limit(20);
          if (a) throw a;
          const l = (s || []).find(e => "photo" === e?.attachments?.kind || (e?.attachments?.mime_type || "").startsWith("image/")) || null;
          l?.id && (await (0, k.setKacHero)({
            assetId: ne.id,
            placementId: l.id
          })), await de(), await $e();
        } catch (e) {
          console.log("uploadHeroPhoto failed", e), (0, _.showHeroError)(e);
          try {
            await $e();
          } catch {}
        } finally {
          be(!1);
        }
      }, [ne?.id, et, de, $e]),
      rt = () => {
        ne && e.navigate("EditAsset", {
          assetId: ne.id
        });
      },
      ot = () => {
        ne && e.navigate("AddTimelineRecord", {
          scope: "asset",
          assetId: ne.id,
          assetName: ne.name || "Vehicle",
          assetType: "vehicle"
        });
      },
      st = () => {
        ne && e.navigate("VehicleSystems", {
          vehicleId: ne.id,
          vehicleName: ne.name || "Vehicle"
        });
      },
      it = (0, n.useCallback)(e => {
        ne?.id && "asset" !== e && ("system" !== e ? "record" !== e ? "proof" !== e || Xe() : ot() : st());
      }, [ne?.id, st, ot, Xe]),
      at = () => {
        Me(!1), e.navigate("AddVehicleAsset");
      },
      lt = () => {
        Me(!1), e.navigate("AddAssetChat", {
          assetType: "vehicle",
          flow: "asset-intake",
          source: "vehicle-picker-chat"
        });
      },
      nt = () => {
        ne?.id && e.navigate("PublicConfig", {
          assetId: ne.id,
          assetName: ne.name || xt
        });
      },
      dt = t => {
        Me(!1), t?.id && (h.default.configureNext(h.default.Presets.easeInEaseOut), e.navigate("VehicleStory", {
          vehicleId: t.id
        }));
      },
      ct = (0, n.useMemo)(() => {
        const e = [],
          t = {};
        return (Be || []).forEach(e => {
          e.id && (t[e.id] = e.name);
        }), (Ie || []).forEach(t => {
          const r = t.event_type || "";
          "service_event" === r || "service_record_created" === r || "service_record_updated" === r || "service_record_deleted" === r || r.startsWith("service_record_") || e.push({
            id: t.id,
            kind: "story",
            eventType: r,
            title: t.title || "",
            description: t.description || "",
            date: t.occurred_at || t.created_at || t.inserted_at || new Date().toISOString()
          });
        }), (ve || []).forEach(r => {
          const o = r.performed_at || r.created_at || r.inserted_at || new Date().toISOString(),
            s = r.system_id && t[r.system_id] ? t[r.system_id] : null;
          e.push({
            id: r.id,
            kind: "service",
            serviceRecordId: r.id,
            title: r.title || "Service visit",
            description: r.notes || "",
            provider: r.location || null,
            attribution: (0, D.formatContributionAttribution)(r),
            serviceType: r.service_type || null,
            system_id: r.system_id || null,
            systemName: s,
            cost: r.cost,
            date: o,
            hasAttachment: !!Se?.[r.id]
          });
        }), e.sort((e, t) => new Date(t.date).getTime() - new Date(e.date).getTime()), e;
      }, [Ie, ve, Be]),
      ut = (0, n.useMemo)(() => ct && 0 !== ct.length ? "all" === Ee ? ct : ct.filter(e => {
        switch (Ee) {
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
      }) : [], [ct, Ee]),
      mt = t => {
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
      ht = ge ? {
        uri: ge
      } : null,
      pt = {
        vehicleType: ne?.vehicle_type || ne?.type,
        year: ne?.year,
        make: ne?.make,
        model: ne?.model,
        trim: ne?.trim || null,
        vin: ne?.vin || null,
        serialNumber: ne?.serial_number || null,
        mileage: ne?.current_odometer || null,
        engineHours: ne?.engine_hours || null,
        estValue: ne?.estimated_value,
        purchasePrice: ne?.purchase_price,
        purchaseDate: ne?.purchase_date,
        location: ne?.location || null
      },
      ft = Object.values(pt).some(e => e),
      gt = pt.location || null,
      yt = ne?.name || "My vehicle",
      xt = `${ne?.year || ""} ${ne?.make || ""} ${ne?.model || ""}`.trim() || "Vehicle",
      bt = (0, n.useMemo)(() => (0, A.getAssetKeeprProsFromMetadata)(ne), [ne]),
      vt = (0, n.useCallback)(t => {
        e?.navigate && t?.id && (0, r.openKeeprCompany)(e, {
          pro: t,
          assetId: ne?.id,
          assetName: yt,
          assetType: "vehicle",
          sourceScreen: "VehicleStory"
        }, !0);
      }, [e, ne?.id, yt]),
      jt = (0, n.useCallback)(t => {
        const r = (0, W.buildPrivateKeeprProActionPrefill)({
          assetId: ne?.id || null,
          assetName: yt,
          keeprProId: t?.id || null,
          keeprProLabel: t?.name || t?.label || null,
          assignmentScope: "asset",
          sourceScreen: "vehicle_story"
        });
        e.navigate("CreateReminder", {
          prefill: r,
          assetId: ne?.id || null,
          afterSave: "Notifications"
        });
      }, [e, ne?.id, yt]),
      St = () => {
        if (!ie?.id) return;
        const t = {
          assetId: ie.id,
          assetType: "vehicle",
          title: xt,
          subtitle: "Vehicle overview",
          heroUri: ge,
          purchaseDate: ie.purchase_date || null,
          purchasePrice: ie.purchase_price || null,
          estimatedValue: ie.estimated_value || null,
          location: ie.location || null,
          context: ie.notes || "",
          timeline: (ct || []).map(e => ({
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
    if (re) return (0, U.jsxs)(S.SafeAreaView, {
      style: w.layoutStyles.screen,
      children: [(0, U.jsxs)(j.default, {
        style: Q.centered,
        children: [(0, U.jsx)(d.default, {}), (0, U.jsx)(x.default, {
          style: {
            marginTop: P.spacing.sm
          },
          children: "Loading vehicle\u2026"
        })]
      }), (0, U.jsx)(E.default, {
        assetType: "vehicle",
        visible: ce,
        onClose: () => ue(!1),
        asset: ne,
        navigation: e,
        onOpenStorySheet: St,
        onOpenKeeprStory: se
      })]
    });
    if (oe) return (0, U.jsx)(S.SafeAreaView, {
      style: w.layoutStyles.screen,
      children: (0, U.jsx)(j.default, {
        style: Q.centered,
        children: (0, U.jsx)(x.default, {
          style: {
            color: "red"
          },
          children: oe
        })
      })
    });
    if (!ne) return (0, U.jsxs)(S.SafeAreaView, {
      style: w.layoutStyles.screen,
      children: [(0, U.jsxs)(j.default, {
        style: Q.centered,
        children: [(0, U.jsx)(x.default, {
          style: Q.appTitle,
          children: "Keepr \u2013 Add your Vehicle to Keepr."
        }), (0, U.jsx)(x.default, {
          style: Q.appSubtitle,
          children: "This is where the living record of your vehicle will grow over time."
        }), (0, U.jsx)(x.default, {
          style: Q.appSubtitle,
          children: "Cars, motorcycles, golf carts, trailers, and equipment \u2014 add them all."
        }), (0, U.jsx)(j.default, {
          style: {
            height: 10
          }
        }), (0, U.jsx)(x.default, {
          style: {
            color: P.colors.textSecondary
          },
          children: "You don\u2019t have a vehicle added yet."
        }), (0, U.jsx)(j.default, {
          style: {
            height: 14
          }
        }), (0, U.jsxs)(b.default, {
          style: Q.emptyPrimaryBtn,
          onPress: at,
          activeOpacity: .9,
          children: [(0, U.jsx)(o.Ionicons, {
            name: "add",
            size: 18,
            color: "white"
          }), (0, U.jsx)(x.default, {
            style: Q.emptyPrimaryBtnText,
            children: "Add a vehicle"
          })]
        }), (0, U.jsx)(j.default, {
          style: {
            height: 8
          }
        }), (0, U.jsxs)(b.default, {
          style: Q.emptySecondaryBtn,
          onPress: lt,
          activeOpacity: .9,
          children: [(0, U.jsx)(o.Ionicons, {
            name: "chatbubble-ellipses-outline",
            size: 18,
            color: P.colors.textPrimary
          }), (0, U.jsx)(x.default, {
            style: Q.emptySecondaryBtnText,
            children: "Add Asset with Kai"
          })]
        })]
      }), (0, U.jsx)(E.default, {
        assetType: "vehicle",
        visible: ce,
        onClose: () => ue(!1),
        asset: ne,
        navigation: e,
        onOpenStorySheet: St,
        onOpenKeeprStory: se
      })]
    });
    if ((0, a.shouldRenderOwnerV41)(y?.params)) {
      const t = () => e.setParams(a.currentStoryParams);
      return (0, U.jsxs)(U.Fragment, {
        children: [(0, U.jsx)(s.default, {
          continuity: _r(3885).default && U.jsx(_r(3885).default, {
            asset: ne,
            assetName: yt,
            organizationId: y?.params?.organizationId
          }, ne.id),
          onNotebooks: () => e.navigate("AssetNotebooks", {
            assetId: ne?.id,
            assetName: yt,
            assetType: "vehicle"
          }),
          onMore: () => e.navigate("PersonalModule", {
            screen: "PersonalTabs",
            params: {
              screen: "More"
            }
          }),
          assetType: "vehicle",
          name: yt,
          meta: pt,
          kac: ne?.kac || ne?.kac_code || ne?.kac_id || ne?.kacId || y?.params?.kac || y?.params?.kacId || y?.params?.kac_id || null,
          hero: ht,
          systems: Be,
          photos: pe,
          records: ct,
          onBack: Je,
          onCurrent: t,
          onGallery: ht ? Qe : tt,
          onSystems: st,
          onDocuments: Xe,
          onRecord: mt,
          onAddStory: ot,
          onKai: () => I({
            assetId: ne?.id,
            assetName: yt
          }),
          onMessages: Ze,
          onEdit: rt,
          onReports: () => ue(!0),
          actions: (0, U.jsx)(U.Fragment, {
            children: (0, U.jsx)(K.default, {
              assetId: ne?.id,
              assetName: yt,
              assetType: "vehicle",
              navigation: e
            })
          }),
          providers: bt.length ? bt.map(e => (0, U.jsx)(B.default, {
            keeprPro: e,
            assignmentScope: "asset",
            assetName: yt,
            relationshipLabel: "Linked Service Partner",
            onRequestService: () => jt(e),
            onViewKeeprPro: () => vt(e)
          }, e.id || e.name)) : null,
          diagnostics: (0, U.jsx)(q.default, {
            asset: ne,
            systems: Be,
            resources: pe,
            serviceRecords: ve,
            storyEvents: Ie,
            onOpenSystems: st,
            onOpenAttachments: Xe,
            onOpenTimeline: ot,
            onEditAsset: rt,
            onAskKai: () => I({
              assetId: ne?.id,
              assetName: yt
            })
          }),
          publicStory: (0, U.jsx)(z.default, {
            asset: ne,
            assetName: yt,
            onOpenSettings: nt
          }),
          assetId: ne.id,
          onSwitchBoat: !y?.params?.organizationId || y.params.organizationId === "null" ? () => Me(true) : undefined
        }), (0, U.jsx)(E.default, {
          assetType: "vehicle",
          visible: ce,
          onClose: () => ue(!1),
          asset: ne,
          navigation: e,
          onOpenStorySheet: St,
          onOpenKeeprStory: se
        }), (0, U.jsx)(p.default, {
          visible: Le,
          transparent: !0,
          animationType: "fade",
          onRequestClose: () => Me(!1),
          children: (0, U.jsx)(j.default, {
            style: Q.modalBackdrop,
            children: (0, U.jsxs)(j.default, {
              style: Q.modalCard,
              children: [(0, U.jsxs)(j.default, {
                style: Q.modalHeaderRow,
                children: [(0, U.jsx)(j.default, {
                  style: {
                    flex: 1
                  },
                  children: (0, U.jsx)(x.default, {
                    style: Q.modalTitle,
                    children: "Select vehicle"
                  })
                }), (0, U.jsxs)(b.default, {
                  onPress: lt,
                  style: Q.modalMiniBtn,
                  activeOpacity: .85,
                  children: [(0, U.jsx)(o.Ionicons, {
                    name: "sparkles-outline",
                    size: 16,
                    color: P.colors.textPrimary
                  }), (0, U.jsx)(x.default, {
                    style: Q.modalMiniBtnText,
                    children: "Add Asset with Kai"
                  })]
                }), (0, U.jsx)(b.default, {
                  onPress: () => Me(!1),
                  style: {
                    marginLeft: 6
                  },
                  children: (0, U.jsx)(o.Ionicons, {
                    name: "close-outline",
                    size: 22,
                    color: P.colors.textMuted
                  })
                })]
              }), (0, U.jsx)(f.default, {
                showsVerticalScrollIndicator: !1,
                contentContainerStyle: {
                  paddingVertical: P.spacing.sm
                },
                children: te.map(e => {
                  const t = e.id === ne?.id;
                  return (0, U.jsxs)(b.default, {
                    style: [Q.modalVehicleRow, t && Q.modalVehicleRowActive],
                    onPress: () => dt(e),
                    activeOpacity: .85,
                    children: [(0, U.jsx)(o.Ionicons, {
                      name: "car-sport-outline",
                      size: 18,
                      color: t ? P.colors.textPrimary : P.colors.textMuted
                    }), (0, U.jsxs)(j.default, {
                      style: {
                        marginLeft: P.spacing.sm,
                        flex: 1
                      },
                      children: [(0, U.jsx)(x.default, {
                        style: Q.modalVehicleName,
                        numberOfLines: 1,
                        children: e.name || "Untitled vehicle"
                      }), !!e.location && (0, U.jsx)(x.default, {
                        style: Q.modalVehicleMeta,
                        numberOfLines: 1,
                        children: e.location
                      })]
                    }), t && (0, U.jsx)(o.Ionicons, {
                      name: "checkmark",
                      size: 18,
                      color: P.colors.accentGreen
                    })]
                  }, e.id);
                })
              })]
            })
          })
        })]
      });
    }
    return (0, U.jsxs)(S.SafeAreaView, {
      style: w.layoutStyles.screen,
      children: [(0, U.jsxs)(f.default, {
        ref: Ne,
        contentContainerStyle: Q.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, U.jsxs)(j.default, {
          style: Q.headerRow,
          children: [(0, U.jsx)(b.default, {
            onPress: Je,
            style: Q.backButton,
            hitSlop: {
              top: 10,
              bottom: 10,
              left: 10,
              right: 10
            },
            children: (0, U.jsx)(o.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: P.colors.textPrimary
            })
          }), (0, U.jsxs)(j.default, {
            style: Q.headerTitleCol,
            children: [(0, U.jsxs)(x.default, {
              style: Q.headerTitle,
              children: [yt, " Story"]
            }), a.ownerExperienceV41Enabled && (0, U.jsx)(b.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Owner Overview V4.1",
              onPress: () => e.setParams({
                ownerOverviewV4: !0,
                ownerOverviewV41: !0
              }),
              children: (0, U.jsx)(x.default, {
                style: Q.headerSubtitle,
                children: "Owner Overview V4.1"
              })
            }), (0, U.jsx)(x.default, {
              style: Q.headerSubtitle,
              children: "A home for everything you own."
            })]
          })]
        }), (0, U.jsxs)(j.default, {
          style: Q.vehiclePickerRow,
          children: [(0, U.jsx)(j.default, {
            style: {
              flex: 1
            }
          }), (0, U.jsxs)(b.default, {
            style: Q.reportsButton,
            activeOpacity: .9,
            onPress: () => ue(!0),
            children: [(0, U.jsx)(o.Ionicons, {
              name: "documents-outline",
              size: 14,
              color: P.colors.textPrimary
            }), (0, U.jsx)(x.default, {
              style: Q.reportsButtonText,
              children: "Reports"
            })]
          }), (0, U.jsx)(b.default, {
            style: Q.addVehicleCircle,
            activeOpacity: .9,
            onPress: at,
            children: (0, U.jsx)(o.Ionicons, {
              name: "add-circle",
              size: 35,
              color: "white"
            })
          }), (0, U.jsxs)(b.default, {
            style: Q.vehiclePickerButton,
            activeOpacity: .9,
            onPress: () => Me(!0),
            children: [(0, U.jsx)(o.Ionicons, {
              name: "car-sport-outline",
              size: 14,
              color: P.colors.textPrimary
            }), (0, U.jsx)(x.default, {
              style: Q.vehiclePickerButtonText,
              numberOfLines: 1,
              children: yt
            }), (0, U.jsx)(o.Ionicons, {
              name: "chevron-down",
              size: 14,
              color: P.colors.textSecondary
            })]
          })]
        }), (0, U.jsx)(j.default, {
          style: Q.quickActionsRow,
          children: (0, U.jsxs)(f.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: Q.quickActionsScroll,
            children: [(0, U.jsx)(G, {
              label: "Timeline",
              icon: "time-outline",
              onPress: () => {
                Ne.current && null != De && Ne.current.scrollTo({
                  y: De - 24,
                  animated: !0
                });
              }
            }), (0, U.jsx)(G, {
              label: "Systems",
              icon: "grid-outline",
              onPress: st
            }), (0, U.jsx)(G, {
              label: "Attachments",
              icon: "attach-outline",
              onPress: Xe
            }), (0, U.jsx)(G, {
              label: "Message",
              icon: "chatbubble-ellipses-outline",
              onPress: Ze
            }), (0, U.jsx)(G, {
              label: "Add to Timeline",
              icon: "add-circle-outline",
              onPress: ot
            }), (0, U.jsx)(G, {
              label: "Edit vehicle",
              icon: "create-outline",
              onPress: rt
            }), (0, U.jsx)(G, {
              label: "Delete vehicle",
              icon: "trash-outline",
              onPress: () => {
                ne?.id && Fe(!0);
              }
            })]
          })
        }), (0, U.jsxs)(j.default, {
          style: [Q.heroCard, X && Q.heroCardWide],
          children: [(0, U.jsxs)(j.default, {
            style: [Q.heroImageWrap, X && Q.heroImageWrapWide],
            children: [ht ? (0, U.jsxs)(b.default, {
              activeOpacity: .9,
              onPress: Qe,
              style: Q.heroTouchable,
              children: [(0, U.jsx)(u.default, {
                source: ht,
                style: [Q.heroImage, X && Q.heroImageWide],
                resizeMode: "contain"
              }), (0, U.jsx)(j.default, {
                style: Q.heroOverlayIcon,
                children: (0, U.jsx)(o.Ionicons, {
                  name: "images-outline",
                  size: 18,
                  color: "white"
                })
              })]
            }) : (0, U.jsxs)(b.default, {
              style: Q.heroPlaceholder,
              activeOpacity: .85,
              onPress: tt,
              children: [(0, U.jsx)(o.Ionicons, {
                name: "image-outline",
                size: 28,
                color: P.colors.textMuted
              }), (0, U.jsx)(x.default, {
                style: Q.heroPlaceholderText,
                children: "Add Hero Photo"
              })]
            }), xe && (0, U.jsx)(j.default, {
              style: Q.heroSpinner,
              children: (0, U.jsx)(d.default, {
                size: "small",
                color: "white"
              })
            })]
          }), (0, U.jsxs)(j.default, {
            style: [Q.heroMeta, X && Q.heroMetaWide],
            children: [(0, U.jsx)(x.default, {
              style: Q.heroTitle,
              numberOfLines: 1,
              children: yt
            }), !!gt && (0, U.jsx)(x.default, {
              style: Q.heroSubtitle,
              numberOfLines: 1,
              children: gt
            }), !!ft && (0, U.jsxs)(j.default, {
              style: Q.metaGrid,
              children: [!!pt.year && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Year"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: pt.year
                })]
              }), !!pt.make && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Make"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: pt.make
                })]
              }), !!pt.model && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Model"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: pt.model
                })]
              }), !!pt.mileage && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Mileage"
                }), (0, U.jsxs)(x.default, {
                  style: Q.metaValue,
                  children: [Number(pt.mileage).toLocaleString(), " mi"]
                })]
              }), !!pt.engineHours && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Engine Hours"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: Number(pt.engineHours).toLocaleString()
                })]
              }), !!pt.vin && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "VIN"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: pt.vin
                })]
              }), !!pt.serialNumber && !pt.vin && (0, U.jsxs)(j.default, {
                style: Q.metaTile,
                children: [(0, U.jsx)(x.default, {
                  style: Q.metaLabel,
                  children: "Serial Number"
                }), (0, U.jsx)(x.default, {
                  style: Q.metaValue,
                  children: pt.serialNumber
                })]
              })]
            }), !!me && (0, U.jsx)(j.default, {
              style: {
                marginTop: P.spacing.md
              },
              children: (0, U.jsx)(O.default, {
                mode: "asset",
                progress: me,
                loading: !1,
                onPress: it,
                onStepPress: e => {
                  "system" === e && st(), "record" === e && ot(), "proof" === e && Xe();
                }
              })
            }), bt.length ? bt.map(e => (0, U.jsx)(B.default, {
              keeprPro: e,
              assignmentScope: "asset",
              assetName: yt,
              relationshipLabel: "Linked Service Partner",
              onRequestService: () => jt(e),
              onViewKeeprPro: () => vt(e)
            }, e.id || e.name)) : null, (0, U.jsxs)(b.default, {
              style: Q.primaryAddBtn,
              onPress: Xe,
              children: [(0, U.jsx)(o.Ionicons, {
                name: "attach-outline",
                size: 18,
                color: "#fff"
              }), (0, U.jsx)(x.default, {
                style: Q.primaryAddBtnText,
                children: "Add receipts, warranties, docs"
              })]
            }), (0, U.jsx)(z.default, {
              asset: ne,
              assetName: yt,
              onOpenSettings: nt
            })]
          })]
        }), (0, U.jsx)(K.default, {
          assetId: ne?.id,
          assetName: yt,
          assetType: "vehicle",
          navigation: e
        }), (0, U.jsx)(q.default, {
          asset: ne,
          systems: Be,
          resources: pe,
          serviceRecords: ve,
          storyEvents: Ie,
          onOpenSystems: st,
          onOpenAttachments: Xe,
          onOpenTimeline: ot,
          onEditAsset: rt,
          onAskKai: () => I({
            assetId: ne?.id,
            assetName: yt
          })
        }), (0, U.jsxs)(j.default, {
          onLayout: e => He(e.nativeEvent.layout.y),
          style: Q.sectionCard,
          children: [(0, U.jsxs)(j.default, {
            style: Q.sectionHeader,
            children: [(0, U.jsx)(x.default, {
              style: Q.sectionTitle,
              children: "Timeline"
            }), (0, U.jsx)(j.default, {
              style: {
                flex: 1
              }
            }), (Pe || Ve) && (0, U.jsx)(d.default, {
              size: "small"
            }), (0, U.jsx)(G, {
              label: "Add To Timeline",
              icon: "add-circle-outline",
              onPress: ot
            })]
          }), (!!Ce || !!ze) && (0, U.jsx)(x.default, {
            style: Q.sectionError,
            children: Ce || ze || "Could not load timeline."
          }), (0, U.jsxs)(j.default, {
            style: Q.filterRow,
            children: [(0, U.jsx)($, {
              label: "All",
              active: "all" === Ee,
              onPress: () => Ke("all")
            }), (0, U.jsx)($, {
              label: "Service",
              active: "service" === Ee,
              onPress: () => Ke("service")
            }), (0, U.jsx)($, {
              label: "Moments",
              active: "moment" === Ee,
              onPress: () => Ke("moment")
            }), (0, U.jsx)($, {
              label: "Pro",
              active: "pro" === Ee,
              onPress: () => Ke("pro")
            }), (0, U.jsx)($, {
              label: "DIY",
              active: "diy" === Ee,
              onPress: () => Ke("diy")
            })]
          }), 0 === ut.length ? (0, U.jsx)(j.default, {
            style: {
              paddingVertical: P.spacing.md
            },
            children: (0, U.jsx)(x.default, {
              style: Q.emptyTimelineText,
              children: "No timeline items yet. Log your first service record or add a story event."
            })
          }) : (0, U.jsx)(j.default, {
            style: {
              marginTop: P.spacing.sm
            },
            children: ut.map(e => (0, U.jsx)(Y, {
              item: e,
              onPress: mt,
              hasAttachment: "service" === e.kind && !!Se?.[e.serviceRecordId]
            }, `${e.kind}-${e.id}`))
          })]
        })]
      }), !!ne?.id && (0, U.jsx)(H.default, {
        label: "Add a quick event",
        onPress: () => e.navigate("CreateEvent", {
          assetId: ne.id,
          assetType: "vehicle",
          assetName: ne.name || "Vehicle"
        })
      }), (0, U.jsx)(p.default, {
        visible: Le,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => Me(!1),
        children: (0, U.jsx)(j.default, {
          style: Q.modalBackdrop,
          children: (0, U.jsxs)(j.default, {
            style: Q.modalCard,
            children: [(0, U.jsxs)(j.default, {
              style: Q.modalHeaderRow,
              children: [(0, U.jsx)(j.default, {
                style: {
                  flex: 1
                },
                children: (0, U.jsx)(x.default, {
                  style: Q.modalTitle,
                  children: "Select vehicle"
                })
              }), (0, U.jsxs)(b.default, {
                onPress: lt,
                style: Q.modalMiniBtn,
                activeOpacity: .85,
                children: [(0, U.jsx)(o.Ionicons, {
                  name: "sparkles-outline",
                  size: 16,
                  color: P.colors.textPrimary
                }), (0, U.jsx)(x.default, {
                  style: Q.modalMiniBtnText,
                  children: "Add Asset with Kai"
                })]
              }), (0, U.jsx)(b.default, {
                onPress: () => Me(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, U.jsx)(o.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: P.colors.textMuted
                })
              })]
            }), (0, U.jsx)(f.default, {
              showsVerticalScrollIndicator: !1,
              contentContainerStyle: {
                paddingVertical: P.spacing.sm
              },
              children: te.map(e => {
                const t = e.id === ne?.id;
                return (0, U.jsxs)(b.default, {
                  style: [Q.modalVehicleRow, t && Q.modalVehicleRowActive],
                  onPress: () => dt(e),
                  activeOpacity: .85,
                  children: [(0, U.jsx)(o.Ionicons, {
                    name: "car-sport-outline",
                    size: 18,
                    color: t ? P.colors.textPrimary : P.colors.textMuted
                  }), (0, U.jsxs)(j.default, {
                    style: {
                      marginLeft: P.spacing.sm,
                      flex: 1
                    },
                    children: [(0, U.jsx)(x.default, {
                      style: Q.modalVehicleName,
                      numberOfLines: 1,
                      children: e.name || "Untitled vehicle"
                    }), !!e.location && (0, U.jsx)(x.default, {
                      style: Q.modalVehicleMeta,
                      numberOfLines: 1,
                      children: e.location
                    })]
                  }), t && (0, U.jsx)(o.Ionicons, {
                    name: "checkmark",
                    size: 18,
                    color: P.colors.accentGreen
                  })]
                }, e.id);
              })
            })]
          })
        })
      }), (0, U.jsx)(p.default, {
        visible: qe,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => Fe(!1),
        children: (0, U.jsx)(j.default, {
          style: Q.modalBackdrop,
          children: (0, U.jsxs)(j.default, {
            style: Q.modalCard,
            children: [(0, U.jsxs)(j.default, {
              style: Q.modalHeaderRow,
              children: [(0, U.jsx)(x.default, {
                style: Q.modalTitle,
                children: "Delete vehicle?"
              }), (0, U.jsx)(b.default, {
                onPress: () => Fe(!1),
                style: {
                  marginLeft: 6
                },
                children: (0, U.jsx)(o.Ionicons, {
                  name: "close-outline",
                  size: 22,
                  color: P.colors.textMuted
                })
              })]
            }), (0, U.jsx)(x.default, {
              style: Q.modalBodyText,
              children: "This will remove this vehicle from your account."
            }), (0, U.jsxs)(j.default, {
              style: Q.modalButtonRow,
              children: [(0, U.jsx)(b.default, {
                style: [Q.modalButton, Q.modalButtonGhost],
                onPress: () => Fe(!1),
                activeOpacity: .85,
                disabled: Ue,
                children: (0, U.jsx)(x.default, {
                  style: Q.modalButtonGhostText,
                  children: "Cancel"
                })
              }), (0, U.jsx)(b.default, {
                style: [Q.modalButton, {
                  backgroundColor: P.colors.danger || "#DC2626"
                }],
                onPress: async () => {
                  if (ne?.id) {
                    Ge(!0);
                    try {
                      const {
                        error: t
                      } = await C.supabase.from("assets").update({
                        deleted_at: new Date().toISOString()
                      }).eq("id", ne.id);
                      if (t) return console.error("soft delete vehicle error", t), void c.default.alert("Couldn\u2019t delete", t?.message || "Nothing was deleted.");
                      Fe(!1), c.default.alert("Deleted", "This vehicle was removed from your account."), e.reset({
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
                      console.log("handleConfirmRemove vehicle error:", e), c.default.alert("Couldn\u2019t delete", e?.message || "Nothing was deleted.");
                    } finally {
                      Ge(!1);
                    }
                  }
                },
                activeOpacity: .9,
                disabled: Ue,
                children: Ue ? (0, U.jsx)(d.default, {
                  color: "white"
                }) : (0, U.jsx)(x.default, {
                  style: Q.modalButtonPrimaryText,
                  children: "Delete"
                })
              })]
            })]
          })
        })
      }), (0, U.jsx)(E.default, {
        assetType: "vehicle",
        visible: ce,
        onClose: () => ue(!1),
        asset: ne,
        navigation: e,
        onOpenStorySheet: St,
        onOpenKeeprStory: se
      })]
    });
  }
  const Q = y.default.create({
    scrollContent: {
      paddingHorizontal: P.spacing.lg,
      paddingBottom: 2 * P.spacing.xl
    },
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: P.spacing.lg
    },
    appTitle: Object.assign({}, P.typography.title),
    appSubtitle: Object.assign({}, P.typography.subtitle, {
      marginTop: 2
    }),
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: P.spacing.lg,
      marginBottom: P.spacing.sm
    },
    backButton: {
      marginRight: P.spacing.sm,
      paddingRight: P.spacing.sm,
      paddingVertical: 4
    },
    headerTitleCol: {
      flex: 1
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: "800",
      color: P.colors.textPrimary
    },
    headerSubtitle: {
      fontSize: 12,
      color: P.colors.textSecondary,
      marginTop: 2
    },
    vehiclePickerRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: P.spacing.md,
      gap: P.spacing.sm
    },
    vehiclePickerLabel: {
      fontSize: 12,
      color: P.colors.textMuted,
      fontWeight: "700"
    },
    vehiclePickerSubtitle: {
      fontSize: 13,
      color: P.colors.textPrimary,
      fontWeight: "700",
      marginTop: 2
    },
    addVehicleCircle: Object.assign({
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: P.colors.brandBlue,
      alignItems: "center",
      justifyContent: "center"
    }, P.shadows.subtle),
    vehiclePickerButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surface,
      maxWidth: 200
    },
    vehiclePickerButtonText: {
      fontSize: 12,
      fontWeight: "700",
      color: P.colors.textPrimary,
      maxWidth: 140
    },
    quickActionsRow: {
      marginBottom: P.spacing.md
    },
    quickActionsScroll: {
      paddingRight: P.spacing.lg
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surface,
      marginRight: 8
    },
    chipPrimary: {
      backgroundColor: P.colors.brandBlue,
      borderColor: P.colors.brandBlue
    },
    chipLabel: {
      fontSize: 12,
      fontWeight: "700",
      color: P.colors.textPrimary
    },
    chipLabelPrimary: {
      color: "white"
    },
    heroCard: Object.assign({
      borderRadius: P.radius.xl,
      backgroundColor: P.colors.surface,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      overflow: "hidden"
    }, P.shadows.subtle, {
      marginBottom: P.spacing.lg
    }),
    heroImageWrap: {
      width: "100%",
      aspectRatio: 1.3333333333333333,
      maxHeight: 620,
      overflow: "hidden",
      backgroundColor: "#EEF2F6",
      borderRadius: P.radius.lg
    },
    heroImage: {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      backgroundColor: P.colors.surface,
      borderRadius: P.radius.md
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
      backgroundColor: P.colors.primary,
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
      color: P.colors.textMuted,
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
      padding: P.spacing.lg
    },
    heroTitle: {
      fontSize: 18,
      fontWeight: "900",
      color: P.colors.textPrimary
    },
    heroSubtitle: {
      fontSize: 12,
      color: P.colors.textSecondary,
      marginTop: 3
    },
    metaGrid: {
      marginTop: P.spacing.md,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10
    },
    metaTile: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: P.radius.lg,
      backgroundColor: P.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      minWidth: 110
    },
    metaLabel: {
      fontSize: 11,
      color: P.colors.textMuted,
      fontWeight: "800"
    },
    metaValue: {
      fontSize: 13,
      color: P.colors.textPrimary,
      fontWeight: "800",
      marginTop: 3
    },
    sectionCard: Object.assign({
      borderRadius: P.radius.xl,
      backgroundColor: P.colors.surface,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      padding: P.spacing.lg
    }, P.shadows.subtle, {
      marginBottom: P.spacing.xl
    }),
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: P.spacing.sm
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: P.colors.textPrimary
    },
    sectionError: {
      color: "#ef4444",
      marginBottom: P.spacing.sm
    },
    filterRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginBottom: P.spacing.sm
    },
    filterChip: {
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surface
    },
    filterChipActive: {
      borderColor: P.colors.brandBlue,
      backgroundColor: P.colors.surfaceSubtle
    },
    filterChipLabel: {
      fontSize: 12,
      fontWeight: "800",
      color: P.colors.textSecondary
    },
    filterChipLabelActive: {
      color: P.colors.textPrimary
    },
    emptyTimelineText: {
      color: P.colors.textSecondary,
      lineHeight: 18
    },
    timelineRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: 10,
      paddingVertical: 12,
      borderTopWidth: 1,
      borderTopColor: P.colors.borderSubtle
    },
    timelineIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      backgroundColor: P.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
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
      color: P.colors.textPrimary,
      flex: 1
    },
    timelineDate: {
      fontSize: 11,
      color: P.colors.textMuted,
      fontWeight: "700"
    },
    timelineSubtitle: {
      fontSize: 12,
      color: P.colors.textSecondary,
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
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surfaceSubtle
    },
    metaPillText: {
      fontSize: 11,
      fontWeight: "800",
      color: P.colors.textSecondary
    },
    emptyPrimaryBtn: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: P.radius.pill,
      backgroundColor: P.colors.brandBlue
    }, P.shadows.subtle),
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
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surface
    }, P.shadows.subtle),
    emptySecondaryBtnText: {
      color: P.colors.textPrimary,
      fontWeight: "800"
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.45)",
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: P.spacing.lg
    },
    modalCard: {
      backgroundColor: P.colors.surface,
      borderRadius: P.radius.lg,
      padding: P.spacing.lg,
      width: "100%",
      maxWidth: 420,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle
    },
    modalHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: P.spacing.sm,
      alignItems: "center"
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: P.colors.textPrimary
    },
    modalBodyText: {
      fontSize: 12,
      color: P.colors.textSecondary,
      lineHeight: 18,
      marginTop: P.spacing.sm
    },
    modalMiniBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: P.radius.pill,
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surfaceSubtle
    },
    modalMiniBtnText: {
      fontSize: 12,
      fontWeight: "900",
      color: P.colors.textPrimary
    },
    modalVehicleRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: P.spacing.sm,
      borderBottomWidth: 1,
      borderBottomColor: P.colors.borderSubtle
    },
    modalVehicleRowActive: {
      backgroundColor: P.colors.surfaceSubtle
    },
    modalVehicleName: {
      fontSize: 14,
      fontWeight: "800",
      color: P.colors.textPrimary
    },
    modalVehicleMeta: {
      fontSize: 12,
      color: P.colors.textMuted
    },
    modalButtonRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: P.spacing.lg,
      gap: P.spacing.sm
    },
    modalButton: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: P.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      minWidth: 100
    },
    modalButtonGhost: {
      borderWidth: 1,
      borderColor: P.colors.borderSubtle,
      backgroundColor: P.colors.surface
    },
    reportsButton: Object.assign({
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: P.radius.pill,
      backgroundColor: P.colors.surface,
      borderWidth: 1,
      borderColor: P.colors.border
    }, P.shadows.sm),
    reportsButtonText: {
      fontSize: 13,
      fontWeight: "800",
      color: P.colors.textPrimary
    }
  });
}, 1579, [1311, 799, 811, 1548, 1340, 481, 11, 405, 810, 272, 909, 801, 761, 17, 170, 86, 281, 480, 147, 406, 79, 1150, 1398, 783, 1460, 407, 1484, 1578, 1399, 1294, 1477, 1556, 1403, 1407, 1414, 958, 803, 804, 1557, 1558, 1559, 1562, 1580, 202]);
