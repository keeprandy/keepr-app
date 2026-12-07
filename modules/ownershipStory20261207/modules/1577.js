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
      return P;
    }
  });
  var t = e(r(_d[0])),
    o = r(_d[1]),
    a = e(r(_d[2])),
    l = e(r(_d[3])),
    n = e(r(_d[4])),
    s = e(r(_d[5])),
    c = e(r(_d[6])),
    d = e(r(_d[7])),
    u = e(r(_d[8]));
  r(_d[9]);
  var h = e(r(_d[10])),
    p = r(_d[11]),
    f = r(_d[12]),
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
    }(r(_d[13])),
    b = r(_d[14]),
    x = r(_d[15]),
    w = r(_d[16]),
    _ = r(_d[17]),
    j = r(_d[18]),
    S = r(_d[19]),
    v = e(r(_d[20])),
    k = e(r(_d[21])),
    C = r(_d[22]),
    T = r(_d[23]),
    I = r(_d[24]),
    A = r(_d[25]);
  function z({
    icon: e,
    label: t,
    onPress: o,
    isPrimary: a
  }) {
    return (0, A.jsxs)(d.default, {
      style: [R.chip, a && R.chipPrimary],
      activeOpacity: .85,
      onPress: o,
      children: [e && (0, A.jsx)(f.Ionicons, {
        name: e,
        size: 14,
        color: a ? "white" : w.colors.textSecondary,
        style: {
          marginRight: 4
        }
      }), (0, A.jsx)(l.default, {
        numberOfLines: 1,
        style: [R.chipLabel, a && R.chipLabelPrimary],
        children: t
      })]
    });
  }
  function P({
    navigation: e,
    route: n
  }) {
    const P = n?.params?.vehicleId ?? null,
      {
        assets: B = [],
        loading: H,
        error: L
      } = (0, _.useAssets)("vehicle"),
      O = (0, o.useMemo)(() => B && 0 !== B.length ? P ? B.find(e => e.id === P) || B[0] || null : B[0] : null, [B, P]),
      [V, D] = (0, o.useState)([]),
      [W, E] = (0, o.useState)(!1),
      [M, F] = (0, o.useState)(null),
      [q, U] = (0, o.useState)([]),
      [N, G] = (0, o.useState)([]),
      [$, Y] = (0, o.useState)(!1),
      [K, J] = (0, o.useState)(0),
      [Q, X] = (0, o.useState)([]),
      [Z, ee] = (0, o.useState)([]),
      [te, oe] = (0, o.useState)(O?.hero_placement_id || null);
    (0, o.useEffect)(() => {
      oe(O?.hero_placement_id || null);
    }, [O?.hero_placement_id]);
    const re = e => {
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
      ae = (e = {}) => {
        const t = e.kind || "",
          o = String(e.mime_type || "").toLowerCase(),
          a = e.file_name || e.storage_path || "",
          l = a.split(".").pop()?.toLowerCase() || "";
        return "photo" === t || o.startsWith("image/") || ["jpg", "jpeg", "png", "webp", "heic", "heif"].includes(l);
      },
      ie = (0, o.useCallback)(async (e = {
        useFallback: !0
      }) => {
        if (O?.id) {
          E(!0), F(null);
          try {
            const t = await (0, C.listAttachmentsForTarget)("asset", O.id),
              o = (t || []).filter(e => e.is_showcase);
            U(o.filter(e => "link" !== e.kind && !ae(e))), G(o.filter(e => "link" === e.kind));
            const a = [];
            for (const e of t || []) {
              if (!e.is_showcase) continue;
              const t = e.kind || "",
                o = String(e.mime_type || "").toLowerCase(),
                l = e.file_name || e.storage_path || "",
                n = l.split(".").pop()?.toLowerCase() || "";
              if (!("photo" === t || o.startsWith("image/") || ["jpg", "jpeg", "png", "webp"].includes(n))) continue;
              let s = e.url || null;
              if (!s && e.bucket && e.storage_path) try {
                s = await (0, I.getAttachmentVariantUrl)(e, I.MEDIA_VARIANTS.GALLERY_TILE);
              } catch (e) {
                console.log("VehicleShowcase getSignedUrl error", e);
              }
              s && a.push({
                id: e.placement_id || e.attachment_id || e.id,
                url: s,
                placement_id: e.placement_id || null,
                storage_path: e.storage_path,
                bucket: e.bucket,
                created_at: e.created_at,
                fromTable: !0,
                isHero: !!te && !!e.placement_id && e.placement_id === te
              });
            }
            if (a.sort((e, t) => {
              const o = e.created_at ? new Date(e.created_at).getTime() : 0;
              return (t.created_at ? new Date(t.created_at).getTime() : 0) - o;
            }), !te && 1 === a.length && a[0]?.placement_id) try {
              const e = a[0],
                {
                  error: t
                } = await j.supabase.from("assets").update({
                  hero_placement_id: e.placement_id
                }).eq("id", O.id);
              t ? console.log("VehicleShowcase auto-hero promote error", t) : (oe(e.placement_id), e.isHero = !0);
            } catch (e) {
              console.log("VehicleShowcase auto-hero promote exception", e);
            } else if (te && a.length) {
              const e = te;
              a.forEach(t => {
                t.isHero = !!t.placement_id && t.placement_id === e;
              });
            }
            !a.length && e.useFallback ? D(re(O)) : D(a);
          } catch (t) {
            console.error("Error loading vehicle showcase attachments", t), F("Could not load photos."), e.useFallback && D(re(O));
          } finally {
            E(!1);
          }
        } else D([]);
      }, [O?.id, te]);
    (0, b.useFocusEffect)((0, o.useCallback)(() => {
      O?.id && ie({
        useFallback: !0
      });
    }, [O?.id, ie])), (0, o.useEffect)(() => {
      if (!V || 0 === V.length) return X([]), void ee([]);
      let e = !1;
      return (async () => {
        const t = await Promise.all(V.map(e => new Promise(t => {
          if (!e.url) return t(Object.assign({}, e, {
            aspect: 1.3333333333333333
          }));
          c.default.getSize(e.url, (o, a) => {
            const l = (a && o ? a / o : 1.3333333333333333) > 1 ? .75 : 1.3333333333333333;
            t(Object.assign({}, e, {
              aspect: l
            }));
          }, () => t(Object.assign({}, e, {
            aspect: 1.3333333333333333
          })));
        })));
        if (e) return;
        const o = [],
          a = [];
        let l = 0,
          n = 0;
        t.forEach(e => {
          l <= n ? (o.push(e), l += e.aspect) : (a.push(e), n += e.aspect);
        }), X(o), ee(a);
      })(), () => {
        e = !0;
      };
    }, [V]);
    const le = V.filter(e => !!e.url).map(e => ({
        ...e,
        uri: e.url
      })),
      ne = e => {
        const t = V.findIndex(t => t.id === e.id || t.url === e.url);
        return t >= 0 ? t : 0;
      },
      se = e => {
        le.length && (J(ne(e)), Y(!0));
      },
      ce = async () => !0,
      de = async e => {
        if (O?.id) if (e?.placement_id) try {
          E(!0);
          const {
            error: t
          } = await r(1484).setKacHero({
            assetId: O.id,
            placementId: e.placement_id,
            actorContext: {
              origin: "showcase_make_hero"
            }
          });
          if (t) throw t;
          oe(e.placement_id), D(t => (t || []).map(t => Object.assign({}, t, {
            isHero: !!t.placement_id && t.placement_id === e.placement_id
          })));
        } catch (e) {
          console.error("Set hero error", e), (0, S.showHeroError)(e);
        } finally {
          E(!1);
        } else u.default.alert("Can\u2019t set hero", "This photo is a legacy/fallback item. Add it through Showcase so it becomes a real attachment.");
      },
      ue = async e => {
        e && (e.fromTable && e.placement_id ? u.default.alert("Remove photo", "Remove this photo from the vehicle\u2019s showcase? (It may still exist on other records.)", [{
          text: "Cancel",
          style: "cancel"
        }, {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              if (E(!0), await (0, C.removePlacementById)(e.placement_id), e.isHero) {
                const t = (V || []).filter(t => t.placement_id && t.placement_id !== e.placement_id).sort((e, t) => {
                  const o = e.created_at ? new Date(e.created_at).getTime() : 0;
                  return (t.created_at ? new Date(t.created_at).getTime() : 0) - o;
                })[0] || null;
                return await j.supabase.from("assets").update({
                  hero_placement_id: t?.placement_id || null
                }).eq("id", O.id), void oe(t?.placement_id || null);
              }
              await ie({
                useFallback: !0
              });
            } catch (e) {
              console.error("Delete vehicle showcase photo error", e), u.default.alert("Error", "Could not remove photo. Please try again.");
            } finally {
              E(!1);
            }
          }
        }]) : D(t => (t || []).filter(t => t.id !== e.id && t.url !== e.url)));
      };
    if (H) return (0, A.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, A.jsxs)(a.default, {
        style: R.centered,
        children: [(0, A.jsx)(h.default, {}), (0, A.jsx)(l.default, {
          style: {
            marginTop: w.spacing.sm
          },
          children: "Loading vehicle\u2026"
        })]
      })
    });
    if (L) return (0, A.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, A.jsx)(a.default, {
        style: R.centered,
        children: (0, A.jsxs)(l.default, {
          style: {
            color: "red",
            textAlign: "center"
          },
          children: ["Error loading vehicle: ", L]
        })
      })
    });
    if (!O) return (0, A.jsx)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: (0, A.jsx)(a.default, {
        style: R.centered,
        children: (0, A.jsx)(l.default, {
          style: {
            textAlign: "center"
          },
          children: "You don\u2019t have any vehicles set up yet."
        })
      })
    });
    const he = V && V.length > 0,
      ge = O.name || [O.year, O.make, O.model].filter(Boolean).join(" ") || "My vehicle";
    return (0, A.jsxs)(p.SafeAreaView, {
      style: x.layoutStyles.screen,
      children: [(0, A.jsxs)(s.default, {
        contentContainerStyle: R.scrollContent,
        showsVerticalScrollIndicator: !1,
        children: [(0, A.jsxs)(a.default, {
          style: R.headerRow,
          children: [(0, A.jsx)(d.default, {
            style: R.headerBackBtn,
            onPress: () => {
              e.canGoBack() ? e.goBack() : e.navigate("Garage");
            },
            children: (0, A.jsx)(f.Ionicons, {
              name: "chevron-back",
              size: 22,
              color: w.colors.textPrimary
            })
          }), (0, A.jsxs)(a.default, {
            style: {
              flex: 1
            },
            children: [(0, A.jsxs)(l.default, {
              style: R.appTitle,
              children: [ge, " Showcase"]
            }), (0, A.jsx)(l.default, {
              style: R.appSubtitle,
              children: "Perfect when a friend asks, \u201cSo tell me about the car?\u201d"
            })]
          }), (0, A.jsxs)(d.default, {
            style: R.addPhotoButton,
            onPress: async () => {
              if (!O?.id) return;
              if (!(await ce())) return;
              const e = y.MediaType?.Images || y.MediaTypeOptions?.Images || "images",
                t = await y.launchImageLibraryAsync({
                  mediaTypes: e,
                  quality: .6,
                  selectionLimit: 1
                });
              if (t.canceled) return;
              const o = t.assets && t.assets[0];
              if (o?.uri) try {
                E(!0), F(null);
                const {
                    data: e
                  } = await j.supabase.auth.getUser(),
                  t = e?.user?.id ?? null;
                if (!t) return void u.default.alert("Not signed in", "You need to be signed in to add photos.");
                const a = o.fileName || o.name || `vehicle-${O.id}-${Date.now()}.jpg`;
                await (0, T.uploadAttachmentFromUri)({
                  userId: t,
                  assetId: O.id,
                  kind: "photo",
                  fileUri: o.uri,
                  fileName: a,
                  mimeType: o.mimeType || "image/jpeg",
                  sizeBytes: o.fileSize || null,
                  placements: [{
                    target_type: "asset",
                    target_id: O.id,
                    role: "showcase",
                    is_showcase: !0
                  }],
                  source_context: {
                    origin: "vehicle_showcase",
                    asset_id: O.id
                  }
                }), await ie({
                  useFallback: !1
                });
              } catch (e) {
                console.error("Add vehicle showcase photo error", e), u.default.alert("Error", "Something went wrong adding this photo."), F("Could not save photo.");
              } finally {
                E(!1);
              }
            },
            activeOpacity: .85,
            children: [(0, A.jsx)(f.Ionicons, {
              name: "add-circle-outline",
              size: 16,
              style: R.addPhotoIcon
            }), (0, A.jsx)(l.default, {
              style: R.addPhotoText,
              children: "Add photo"
            })]
          })]
        }), (0, A.jsxs)(a.default, {
          style: R.vehicleLabelRow,
          children: [(0, A.jsx)(f.Ionicons, {
            name: "car-sport-outline",
            size: 16,
            color: w.colors.textSecondary
          }), (0, A.jsx)(l.default, {
            style: R.vehicleLabelText,
            numberOfLines: 1,
            children: ge
          }), O.location ? (0, A.jsxs)(l.default, {
            style: R.vehicleLabelMeta,
            numberOfLines: 1,
            children: [" \xb7 ", O.location]
          }) : null]
        }), (0, A.jsx)(a.default, {
          style: R.quickActionsRow,
          children: (0, A.jsxs)(s.default, {
            horizontal: !0,
            showsHorizontalScrollIndicator: !1,
            contentContainerStyle: R.quickActionsScroll,
            children: [(0, A.jsx)(z, {
              icon: "images-outline",
              label: "Showcase",
              isPrimary: !0,
              onPress: () => {}
            }), (0, A.jsx)(z, {
              icon: "book-outline",
              label: "Story",
              onPress: () => {
                O?.id && e.navigate("VehicleStory", {
                  vehicleId: O.id
                });
              }
            }), (0, A.jsx)(z, {
              icon: "grid-outline",
              label: "Systems",
              onPress: () => {
                O?.id && e.navigate("VehicleSystems", {
                  vehicleId: O.id,
                  vehicleName: O.name || "Vehicle"
                });
              }
            }), (0, A.jsx)(z, {
              icon: "hammer-outline",
              label: "Add to Timeline",
              onPress: () => {
                O?.id && e.navigate("AddTimelineRecord", {
                  source: "vehicle",
                  assetId: O.id,
                  vehicleId: O.id,
                  assetName: O.name
                });
              }
            }), (0, A.jsx)(z, {
              icon: "create-outline",
              label: "Edit vehicle",
              onPress: () => {
                O?.id && e.navigate("EditAsset", {
                  assetId: O.id
                });
              }
            })]
          })
        }), (0, A.jsx)(a.default, {
          style: R.blurbCard,
          children: (0, A.jsx)(l.default, {
            style: R.blurbText,
            children: "Use this screen as your \u201chumble brag\u201d \u2014 photos plus a full service history in Keepr make it easy to show off condition, upgrades, and how well it\u2019s been maintained."
          })
        }), (0, A.jsx)(k.default, {
          files: q,
          links: N,
          getFileUrl: async e => e.url ? e.url : e.bucket && e.storage_path ? await (0, C.getSignedUrl)({
            bucket: e.bucket,
            path: e.storage_path
          }) : null
        }), W && !he ? (0, A.jsxs)(a.default, {
          style: R.centered,
          children: [(0, A.jsx)(h.default, {}), (0, A.jsx)(l.default, {
            style: {
              marginTop: w.spacing.sm
            },
            children: "Loading photos\u2026"
          })]
        }) : he ? (0, A.jsx)(a.default, {
          style: R.galleryGrid,
          children: V.map(e => {
            if (!e.url) return null;
            e.aspect;
            return (0, A.jsxs)(a.default, {
              style: R.tile,
              children: [(0, A.jsx)(d.default, {
                style: {
                  flex: 1
                },
                activeOpacity: .9,
                onPress: () => se(e),
                children: (0, A.jsx)(t.default, {
                  source: {
                    uri: e.url
                  },
                  style: [R.tileImage],
                  resizeMode: "cover"
                })
              }), e.isHero && (0, A.jsxs)(a.default, {
                style: R.heroBadge,
                children: [(0, A.jsx)(f.Ionicons, {
                  name: "star",
                  size: 11,
                  style: R.heroBadgeIcon
                }), (0, A.jsx)(l.default, {
                  style: R.heroBadgeText,
                  children: "Hero photo"
                })]
              }), (0, A.jsxs)(a.default, {
                style: R.tileActionsRow,
                children: [(0, A.jsx)(d.default, {
                  style: R.tileActionButton,
                  onPress: () => de(e),
                  activeOpacity: .85,
                  children: (0, A.jsx)(l.default, {
                    style: R.tileActionText,
                    children: "Set as hero"
                  })
                }), (0, A.jsx)(d.default, {
                  style: R.tileActionButtonDanger,
                  onPress: () => ue(e),
                  activeOpacity: .85,
                  children: (0, A.jsx)(l.default, {
                    style: R.tileActionText,
                    children: "Remove"
                  })
                })]
              })]
            }, e.id || e.url);
          })
        }) : (0, A.jsxs)(a.default, {
          style: R.emptyCard,
          children: [(0, A.jsx)(f.Ionicons, {
            name: "images-outline",
            size: 28,
            color: w.colors.textMuted
          }), (0, A.jsx)(l.default, {
            style: R.emptyTitle,
            children: "No showcase photos yet"
          }), (0, A.jsx)(l.default, {
            style: R.emptyText,
            children: "Add a photo of this vehicle to create a curated showcase."
          })]
        }), M && (0, A.jsx)(a.default, {
          style: {
            paddingHorizontal: w.spacing.lg,
            marginTop: w.spacing.sm
          },
          children: (0, A.jsx)(l.default, {
            style: {
              color: "red",
              fontSize: 12
            },
            children: M
          })
        })]
      }), (0, A.jsx)(v.default, {
        visible: $,
        photos: le,
        initialIndex: K,
        onClose: () => Y(!1),
        onMakeHero: de
      })]
    });
  }
  const R = n.default.create({
    scrollContent: {
      paddingBottom: w.spacing.xl
    },
    centered: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: w.spacing.lg
    },
    headerRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: w.spacing.lg,
      paddingTop: w.spacing.lg,
      marginBottom: w.spacing.sm
    },
    headerBackBtn: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: w.colors.surfaceSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginRight: w.spacing.sm
    },
    appTitle: Object.assign({}, w.typography.title),
    appSubtitle: Object.assign({}, w.typography.subtitle, {
      marginTop: 2
    }),
    addPhotoButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: w.spacing.sm,
      paddingVertical: 6,
      borderRadius: w.radius.pill,
      backgroundColor: w.colors.surfaceSubtle,
      marginLeft: w.spacing.sm,
      borderWidth: 1,
      borderColor: w.colors.borderSubtle
    },
    addPhotoIcon: {
      marginRight: 4,
      color: w.colors.textSecondary
    },
    addPhotoText: {
      fontSize: 11,
      color: w.colors.textSecondary,
      fontWeight: "600"
    },
    vehicleLabelRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: w.spacing.lg,
      marginBottom: w.spacing.sm
    },
    vehicleLabelText: {
      fontSize: 14,
      fontWeight: "700",
      color: w.colors.textPrimary,
      marginLeft: w.spacing.xs
    },
    vehicleLabelMeta: {
      fontSize: 12,
      color: w.colors.textSecondary
    },
    quickActionsRow: {
      paddingHorizontal: w.spacing.lg,
      marginBottom: w.spacing.md
    },
    quickActionsScroll: {
      paddingVertical: 2
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: w.spacing.md,
      paddingVertical: w.spacing.xs + 1,
      borderRadius: w.radius.pill,
      backgroundColor: w.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: w.colors.borderSubtle,
      marginRight: w.spacing.xs
    },
    chipPrimary: {
      backgroundColor: w.colors.brandBlue,
      borderColor: w.colors.brandBlue
    },
    chipLabel: {
      fontSize: 11,
      color: w.colors.textSecondary,
      fontWeight: "600"
    },
    chipLabelPrimary: {
      color: "white"
    },
    blurbCard: {
      marginHorizontal: w.spacing.lg,
      marginBottom: w.spacing.md,
      padding: w.spacing.md,
      borderRadius: w.radius.lg,
      backgroundColor: w.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: w.colors.borderSubtle
    },
    blurbText: {
      fontSize: 12,
      color: w.colors.textSecondary,
      lineHeight: 18
    },
    proofCard: Object.assign({
      marginHorizontal: w.spacing.lg,
      marginBottom: w.spacing.md,
      padding: w.spacing.md,
      borderRadius: w.radius.lg,
      backgroundColor: w.colors.surface,
      borderWidth: 1,
      borderColor: w.colors.borderSubtle
    }, w.shadows.subtle),
    proofTitle: {
      fontSize: 14,
      fontWeight: "900",
      color: w.colors.textPrimary,
      marginBottom: w.spacing.sm
    },
    proofRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      borderTopWidth: 1,
      borderTopColor: w.colors.borderSubtle
    },
    proofText: {
      marginLeft: 10,
      flex: 1,
      fontSize: 13,
      fontWeight: "700",
      color: w.colors.textPrimary
    },
    galleryGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 14,
      paddingHorizontal: w.spacing.lg
    },
    masonryRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      justifyContent: "space-between",
      paddingHorizontal: w.spacing.lg
    },
    masonryColumn: {
      width: "48%"
    },
    tile: Object.assign({
      width: 260,
      height: 190,
      marginBottom: w.spacing.sm,
      borderRadius: w.radius.lg,
      overflow: "hidden",
      backgroundColor: w.colors.surfaceSubtle
    }, w.shadows.subtle, {
      position: "relative"
    }),
    tileImage: {
      width: "100%",
      height: "100%",
      backgroundColor: w.colors.surface
    },
    heroBadge: {
      position: "absolute",
      top: 6,
      left: 6,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#111827CC",
      borderRadius: w.radius.pill,
      paddingHorizontal: 6,
      paddingVertical: 3
    },
    heroBadgeIcon: {
      color: w.colors.brandWhite,
      marginRight: 3
    },
    heroBadgeText: {
      fontSize: 10,
      color: w.colors.brandWhite,
      fontWeight: "700"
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
    tileActionText: {
      fontSize: 11,
      fontWeight: "600",
      color: "white"
    },
    emptyCard: {
      marginHorizontal: w.spacing.lg,
      marginTop: w.spacing.md,
      padding: w.spacing.lg,
      borderRadius: w.radius.lg,
      borderWidth: 1,
      borderColor: w.colors.borderSubtle,
      backgroundColor: w.colors.surfaceSubtle,
      alignItems: "center"
    },
    emptyTitle: {
      marginTop: w.spacing.sm,
      fontSize: 14,
      fontWeight: "700",
      color: w.colors.textPrimary
    },
    emptyText: {
      marginTop: w.spacing.xs,
      fontSize: 12,
      color: w.colors.textSecondary,
      textAlign: "center",
      lineHeight: 18
    }
  });
}, 1577, [1478, 11, 79, 281, 86, 170, 272, 480, 810, 17, 405, 1150, 811, 1294, 481, 1398, 783, 1460, 407, 1578, 1543, 1432, 803, 958, 1544, 202]);
