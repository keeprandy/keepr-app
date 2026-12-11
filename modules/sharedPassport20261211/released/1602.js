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
      return v;
    }
  });
  var t = e(r(_d[0])),
    o = r(_d[1]),
    a = e(r(_d[2])),
    s = e(r(_d[3])),
    l = e(r(_d[4])),
    n = e(r(_d[5]));
  r(_d[6]);
  var c = e(r(_d[7])),
    d = e(r(_d[8]));
  r(_d[9]);
  var u = e(r(_d[10])),
    h = e(r(_d[11])),
    p = r(_d[12]),
    f = r(_d[13]),
    y = function (e) {
      if (e && e.__esModule) return e;
      var t = {};
      return e && Object.keys(e).forEach(function (o) {
        var a = Object.getOwnPropertyDescriptor(e, o);
        Object.defineProperty(t, o, a.get ? a : {
          enumerable: !0,
          get: function () {
            return e[o];
          }
        });
      }), t.default = e, t;
    }(r(_d[14])),
    b = r(_d[15]),
    x = r(_d[16]),
    _ = r(_d[17]),
    w = r(_d[18]),
    j = r(_d[19]),
    S = r(_d[20]),
    k = e(r(_d[21])),
    C = e(r(_d[22])),
    T = r(_d[23]),
    A = r(_d[24]),
    I = r(_d[25]),
    z = r(_d[26]);
  function P({
    icon: e,
    label: t,
    onPress: o,
    isPrimary: a
  }) {
    return (0, z.jsxs)(c.default, {
      style: [R.chip, a && R.chipPrimary],
      activeOpacity: .85,
      onPress: o,
      children: [e && (0, z.jsx)(f.Ionicons, {
        name: e,
        size: 14,
        color: a ? "white" : _.colors.textSecondary,
        style: {
          marginRight: 4
        }
      }), (0, z.jsx)(s.default, {
        numberOfLines: 1,
        style: [R.chipLabel, a && R.chipLabelPrimary],
        children: t
      })]
    });
  }
  function v({
    navigation: e,
    route: l
  }) {
    const v = l?.params?.assetId ?? null,
      {
        width: B
      } = (0, u.default)(),
      H = B >= 1200 ? 3 : B >= 768 ? 2 : 1,
      {
        assets: L = [],
        loading: O,
        error: D
      } = (0, w.useAssets)("other"),
      E = (0, o.useMemo)(() => L && 0 !== L.length ? v ? L.find(e => e.id === v) || L[0] || null : L[0] : null, [L, v]),
      [W, M] = (0, o.useState)([]),
      [V, F] = (0, o.useState)(!1),
      [q, N] = (0, o.useState)(null),
      [U, $] = (0, o.useState)([]),
      [G, Y] = (0, o.useState)([]),
      [J, K] = (0, o.useState)(!1),
      [Q, X] = (0, o.useState)(0),
      [Z, ee] = (0, o.useState)(E?.hero_placement_id || null);
    (0, o.useEffect)(() => {
      ee(E?.hero_placement_id || null);
    }, [E?.hero_placement_id]);
    const te = e => {
        const t = [];
        return e ? (e.hero_image_url && t.push({
          id: "legacy-hero-url",
          url: e.hero_image_url,
          placement_id: null,
          fromTable: !1,
          isHero: !1
        }), Array.isArray(e.photo_urls) && e.photo_urls.length ? e.photo_urls.forEach((o, a) => {
          o && o !== e.hero_image_url && t.push({
            id: `legacy-url-${a}`,
            url: o,
            placement_id: null,
            fromTable: !1,
            isHero: !1
          });
        }) : Array.isArray(e.photos) && e.photos.length && e.photos.forEach((o, a) => {
          o && o !== e.hero_image_url && t.push({
            id: `legacy-photo-${a}`,
            url: o,
            placement_id: null,
            fromTable: !1,
            isHero: !1
          });
        }), t) : t;
      },
      oe = (0, o.useCallback)(async (e = {
        useFallback: !0
      }) => {
        if (!E?.id) return M([]), $([]), void Y([]);
        F(!0), N(null);
        try {
          const t = await (0, T.listAttachmentsForTarget)("asset", E.id),
            o = (t || []).filter(e => e.is_showcase);
          $(o.filter(e => {
            const t = e.kind || "",
              o = String(e.mime_type || "").toLowerCase(),
              a = e.file_name || e.storage_path || "",
              s = a.split(".").pop()?.toLowerCase() || "",
              l = "photo" === t || o.startsWith("image/") || ["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(s);
            return "link" !== e.kind && !l;
          })), Y(o.filter(e => "link" === e.kind));
          const a = [];
          for (const e of t || []) {
            if (!e.is_showcase) continue;
            const t = e.kind || "",
              o = String(e.mime_type || "").toLowerCase(),
              s = e.file_name || e.storage_path || "",
              l = s.split(".").pop()?.toLowerCase() || "";
            if (!("photo" === t || o.startsWith("image/") || ["jpg", "jpeg", "png", "webp"].includes(l))) continue;
            let n = e.url || null;
            if (!n && e.bucket && e.storage_path) try {
              n = await (0, I.getAttachmentVariantUrl)(e, I.MEDIA_VARIANTS.GALLERY_TILE);
            } catch (e) {
              console.log("OtherAssetShowcase getSignedUrl error", e);
            }
            n && a.push({
              id: e.placement_id || e.attachment_id || e.id,
              url: n,
              placement_id: e.placement_id || null,
              storage_path: e.storage_path,
              bucket: e.bucket,
              created_at: e.created_at,
              fromTable: !0,
              isHero: !!Z && !!e.placement_id && e.placement_id === Z
            });
          }
          if (a.sort((e, t) => {
            const o = e.created_at ? new Date(e.created_at).getTime() : 0;
            return (t.created_at ? new Date(t.created_at).getTime() : 0) - o;
          }), !Z && 1 === a.length && a[0]?.placement_id) try {
            const e = a[0],
              {
                error: t
              } = await j.supabase.from("assets").update({
                hero_placement_id: e.placement_id
              }).eq("id", E.id);
            t ? console.log("OtherAssetShowcase auto-hero promote error", t) : (ee(e.placement_id), e.isHero = !0);
          } catch (e) {
            console.log("OtherAssetShowcase auto-hero promote exception", e);
          } else if (Z && a.length) {
            const e = Z;
            a.forEach(t => {
              t.isHero = !!t.placement_id && t.placement_id === e;
            });
          }
          !a.length && e.useFallback ? M(te(E)) : M(a);
        } catch (t) {
          console.error("Error loading asset showcase attachments", t), N("Could not load photos."), e.useFallback && M(te(E));
        } finally {
          F(!1);
        }
      }, [E?.id, Z]);
    (0, b.useFocusEffect)((0, o.useCallback)(() => {
      E?.id && oe({
        useFallback: !0
      });
    }, [E?.id, oe]));
    const ae = W.filter(e => !!e.url).map(e => ({
        ...e,
        uri: e.url
      })),
      re = e => {
        const t = W.findIndex(t => t.id === e.id || t.url === e.url);
        return t >= 0 ? t : 0;
      },
      se = e => {
        ae.length && (X(re(e)), K(!0));
      },
      ie = async () => !0,
      le = async e => {
        if (E?.id) if (e?.placement_id) try {
          F(!0);
          const {
            error: t
          } = await r(1484).setKacHero({
            assetId: E.id,
            placementId: e.placement_id,
            actorContext: {
              origin: "showcase_make_hero"
            }
          });
          if (t) throw t;
          ee(e.placement_id), M(t => (t || []).map(t => Object.assign({}, t, {
            isHero: !!t.placement_id && t.placement_id === e.placement_id
          })));
        } catch (e) {
          console.error("Set hero error", e), (0, S.showHeroError)(e);
        } finally {
          F(!1);
        } else d.default.alert("Can\u2019t set hero", "This photo is a legacy/fallback item. Add it through Showcase so it becomes a real attachment.");
      },
      ne = async e => {
        e && (e.fromTable && e.placement_id ? d.default.alert("Remove photo", "Remove this photo from the asset\u2019s showcase? (It may still exist on other records.)", [{
          text: "Cancel",
          style: "cancel"
        }, {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              if (F(!0), await (0, T.removePlacementById)(e.placement_id), e.isHero) {
                const t = (W || []).filter(t => t.placement_id && t.placement_id !== e.placement_id).sort((e, t) => {
                  const o = e.created_at ? new Date(e.created_at).getTime() : 0;
                  return (t.created_at ? new Date(t.created_at).getTime() : 0) - o;
                })[0] || null;
                return await j.supabase.from("assets").update({
                  hero_placement_id: t?.placement_id || null
                }).eq("id", E.id), void ee(t?.placement_id || null);
              }
              await oe({
                useFallback: !0
              });
            } catch (e) {
              console.error("Delete asset showcase photo error", e), d.default.alert("Error", "Could not remove photo. Please try again.");
            } finally {
              F(!1);
            }
          }
        }]) : M(t => (t || []).filter(t => t.id !== e.id && t.url !== e.url)));
      },
      ce = (0, o.useMemo)(() => {
        const e = Array.from({
          length: H
        }, () => []);
        return (W || []).forEach((t, o) => {
          e[o % H].push(t);
        }), e;
      }, [W, H]);
    if (O) return (0, z.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, z.jsxs)(a.default, {
        style: R.centered,
        children: [(0, z.jsx)(h.default, {}), (0, z.jsx)(s.default, {
          style: {
            marginTop: _.spacing.sm
          },
          children: "Loading asset\u2026"
        })]
      })
    });
    if (D) return (0, z.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, z.jsx)(a.default, {
        style: R.centered,
        children: (0, z.jsxs)(s.default, {
          style: {
            color: "red",
            textAlign: "center"
          },
          children: ["Error loading asset: ", D]
        })
      })
    });
    if (!E) return (0, z.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, z.jsx)(a.default, {
        style: R.centered,
        children: (0, z.jsx)(s.default, {
          style: {
            textAlign: "center"
          },
          children: "You don\u2019t have any assets set up yet."
        })
      })
    });
    const de = W && W.length > 0,
      ue = E.name || [E.year, E.make, E.model].filter(Boolean).join(" ") || "My asset";
    return (0, z.jsxs)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: [(0, z.jsxs)(n.default, {
        contentContainerStyle: R.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, z.jsxs)(a.default, {
          style: R.headerRow,
          children: [(0, z.jsx)(c.default, {
            style: R.headerBackBtn,
            onPress: () => {
              e.canGoBack() ? e.goBack() : e.navigate("Dashboard");
            },
            children: (0, z.jsx)(f.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: _.colors.textPrimary
            })
          }), (0, z.jsxs)(a.default, {
            style: {
              flex: 1
            },
            children: [(0, z.jsxs)(s.default, {
              style: R.appTitle,
              children: [ue, " Showcase"]
            }), (0, z.jsx)(s.default, {
              style: R.appSubtitle,
              children: "Photos that show condition, provenance, and what makes this asset worth keeping."
            })]
          }), (0, z.jsxs)(c.default, {
            style: R.addPhotoButton,
            onPress: async () => {
              if (!E?.id) return;
              if (!(await ie())) return;
              const e = y.MediaType?.Images || y.MediaTypeOptions?.Images || "images",
                t = await y.launchImageLibraryAsync({
                  mediaTypes: e,
                  quality: .6,
                  selectionLimit: 1
                });
              if (t.canceled) return;
              const o = t.assets && t.assets[0];
              if (o?.uri) try {
                F(!0), N(null);
                const {
                    data: e
                  } = await j.supabase.auth.getUser(),
                  t = e?.user?.id ?? null;
                if (!t) return void d.default.alert("Not signed in", "You need to be signed in to add photos.");
                const a = o.fileName || o.name || `asset-${E.id}-${Date.now()}.jpg`;
                await (0, A.uploadAttachmentFromUri)({
                  userId: t,
                  assetId: E.id,
                  kind: "photo",
                  fileUri: o.uri,
                  fileName: a,
                  mimeType: o.mimeType || "image/jpeg",
                  sizeBytes: o.fileSize || null,
                  placements: [{
                    target_type: "asset",
                    target_id: E.id,
                    role: "showcase",
                    is_showcase: !0
                  }],
                  source_context: {
                    origin: "other_asset_showcase",
                    asset_id: E.id
                  }
                }), await oe({
                  useFallback: !1
                });
              } catch (e) {
                console.error("Add asset showcase photo error", e), d.default.alert("Error", "Something went wrong adding this photo."), N("Could not save photo.");
              } finally {
                F(!1);
              }
            },
            activeOpacity: .85,
            children: [(0, z.jsx)(f.Ionicons, {
              name: "add-circle-outline",
              size: 16,
              style: R.addPhotoIcon
            }), (0, z.jsx)(s.default, {
              style: R.addPhotoText,
              children: "Add photo"
            })]
          })]
        }), (0, z.jsxs)(a.default, {
          style: R.assetLabelRow,
          children: [(0, z.jsx)(f.Ionicons, {
            name: "cube-outline",
            size: 16,
            color: _.colors.textSecondary
          }), (0, z.jsx)(s.default, {
            style: R.assetLabelText,
            numberOfLines: 1,
            children: ue
          }), E.location ? (0, z.jsxs)(s.default, {
            style: R.assetLabelMeta,
            numberOfLines: 1,
            children: [" \xb7 ", E.location]
          }) : null]
        }), (0, z.jsx)(a.default, {
          style: R.quickActionsRow,
          children: (0, z.jsxs)(n.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: R.quickActionsScroll,
            children: [(0, z.jsx)(P, {
              icon: "images-outline",
              label: "Showcase",
              isPrimary: !0,
              onPress: () => {}
            }), (0, z.jsx)(P, {
              icon: "book-outline",
              label: "Story",
              onPress: () => {
                E?.id && e.navigate("OtherAssetStory", {
                  assetId: E.id
                });
              }
            }), (0, z.jsx)(P, {
              icon: "grid-outline",
              label: "Systems (soon)",
              onPress: () => {
                E?.id && d.default.alert("Systems coming soon", "Systems for other assets are coming soon.");
              }
            }), (0, z.jsx)(P, {
              icon: "hammer-outline",
              label: "Add to Timeline",
              onPress: () => {
                E?.id && e.navigate("AddTimelineRecord", {
                  source: "other",
                  assetType: "other",
                  assetId: E.id,
                  assetName: E.name || ue
                });
              }
            }), (0, z.jsx)(P, {
              icon: "create-outline",
              label: "Edit asset",
              onPress: () => {
                E?.id && e.navigate("EditAsset", {
                  assetId: E.id
                });
              }
            })]
          })
        }), (0, z.jsx)(a.default, {
          style: R.blurbCard,
          children: (0, z.jsx)(s.default, {
            style: R.blurbText,
            children: "Curate the photos that show condition, provenance, details, and the reasons this asset is worth keeping."
          })
        }), (0, z.jsx)(C.default, {
          files: U,
          links: G,
          getFileUrl: async e => e.url ? e.url : e.bucket && e.storage_path ? await (0, T.getSignedUrl)({
            bucket: e.bucket,
            path: e.storage_path
          }) : null
        }), (0, z.jsx)(s.default, {
          style: R.galleryHeading,
          children: "Gallery"
        }), V && !de ? (0, z.jsxs)(a.default, {
          style: R.centered,
          children: [(0, z.jsx)(h.default, {}), (0, z.jsx)(s.default, {
            style: {
              marginTop: _.spacing.sm
            },
            children: "Loading photos\u2026"
          })]
        }) : de ? (0, z.jsx)(a.default, {
          style: R.gridRow,
          children: ce.map((e, o) => (0, z.jsx)(a.default, {
            style: [R.gridColumn, o > 0 && R.gridColumnSpacer],
            children: e.map(e => e.url ? (0, z.jsxs)(c.default, {
              style: R.tile,
              activeOpacity: .9,
              onPress: () => se(e),
              children: [(0, z.jsx)(t.default, {
                source: {
                  uri: e.url
                },
                style: R.tileImage,
                resizeMode: "cover"
              }), e.isHero && (0, z.jsxs)(a.default, {
                style: R.heroBadge,
                children: [(0, z.jsx)(f.Ionicons, {
                  name: "star",
                  size: 11,
                  style: R.heroBadgeIcon
                }), (0, z.jsx)(s.default, {
                  style: R.heroBadgeText,
                  children: "Hero photo"
                })]
              }), (0, z.jsxs)(a.default, {
                style: R.tileActionsRow,
                children: [(0, z.jsx)(c.default, {
                  style: R.tileActionButton,
                  onPress: () => le(e),
                  disabled: V,
                  children: (0, z.jsx)(s.default, {
                    style: R.tileActionText,
                    children: "Set as hero"
                  })
                }), (0, z.jsx)(c.default, {
                  style: R.tileActionButtonDanger,
                  onPress: () => ne(e),
                  disabled: V,
                  children: (0, z.jsx)(s.default, {
                    style: R.tileActionText,
                    children: "Remove"
                  })
                })]
              })]
            }, e.id || e.url) : null)
          }, `col-${o}`))
        }) : (0, z.jsxs)(a.default, {
          style: R.emptyCard,
          children: [(0, z.jsx)(f.Ionicons, {
            name: "images-outline",
            size: 28,
            color: _.colors.textMuted
          }), (0, z.jsx)(s.default, {
            style: R.emptyTitle,
            children: "No showcase photos yet"
          }), (0, z.jsx)(s.default, {
            style: R.emptyText,
            children: "No showcase photos yet. Add photos that help tell this asset\u2019s story."
          })]
        }), q && (0, z.jsx)(a.default, {
          style: {
            paddingHorizontal: _.spacing.lg,
            marginTop: _.spacing.sm
          },
          children: (0, z.jsx)(s.default, {
            style: {
              color: "red",
              fontSize: 12
            },
            children: q
          })
        })]
      }), (0, z.jsx)(k.default, {
        visible: J,
        photos: ae,
        initialIndex: Q,
        onClose: () => K(!1),
        onMakeHero: le
      })]
    });
  }
  const R = l.default.create({
    scrollContent: {
      paddingBottom: _.spacing.xl
    },
    centered: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: _.spacing.lg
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
      paddingVertical: 6,
      borderRadius: _.radius.pill,
      backgroundColor: _.colors.surfaceSubtle,
      marginLeft: _.spacing.sm,
      borderWidth: 1,
      borderColor: _.colors.borderSubtle
    },
    addPhotoIcon: {
      marginRight: 4,
      color: _.colors.textSecondary
    },
    addPhotoText: {
      fontSize: 11,
      color: _.colors.textSecondary,
      fontWeight: "600"
    },
    assetLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: _.spacing.lg,
      marginBottom: _.spacing.sm
    },
    assetLabelText: {
      fontSize: 14,
      fontWeight: "700",
      color: _.colors.textPrimary,
      marginLeft: _.spacing.xs
    },
    assetLabelMeta: {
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
      fontWeight: "600"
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
    galleryHeading: {
      marginHorizontal: _.spacing.lg,
      marginTop: _.spacing.sm,
      marginBottom: _.spacing.sm,
      fontSize: 18,
      fontWeight: "900",
      color: _.colors.textPrimary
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
      marginBottom: _.spacing.sm,
      borderRadius: _.radius.lg,
      overflow: "hidden",
      backgroundColor: _.colors.surfaceSubtle
    }, _.shadows.subtle),
    tileImage: {
      width: "100%",
      aspectRatio: 1.3333333333333333,
      backgroundColor: _.colors.surface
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
      fontWeight: "700"
    },
    tileActionsRow: {
      position: "absolute",
      bottom: _.spacing.sm,
      left: _.spacing.sm,
      right: _.spacing.sm,
      flexDirection: "row",
      justifyContent: "space-between",
      gap: _.spacing.xs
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
      fontWeight: "700",
      color: _.colors.textPrimary
    },
    emptyText: {
      marginTop: _.spacing.xs,
      fontSize: 12,
      color: _.colors.textSecondary,
      textAlign: "center",
      lineHeight: 18
    }
  });
}, 1602, [1478, 11, 79, 281, 86, 170, 272, 480, 810, 17, 406, 405, 1150, 811, 1294, 481, 1398, 783, 1460, 407, 1578, 1543, 1432, 803, 958, 1544, 202]);
