__d(function (g, r, _i, _a, m, _e, _d) {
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
      return R;
    }
  });
  var t = e(r(_d[0])),
    a = r(_d[1]),
    o = e(r(_d[2])),
    i = e(r(_d[3])),
    l = e(r(_d[4])),
    s = e(r(_d[5]));
  r(_d[6]);
  var n = e(r(_d[7])),
    c = e(r(_d[8]));
  r(_d[9]), r(_d[10]);
  var d = e(r(_d[11])),
    u = e(r(_d[12])),
    h = r(_d[13]),
    p = r(_d[14]),
    f = function (e) {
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
    b = r(_d[17]),
    x = r(_d[18]),
    _ = r(_d[19]),
    w = r(_d[20]),
    j = r(_d[21]),
    k = r(_d[22]);
  r(_d[23]);
  var C = r(_d[24]),
    S = e(r(_d[25])),
    I = e(r(_d[26])),
    H = r(_d[27]),
    T = r(_d[28]);
  const A = 1.3333333333333333;
  function v({
    icon: e,
    label: t,
    onPress: a,
    isPrimary: o
  }) {
    return (0, T.jsxs)(n.default, {
      style: [B.chip, o && B.chipPrimary],
      onPress: a,
      activeOpacity: .85,
      children: [e && (0, T.jsx)(p.Ionicons, {
        name: e,
        size: 14,
        color: o ? "#fff" : x.colors.textSecondary,
        style: {
          marginRight: 4
        }
      }), (0, T.jsx)(i.default, {
        numberOfLines: 1,
        style: [B.chipLabel, o && B.chipLabelPrimary],
        children: t
      })]
    });
  }
  function P(e) {
    if (!e) return [];
    const t = [];
    return e.hero_image_url && t.push({
      id: "legacy-hero",
      url: e.hero_image_url,
      isHero: !0,
      fromTable: !1,
      placement_id: null
    }), Array.isArray(e.photo_urls) && e.photo_urls.forEach((a, o) => {
      a && a !== e.hero_image_url && t.push({
        id: `legacy-${o}`,
        url: a,
        isHero: !1,
        fromTable: !1,
        placement_id: null
      });
    }), t;
  }
  async function z() {
    return !0;
  }
  function R({
    navigation: e,
    route: l
  }) {
    const A = l?.params?.homeId ?? null,
      {
        assets: R = [],
        loading: L,
        error: D
      } = (0, _.useAssets)("home"),
      E = (0, a.useMemo)(() => R?.length ? A ? R.find(e => e.id === A) || R[0] || null : R[0] : null, [R, A]),
      [O, W] = (0, a.useState)([]),
      [M, V] = (0, a.useState)(!1),
      [q, F] = (0, a.useState)(null),
      [N, U] = (0, a.useState)([]),
      [$, G] = (0, a.useState)([]),
      [Y, K] = (0, a.useState)(E?.hero_placement_id || null);
    (0, a.useEffect)(() => {
      K(E?.hero_placement_id || null);
    }, [E?.hero_placement_id]);
    const [J, Q] = (0, a.useState)(!1),
      [X, Z] = (0, a.useState)(0),
      {
        width: ee,
        height: te
      } = (0, d.default)(),
      ae = ee >= 1200 ? 3 : ee >= 768 ? 2 : 1,
      oe = (0, a.useCallback)(async () => {
        if (!E?.id) return null;
        const {
          data: e,
          error: t
        } = await w.supabase.from("assets").select("hero_placement_id").eq("id", E.id).maybeSingle();
        if (t) return console.log("HomeShowcase refresh hero_placement_id error", t), null;
        const a = e?.hero_placement_id ?? null;
        return K(a), a;
      }, [E?.id]),
      re = (0, a.useCallback)(async (e = {
        useFallback: !0
      }) => {
        if (!E?.id) return W([]), U([]), void G([]);
        V(!0), F(null);
        try {
          const t = (await oe()) ?? Y ?? null,
            a = await (0, j.listAttachmentsForTarget)("asset", E.id),
            o = (a || []).filter(e => e.is_showcase);
          U(o.filter(e => {
            const t = e.kind || "",
              a = String(e.mime_type || "").toLowerCase(),
              o = e.file_name || e.storage_path || "",
              i = o.split(".").pop()?.toLowerCase() || "",
              l = "photo" === t || a.startsWith("image/") || ["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(i);
            return "link" !== e.kind && !l;
          })), G(o.filter(e => "link" === e.kind));
          const i = [];
          for (const e of a || []) {
            if (!e.is_showcase) continue;
            const a = e.kind || "",
              o = String(e.mime_type || "").toLowerCase(),
              l = e.file_name || e.storage_path || "",
              s = l.split(".").pop()?.toLowerCase() || "";
            if (!("photo" === a || o.startsWith("image/") || ["jpg", "jpeg", "png", "heic", "webp"].includes(s))) continue;
            let n = e.url || null;
            if (!n && e.bucket && e.storage_path) try {
              n = await (0, H.getAttachmentVariantUrl)(e, H.MEDIA_VARIANTS.GALLERY_TILE);
            } catch (e) {
              console.log("HomeShowcase getSignedUrl error", e);
            }
            n && i.push({
              id: e.placement_id || e.attachment_id || e.id,
              url: n,
              isHero: !!t && t === e.placement_id,
              fromTable: !0,
              placement_id: e.placement_id,
              storage_path: e.storage_path,
              bucket: e.bucket,
              created_at: e.created_at
            });
          }
          i.sort((e, t) => {
            const a = e.created_at ? new Date(e.created_at).getTime() : 0;
            return (t.created_at ? new Date(t.created_at).getTime() : 0) - a;
          }), !i.length && e.useFallback ? W(P(E)) : W(i);
        } catch (t) {
          console.error("Error loading home showcase attachments", t), F("Could not load photos."), e.useFallback && W(P(E));
        } finally {
          V(!1);
        }
      }, [E, Y, oe]);
    (0, y.useFocusEffect)((0, a.useCallback)(() => {
      let e = !0;
      return (async () => {
        e && E?.id && (await re({
          useFallback: !0
        }));
      })(), () => {
        e = !1;
      };
    }, [E?.id, re]));
    (0, a.useCallback)(async () => {
      if (!(await z()) || !E?.id) return;
      const e = await f.launchImageLibraryAsync({
        mediaTypes: f.MediaTypeOptions.Images,
        quality: .6,
        selectionLimit: 1
      });
      if (e.canceled) return;
      const t = E,
        a = e.assets?.[0];
      if (a?.uri) try {
        V(!0), F(null);
        const {
            data: e
          } = await w.supabase.auth.getUser(),
          o = e?.user?.id ?? null;
        if (!o) return void c.default.alert("Not signed in", "You need to be signed in to add photos.");
        const i = a.fileName || `home-${t.id}-${Date.now()}.jpg`,
          l = await (0, k.uploadAttachmentFromUri)({
            userId: o,
            assetId: t.id,
            kind: "photo",
            fileUri: a.uri,
            fileName: i,
            mimeType: a.mimeType || "image/jpeg",
            sizeBytes: a.fileSize || null,
            placements: [{
              target_type: "asset",
              target_id: t.id,
              role: "showcase",
              is_showcase: !0
            }],
            source_context: {
              origin: "home_showcase",
              asset_id: t.id
            }
          }),
          {
            data: s
          } = await w.supabase.from("assets").select("hero_placement_id").eq("id", t.id).maybeSingle();
        if (!s?.hero_placement_id) {
          const e = l?.placement_id;
          e && (await w.supabase.from("assets").update({
            hero_placement_id: e
          }).eq("id", t.id), K(e));
        }
        await re({
          useFallback: !1
        });
      } catch (e) {
        console.error("Home showcase add photo error", e), c.default.alert("Add photo failed", e?.message || "Could not save photo. Please try again."), F("Could not save photo.");
      } finally {
        V(!1);
      }
    }, [E, re]);
    const ie = (0, a.useCallback)(async e => {
        if (E?.id && e?.placement_id) try {
          V(!0);
          const {
            error: t
          } = await r(1484).setKacHero({
            assetId: E.id,
            placementId: e.placement_id,
            actorContext: {
              origin: "showcase_make_hero"
            }
          });
          if (t) return console.error("Error updating hero_placement_id", t), void c.default.alert("Could not set hero", t.message || "Please try again.");
          K(e.placement_id), W(t => (t || []).map(t => Object.assign({}, t, {
            isHero: t.placement_id === e.placement_id
          })));
        } catch (e) {
          console.error("Error setting hero image", e), c.default.alert("Could not set hero", e?.message || "Please try again.");
        } finally {
          V(!1);
        } else c.default.alert("Could not set hero", "This photo is missing a placement id.");
      }, [E]),
      le = (0, a.useCallback)(async e => {
        e && (e.fromTable && e.placement_id ? c.default.alert("Remove photo", "Remove this photo from this home\u2019s showcase? (It may still exist on other records.)", [{
          text: "Cancel",
          style: "cancel"
        }, {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              if (V(!0), await (0, j.removePlacementById)(e.placement_id), W(t => (t || []).filter(t => t.placement_id !== e.placement_id)), e.isHero && E?.id) {
                const t = (O || []).filter(t => t.placement_id !== e.placement_id),
                  a = t?.sort((e, t) => new Date(t.created_at) - new Date(e.created_at))[0];
                a?.placement_id ? (await w.supabase.from("assets").update({
                  hero_placement_id: a.placement_id
                }).eq("id", E.id), K(a.placement_id)) : (await w.supabase.from("assets").update({
                  hero_placement_id: null
                }).eq("id", E.id), K(null));
              }
              await re({
                useFallback: !0
              });
            } catch (e) {
              console.error("Error removing home showcase photo", e), c.default.alert("Could not remove", e?.message || "Please try again.");
            } finally {
              V(!1);
            }
          }
        }]) : W(t => (t || []).filter(t => t.id !== e.id && t.url !== e.url)));
      }, [E?.id, re]),
      se = e => {
        if (!e?.url) return;
        const t = O.findIndex(t => t.id === e.id || t.url === e.url);
        Z(t >= 0 ? t : 0), Q(!0);
      },
      ne = O.filter(e => !!e.url).map(e => ({
        ...e,
        uri: e.url
      })),
      ce = O && O.length > 0,
      de = (0, a.useMemo)(() => {
        if (!ce) return [];
        const e = Array.from({
            length: ae
          }, () => []),
          t = Array.from({
            length: ae
          }, () => 0);
        return O.forEach(a => {
          let o = 0,
            i = t[0];
          for (let e = 1; e < ae; e++) t[e] < i && (i = t[e], o = e);
          e[o].push(a), t[o] += .75;
        }), e;
      }, [O, ae, ce]);
    return !L || E || D ? E ? (0, T.jsxs)(h.SafeAreaView, {
      style: b.layoutStyles.screen,
      children: [(0, T.jsxs)(o.default, {
        style: B.kHeader,
        children: [(0, T.jsxs)(o.default, {
          style: B.kHeaderLeft,
          children: [(0, T.jsx)(n.default, {
            style: B.kHeaderIconBtn,
            onPress: () => {
              e.canGoBack() ? e.goBack() : e.navigate("RootTabs", {
                screen: "MyHome"
              });
            },
            children: (0, T.jsx)(p.Ionicons, {
              name: "arrow-back",
              size: 18,
              color: x.colors.textPrimary
            })
          }), (0, T.jsxs)(o.default, {
            children: [(0, T.jsx)(i.default, {
              style: B.kHeaderTitle,
              children: "Home showcase"
            }), (0, T.jsx)(i.default, {
              style: B.breadcrumbText,
              numberOfLines: 1,
              children: E.name || "My home"
            })]
          })]
        }), (0, T.jsx)(o.default, {
          style: B.kHeaderRight,
          children: (0, T.jsx)(n.default, {
            style: B.kHeaderIconBtn,
            onPress: () => se(photo),
            disabled: M,
            children: (0, T.jsx)(p.Ionicons, {
              name: "add",
              size: 18,
              color: x.colors.textPrimary
            })
          })
        })]
      }), (0, T.jsxs)(s.default, {
        contentContainerStyle: B.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, T.jsx)(o.default, {
          style: B.quickActionsRow,
          children: (0, T.jsxs)(s.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: B.quickActionsScroll,
            children: [(0, T.jsx)(v, {
              icon: "images-outline",
              label: "Showcase",
              isPrimary: !0,
              onPress: () => {}
            }), (0, T.jsx)(v, {
              icon: "book-outline",
              label: "Story",
              onPress: () => {
                E?.id && e.navigate("HomeStory", {
                  homeId: E.id
                });
              }
            }), (0, T.jsx)(v, {
              icon: "grid-outline",
              label: "Systems",
              onPress: () => {
                E?.id && e.navigate("MyHomeSystems", {
                  homeId: E.id,
                  homeName: E.name || "Home"
                });
              }
            }), (0, T.jsx)(v, {
              icon: "hammer-outline",
              label: "Add service",
              onPress: () => {
                E?.id && e.navigate("CreateReminder", (0, C.buildServiceActionRouteParams)({
                  assetId: E.id,
                  assetName: E.name,
                  assetType: "home",
                  sourceScreen: "home_showcase"
                }));
              }
            }), (0, T.jsx)(v, {
              icon: "create-outline",
              label: "Edit home",
              onPress: () => {
                E?.id && e.navigate("EditHome", {
                  homeId: E.id
                });
              }
            })]
          })
        }), (0, T.jsx)(o.default, {
          style: B.blurbCard,
          children: (0, T.jsx)(i.default, {
            style: B.blurbText,
            children: "Use this screen as your \u201chumble brag\u201d \u2014 photos plus a full service history in Keepr make it easy to show off condition, upgrades, and how well this home has been maintained."
          })
        }), (0, T.jsx)(I.default, {
          files: N,
          links: $,
          getFileUrl: async e => e.url ? e.url : e.bucket && e.storage_path ? await (0, j.getSignedUrl)({
            bucket: e.bucket,
            path: e.storage_path
          }) : null
        }), (0, T.jsx)(i.default, {
          style: B.galleryHeading,
          children: "Gallery"
        }), M && !ce ? (0, T.jsxs)(o.default, {
          style: B.centered,
          children: [(0, T.jsx)(u.default, {}), (0, T.jsx)(i.default, {
            style: {
              marginTop: 8
            },
            children: "Loading photos\u2026"
          })]
        }) : ce ? (0, T.jsx)(o.default, {
          style: B.gridRow,
          children: de.map((e, a) => (0, T.jsx)(o.default, {
            style: [B.gridColumn, a > 0 && B.gridColumnSpacer],
            children: e.map(e => e.url ? (0, T.jsxs)(n.default, {
              style: B.tile,
              activeOpacity: .9,
              onPress: () => se(e),
              children: [(0, T.jsx)(t.default, {
                source: {
                  uri: e.url
                },
                style: B.tileImage,
                resizeMode: "cover"
              }), e.isHero && (0, T.jsxs)(o.default, {
                style: B.heroBadge,
                children: [(0, T.jsx)(p.Ionicons, {
                  name: "star",
                  size: 11,
                  style: B.heroBadgeIcon
                }), (0, T.jsx)(i.default, {
                  style: B.heroBadgeText,
                  children: "Hero photo"
                })]
              }), (0, T.jsxs)(o.default, {
                style: B.tileActionsRow,
                children: [(0, T.jsx)(n.default, {
                  style: B.tileActionButton,
                  onPress: () => ie(e),
                  disabled: M,
                  children: (0, T.jsx)(i.default, {
                    style: B.tileActionText,
                    children: "Set as hero"
                  })
                }), (0, T.jsx)(n.default, {
                  style: B.tileActionButtonDanger,
                  onPress: () => le(e),
                  disabled: M,
                  children: (0, T.jsx)(i.default, {
                    style: B.tileActionText,
                    children: "Remove"
                  })
                })]
              })]
            }, e.id || e.url) : null)
          }, `col-${a}`))
        }) : (0, T.jsxs)(o.default, {
          style: B.emptyCard,
          children: [(0, T.jsx)(p.Ionicons, {
            name: "images-outline",
            size: 28,
            color: x.colors.textMuted
          }), (0, T.jsx)(i.default, {
            style: B.emptyTitle,
            children: "No showcase photos yet"
          }), (0, T.jsx)(i.default, {
            style: B.emptyText,
            children: "Add a photo of this home to create a curated showcase. Technical proof photos (HVAC, sump pump, etc.) still live in Attachments, but only the curated set appears here."
          })]
        }), q && (0, T.jsx)(o.default, {
          style: {
            paddingHorizontal: x.spacing.lg,
            marginTop: x.spacing.sm
          },
          children: (0, T.jsx)(i.default, {
            style: {
              color: "red",
              fontSize: 12
            },
            children: q
          })
        })]
      }), (0, T.jsx)(S.default, {
        visible: J,
        photos: ne,
        initialIndex: X,
        onClose: () => {
          Q(!1), Z(0);
        },
        onMakeHero: ie
      })]
    }) : (0, T.jsx)(h.SafeAreaView, {
      style: b.layoutStyles.screen,
      children: (0, T.jsxs)(o.default, {
        style: B.centered,
        children: [(0, T.jsx)(i.default, {
          style: B.emptyTitle,
          children: "No home found"
        }), (0, T.jsx)(i.default, {
          style: B.emptyText,
          children: "Add a home first, then come back to create a showcase."
        })]
      })
    }) : (0, T.jsx)(h.SafeAreaView, {
      style: b.layoutStyles.screen,
      children: (0, T.jsxs)(o.default, {
        style: B.centered,
        children: [(0, T.jsx)(u.default, {}), (0, T.jsx)(i.default, {
          style: {
            marginTop: 8
          },
          children: "Loading your home\u2026"
        })]
      })
    });
  }
  const B = l.default.create({
    scrollContent: {
      paddingBottom: x.spacing.xl
    },
    centered: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: x.spacing.lg
    },
    quickActionsRow: {
      paddingHorizontal: x.spacing.lg,
      marginTop: x.spacing.md,
      marginBottom: x.spacing.sm
    },
    quickActionsScroll: {
      paddingRight: x.spacing.sm,
      alignItems: "center"
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: x.spacing.md,
      paddingVertical: 6,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: x.colors.borderSubtle,
      backgroundColor: x.colors.surface,
      marginRight: x.spacing.xs
    },
    chipPrimary: {
      backgroundColor: x.colors.primary,
      borderColor: "transparent"
    },
    chipLabel: {
      fontSize: 12,
      fontWeight: "600",
      color: x.colors.textSecondary
    },
    chipLabelPrimary: {
      color: "white"
    },
    blurbCard: {
      marginHorizontal: x.spacing.lg,
      marginBottom: x.spacing.md,
      padding: x.spacing.md,
      borderRadius: x.radius.lg,
      backgroundColor: x.colors.surfaceSubtle
    },
    blurbText: {
      fontSize: 13,
      lineHeight: 18,
      color: x.colors.textSecondary
    },
    galleryHeading: {
      marginHorizontal: x.spacing.lg,
      marginTop: x.spacing.sm,
      marginBottom: x.spacing.sm,
      fontSize: 18,
      fontWeight: "900",
      color: x.colors.textPrimary
    },
    gridRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      paddingHorizontal: x.spacing.lg
    },
    gridColumn: {
      flex: 1
    },
    gridColumnSpacer: {
      marginLeft: x.spacing.sm
    },
    tile: Object.assign({
      marginBottom: x.spacing.sm,
      borderRadius: x.radius.lg,
      overflow: "hidden",
      backgroundColor: x.colors.surface
    }, x.shadows.subtle),
    tileImage: {
      width: "100%",
      aspectRatio: A
    },
    heroBadge: {
      position: "absolute",
      top: x.spacing.sm,
      left: x.spacing.sm,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgb(45, 125, 227)",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 999
    },
    heroBadgeIcon: {
      color: "#FACC15",
      marginRight: 4
    },
    heroBadgeText: {
      fontSize: 10,
      color: "white",
      fontWeight: "700"
    },
    tileActionsRow: {
      position: "absolute",
      bottom: x.spacing.sm,
      left: x.spacing.sm,
      right: x.spacing.sm,
      flexDirection: "row",
      justifyContent: "space-between",
      gap: x.spacing.xs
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
    tileActionText: {
      fontSize: 11,
      fontWeight: "600",
      color: "white"
    },
    emptyCard: {
      marginHorizontal: x.spacing.lg,
      marginTop: x.spacing.lg,
      padding: x.spacing.lg,
      borderRadius: x.radius.lg,
      borderWidth: 1,
      borderColor: x.colors.borderSubtle,
      alignItems: "center",
      backgroundColor: x.colors.surface
    },
    emptyTitle: {
      marginTop: x.spacing.sm,
      fontSize: 14,
      fontWeight: "700",
      color: x.colors.textPrimary
    },
    emptyText: {
      marginTop: 4,
      fontSize: 12,
      color: x.colors.textSecondary,
      textAlign: "center"
    },
    kHeader: {
      marginTop: x.spacing.sm,
      marginHorizontal: x.spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 6
    },
    kHeaderLeft: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      flex: 1
    },
    kHeaderTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: x.colors.textPrimary
    },
    kHeaderRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: x.spacing.xs
    },
    kHeaderIconBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: x.colors.surface,
      borderWidth: 1,
      borderColor: x.colors.borderSubtle
    },
    breadcrumbText: {
      fontSize: 12,
      fontWeight: "800",
      color: x.colors.textSecondary,
      maxWidth: 220
    },
    lightboxBackdrop: {
      flex: 1,
      backgroundColor: "rgba(15,23,42,0.9)",
      justifyContent: "center",
      alignItems: "center"
    },
    lightboxInner: {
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
      width: "100%",
      height: "100%"
    },
    lightboxClose: {
      position: "absolute",
      top: x.spacing.xl,
      right: x.spacing.lg,
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: "rgba(15,23,42,0.8)",
      alignItems: "center",
      justifyContent: "center"
    }
  });
}, 1541, [1478, 11, 79, 281, 86, 170, 272, 480, 810, 17, 761, 406, 405, 1150, 811, 1294, 481, 1398, 783, 1460, 407, 803, 958, 1542, 1292, 1543, 1432, 1544, 202]);
