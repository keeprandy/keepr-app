__d(function (g, r, i, _a, m, _e, _d) {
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
      return M;
    }
  });
  var t = e(r(_d[0])),
    a = r(_d[1]),
    o = e(r(_d[2])),
    l = e(r(_d[3])),
    n = e(r(_d[4])),
    s = e(r(_d[5]));
  r(_d[6]);
  var d = e(r(_d[7])),
    c = e(r(_d[8]));
  r(_d[9]), r(_d[10]);
  var u = e(r(_d[11])),
    h = e(r(_d[12])),
    p = r(_d[13]),
    f = r(_d[14]),
    b = function (e) {
      if (e && e.__esModule) return e;
      var t = {};
      return e && Object.keys(e).forEach(function (a) {
        var o = Object.getOwnPropertyDescriptor(e, a);
        Object.defineProperty(t, a, o.get ? o : {
          enumerable: !0,
          get: function () {
            return e[a];
          }
        });
      }), t.default = e, t;
    }(r(_d[15])),
    y = r(_d[16]),
    x = r(_d[17]),
    _ = r(_d[18]),
    w = r(_d[19]),
    j = r(_d[20]),
    S = r(_d[21]),
    k = r(_d[22]),
    C = r(_d[23]),
    I = r(_d[24]),
    A = e(r(_d[25])),
    B = e(r(_d[26])),
    v = r(_d[27]);
  function z({
    icon: e,
    label: t,
    onPress: a,
    isPrimary: o
  }) {
    return (0, v.jsxs)(d.default, {
      style: [W.chip, o && W.chipPrimary],
      onPress: a,
      activeOpacity: .85,
      children: [e && (0, v.jsx)(f.Ionicons, {
        name: e,
        size: 14,
        color: o ? "white" : _.colors.textSecondary,
        style: {
          marginRight: 4
        }
      }), (0, v.jsx)(l.default, {
        numberOfLines: 1,
        style: [W.chipLabel, o && W.chipLabelPrimary],
        children: t
      })]
    });
  }
  async function T() {
    return !0;
  }
  function P(e) {
    if (!e) return [];
    const t = [];
    return e.hero_image_url && t.push({
      id: "hero",
      url: e.hero_image_url,
      isHero: !0,
      fromTable: !1,
      placement_id: null
    }), Array.isArray(e.photo_urls) ? e.photo_urls.forEach((a, o) => {
      a && a !== e.hero_image_url && t.push({
        id: `legacy-url-${o}`,
        url: a,
        isHero: !1,
        fromTable: !1,
        placement_id: null
      });
    }) : Array.isArray(e.photos) && e.photos.forEach((a, o) => {
      a && a !== e.hero_image_url && t.push({
        id: `legacy-photo-${o}`,
        url: a,
        isHero: !1,
        fromTable: !1,
        placement_id: null
      });
    }), t;
  }
  function R(e = {}) {
    const t = e.kind || "",
      a = String(e.mime_type || "").toLowerCase(),
      o = e.file_name || e.storage_path || "",
      l = o.split(".").pop()?.toLowerCase() || "";
    return "photo" === t || a.startsWith("image/") || ["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(l);
  }
  function H(e = {}) {
    if (e.is_inherited_model_media) return {
      key: "oem",
      label: "OEM model media",
      detail: "Inherited from the bound model template"
    };
    const t = String(e.source_context?.provenance || "").toLowerCase();
    return t.includes("owner") ? {
      key: "owner",
      label: "Owner media",
      detail: "Contributed to this KAC by the owner"
    } : t.includes("dealer") || e.org_id ? {
      key: "dealer",
      label: "Dealer media",
      detail: "Contributed to this exact KAC"
    } : {
      key: "kac",
      label: "KAC media",
      detail: "Contributed to this exact KAC"
    };
  }
  function O(e = []) {
    return [["oem", "OEM"], ["dealer", "Dealer"], ["owner", "Owner"], ["kac", "KAC"]].map(([t, a]) => {
      const o = e.filter(e => e.layer_key === t).length;
      return o ? {
        key: t,
        label: a,
        count: o
      } : null;
    }).filter(Boolean);
  }
  async function L(e, t) {
    if (!e || !t) return;
    const {
      data: a,
      error: o
    } = await j.supabase.from("assets").select("hero_image_url, photo_urls, photos").eq("id", e).maybeSingle();
    if (o) throw o;
    const l = {};
    a?.hero_image_url === t && (l.hero_image_url = null), Array.isArray(a?.photo_urls) && (l.photo_urls = a.photo_urls.filter(e => e && e !== t)), Array.isArray(a?.photos) && (l.photos = a.photos.filter(e => e && e !== t));
    if (!Object.keys(l).length) return;
    const {
      error: n
    } = await j.supabase.from("assets").update(l).eq("id", e);
    if (n) throw n;
  }
  function M({
    navigation: e,
    route: n
  }) {
    const M = n?.params?.boatId ?? n?.params?.assetId ?? null,
      D = n?.params?.organizationId || null,
      E = n?.params?.workspaceId || null,
      V = n?.params?.kac || null,
      F = n?.params?.relationshipRole || null,
      K = n?.params?.teamMemberType || null,
      N = n?.params?.systemsRole || null,
      q = n?.params?.parentRoute || null,
      U = n?.params?.returnRoute || null,
      {
        assets: $ = [],
        loading: G,
        error: Y
      } = (0, w.useAssets)("boat"),
      [J, Q] = (0, a.useState)(null),
      [X, Z] = (0, a.useState)(!!M),
      ee = (0, a.useMemo)(() => {
        const e = Array.isArray($) ? $ : [];
        return M ? e.find(e => e.id === M) || (J?.id === M ? J : null) : e[0] || null;
      }, [$, M, J]);
    (0, a.useEffect)(() => {
      let e = !1;
      return async function () {
        if (!M) return Q(null), void Z(!1);
        if ((Array.isArray($) ? $ : []).some(e => e.id === M)) return Q(null), void Z(!1);
        Z(!0);
        const {
          data: t,
          error: a
        } = await j.supabase.from("assets").select("*").eq("id", M).maybeSingle();
        let o = t || null;
        if (!o && D) try {
          const e = await (0, k.getKeeprSpacePortfolio)({
              organizationId: D,
              search: V || M,
              limit: 100,
              offset: 0
            }),
            t = (e?.boats || []).find(e => (e?.asset_id || e?.asset?.id || e?.id) === M),
            a = t?.identity || {},
            l = t?.asset || {};
          t && (o = Object.assign({}, l, {
            id: t.asset_id || l.id || t.id || M,
            name: l.name || t.asset_name || t.name || n?.params?.assetName || "Boat",
            type: l.type || "boat",
            kac_id: l.kac_id || t.kac_id || V || null,
            year: l.year || a.year || null,
            make: l.make || a.make || null,
            model: l.model || a.model || null,
            serial_number: l.serial_number || a.hin || a.serial_number || null,
            hin: l.hin || a.hin || null,
            location: l.location || t?.dealer_relationship?.location_name || t?.service_relationship?.location_name || null,
            hero_image_url: l.hero_image_url || t?.hero_image_url || t?.hero?.url || null
          }));
        } catch (e) {
          console.log("BoatShowcase portfolio route asset load error", e);
        }
        o || (o = {
          id: M,
          name: n?.params?.assetName || "Boat",
          type: "boat",
          kac_id: V
        }), e || (a && !o ? (console.log("BoatShowcase route asset load error", a), Q(null)) : Q(o || null), Z(!1));
      }(), () => {
        e = !0;
      };
    }, [$, M, n?.params?.assetName, V, D]);
    const [te, ae] = (0, a.useState)([]),
      [oe, re] = (0, a.useState)(!1),
      [ie, le] = (0, a.useState)(null),
      [ne, se] = (0, a.useState)([]),
      [de, ce] = (0, a.useState)([]),
      [ue, ge] = (0, a.useState)(ee?.hero_placement_id || null);
    (0, a.useEffect)(() => {
      ge(ee?.hero_placement_id || null);
    }, [ee?.hero_placement_id]);
    const [he, me] = (0, a.useState)(!1),
      [pe, fe] = (0, a.useState)(0),
      {
        width: be,
        height: ye
      } = (0, u.default)(),
      xe = be >= 1200 ? 3 : be >= 768 ? 2 : 1,
      we = (0, a.useMemo)(() => ({
        kac: V || ee?.kac_id || ee?.kac || null,
        organizationId: D,
        workspaceId: E,
        relationshipRole: F,
        teamMemberType: K,
        systemsRole: N,
        parentRoute: q
      }), [ee?.kac, ee?.kac_id, q, F, V, D, E, N, K]),
      je = (0, a.useCallback)(async () => {
        if (!ee?.id) return null;
        const {
          data: e,
          error: t
        } = await j.supabase.from("assets").select("hero_placement_id").eq("id", ee.id).maybeSingle();
        if (t) return console.log("BoatShowcase refresh hero_placement_id error", t), null;
        const a = e?.hero_placement_id ?? null;
        return ge(a), a;
      }, [ee?.id]),
      Se = (0, a.useCallback)(async (e = {
        useFallback: !0
      }) => {
        if (!ee?.id) return ae([]), se([]), void ce([]);
        re(!0), le(null);
        try {
          const t = (await je()) ?? ue ?? null,
            a = await (0, S.listAttachmentsForAsset)(ee.id, {
              includeInheritedModelMedia: !0
            }),
            o = ((a || []).map(e => Object.assign({}, e, {
              placement_id: e.placement_id || e.asset_placement_id || null,
              role: e.role || e.asset_role || null,
              sort_order: e.sort_order ?? e.asset_sort_order ?? null,
              is_showcase: e.is_showcase ?? e.asset_is_showcase ?? !1
            })) || []).filter(e => e.is_showcase);
          se(o.filter(e => "link" !== e.kind && !R(e))), ce(o.filter(e => "link" === e.kind));
          const l = [],
            n = o.filter(R),
            s = await (0, S.getAttachmentSignedUrls)(n.map(e => e.url ? {} : e));
          for (const [e, a] of n.entries()) {
            const o = a.url || s[e];
            if (!o) continue;
            const n = H(a);
            l.push({
              id: a.placement_id || a.asset_placement_id || a.template_placement_id || a.attachment_id || a.id,
              url: o,
              placement_id: a.placement_id || a.asset_placement_id || null,
              template_placement_id: a.template_placement_id || null,
              storage_path: a.storage_path,
              bucket: a.bucket,
              created_at: a.created_at,
              attribution: a.provenance_label || a.attribution || null,
              provenance_detail: a.provenance_detail || a.source_context?.provenance_detail || null,
              layer_key: n.key,
              layer_label: n.label,
              layer_detail: n.detail,
              isInheritedModelMedia: !!a.is_inherited_model_media,
              isExactAssetMedia: !a.is_inherited_model_media,
              isHero: t ? t === (a.placement_id || a.asset_placement_id) : !!a.is_hero,
              fromTable: !0
            });
          }
          if (l.sort((e, t) => {
            const a = e.created_at ? new Date(e.created_at).getTime() : 0;
            return (t.created_at ? new Date(t.created_at).getTime() : 0) - a;
          }), (t || ue) && l.length) {
            const e = t || ue;
            l.forEach(t => {
              t.isHero = !!t.placement_id && t.placement_id === e;
            });
          }
          !l.length && e.useFallback ? ae(P(ee)) : ae(l);
        } catch (t) {
          console.error("Error loading boat showcase attachments", t), le("Could not load photos."), e.useFallback && ae(P(ee));
        } finally {
          re(!1);
        }
      }, [ee, ue, je, D]);
    (0, y.useFocusEffect)((0, a.useCallback)(() => {
      let e = !0;
      return (async () => {
        e && ee?.id && (await Se({
          useFallback: !0
        }));
      })(), () => {
        e = !1;
      };
    }, [ee?.id, Se]));
    const ke = (0, a.useCallback)(async () => {
        if (!ee?.id) return;
        if (await T()) try {
          const e = b.MediaType?.Images ?? b.MediaTypeOptions?.Images,
            t = await b.launchImageLibraryAsync({
              mediaTypes: e,
              quality: .9,
              selectionLimit: 1
            });
          if (t.canceled) return;
          const a = t.assets?.[0];
          if (!a?.uri) return;
          re(!0), le(null);
          const {
              data: o
            } = await j.supabase.auth.getUser(),
            l = o?.user?.id ?? null;
          if (!l) return void c.default.alert("Not signed in", "You need to be signed in to add photos.");
          const n = a.fileName || a.name || `boat-${ee.id}-${Date.now()}.jpg`;
          await (0, C.uploadAttachmentFromUri)({
            userId: l,
            assetId: ee.id,
            kind: "photo",
            fileUri: a.uri,
            fileName: n,
            mimeType: a.mimeType || "image/jpeg",
            sizeBytes: a.fileSize || null,
            placements: [{
              target_type: "asset",
              target_id: ee.id,
              role: "showcase",
              is_showcase: !0
            }],
            sourceContext: {
              origin: "boat_showcase",
              asset_id: ee.id
            }
          }), await Se({
            useFallback: !1
          });
        } catch (e) {
          console.error("Add boat showcase photo error", e), c.default.alert("Error", "Something went wrong adding this photo."), le("Could not save photo.");
        } finally {
          re(!1);
        }
      }, [ee, Se]),
      Ce = (0, a.useCallback)(async e => {
        if (ee?.id && e) {
          if (e?.placement_id) try {
            return re(!0), D ? await (0, k.setKeeprSpaceAssetHero)({
              assetId: ee.id,
              organizationId: D,
              placementId: e.placement_id
            }) : await (0, k.setKacHero)({
              assetId: ee.id,
              placementId: e.placement_id
            }), ge(e.placement_id), void ae(t => (t || []).map(t => Object.assign({}, t, {
              isHero: t.placement_id === e.placement_id
            })));
          } catch (e) {
            return console.error("Set hero error", e), void c.default.alert("Could not set hero", e?.message || "Please try again.");
          } finally {
            re(!1);
          }
          c.default.alert("Hero needs an attachment", "This image is legacy media without an attachment placement. Add it to Showcase first, then set it as Hero.");
        }
      }, [ee, D]),
      Ie = (0, a.useCallback)(async e => {
        if (!e) return;
        if (e.isInheritedModelMedia) return void c.default.alert("Inherited model media", "This photo belongs to the model template and is only inherited by this KAC. It was not copied onto the boat.");
        if (!e.fromTable || !e.placement_id) {
          const t = async () => {
            try {
              re(!0), await L(ee.id, e.url), ae(t => (t || []).filter(t => t.id !== e.id && t.url !== e.url));
            } catch (e) {
              console.error("Legacy remove error", e), c.default.alert("Could not remove", e?.message || "Please try again.");
            } finally {
              re(!1);
            }
          };
          return void (window.confirm("Remove this photo?") && (await t()));
        }
        const t = async () => {
          try {
            re(!0), await (0, S.removePlacementById)(e.placement_id), e.isHero && (await (0, k.clearKacHero)({
              assetId: ee.id
            }), ge(null)), await Se({
              useFallback: !0
            });
          } catch (e) {
            console.error("Error removing boat showcase placement", e), c.default.alert("Could not remove", e?.message || "Please try again.");
          } finally {
            re(!1);
          }
        };
        return void (window.confirm("Remove this photo from the boat\u2019s showcase? (It may still exist on other records.)") && (await t()));
      }, [ee?.id, Se]),
      Ae = e => {
        if (!e?.url) return;
        const t = te.findIndex(t => t.id === e.id || t.url === e.url);
        fe(t >= 0 ? t : 0), me(!0);
      };
    if (G || X) return (0, v.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, v.jsxs)(o.default, {
        style: W.centered,
        children: [(0, v.jsx)(h.default, {}), (0, v.jsx)(l.default, {
          style: {
            marginTop: 8
          },
          children: "Loading boat\u2026"
        })]
      })
    });
    if (Y) return (0, v.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, v.jsx)(o.default, {
        style: W.centered,
        children: (0, v.jsxs)(l.default, {
          style: {
            color: "red",
            textAlign: "center"
          },
          children: ["Error loading boats: ", Y]
        })
      })
    });
    if (!ee) return (0, v.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, v.jsx)(o.default, {
        style: W.centered,
        children: (0, v.jsx)(l.default, {
          style: {
            textAlign: "center"
          },
          children: "You don\u2019t have any boats set up yet."
        })
      })
    });
    const Be = te && te.length > 0,
      ve = O(te || []),
      ze = Array.from({
        length: xe
      }, () => []);
    Be && te.forEach((e, t) => {
      ze[t % xe].push(e);
    });
    const Te = te.filter(e => !!e.url).map(e => ({
        ...e,
        uri: e.url
      })),
      Pe = ee.name || [ee.year, ee.make, ee.model].filter(Boolean).join(" ") || "My boat";
    return (0, v.jsxs)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: [(0, v.jsxs)(s.default, {
        contentContainerStyle: W.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, v.jsxs)(o.default, {
          style: W.headerRow,
          children: [(0, v.jsx)(d.default, {
            style: W.headerBackBtn,
            onPress: () => {
              "BoatStory" === U && ee?.id ? e.navigate("BoatStory", Object.assign({
                boatId: ee.id,
                assetId: ee.id
              }, we)) : e.canGoBack() ? e.goBack() : e.navigate("Boat");
            },
            children: (0, v.jsx)(f.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: _.colors.textPrimary
            })
          }), (0, v.jsxs)(o.default, {
            style: {
              flex: 1
            },
            children: [(0, v.jsxs)(l.default, {
              style: W.appTitle,
              children: [Pe, " Showcase"]
            }), (0, v.jsx)(l.default, {
              style: W.appSubtitle,
              children: "Perfect when a friend asks, \u201cSo tell me about the boat?\u201d"
            })]
          }), (0, v.jsxs)(d.default, {
            style: W.addPhotoButton,
            onPress: ke,
            activeOpacity: .85,
            disabled: oe,
            children: [(0, v.jsx)(f.Ionicons, {
              name: "add-circle-outline",
              size: 16,
              style: W.addPhotoIcon
            }), (0, v.jsx)(l.default, {
              style: W.addPhotoText,
              children: "Add photo"
            })]
          })]
        }), (0, v.jsx)(o.default, {
          style: W.boatRow,
          children: (0, v.jsxs)(o.default, {
            style: W.boatLabelRow,
            children: [(0, v.jsx)(f.Ionicons, {
              name: "boat-outline",
              size: 16,
              color: _.colors.textSecondary
            }), (0, v.jsx)(l.default, {
              style: W.boatLabelText,
              numberOfLines: 1,
              children: Pe
            }), ee.location ? (0, v.jsxs)(l.default, {
              style: W.boatLabelMeta,
              numberOfLines: 1,
              children: [" \xb7 ", ee.location]
            }) : null]
          })
        }), (0, v.jsx)(o.default, {
          style: W.quickActionsRow,
          children: (0, v.jsxs)(s.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: W.quickActionsScroll,
            children: [(0, v.jsx)(z, {
              icon: "images-outline",
              label: "Showcase",
              isPrimary: !0,
              onPress: () => {}
            }), (0, v.jsx)(z, {
              icon: "sparkles-outline",
              label: "AI Context",
              onPress: () => {
                ee?.id && e.navigate("AssetAIContext", Object.assign({
                  assetId: ee.id,
                  assetName: Pe,
                  assetKind: "boat"
                }, we));
              }
            }), (0, v.jsx)(z, {
              icon: "book-outline",
              label: "Story",
              onPress: () => {
                ee?.id && e.navigate("BoatStory", Object.assign({
                  boatId: ee.id,
                  assetId: ee.id
                }, we));
              }
            }), (0, v.jsx)(z, {
              icon: "grid-outline",
              label: "Systems",
              onPress: () => {
                ee?.id && e.navigate("BoatSystems", Object.assign({
                  boatId: ee.id,
                  assetId: ee.id,
                  boatName: ee.name || "Boat"
                }, we));
              }
            }), (0, v.jsx)(z, {
              icon: "hammer-outline",
              label: "Add service",
              onPress: () => {
                ee?.id && e.navigate("CreateReminder", (0, I.buildServiceActionRouteParams)({
                  assetId: ee.id,
                  assetName: ee.name,
                  assetType: "boat",
                  sourceScreen: "boat_showcase"
                }));
              }
            }), (0, v.jsx)(z, {
              icon: "create-outline",
              label: "Edit boat",
              onPress: () => {
                ee?.id && e.navigate("EditAsset", {
                  assetId: ee.id,
                  kac: V || ee.kac_id || ee.kac || null,
                  organizationId: D || null,
                  stewardshipId: n?.params?.stewardshipId || null,
                  parentRoute: q || "BoatShowcase",
                  workspaceId: E || (D ? `org:${D}` : null),
                  systemsRole: N
                });
              }
            })]
          })
        }), (0, v.jsx)(o.default, {
          style: W.blurbCard,
          children: (0, v.jsx)(l.default, {
            style: W.blurbText,
            children: "This Showcase composes inherited model media with photos contributed to this exact KAC. Keepr keeps each source separate so the same boat can make sense to Bennington, Wilson, and the owner without duplicating the asset."
          })
        }), ve.length ? (0, v.jsx)(o.default, {
          style: W.layerSummary,
          children: ve.map(e => (0, v.jsxs)(o.default, {
            style: W.layerPill,
            children: [(0, v.jsx)(l.default, {
              style: W.layerPillLabel,
              children: e.label
            }), (0, v.jsx)(l.default, {
              style: W.layerPillCount,
              children: e.count
            })]
          }, e.key))
        }) : null, (0, v.jsx)(B.default, {
          files: ne,
          links: de,
          getFileUrl: async e => e.url ? e.url : e.bucket && e.storage_path ? await (0, S.getSignedUrl)({
            bucket: e.bucket,
            path: e.storage_path
          }) : null
        }), (0, v.jsx)(l.default, {
          style: W.galleryHeading,
          children: "Gallery"
        }), oe && !Be ? (0, v.jsxs)(o.default, {
          style: W.centered,
          children: [(0, v.jsx)(h.default, {}), (0, v.jsx)(l.default, {
            style: {
              marginTop: 8
            },
            children: "Loading photos\u2026"
          })]
        }) : Be ? (0, v.jsx)(o.default, {
          style: W.gridRow,
          children: ze.map((e, a) => (0, v.jsx)(o.default, {
            style: [W.gridColumn, a > 0 && W.gridColumnSpacer],
            children: e.map(e => e.url ? (0, v.jsxs)(d.default, {
              style: W.tile,
              activeOpacity: .9,
              onPress: () => Ae(e),
              children: [(0, v.jsx)(t.default, {
                source: {
                  uri: e.url
                },
                style: W.tileImage,
                resizeMode: "contain"
              }), !!e.attribution && (0, v.jsx)(o.default, {
                style: W.attributionBadge,
                children: (0, v.jsx)(l.default, {
                  style: W.attributionBadgeText,
                  numberOfLines: 1,
                  children: e.attribution
                })
              }), (0, v.jsx)(o.default, {
                style: W.layerBadge,
                children: (0, v.jsx)(l.default, {
                  style: W.layerBadgeText,
                  numberOfLines: 1,
                  children: e.layer_label || "KAC media"
                })
              }), e.isHero && (0, v.jsxs)(o.default, {
                style: W.heroBadge,
                children: [(0, v.jsx)(f.Ionicons, {
                  name: "star",
                  size: 11,
                  style: W.heroBadgeIcon
                }), (0, v.jsx)(l.default, {
                  style: W.heroBadgeText,
                  children: "Hero photo"
                })]
              }), (0, v.jsxs)(o.default, {
                style: W.tileActionsRow,
                children: [e.isInheritedModelMedia ? (0, v.jsx)(o.default, {
                  style: W.readOnlyBadge,
                  children: (0, v.jsx)(l.default, {
                    style: W.readOnlyBadgeText,
                    children: "Inherited"
                  })
                }) : e.isHero ? null : (0, v.jsx)(d.default, {
                  style: W.tileActionButton,
                  onPress: () => Ce(e),
                  activeOpacity: .85,
                  children: (0, v.jsx)(l.default, {
                    style: W.tileActionText,
                    children: "Set as hero"
                  })
                }), e.isInheritedModelMedia ? null : (0, v.jsx)(d.default, {
                  style: W.tileActionButtonDanger,
                  onPress: () => Ie(e),
                  activeOpacity: .85,
                  children: (0, v.jsx)(l.default, {
                    style: W.tileActionText,
                    children: "Remove"
                  })
                })]
              })]
            }, e.id || e.url) : null)
          }, `col-${a}`))
        }) : (0, v.jsxs)(o.default, {
          style: W.emptyCard,
          children: [(0, v.jsx)(f.Ionicons, {
            name: "images-outline",
            size: 28,
            color: _.colors.textMuted
          }), (0, v.jsx)(l.default, {
            style: W.emptyTitle,
            children: "No showcase photos yet"
          }), (0, v.jsx)(l.default, {
            style: W.emptyText,
            children: "Add a photo of this boat to create a curated showcase. Proof photos (engine serials, bilge, etc.) still live in Attachments, but only the curated set appears here."
          })]
        }), ie && (0, v.jsx)(o.default, {
          style: {
            paddingHorizontal: _.spacing.lg,
            marginTop: _.spacing.sm
          },
          children: (0, v.jsx)(l.default, {
            style: {
              color: "red",
              fontSize: 12
            },
            children: ie
          })
        })]
      }), (0, v.jsx)(A.default, {
        visible: he,
        photos: Te,
        initialIndex: pe,
        onClose: () => {
          me(!1), fe(0);
        },
        onMakeHero: Ce
      })]
    });
  }
  const W = n.default.create({
    scrollContent: {
      paddingBottom: _.spacing.xl
    },
    centered: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: _.spacing.lg
    },
    galleryHeading: {
      marginHorizontal: _.spacing.lg,
      marginTop: _.spacing.sm,
      marginBottom: _.spacing.sm,
      fontSize: 18,
      fontWeight: "900",
      color: _.colors.textPrimary
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: _.spacing.lg,
      paddingTop: _.spacing.lg,
      marginBottom: _.spacing.sm
    },
    headerBackBtn: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: _.colors.surfaceSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginRight: _.spacing.sm
    },
    appTitle: Object.assign({}, _.typography.title),
    appSubtitle: Object.assign({}, _.typography.subtitle, {
      marginTop: 2
    }),
    addPhotoButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: _.spacing.sm,
      paddingVertical: 4,
      borderRadius: _.radius.pill,
      backgroundColor: _.colors.surfaceSubtle,
      marginLeft: _.spacing.sm
    },
    addPhotoIcon: {
      marginRight: 4,
      color: _.colors.textSecondary
    },
    addPhotoText: {
      fontSize: 11,
      color: _.colors.textSecondary,
      fontWeight: "500"
    },
    boatRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: _.spacing.lg,
      marginBottom: _.spacing.sm
    },
    boatLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      flexShrink: 1
    },
    boatLabelText: {
      fontSize: 14,
      fontWeight: "600",
      color: _.colors.textPrimary,
      marginLeft: _.spacing.xs
    },
    boatLabelMeta: {
      fontSize: 12,
      color: _.colors.textSecondary
    },
    quickActionsRow: {
      paddingHorizontal: _.spacing.lg,
      marginBottom: _.spacing.md
    },
    quickActionsScroll: {
      paddingVertical: 2
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: _.spacing.md,
      paddingVertical: _.spacing.xs + 1,
      borderRadius: _.radius.pill,
      backgroundColor: _.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: _.colors.borderSubtle,
      marginRight: _.spacing.xs
    },
    chipPrimary: {
      backgroundColor: _.colors.brandBlue,
      borderColor: _.colors.brandBlue
    },
    chipLabel: {
      fontSize: 11,
      color: _.colors.textSecondary,
      fontWeight: "500"
    },
    chipLabelPrimary: {
      color: "white"
    },
    blurbCard: {
      marginHorizontal: _.spacing.lg,
      marginBottom: _.spacing.md,
      padding: _.spacing.md,
      borderRadius: _.radius.lg,
      backgroundColor: _.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: _.colors.borderSubtle
    },
    blurbText: {
      fontSize: 12,
      color: _.colors.textSecondary,
      lineHeight: 18
    },
    layerSummary: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginHorizontal: _.spacing.lg,
      marginBottom: _.spacing.md
    },
    layerPill: {
      flexDirection: "row",
      alignItems: "center",
      borderRadius: _.radius.pill,
      borderWidth: 1,
      borderColor: _.colors.borderSubtle,
      backgroundColor: _.colors.surface,
      paddingHorizontal: _.spacing.sm,
      paddingVertical: 5,
      marginRight: _.spacing.xs,
      marginBottom: _.spacing.xs
    },
    layerPillLabel: {
      fontSize: 11,
      fontWeight: "800",
      color: _.colors.textSecondary
    },
    layerPillCount: {
      marginLeft: 6,
      minWidth: 18,
      borderRadius: 9,
      overflow: "hidden",
      textAlign: "center",
      backgroundColor: _.colors.brandBlue,
      color: _.colors.brandWhite,
      fontSize: 10,
      fontWeight: "900",
      paddingHorizontal: 5,
      paddingVertical: 1
    },
    gridRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      paddingHorizontal: _.spacing.lg
    },
    gridColumn: {
      flex: 1
    },
    gridColumnSpacer: {
      marginLeft: _.spacing.sm
    },
    tile: Object.assign({
      width: "100%",
      aspectRatio: 1.3333333333333333,
      marginBottom: _.spacing.sm,
      borderRadius: _.radius.lg,
      overflow: "hidden",
      backgroundColor: _.colors.surfaceSubtle
    }, _.shadows.subtle, {
      position: "relative"
    }),
    tileImage: {
      width: "100%",
      height: "100%"
    },
    attributionBadge: {
      position: "absolute",
      left: 6,
      right: 6,
      bottom: 38,
      alignSelf: "flex-start",
      backgroundColor: "#111827CC",
      borderRadius: _.radius.pill,
      paddingHorizontal: 7,
      paddingVertical: 3
    },
    attributionBadgeText: {
      fontSize: 10,
      color: _.colors.brandWhite,
      fontWeight: "600"
    },
    layerBadge: {
      position: "absolute",
      top: 6,
      right: 6,
      maxWidth: "58%",
      backgroundColor: "#F8FAFCCC",
      borderRadius: _.radius.pill,
      paddingHorizontal: 7,
      paddingVertical: 3
    },
    layerBadgeText: {
      fontSize: 10,
      color: _.colors.textPrimary,
      fontWeight: "800"
    },
    heroBadge: {
      position: "absolute",
      top: 6,
      left: 6,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#111827CC",
      borderRadius: _.radius.pill,
      paddingHorizontal: 6,
      paddingVertical: 3
    },
    heroBadgeIcon: {
      color: _.colors.brandWhite,
      marginRight: 3
    },
    heroBadgeText: {
      fontSize: 10,
      color: _.colors.brandWhite,
      fontWeight: "600"
    },
    tileActionsRow: {
      position: "absolute",
      bottom: 6,
      left: 6,
      right: 6,
      flexDirection: "row",
      justifyContent: "space-between"
    },
    tileActionButton: {
      flex: 1,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: 999,
      backgroundColor: "rgba(45, 124, 227, 0.6)",
      alignItems: "center",
      justifyContent: "center"
    },
    tileActionButtonDanger: {
      flex: 1,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: 999,
      backgroundColor: "rgba(81, 78, 78, 0.6)",
      alignItems: "center",
      justifyContent: "center"
    },
    readOnlyBadge: {
      flex: 1,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: 999,
      backgroundColor: "rgba(17, 24, 39, 0.72)",
      alignItems: "center",
      justifyContent: "center"
    },
    readOnlyBadgeText: {
      color: _.colors.brandWhite,
      fontSize: 11,
      fontWeight: "800"
    },
    tileActionText: {
      fontSize: 11,
      fontWeight: "600",
      color: "white"
    },
    emptyCard: {
      marginHorizontal: _.spacing.lg,
      marginTop: _.spacing.md,
      padding: _.spacing.lg,
      borderRadius: _.radius.lg,
      borderWidth: 1,
      borderColor: _.colors.borderSubtle,
      backgroundColor: _.colors.surfaceSubtle,
      alignItems: "center"
    },
    emptyTitle: {
      marginTop: _.spacing.sm,
      fontSize: 14,
      fontWeight: "600",
      color: _.colors.textPrimary
    },
    emptyText: {
      marginTop: _.spacing.xs,
      fontSize: 12,
      color: _.colors.textSecondary,
      textAlign: "center",
      lineHeight: 18
    },
    lightboxBackdrop: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.95)",
      justifyContent: "center",
      alignItems: "center"
    },
    lightboxInner: {
      flex: 1,
      width: "100%",
      height: "100%"
    },
    lightboxScroll: {
      flex: 1
    },
    lightboxPage: {
      justifyContent: "center",
      alignItems: "center"
    },
    lightboxImage: {
      width: "90%",
      height: "80%"
    },
    lightboxClose: {
      position: "absolute",
      top: 40,
      right: 24,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "#0F172ACC",
      justifyContent: "center",
      alignItems: "center"
    }
  });
}, 1589, [1478, 11, 79, 281, 86, 170, 272, 480, 810, 17, 761, 406, 405, 1150, 811, 1294, 481, 1398, 783, 1460, 407, 803, 1484, 958, 1292, 1543, 1432, 202]);
