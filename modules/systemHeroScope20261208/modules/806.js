__d(function (g, r, i, a, m, _e, _d) {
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
      return H;
    }
  });
  var t = r(_d[0]),
    n = e(r(_d[1])),
    o = e(r(_d[2]));
  r(_d[3]);
  var l = e(r(_d[4])),
    s = e(r(_d[5])),
    d = e(r(_d[6])),
    c = e(r(_d[7])),
    u = e(r(_d[8])),
    f = e(r(_d[9])),
    h = e(r(_d[10])),
    p = e(r(_d[11])),
    b = r(_d[12]),
    x = r(_d[13]),
    y = r(_d[14]),
    j = r(_d[15]),
    w = (r(_d[16]), e(r(_d[17]))),
    v = r(_d[18]),
    S = r(_d[19]);
  const C = !0,
    k = !1;
  function I(e) {
    const t = String(e || "").split("?")[0].split("#")[0].split(".");
    return t.length <= 1 ? "" : (t.pop() || "").toLowerCase();
  }
  function R(e) {
    return e ? ["jpg", "jpeg", "png", "gif", "heic", "webp"].includes(e) ? "image-outline" : ["pdf"].includes(e) || ["doc", "docx"].includes(e) ? "document-text-outline" : ["xls", "xlsx", "csv"].includes(e) ? "grid-outline" : ["ppt", "pptx", "key"].includes(e) ? "easel-outline" : "document-outline" : "document-text-outline";
  }
  function _(e) {
    return e ? ["jpg", "jpeg", "png", "gif", "heic", "webp"].includes(e) ? "purple" : ["pdf"].includes(e) ? "red" : ["doc", "docx"].includes(e) ? "blue" : ["xls", "xlsx", "csv"].includes(e) ? "green" : ["ppt", "pptx", "key"].includes(e) ? "orange" : "muted" : "muted";
  }
  function T(e, t) {
    const n = String(t || "").toLowerCase();
    return ["jpg", "jpeg", "png", "gif", "heic", "webp"].includes(e) || n.startsWith("image/");
  }
  function z(e, t) {
    const n = String(t || "").toLowerCase();
    return "pdf" === e || "application/pdf" === n;
  }
  function P(e) {
    if (!e) return "";
    const t = e.split("?")[0].split("#")[0].split(".");
    t.pop();
    return t.join(".").replace(/[_-]?\d{8,}/g, " ").replace(/[_-]+/g, " ").trim();
  }
  function W(e) {
    if (!e) return "\u2014";
    try {
      const t = new Date(e);
      return t.toLocaleString?.() || e;
    } catch {
      return e;
    }
  }
  function L(e) {
    if (!e && 0 !== e) return "\u2014";
    const t = Number(e);
    if (Number.isNaN(t)) return "\u2014";
    if (t < 1024) return `${t} B`;
    const n = t / 1024;
    if (n < 1024) return `${n.toFixed(1)} KB`;
    const o = n / 1024;
    if (o < 1024) return `${o.toFixed(1)} MB`;
    return `${(o / 1024).toFixed(2)} GB`;
  }
  async function B(e) {
    const t = String(e || "").trim();
    if (t) try {
      if ("undefined" != typeof window) return void window.open(t, "_blank", "noopener,noreferrer");
      if (!(await h.default.canOpenURL(t))) return void p.default.alert("Can't open link", t);
      await h.default.openURL(t);
    } catch (e) {
      console.log("AttachmentViewerModal: openURL error", e), p.default.alert("Couldn't open", "Please try again.");
    }
  }
  function H({
    visible: e,
    initialDetailsOpen: s = C,
    attachment: h,
    collection: p = [],
    index: H = 0,
    onIndexChange: D,
    onClose: M,
    onDelete: F,
    deleteNeedsConfirmation: N = !0,
    onEditContext: E,
    onToggleShowcase: U,
    showcaseBusy: V = !1,
    assetName: G,
    assetId: $,
    systemId: K,
    systemName: q,
    recordId: X,
    onSendToKI: J,
    onIntelligence: Q,
    onMakeHero: keeprMakeHero,
    heroLabel: keeprHeroLabel = "Make asset hero",
    isCurrentHero: keeprCurrentHero = false,
    heroBusy: keeprHeroBusy = false
  }) {
    const compactViewer = r(_d[20]).default().width < 768;
    const [Y, Z] = (0, t.useState)(s && !compactViewer),
      [ee, te] = (0, t.useState)(null),
      ne = h?.fileName || h?.file_name || h?.name || h?.storage?.path?.split("/")?.slice(-1)[0] || h?.storage_path?.split("/")?.slice(-1)[0] || "Attachment",
      oe = I(ne),
      re = R(oe),
      ie = _(oe),
      le = h?.title || h?.meta?.title || h?.metadata?.title || h?.extra_metadata?.title || P(ne) || ne,
      ae = h?.notes || h?.meta?.notes || h?.metadata?.notes || h?.extra_metadata?.notes || "",
      se = h?.contentType || h?.mimeType || h?.mime_type || ("link" === h?.kind ? "Link" : "Unknown"),
      de = h?.bucket || h?.storage?.bucket || h?.storage_bucket || h?.storageBucket || null,
      ce = h?.storage_path || h?.storagePath || h?.path || h?.storage?.path || h?.storage?.storage_path || null,
      ue = Boolean(de && ce),
      fe = h?.urls?.signed || h?.signedUrl || h?.signed_url || null || (ue ? null : h?.urls?.public || h?.publicUrl || h?.public_url || h?.downloadUrl || h?.download_url || h?.url || null),
      ge = de || "asset-files",
      he = ce || null,
      me = ee || fe,
      pe = [ne, h?.file_name, h?.title, h?.url].filter(Boolean).join(" "),
      be = h?.known?.uploadedAt || h?.created_at || h?.uploaded_at || null,
      xe = h?.known?.sizeBytes || h?.size || h?.metadata?.size || null,
      ye = T(oe || I(pe), se),
      je = z(oe || I(pe), se),
      we = "link" === h?.kind || "Link" === se,
      ve = !(!h?.is_showcase && !h?.isShowcase),
      Se = h?.ai_metadata?.link_cover,
      Ce = h?.ai_metadata && "object" == typeof h.ai_metadata ? h.ai_metadata : {},
      ke = (0, v.attachmentRelationshipSummary)(h, {
        systemId: K,
        systemName: q
      }),
      Ie = Se?.source_name || Se?.source_domain || (we ? se : ""),
      Re = Ce.summary || Ce.extracted_summary || Ce.description || Se?.display_description || "",
      Te = (0, t.useMemo)(() => ({
        label: (oe || (we ? "LINK" : "FILE")).toUpperCase(),
        tone: ie
      }), [oe, ie, we]),
      ze = Array.isArray(p) && p.length > 1,
      Pe = Math.max(0, Math.min(H || 0, (p?.length || 1) - 1));
    (0, t.useEffect)(() => {
      if (e) Z(s && !compactViewer);
    }, [e, h?.id, h?.attachment_id, s, compactViewer]), (0, t.useEffect)(() => {
      let t = !1;
      return async function () {
        if (te(null), e && h) if (fe) te(fe);else if (ge && he) try {
          const e = await (0, j.getSignedUrl)({
            bucket: ge,
            path: he,
            expiresIn: 3600
          });
          t || te(e || null);
        } catch (e) {
          if (ye) try {
            const e = await (0, j.getSignedUrl)({
              bucket: ge,
              path: he,
              expiresIn: 3600
            });
            return void (t || te(e || null));
          } catch {}
          console.warn("AttachmentViewerModal signed URL unavailable:", e?.message || e);
        }
      }(), () => {
        t = !0;
      };
    }, [h?.id, h?.attachment_id, ge, ye, fe, he, e]);
    const We = () => {
        if (!ze) return;
        const e = Pe - 1 < 0 ? p.length - 1 : Pe - 1;
        D?.(e);
      },
      Le = () => {
        if (!ze) return;
        const e = Pe + 1 >= p.length ? 0 : Pe + 1;
        D?.(e);
      };
    (0, t.useEffect)(() => {
      if (!e || "undefined" == typeof window) return;
      const t = e => {
        "ArrowLeft" === e.key && (e.preventDefault(), We()), "ArrowRight" === e.key && (e.preventDefault(), Le()), "Escape" === e.key && (e.preventDefault(), M?.());
      };
      return window.addEventListener("keydown", t), () => window.removeEventListener("keydown", t);
    }, [e, ze, Pe, p?.length, M]);
    (0, t.useMemo)(() => o.default.create({
      onMoveShouldSetPanResponder: (e, t) => Math.abs(t.dx) > 28 && Math.abs(t.dx) > 1.4 * Math.abs(t.dy) || Math.abs(t.dy) > 32 && Math.abs(t.dy) > 1.3 * Math.abs(t.dx),
      onPanResponderRelease: (e, t) => {
        if (Math.abs(t.dx) > Math.abs(t.dy)) {
          if (Math.abs(t.dx) < 48) return;
          t.dx > 0 ? We() : Le();
        } else t.dy < -48 && Z(!0), t.dy > 48 && Z(!1);
      }
    }), [ze, Pe, p?.length]);
    const Be = () => {
        me && B(me);
      },
      He = ({
        label: e,
        value: t,
        multiline: n = !1
      }) => (0, S.jsxs)(u.default, {
        style: A.profileRow,
        children: [(0, S.jsx)(d.default, {
          style: A.label,
          children: e
        }), (0, S.jsx)(d.default, {
          style: A.value,
          numberOfLines: n ? 5 : 2,
          children: t || "\u2014"
        })]
      }),
      Oe = (0, S.jsxs)(u.default, {
        testID: "attachment-viewer-details",
        style: [A.profilePanel, k],
        children: [null, (0, S.jsxs)(l.default, {
          style: {
            flex: 1
          },
          contentContainerStyle: A.profileContent,
          showsVerticalScrollIndicator: !1,
          children: [(0, S.jsxs)(u.default, {
            style: A.profileHeader,
            children: [(0, S.jsx)(u.default, {
              style: A.headerIcon,
              children: (0, S.jsx)(b.Ionicons, {
                name: we ? "link-outline" : re,
                size: 18,
                color: x.colors.primary
              })
            }), (0, S.jsxs)(u.default, {
              style: {
                flex: 1,
                minWidth: 0
              },
              children: [(0, S.jsx)(d.default, {
                style: A.profileEyebrow,
                children: "Attachment Profile"
              }), (0, S.jsx)(d.default, {
                style: A.profileTitle,
                numberOfLines: 2,
                children: le || "Attachment"
              })]
            })]
          }), (0, S.jsx)(d.default, {
            style: A.section,
            children: "Identity"
          }), (0, S.jsx)(He, {
            label: "Type",
            value: Ie ? `${se} \xb7 ${Ie}` : se
          }), (0, S.jsx)(He, {
            label: "Original file",
            value: we ? me : ne
          }), (0, S.jsx)(He, {
            label: "Added",
            value: W(be)
          }), (0, S.jsx)(He, {
            label: "Size",
            value: L(xe)
          }), (0, S.jsx)(d.default, {
            style: [A.section, A.sectionSpaced],
            children: "Ownership Context"
          }), (0, S.jsx)(He, {
            label: "Asset",
            value: G || h?.asset_name || "This asset"
          }), (0, S.jsx)(He, {
            label: "Systems",
            value: ke.systems
          }), (0, S.jsx)(He, {
            label: "Service records",
            value: ke.records
          }), (0, S.jsx)(He, {
            label: "Role",
            value: h?.role || "Other"
          }), (0, S.jsx)(He, {
            label: "Showcase",
            value: ve ? "Shown in Showcase" : "Not showcased"
          }), (0, S.jsx)(He, {
            label: "Visibility",
            value: h?.visibility || Ce.visibility || "Private"
          }), (0, S.jsx)(d.default, {
            style: [A.section, A.sectionSpaced],
            children: "What We Know"
          }), (0, S.jsx)(He, {
            label: "Notes",
            value: ae || "No notes yet",
            multiline: !0
          }), (0, S.jsx)(He, {
            label: "Summary",
            value: Re || "No summary yet",
            multiline: !0
          }), we ? (0, S.jsx)(He, {
            label: "Canonical link",
            value: Se?.canonical_url || me,
            multiline: !0
          }) : null, Ce.document_type ? (0, S.jsx)(He, {
            label: "Document type",
            value: Ce.document_type
          }) : null, Ce.source_context ? (0, S.jsx)(He, {
            label: "Source context",
            value: Ce.source_context,
            multiline: !0
          }) : null, (0, S.jsxs)(u.default, {
            style: A.footerActions,
            children: [(0, S.jsxs)(c.default, {
              style: [A.btn, A.primary],
              onPress: Be,
              disabled: !me,
              children: [(0, S.jsx)(b.Ionicons, {
                name: "open-outline",
                size: 18,
                color: x.colors.surface
              }), (0, S.jsx)(d.default, {
                style: A.btnTextPrimary,
                children: "Open"
              })]
            }), E ? (0, S.jsxs)(c.default, {
              style: [A.btn, A.secondary],
              onPress: E,
              children: [(0, S.jsx)(b.Ionicons, {
                name: "document-text-outline",
                size: 18,
                color: x.colors.textPrimary
              }), (0, S.jsx)(d.default, {
                style: A.btnTextSecondary,
                children: "Edit Context"
              })]
            }) : null, U ? (0, S.jsxs)(c.default, {
              style: [A.btn, A.secondary, V && {
                opacity: .6
              }],
              onPress: U,
              disabled: V,
              children: [(0, S.jsx)(b.Ionicons, {
                name: ve ? "star" : "star-outline",
                size: 18,
                color: x.colors.textPrimary
              }), (0, S.jsx)(d.default, {
                style: A.btnTextSecondary,
                children: ve ? "Showcased" : "Showcase"
              })]
            }) : null, F ? (0, S.jsxs)(c.default, {
              style: [A.btn, A.danger],
              onPress: () => {
                F && (N ? (0, y.confirmAction)("Remove evidence?", "This will remove this attachment from the story.", "Remove", F) : F());
              },
              children: [(0, S.jsx)(b.Ionicons, {
                name: "trash-outline",
                size: 18,
                color: x.colors.danger
              }), (0, S.jsx)(d.default, {
                style: A.btnTextDanger,
                children: "Remove"
              })]
            }) : null]
          })]
        })]
      }),
      De = (0, S.jsxs)(S.Fragment, {
        children: [(0, S.jsxs)(u.default, {
          testID: "attachment-viewer-header",
          style: A.headerRow,
          children: [(0, S.jsxs)(u.default, {
            style: {
              flex: 1
            },
            children: [(0, S.jsx)(d.default, {
              testID: "attachment-viewer-title",
              style: A.title,
              numberOfLines: 2,
              children: le
            }), ze ? (0, S.jsxs)(d.default, {
              style: A.counter,
              children: [Pe + 1, " of ", p.length]
            }) : null]
          }), (0, S.jsxs)(u.default, {
            style: A.headerActions,
            children: [ye && typeof keeprMakeHero === "function" && (0, S.jsxs)(c.default, {
              testID: "attachment-viewer-make-hero",
              accessibilityRole: "button",
              accessibilityLabel: keeprCurrentHero ? "Current hero" : keeprHeroLabel,
              disabled: keeprCurrentHero || keeprHeroBusy || V,
              onPress: keeprMakeHero,
              style: [A.infoButton, {
                minWidth: 44,
                minHeight: 44,
                opacity: keeprCurrentHero || keeprHeroBusy || V ? 0.5 : 1
              }],
              children: [(0, S.jsx)(b.Ionicons, {
                name: keeprCurrentHero ? "star" : "star-outline",
                size: 20,
                color: x.colors.primary
              }), (0, S.jsx)(d.default, {
                style: A.infoButtonText,
                children: keeprHeroBusy ? "Saving…" : keeprCurrentHero ? "Current hero" : keeprHeroLabel
              })]
            }), (0, S.jsxs)(c.default, {
              accessibilityLabel: Y ? "Hide attachment details" : "Show attachment details",
              accessibilityRole: "button",
              onPress: () => Z(e => !e),
              style: A.infoButton,
              children: [(0, S.jsx)(b.Ionicons, {
                name: "information-circle-outline",
                size: 21,
                color: x.colors.primary
              }), (0, S.jsx)(d.default, {
                style: A.infoButtonText,
                children: Y ? "Hide details" : "Details"
              })]
            }), null, (0, S.jsx)(c.default, {
              onPress: M,
              children: (0, S.jsx)(b.Ionicons, {
                name: "close-outline",
                size: 26,
                color: x.colors.textSecondary
              })
            })]
          })]
        }), (0, S.jsxs)(u.default, {
          testID: "attachment-viewer-body",
          style: A.body,
          children: [(0, S.jsxs)(u.default, Object.assign({
            testID: "attachment-viewer-preview",
            style: [A.preview, we && A.linkPreview, Y && !compactViewer && A.previewWithProfile]
          }, {}, {
            children: [ze ? (0, S.jsxs)(S.Fragment, {
              children: [(0, S.jsx)(c.default, {
                accessibilityLabel: "Previous attachment",
                accessibilityRole: "button",
                testID: "attachment-viewer-previous",
                style: [A.navBtn, A.navLeft],
                onPress: We,
                children: (0, S.jsx)(b.Ionicons, {
                  name: "chevron-back-outline",
                  size: 22,
                  color: x.colors.textPrimary
                })
              }), (0, S.jsx)(c.default, {
                accessibilityLabel: "Next attachment",
                accessibilityRole: "button",
                testID: "attachment-viewer-next",
                style: [A.navBtn, A.navRight],
                onPress: Le,
                children: (0, S.jsx)(b.Ionicons, {
                  name: "chevron-forward-outline",
                  size: 22,
                  color: x.colors.textPrimary
                })
              })]
            }) : null, ye && me ? (0, S.jsx)(u.default, {
              style: A.imageStage,
              children: (0, S.jsx)(f.default, {
                source: {
                  uri: me
                },
                style: A.image,
                resizeMode: "contain"
              })
            }) : me?.startsWith('data:text/plain;base64,') ? (0, S.jsx)(l.default, {
              style: {
                padding: 20,
                maxHeight: 500,
                backgroundColor: "#fff"
              },
              children: (0, S.jsx)(d.default, {
                selectable: !0,
                style: {
                  fontSize: 16,
                  lineHeight: 25,
                  color: "#17243b"
                },
                children: new TextDecoder().decode(Uint8Array.from(atob(me.split(',')[1]), e => e.charCodeAt(0)))
              })
            }) : je && me ? (0, S.jsx)("iframe", {
              title: "Preview",
              src: me,
              style: A.pdfFrame
            }) : we && me ? (0, S.jsx)(u.default, {
              style: A.linkStage,
              children: (0, S.jsx)(w.default, {
                attachment: h,
                onPress: Be,
                onOpen: Be
              })
            }) : (0, S.jsxs)(u.default, {
              style: A.evidenceCard,
              children: [(0, S.jsxs)(u.default, {
                style: A.evidenceTop,
                children: [(0, S.jsx)(O, {
                  label: Te.label,
                  tone: Te.tone
                }), (0, S.jsx)(d.default, {
                  style: A.evidenceTitle,
                  numberOfLines: 2,
                  children: le || "Evidence"
                })]
              }), (0, S.jsx)(d.default, {
                style: A.evidenceSub,
                numberOfLines: 2,
                children: se
              }), (0, S.jsxs)(u.default, {
                style: A.evidenceHintRow,
                children: [(0, S.jsx)(b.Ionicons, {
                  name: "information-circle-outline",
                  size: 16,
                  color: x.colors.textSecondary
                }), (0, S.jsx)(d.default, {
                  style: A.evidenceHint,
                  children: "Preview not available here \u2014 use Open below."
                })]
              }), me ? (0, S.jsxs)(c.default, {
                onPress: () => B(me),
                style: [A.btn, A.primary, k, {
                  marginTop: 12
                }],
                accessibilityRole: "button",
                accessibilityLabel: "Open original",
                children: [(0, S.jsx)(b.Ionicons, {
                  name: "open-outline",
                  size: 18,
                  color: "#fff"
                }), (0, S.jsx)(d.default, {
                  style: A.btnTextPrimary,
                  children: "Open"
                })]
              }) : null]
            })]
          })), Y ? Oe : null]
        }), null, null]
      });
    return (0, S.jsx)(n.default, {
      visible: e,
      transparent: !0,
      animationType: "fade",
      onRequestClose: M,
      children: (0, S.jsx)(u.default, {
        style: A.backdrop,
        children: (0, S.jsx)(u.default, {
          testID: "attachment-viewer",
          style: A.card,
          children: De
        })
      })
    });
  }
  function O({
    label: e,
    tone: t
  }) {
    const n = "red" === t ? "badgeRed" : "blue" === t ? "badgeBlue" : "green" === t ? "badgeGreen" : "orange" === t ? "badgeOrange" : "badgeMuted";
    return (0, S.jsx)(u.default, {
      style: [A.badge, A[n]],
      children: (0, S.jsx)(d.default, {
        style: A.badgeText,
        children: e
      })
    });
  }
  const D = x.shadows?.sm || {
      shadowColor: "#000",
      shadowOpacity: .08,
      shadowRadius: 14,
      shadowOffset: {
        width: 0,
        height: 4
      },
      elevation: 4
    },
    A = s.default.create({
      backdrop: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.35)",
        padding: x.spacing.lg,
        justifyContent: "center",
        alignItems: "center"
      },
      card: Object.assign({
        backgroundColor: x.colors.surface,
        borderRadius: x.radius.xl,
        padding: x.spacing.md,
        width: "100%",
        borderWidth: 1,
        borderColor: x.colors.borderSubtle
      }, D, {
        maxWidth: 1480,
        height: "88%",
        maxHeight: 900
      }),
      cardScroll: {
        flexGrow: 0
      },
      cardScrollContent: {
        paddingBottom: x.spacing.md
      },
      headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: x.spacing.md
      },
      headerLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        marginRight: x.spacing.md
      },
      headerActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: x.spacing.sm
      },
      infoButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 7,
        borderRadius: 999,
        backgroundColor: "#EFF6FF",
        borderWidth: 1,
        borderColor: "#DBEAFE"
      },
      infoButtonText: {
        marginLeft: 4,
        color: x.colors.primary,
        fontSize: 12,
        fontWeight: "900"
      },
      headerIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: x.colors.surfaceSubtle,
        alignItems: "center",
        justifyContent: "center",
        marginRight: x.spacing.sm
      },
      title: {
        fontSize: 16,
        fontWeight: "900",
        color: x.colors.textPrimary
      },
      metaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 2,
        flexWrap: "wrap"
      },
      metaFileName: {
        marginLeft: x.spacing.sm,
        fontSize: 12,
        color: x.colors.textSecondary,
        maxWidth: 520
      },
      counter: {
        marginLeft: x.spacing.sm,
        fontSize: 12,
        fontWeight: "800",
        color: x.colors.textSecondary
      },
      body: {
        flexDirection: "row",
        gap: x.spacing.md,
        flex: 1,
        minHeight: 0,
        width: "100%",
        overflow: "hidden",
        position: "relative"
      },
      preview: {
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        height: void 0,
        minHeight: 0,
        minWidth: 0,
        backgroundColor: "#000",
        borderRadius: x.radius.lg,
        overflow: "hidden"
      },
      previewWithProfile: {
        marginRight: 396
      },
      linkPreview: {
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        height: void 0,
        minHeight: 260,
        minWidth: 0,
        backgroundColor: x.colors.bg || "#F8FAFC"
      },
      linkStage: {
        flex: 1,
        width: "100%",
        height: "100%",
        backgroundColor: x.colors.bg || "#F8FAFC",
        justifyContent: "center",
        padding: x.spacing.xl
      },
      image: {
        width: "100%",
        height: "100%",
        alignSelf: "center"
      },
      imageStage: {
        flex: 1,
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000"
      },
      pdfNativeFrame: {
        flex: 1,
        width: "100%",
        backgroundColor: "#fff"
      },
      navBtn: {
        position: "absolute",
        top: "50%",
        marginTop: -20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(0,0,0,0.4)",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 5
      },
      navLeft: {
        left: 12
      },
      navRight: {
        right: 12
      },
      pdfFrame: {
        width: "100%",
        height: "100%",
        border: "none",
        borderRadius: x.radius.md
      },
      evidenceCard: {
        width: "100%",
        height: "100%",
        borderRadius: x.radius.md,
        backgroundColor: x.colors.surface,
        borderWidth: 1,
        borderColor: x.colors.borderSubtle,
        padding: x.spacing.lg,
        justifyContent: "center"
      },
      evidenceTop: {
        flexDirection: "row",
        alignItems: "center",
        gap: x.spacing.sm,
        marginBottom: x.spacing.sm
      },
      evidenceTitle: {
        flex: 1,
        fontSize: 18,
        fontWeight: "900",
        color: x.colors.textPrimary
      },
      evidenceSub: {
        fontSize: 13,
        color: x.colors.textSecondary,
        marginTop: 2
      },
      linkText: {
        textDecorationLine: "underline",
        fontWeight: "600"
      },
      evidenceHintRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginTop: x.spacing.md
      },
      evidenceHint: {
        flex: 1,
        fontSize: 13,
        color: x.colors.textSecondary
      },
      profilePanel: Object.assign({
        flex: 0,
        flexShrink: 0,
        width: 360,
        maxWidth: 380
      }, {
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 30
      }, {
        minHeight: 0,
        borderRadius: x.radius.lg,
        borderWidth: 1,
        borderColor: x.colors.borderSubtle,
        backgroundColor: x.colors.surface,
        overflow: "hidden"
      }),
      profileSheet: Object.assign({
        position: "absolute",
        left: x.spacing.md,
        right: x.spacing.md,
        bottom: x.spacing.md,
        maxHeight: "76%",
        minHeight: 260,
        zIndex: 20
      }, D),
      sheetHandleRow: {
        minHeight: 38,
        alignItems: "center",
        justifyContent: "center",
        borderBottomWidth: 1,
        borderBottomColor: x.colors.borderSubtle
      },
      sheetHandle: {
        width: 42,
        height: 5,
        borderRadius: 999,
        backgroundColor: x.colors.border
      },
      sheetClose: {
        position: "absolute",
        right: 10,
        top: 8
      },
      profileContent: {
        padding: x.spacing.md,
        paddingBottom: x.spacing.lg
      },
      profileHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: x.spacing.sm,
        marginBottom: x.spacing.md
      },
      profileEyebrow: {
        color: x.colors.primary,
        fontSize: 11,
        fontWeight: "900",
        textTransform: "uppercase"
      },
      profileTitle: {
        color: x.colors.textPrimary,
        fontSize: 17,
        lineHeight: 21,
        fontWeight: "900",
        marginTop: 2
      },
      profileRow: {
        marginBottom: x.spacing.sm
      },
      sectionSpaced: {
        marginTop: x.spacing.md
      },
      infoHint: Object.assign({
        position: "absolute",
        left: "50%",
        bottom: x.spacing.lg,
        transform: [{
          translateX: -46
        }],
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        paddingVertical: 9,
        borderRadius: 999,
        backgroundColor: x.colors.surface,
        borderWidth: 1,
        borderColor: x.colors.borderSubtle
      }, D),
      infoHintText: {
        marginLeft: 6,
        color: x.colors.primary,
        fontWeight: "900",
        fontSize: 13
      },
      section: {
        fontSize: 14,
        fontWeight: "900",
        color: x.colors.textPrimary,
        marginBottom: x.spacing.sm
      },
      label: {
        fontSize: 12,
        fontWeight: "800",
        color: x.colors.textSecondary,
        marginTop: x.spacing.xs
      },
      value: {
        fontSize: 13,
        color: x.colors.textPrimary,
        marginTop: 2
      },
      footerActions: {
        flexDirection: "row",
        alignItems: "center",
        flexWrap: "wrap",
        marginTop: x.spacing.md,
        gap: x.spacing.sm
      },
      btn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: x.radius.lg
      },
      primary: {
        backgroundColor: x.colors.brandBlue || x.colors.primary
      },
      secondary: {
        backgroundColor: x.colors.surfaceSubtle,
        borderWidth: 1,
        borderColor: x.colors.borderSubtle
      },
      danger: {
        backgroundColor: x.colors.surfaceSubtle,
        borderWidth: 1,
        borderColor: x.colors.dangerSoft || "#ffd6d6"
      },
      btnTextPrimary: {
        marginLeft: 8,
        fontWeight: "800",
        color: x.colors.surface
      },
      btnTextSecondary: {
        marginLeft: 8,
        fontWeight: "800",
        color: x.colors.text
      },
      btnTextDanger: {
        marginLeft: 8,
        fontWeight: "800",
        color: x.colors.danger
      },
      badge: {
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 3
      },
      badgeText: {
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: .6
      },
      badgeRed: {
        backgroundColor: "#fee2e2"
      },
      badgeBlue: {
        backgroundColor: "#dbeafe"
      },
      badgeGreen: {
        backgroundColor: "#dcfce7"
      },
      badgeOrange: {
        backgroundColor: "#ffedd5"
      },
      badgeMuted: {
        backgroundColor: x.colors.surfaceSubtle
      }
    });
}, 806, [11, 761, 807, 17, 170, 86, 281, 480, 79, 272, 801, 810, 811, 783, 899, 803, 900, 932, 934, 202, 406]);
