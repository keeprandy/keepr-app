__d(function (e, t, a, s, l, o, r) {
  "use strict";

  function n(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  function i(e) {
    if (e && e.__esModule) return e;
    var t = {};
    return e && Object.keys(e).forEach(function (a) {
      var s = Object.getOwnPropertyDescriptor(e, a);
      Object.defineProperty(t, a, s.get ? s : {
        enumerable: !0,
        get: function () {
          return e[a];
        }
      });
    }), t.default = e, t;
  }
  Object.defineProperty(o, '__esModule', {
    value: !0
  }), Object.defineProperty(o, "default", {
    enumerable: !0,
    get: function () {
      return ue;
    }
  });
  var c = n(t(r[0])),
    d = t(r[1]),
    u = (i(t(r[2])), i(t(r[3])), t(r[4])),
    m = t(r[5]),
    h = n(t(r[6])),
    f = n(t(r[7])),
    p = n(t(r[8])),
    y = n(t(r[9])),
    g = n(t(r[10])),
    x = n(t(r[11])),
    b = n(t(r[12]));
  t(r[13]);
  var j = n(t(r[14])),
    _ = n(t(r[15])),
    w = n(t(r[16])),
    S = n(t(r[17])),
    C = n(t(r[18])),
    v = n(t(r[19])),
    T = n(t(r[20])),
    k = n(t(r[21])),
    I = t(r[22]),
    R = t(r[23]),
    P = t(r[24]),
    A = t(r[25]),
    L = t(r[26]);
  t(r[27]), t(r[28]), t(r[29]), t(r[30]);
  var z = t(r[31]),
    B = t(r[32]),
    O = t(r[33]),
    D = n(t(r[34])),
    H = t(r[35]),
    M = n(t(r[36])),
    W = t(r[37]);
  A.spacing;
  const E = !0,
    F = "asset-files",
    V = {
      boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
    };
  function N(e) {
    return e?.asset_placement_id || e?.placement_id || e?.attachment_id || e?.resource_id || e?.id || e?.url || "";
  }
  async function U(e, t) {
    const {
      error: a
    } = await R.supabase.from("attachments").update(t).eq("id", e);
    if (a) throw a;
  }
  async function q({
    attachment_id: e,
    target_type: t,
    target_id: a,
    role: s,
    label: l,
    sort_order: o,
    is_showcase: r
  }) {
    const n = {
        attachment_id: e,
        target_type: t,
        target_id: a,
        role: s ?? null,
        label: l ?? null,
        sort_order: o ?? null,
        is_showcase: !!r
      },
      {
        error: i
      } = await R.supabase.from("attachment_placements").insert(n);
    if (!i) return {
      existed: !1
    };
    const c = String(i.message || "");
    if ("23505" === i.code || c.toLowerCase().includes("duplicate key")) return {
      existed: !0
    };
    throw i;
  }
  async function $(e) {
    const {
      error: t
    } = await R.supabase.from("attachment_placements").delete().eq("id", e);
    if (t) throw t;
  }
  async function K(e, t) {
    const {
      error: a
    } = await R.supabase.from("attachment_placements").update(t).eq("id", e);
    if (a) throw a;
  }
  async function G({
    attachment_id: e,
    target_type: t,
    target_id: a,
    is_showcase: s
  }) {
    const {
      error: l
    } = await R.supabase.from("attachment_placements").update({
      is_showcase: s
    }).eq("attachment_id", e).eq("target_type", t).eq("target_id", a);
    if (l) throw l;
  }
  function Q(e) {
    return "string" == typeof e ? e : "";
  }
  function J(e) {
    const t = Q(e).trim();
    return t ? /^https?:\/\//i.test(t) ? t : `https://${t}` : "";
  }
  function X(e) {
    try {
      const t = new URL(e);
      return t.hostname.replace(/^www\./, "") || e;
    } catch {
      return e;
    }
  }
  function Y(e) {
    const t = Q(e);
    return t ? t.length <= 8 ? t : `${t.slice(0, 4)}\u2026${t.slice(-4)}` : "";
  }
  function Z(e = "") {
    const t = (e || "").split("?")[0].split("#")[0].split(".");
    return t.length <= 1 ? "" : (t.pop() || "").toLowerCase();
  }
  function ee(e = "") {
    return /^image\//i.test(e || "");
  }
  function te(e, t) {
    const a = e?.source_context && "object" == typeof e.source_context ? e.source_context : {};
    if (e?.is_inherited_model_media || e?.is_inherited_model_attachment || "model_template" === a.provenance) return "oem";
    const s = Q(a.contributor_role || a.contributed_by_org_role || a.relationship_role).toLowerCase(),
      l = Q(a.contribution_context).toLowerCase(),
      o = Q(t).toLowerCase();
    return ["oem", "manufacturer"].includes(s) ? "oem" : ["owner", "current_owner", "pending_owner"].includes(s) ? "owner" : ["dealer", "selling_dealer", "assigned_dealer", "servicing_dealer"].includes(s) ? "dealer" : l.includes("owner") ? "owner" : l.includes("dealer") ? "dealer" : l.includes("oem") || l.includes("template") ? "oem" : ["dealer", "selling_dealer", "assigned_dealer", "servicing_dealer"].includes(o) ? "dealer" : ["owner", "current_owner", "pending_owner"].includes(o) ? "owner" : ["oem", "manufacturer"].includes(o) ? "oem" : "dealer";
  }
  function ae(e = "") {
    return "application/pdf" === (e || "").toLowerCase();
  }
  function se(e) {
    if (!e) return "\u2014";
    try {
      const t = new Date(e);
      return Number.isNaN(t.getTime()) ? "\u2014" : t.toLocaleString();
    } catch {
      return "\u2014";
    }
  }
  function le(e, t) {
    if (!e) return null;
    if (e.asset_placement_id) return e.asset_placement_id;
    if (e.placement_id && ("asset" === e.target_type || !e.target_type)) return e.placement_id;
    const a = Array.isArray(e.placements) ? e.placements : [];
    return a.find(e => "asset" === e?.target_type && (!t || e?.target_id === t))?.id || null;
  }
  function oe({
    text: e
  }) {
    const t = Q(e).toUpperCase() || "FILE";
    return (0, W.jsx)(k.default, {
      style: me.badge,
      children: (0, W.jsx)(S.default, {
        style: me.badgeText,
        children: t.length > 5 ? t.slice(0, 5) : t
      })
    });
  }
  async function re(e) {
    return "undefined" == typeof window || window.confirm(e);
  }
  function ne({
    visible: e,
    onClose: t,
    onCreate: a
  }) {
    const [s, l] = (0, u.useState)(""),
      [o, r] = (0, u.useState)(""),
      [n, i] = (0, u.useState)(""),
      [c, m] = (0, u.useState)(!1);
    (0, u.useEffect)(() => {
      e && (l(""), r(""), i(""), m(!1));
    }, [e]);
    return (0, W.jsx)(b.default, {
      visible: !!e,
      transparent: !0,
      animationType: "fade",
      onRequestClose: t,
      children: (0, W.jsx)(k.default, {
        style: me.modalOverlay,
        children: (0, W.jsxs)(k.default, {
          style: me.modalCard,
          children: [(0, W.jsxs)(k.default, {
            style: me.modalHeader,
            children: [(0, W.jsx)(S.default, {
              style: me.modalTitle,
              children: "Add link"
            }), (0, W.jsx)(v.default, {
              onPress: t,
              style: me.modalClose,
              children: (0, W.jsx)(d.Ionicons, {
                name: "close",
                size: 20,
                color: A.colors.textPrimary
              })
            })]
          }), (0, W.jsx)(S.default, {
            style: me.label,
            children: "URL"
          }), (0, W.jsx)(C.default, {
            value: s,
            onChangeText: l,
            placeholder: "https://\u2026",
            autoCapitalize: "none",
            autoCorrect: !1,
            style: me.input
          }), (0, W.jsx)(S.default, {
            style: me.label,
            children: "Title"
          }), (0, W.jsx)(C.default, {
            value: o,
            onChangeText: r,
            placeholder: "Optional",
            style: me.input
          }), (0, W.jsx)(S.default, {
            style: me.label,
            children: "Notes"
          }), (0, W.jsx)(C.default, {
            value: n,
            onChangeText: i,
            placeholder: "Optional",
            style: [me.input, me.textarea],
            multiline: !0,
            textAlignVertical: "top"
          }), (0, W.jsxs)(k.default, {
            style: me.modalActions,
            children: [(0, W.jsx)(v.default, {
              onPress: t,
              style: me.modalCancel,
              children: (0, W.jsx)(S.default, {
                style: me.modalCancelText,
                children: "Cancel"
              })
            }), (0, W.jsx)(v.default, {
              onPress: async () => {
                const e = J(s);
                if (!e) return void f.default.alert("URL required", "Paste a link.");
                const l = Q(o).trim() || X(e);
                try {
                  m(!0), await a({
                    url: e,
                    title: l,
                    notes: Q(n).trim() || null
                  }), t?.();
                } catch (e) {
                  f.default.alert("Add link failed", e?.message || "Could not add link.");
                } finally {
                  m(!1);
                }
              },
              style: me.modalSave,
              disabled: c,
              children: c ? (0, W.jsx)(h.default, {
                color: "#fff"
              }) : (0, W.jsxs)(W.Fragment, {
                children: [(0, W.jsx)(d.Ionicons, {
                  name: "add",
                  size: 18,
                  color: "#fff"
                }), (0, W.jsx)(S.default, {
                  style: me.modalSaveText,
                  children: "Add"
                })]
              })
            })]
          })]
        })
      })
    });
  }
  function ie({
    visible: e,
    assetId: t,
    onCancel: a,
    onSelect: s
  }) {
    const [l, o] = (0, u.useState)(!1),
      [r, n] = (0, u.useState)([]),
      [i, c] = (0, u.useState)(null);
    (0, u.useEffect)(() => {
      if (!e || !t) return;
      let a = !1;
      return (async () => {
        try {
          o(!0), c(null);
          const {
            data: e,
            error: s
          } = await R.supabase.from("systems").select("*").eq("asset_id", t).order("created_at", {
            ascending: !0
          });
          if (s) throw s;
          a || n(e || []);
        } catch (e) {
          console.log("SystemPicker load failed", e), a || (n([]), c(e.message || "Could not load systems"));
        } finally {
          a || o(!1);
        }
      })(), () => {
        a = !0;
      };
    }, [t, e]);
    const m = e => e.name || e.title || e.system_type || `System ${Y(e.id)}`;
    return (0, W.jsx)(b.default, {
      visible: !!e,
      transparent: !0,
      animationType: "fade",
      onRequestClose: a,
      children: (0, W.jsx)(k.default, {
        style: me.modalOverlay,
        children: (0, W.jsxs)(k.default, {
          style: me.modalCard,
          children: [(0, W.jsxs)(k.default, {
            style: me.modalHeader,
            children: [(0, W.jsx)(S.default, {
              style: me.modalTitle,
              children: "Select system"
            }), (0, W.jsx)(v.default, {
              onPress: a,
              style: me.modalClose,
              children: (0, W.jsx)(d.Ionicons, {
                name: "close",
                size: 20,
                color: A.colors.textPrimary
              })
            })]
          }), l ? (0, W.jsxs)(k.default, {
            style: me.previewLoading,
            children: [(0, W.jsx)(h.default, {
              color: A.colors.textSecondary
            }), (0, W.jsx)(S.default, {
              style: {
                marginTop: 8,
                color: A.colors.textSecondary
              },
              children: "Loading systems\u2026"
            })]
          }) : i ? (0, W.jsx)(S.default, {
            style: {
              color: A.colors.textSecondary
            },
            children: i
          }) : 0 === r.length ? (0, W.jsx)(S.default, {
            style: {
              color: A.colors.textSecondary
            },
            children: "No systems found for this asset."
          }) : (0, W.jsx)(_.default, {
            style: {
              maxHeight: 320
            },
            children: r.map(e => (0, W.jsxs)(v.default, {
              style: me.selectorRow,
              onPress: () => {
                s?.({
                  id: e.id,
                  label: m(e)
                });
              },
              children: [(0, W.jsxs)(k.default, {
                style: {
                  flex: 1
                },
                children: [(0, W.jsx)(S.default, {
                  style: me.selectorLabel,
                  children: "System"
                }), (0, W.jsx)(S.default, {
                  style: me.selectorValue,
                  numberOfLines: 1,
                  children: m(e)
                })]
              }), (0, W.jsx)(d.Ionicons, {
                name: "chevron-forward",
                size: 16,
                color: A.colors.textSecondary
              })]
            }, e.id))
          })]
        })
      })
    });
  }
  function ce({
    visible: e,
    assetId: t,
    onCancel: a,
    onSelect: s
  }) {
    const [l, o] = (0, u.useState)(!1),
      [r, n] = (0, u.useState)([]),
      [i, c] = (0, u.useState)(null);
    (0, u.useEffect)(() => {
      if (!e || !t) return;
      let a = !1;
      return (async () => {
        try {
          o(!0), c(null);
          const {
            data: e,
            error: s
          } = await R.supabase.from("service_records").select("*").eq("asset_id", t).order("performed_at", {
            ascending: !1
          });
          if (s) throw s;
          a || n(e || []);
        } catch (e) {
          console.log("RecordPicker load failed", e), a || (n([]), c(e.message || "Could not load records"));
        } finally {
          a || o(!1);
        }
      })(), () => {
        a = !0;
      };
    }, [t, e]);
    const m = e => {
      const t = e.extra_metadata?.date_label || (e.performed_at || e.created_at ? new Date(e.performed_at || e.created_at).toLocaleDateString() : ""),
        a = e.title || e.category || `Record ${Y(e.id)}`;
      return t ? `${t} \u2014 ${a}` : a;
    };
    return (0, W.jsx)(b.default, {
      visible: !!e,
      transparent: !0,
      animationType: "fade",
      onRequestClose: a,
      children: (0, W.jsx)(k.default, {
        style: me.modalOverlay,
        children: (0, W.jsxs)(k.default, {
          style: me.modalCard,
          children: [(0, W.jsxs)(k.default, {
            style: me.modalHeader,
            children: [(0, W.jsx)(S.default, {
              style: me.modalTitle,
              children: "Select record"
            }), (0, W.jsx)(v.default, {
              onPress: a,
              style: me.modalClose,
              children: (0, W.jsx)(d.Ionicons, {
                name: "close",
                size: 20,
                color: A.colors.textPrimary
              })
            })]
          }), l ? (0, W.jsxs)(k.default, {
            style: me.previewLoading,
            children: [(0, W.jsx)(h.default, {
              color: A.colors.textSecondary
            }), (0, W.jsx)(S.default, {
              style: {
                marginTop: 8,
                color: A.colors.textSecondary
              },
              children: "Loading records\u2026"
            })]
          }) : i ? (0, W.jsx)(S.default, {
            style: {
              color: A.colors.textSecondary
            },
            children: i
          }) : 0 === r.length ? (0, W.jsx)(S.default, {
            style: {
              color: A.colors.textSecondary
            },
            children: "No records found for this asset."
          }) : (0, W.jsx)(_.default, {
            style: {
              maxHeight: 320
            },
            children: r.map(e => (0, W.jsxs)(v.default, {
              style: me.selectorRow,
              onPress: () => {
                s?.({
                  id: e.id,
                  label: m(e)
                });
              },
              children: [(0, W.jsxs)(k.default, {
                style: {
                  flex: 1
                },
                children: [(0, W.jsx)(S.default, {
                  style: me.selectorLabel,
                  children: "Record"
                }), (0, W.jsx)(S.default, {
                  style: me.selectorValue,
                  numberOfLines: 1,
                  children: m(e)
                })]
              }), (0, W.jsx)(d.Ionicons, {
                name: "chevron-forward",
                size: 16,
                color: A.colors.textSecondary
              })]
            }, e.id))
          })]
        })
      })
    });
  }
  function de({
    selected: e,
    navigation: t,
    assetId: a,
    loading: s,
    showcaseBusy: l,
    canToggleShowcase: o,
    handleToggleShowcase: r,
    handleSetAssetHero: n,
    draftTitle: i,
    setDraftTitle: c,
    draftUrl: u,
    setDraftUrl: m,
    draftNotes: f,
    setDraftNotes: p,
    saveMeta: y,
    removeFromThisAsset: g,
    associationsForSelected: x,
    openAssociation: b,
    canOpenAssociation: j,
    removeAssociation: _,
    assocDisplayName: w,
    systemSelectionLabel: T,
    recordSelectionLabel: I,
    setSystemPickerOpen: R,
    setRecordPickerOpen: P,
    assocSummaryText: A,
    addAssociation: L,
    assocBusy: z,
    targetType: B,
    targetId: O,
    onEditContext: D,
    safeStr: H,
    roleEditOpen: M,
    setRoleEditOpen: E,
    roleLabel: F,
    selectedRoleText: V,
    styles: N,
    colors: U,
    spacing: q
  }) {
    return e ? (0, W.jsxs)(W.Fragment, {
      children: [(0, W.jsxs)(k.default, {
        style: N.sectionBlock,
        children: [(0, W.jsxs)(v.default, {
          style: N.primaryActionBtn,
          onPress: D,
          children: [(0, W.jsx)(d.Ionicons, {
            name: "document-text-outline",
            size: 18,
            color: "#fff",
            style: {
              marginRight: 8
            }
          }), (0, W.jsx)(S.default, {
            style: N.primaryActionBtnText,
            children: "Add Context to the Attachment"
          })]
        }), (0, W.jsx)(S.default, {
          style: N.helperText,
          children: "Attachments should have context for proof and clarity"
        }), (0, W.jsx)(S.default, {
          style: N.sectionTitle,
          children: "Details for Attachment"
        }), (0, W.jsx)(S.default, {
          style: N.label,
          children: "Title"
        }), (0, W.jsx)(C.default, {
          value: i,
          onChangeText: c,
          placeholder: "Title",
          style: N.input
        }), "link" === e.kind ? (0, W.jsxs)(W.Fragment, {
          children: [(0, W.jsx)(S.default, {
            style: N.label,
            children: "URL"
          }), (0, W.jsx)(C.default, {
            value: u,
            onChangeText: m,
            placeholder: "https://\u2026",
            autoCapitalize: "none",
            autoCorrect: !1,
            style: N.input
          })]
        }) : null, (0, W.jsx)(S.default, {
          style: N.label,
          children: "Notes"
        }), (0, W.jsx)(C.default, {
          value: f,
          onChangeText: p,
          placeholder: "Notes (optional, but searchable)",
          style: [N.input, N.textarea],
          multiline: !0,
          textAlignVertical: "top"
        }), (0, W.jsx)(S.default, {
          style: N.textSecondary,
          children: "Clarity for a searchable title and notes."
        })]
      }), (0, W.jsx)(k.default, {
        style: N.actionRow,
        children: (0, W.jsx)(v.default, {
          onPress: y,
          disabled: s,
          style: [N.saveBtn, s && {
            opacity: .6
          }],
          children: s ? (0, W.jsx)(h.default, {
            color: "#fff"
          }) : (0, W.jsxs)(W.Fragment, {
            children: [(0, W.jsx)(d.Ionicons, {
              name: "save-outline",
              size: 18,
              color: "#fff",
              style: {
                marginRight: 8
              }
            }), (0, W.jsx)(S.default, {
              style: N.saveBtnText,
              children: "Save"
            })]
          })
        })
      }), o && (0, W.jsxs)(k.default, {
        style: N.showcaseRow,
        children: [(0, W.jsx)(S.default, {
          style: N.label,
          children: "Showcase"
        }), (0, W.jsxs)(v.default, {
          onPress: r,
          disabled: l,
          style: [N.showcaseToggle, e.is_showcase && N.showcaseToggleActive, l && {
            opacity: .6
          }],
          children: [(0, W.jsx)(d.Ionicons, {
            name: e.is_showcase ? "star" : "star-outline",
            size: 16,
            color: e.is_showcase ? "#FACC15" : U.textSecondary,
            style: {
              marginRight: 8
            }
          }), (0, W.jsx)(S.default, {
            style: [N.showcaseToggleText, e.is_showcase && N.showcaseToggleTextActive],
            children: "system" === e.target_type ? "Showcase Photo for this system" : "Showcase Photo for this asset"
          })]
        })]
      }), e?._isPhoto ? (0, W.jsxs)(k.default, {
        style: N.showcaseRow,
        children: [(0, W.jsx)(S.default, {
          style: N.label,
          children: "Hero"
        }), (0, W.jsxs)(v.default, {
          onPress: n,
          disabled: l,
          style: [N.showcaseToggle, l && {
            opacity: .6
          }],
          children: [(0, W.jsx)(d.Ionicons, {
            name: "image-outline",
            size: 16,
            color: U.primary,
            style: {
              marginRight: 8
            }
          }), (0, W.jsx)(S.default, {
            style: N.showcaseToggleText,
            children: "Set hero for this view"
          })]
        })]
      }) : null, (0, W.jsx)(k.default, {
        style: N.sectionDivider
      }), (0, W.jsxs)(k.default, {
        style: N.sectionBlock,
        children: [(0, W.jsx)(S.default, {
          style: N.label,
          children: "\u201cWhat role does this play in your ownership story?\u201d"
        }), (0, W.jsx)(S.default, {
          style: N.textSecondary,
          children: "The more context, the more you'll know."
        }), (0, W.jsxs)(v.default, {
          onPress: () => E(!0),
          disabled: !e?.asset_placement_id,
          style: [N.roleEditBtn, !e?.asset_placement_id && {
            opacity: .5
          }],
          children: [(0, W.jsxs)(S.default, {
            style: N.label,
            numberOfLines: 1,
            children: ["Role: ", V]
          }), (0, W.jsx)(d.Ionicons, {
            name: "git-compare-outline",
            size: 24,
            color: U.textSecondary,
            style: {
              marginLeft: 8
            }
          })]
        })]
      }), (0, W.jsx)(k.default, {
        style: N.sectionDivider
      }), (0, W.jsxs)(k.default, {
        style: N.sectionBlock,
        children: [(0, W.jsx)(S.default, {
          style: N.sectionTitle,
          children: "Current Associations"
        }), (0, W.jsx)(S.default, {
          style: N.textSecondary,
          children: "This attachment belongs to this asset and can also be linked to systems or records."
        }), (0, W.jsx)(k.default, {
          style: {
            marginTop: q.md
          },
          children: x.map(e => (0, W.jsxs)(k.default, {
            style: N.assocRow,
            children: [(0, W.jsxs)(v.default, {
              style: {
                flex: 1,
                flexDirection: "row",
                alignItems: "center"
              },
              onPress: () => b(e),
              disabled: !j(e),
              children: [(0, W.jsxs)(k.default, {
                style: N.assocChipGroup,
                children: [(0, W.jsx)(k.default, {
                  style: N.assocChip,
                  children: (0, W.jsx)(S.default, {
                    style: N.assocChipText,
                    children: "service_record" === e.target_type ? "record" : e.target_type
                  })
                }), e.role && (0, W.jsx)(k.default, {
                  style: [N.assocChip, N.assocChipMuted],
                  children: (0, W.jsx)(S.default, {
                    style: N.assocChipText,
                    children: e.role
                  })
                })]
              }), (0, W.jsx)(S.default, {
                style: N.assocIdText,
                numberOfLines: 1,
                children: w(e) || e.target_id
              })]
            }), "asset" !== e.target_type && (0, W.jsx)(v.default, {
              style: N.assocRemoveBtn,
              onPress: () => _(e.id),
              children: (0, W.jsx)(d.Ionicons, {
                name: "close-circle-outline",
                size: 16,
                color: U.textSecondary
              })
            })]
          }, e.id))
        }), (0, W.jsx)(k.default, {
          style: N.sectionDivider
        }), (0, W.jsxs)(k.default, {
          style: N.sectionBlock,
          children: [(0, W.jsx)(S.default, {
            style: N.sectionTitle,
            children: "Add Association"
          }), (0, W.jsx)(S.default, {
            style: N.textSecondary,
            children: "Link this attachment to a system or record."
          }), (0, W.jsxs)(v.default, {
            style: N.selectorRow,
            onPress: () => R(!0),
            children: [(0, W.jsxs)(k.default, {
              style: {
                flex: 1
              },
              children: [(0, W.jsx)(S.default, {
                style: N.selectorLabel,
                children: "System"
              }), (0, W.jsx)(S.default, {
                style: N.selectorValue,
                numberOfLines: 1,
                children: T
              })]
            }), (0, W.jsx)(d.Ionicons, {
              name: "chevron-forward",
              size: 16,
              color: U.textSecondary
            })]
          }), (0, W.jsxs)(v.default, {
            style: N.selectorRow,
            onPress: () => P(!0),
            children: [(0, W.jsxs)(k.default, {
              style: {
                flex: 1
              },
              children: [(0, W.jsx)(S.default, {
                style: N.selectorLabel,
                children: "Record"
              }), (0, W.jsx)(S.default, {
                style: N.selectorValue,
                numberOfLines: 1,
                children: I
              })]
            }), (0, W.jsx)(d.Ionicons, {
              name: "chevron-forward",
              size: 16,
              color: U.textSecondary
            })]
          }), (0, W.jsx)(k.default, {
            style: N.assocSummary,
            children: (0, W.jsx)(S.default, {
              style: N.assocSummaryText,
              children: A
            })
          }), (0, W.jsx)(v.default, {
            onPress: L,
            disabled: z || !B || !H(O).trim(),
            style: [N.saveBtn, (z || !B || !H(O).trim()) && {
              opacity: .6
            }, {
              marginTop: q.sm
            }],
            children: z ? (0, W.jsx)(h.default, {
              color: "#fff"
            }) : (0, W.jsxs)(W.Fragment, {
              children: [(0, W.jsx)(d.Ionicons, {
                name: "link-outline",
                size: 18,
                color: "#fff",
                style: {
                  marginRight: 8
                }
              }), (0, W.jsx)(S.default, {
                style: N.saveBtnText,
                children: B && H(O).trim() ? "Attach" : "Choose a system or record"
              })]
            })
          })]
        }), (0, W.jsxs)(v.default, {
          onPress: () => g(e),
          disabled: s,
          style: [N.deleteBtnTop, s && {
            opacity: .5
          }, {
            marginTop: q.md
          }],
          children: [(0, W.jsx)(d.Ionicons, {
            name: "remove-circle-outline",
            size: 16,
            color: "#fff",
            style: {
              marginRight: 8
            }
          }), (0, W.jsx)(S.default, {
            style: N.deleteBtnTopText,
            children: "Remove from Asset"
          })]
        })]
      })]
    }) : (0, W.jsxs)(k.default, {
      style: N.noSelection,
      children: [(0, W.jsx)(d.Ionicons, {
        name: "information-circle-outline",
        size: 22,
        color: U.textSecondary
      }), (0, W.jsx)(S.default, {
        style: N.noSelectionTitle,
        children: "Select an attachment"
      }), (0, W.jsx)(S.default, {
        style: N.noSelectionSub,
        children: "Pick an item to add Keepr context."
      })]
    });
  }
  function ue({
    route: e,
    navigation: t
  }) {
    const keeprHeroInFlight = u.useRef(false);
    const a = e?.params?.assetId || e?.params?.asset_id || e?.params?.id || e?.params?.asset?.id || null,
      s = e?.params?.assetName || e?.params?.asset_name || e?.params?.asset?.name || "Asset",
      l = e?.params?.targetType || null,
      o = e?.params?.scopeTargetType || null,
      r = e?.params?.scopeTargetId || null,
      n = e?.params?.targetId || null,
      i = e?.params?.targetRole || null,
      w = e?.params?.returnParams && "object" == typeof e.params.returnParams ? e.params.returnParams : {},
      V = e?.params?.kac || w?.kac || null,
      X = e?.params?.workspaceId || w?.workspaceId || null,
      ue = e?.params?.relationshipRole || w?.relationshipRole || null,
      he = e?.params?.teamMemberType || w?.teamMemberType || null,
      fe = e?.params?.systemsRole || w?.systemsRole || null,
      pe = e?.params?.parentRoute || w?.parentRoute || null,
      ye = e?.params?.returnRoute || null,
      ge = e?.params?.organizationId || e?.params?.orgId || w?.organizationId || null,
      xe = Q(ue).toLowerCase(),
      be = (0, u.useMemo)(() => ({
        contribution_context: xe ? `${xe}_asset_attachment` : "asset_attachment",
        target_type: "asset",
        target_id: a || void 0,
        organization_id: ge || void 0,
        contributed_by_org_id: ge || void 0,
        contributor_role: xe || void 0,
        contributed_by_org_role: xe || void 0,
        relationship_role: ue || void 0,
        team_member_type: he || void 0,
        systems_role: fe || void 0,
        workspace_id: X || void 0
      }), [a, xe, ge, ue, fe, he, X]),
      [je, _e] = (0, u.useState)(null),
      we = e => {
        const t = e.target_name || e.target_title || e.display_name;
        if (t) return t;
        if ("system" === e?.target_type && e?.target_id && jt?.[e.target_id]?.name) return jt[e.target_id].name;
        if ("service_record" === e?.target_type && e?.target_id && wt?.[e.target_id]?.title) return wt[e.target_id].title;
        const a = e.context?.name || e.context?.title || e.extra_metadata?.name || e.extra_metadata?.title;
        return a || null;
      },
      {
        width: Se,
        height: Ce
      } = (0, T.default)(),
      ve = "number" == typeof Ce ? Ce : 0,
      Te = (0, u.useMemo)(() => {
        const e = Math.max(0, ve - 320);
        return Math.max(260, Math.floor(e / 2));
      }, [ve]),
      ke = Se >= 980,
      Ie = (0, u.useMemo)(() => {
        const t = e?.params?.initialTab;
        return ["all", "photo", "file", "link", "showcase"].includes(t) ? t : "all";
      }, [e?.params?.initialTab]),
      Re = !0 === e?.params?.showPreview || "true" === e?.params?.showPreview,
      [Pe, Ae] = (0, u.useState)(Ie),
      [Le, ze] = (0, u.useState)("all"),
      [Be, Oe] = (0, u.useState)(!1),
      [De, He] = (0, u.useState)(null),
      [Me, We] = (0, u.useState)(null),
      [Ee, Fe] = (0, u.useState)(!1),
      [Ve, Ne] = (0, u.useState)(!1),
      [Ue, qe] = (0, u.useState)({}),
      [$e, Ke] = (0, u.useState)({}),
      [Ge, Qe] = (0, u.useState)(Re || !1),
      [Je, Xe] = (0, u.useState)(!1),
      [Ye, Ze] = (0, u.useState)(0),
      [et, tt] = (0, u.useState)(null),
      at = (0, u.useRef)(new Map());
    (0, u.useEffect)(() => {
      Ae(Ie);
    }, [Ie]), (0, u.useEffect)(() => {
      Re && Qe(!0);
    }, [Re]), (0, u.useEffect)(() => {
      ["all", "photo", "showcase"].includes(Pe) || ze("all");
    }, [Pe]);
    const [st, lt] = (0, u.useState)(""),
      [ot, rt] = (0, u.useState)("newest"),
      [nt, it] = (0, u.useState)("all"),
      ct = (0, u.useMemo)(() => [{
        id: "warranty",
        label: "Warranty"
      }, {
        id: "proof",
        label: "Proof"
      }, {
        id: "proof_of_purchase",
        label: "Proof of Purchase"
      }, {
        id: "receipt",
        label: "Receipt"
      }, {
        id: "invoice",
        label: "Invoice"
      }, {
        id: "estimate_quote",
        label: "Estimate / Quote"
      }, {
        id: "service_report",
        label: "Service Report"
      }, {
        id: "manual",
        label: "Manual"
      }, {
        id: "owners_manual",
        label: "Owner's Manual"
      }, {
        id: "inspection",
        label: "Inspection"
      }, {
        id: "contract_agreement",
        label: "Contract / Agreement"
      }, {
        id: "registration",
        label: "Registration"
      }, {
        id: "insurance",
        label: "Insurance"
      }, {
        id: "photo",
        label: "Photo"
      }, {
        id: "support_page",
        label: "Support Page"
      }, {
        id: "other",
        label: "Other"
      }], []),
      dt = (0, u.useCallback)(e => {
        const t = Q(e).trim() || "other",
          a = ct.find(e => e.id === t);
        return a ? a.label : t;
      }, [ct]),
      ut = (0, u.useCallback)(e => {
        const t = String(e || "").trim().toLowerCase();
        if (!t) return "other";
        const a = t.replace(/[\s-]+/g, "_");
        return "owner_manual" === a || "owners_manual" === a || "owner's_manual" === a ? "manual" : a;
      }, []),
      [mt, ht] = (0, u.useState)("all"),
      [ft, pt] = (0, u.useState)(!1),
      [yt, gt] = (0, u.useState)(!1),
      [xt, bt] = (0, u.useState)(!1),
      [jt, _t] = (0, u.useState)({}),
      [wt, St] = (0, u.useState)({}),
      Ct = e?.params?.systemId || e?.params?.homeSystemId || e?.params?.vehicleSystemId || null,
      vt = e?.params?.serviceRecordId || e?.params?.recordId || null,
      Tt = o || ("system" === l || "service_record" === l ? l : null) || (Ct ? "system" : vt ? "service_record" : null),
      kt = r || ("system" === l || "service_record" === l ? n : null) || Ct || vt || null,
      It = "none" === je ? null : je?.type || Tt,
      Rt = "none" === je ? null : je?.id || kt,
      Pt = (0, u.useMemo)(() => {
        if (!It || !Rt) return null;
        if ("system" === It) {
          const t = jt?.[Rt]?.name;
          return t || e?.params?.scopeTargetName || e?.params?.targetName || null;
        }
        if ("service_record" === It) {
          const t = wt?.[Rt]?.title;
          return t || e?.params?.scopeTargetName || e?.params?.targetName || null;
        }
        return e?.params?.scopeTargetName || e?.params?.targetName || null;
      }, [Rt, It, wt, e?.params, jt]),
      At = !(!It || !Rt),
      Lt = !(!o || !r) || !!l && !!n && ("system" === l || "service_record" === l),
      zt = At && "system" === It && "none" !== je,
      Bt = zt ? Rt : mt,
      Ot = "all" === Bt ? "All" : jt?.[Bt]?.name || "Selected",
      [Dt, Ht] = (0, u.useState)(l || "asset"),
      [Mt, Wt] = (0, u.useState)(n || ""),
      [Et, Ft] = (0, u.useState)(i || "other"),
      [Vt, Nt] = (0, u.useState)(!1),
      [Ut, qt] = (0, u.useState)(!1),
      [$t, Kt] = (0, u.useState)(null),
      [Gt, Qt] = (0, u.useState)(!1),
      [Jt, Xt] = (0, u.useState)(""),
      [Yt, Zt] = (0, u.useState)(!1),
      [ea, ta] = (0, u.useState)(null),
      [aa, sa] = (0, u.useState)(""),
      la = ["all", "photo", "showcase"].includes(Pe),
      oa = ["all", "file", "showcase"].includes(Pe),
      {
        items: ra,
        loading: na,
        error: ia,
        refresh: ca
      } = (0, L.useAssetAttachments)(a, {
        includeInheritedModelMedia: la,
        includeInheritedModelAttachments: oa,
        retryTimeout: true,
        systemId: It === "system" && (ye === "HomeSystemStory" || e?.params?.assetType === "home") ? Rt : null
      }),
      da = (0, u.useRef)(null),
      ua = (0, u.useRef)(null),
      ma = (0, u.useCallback)(e => {
        const t = "photo" === e ? ua.current : da.current;
        t && "function" == typeof t.click && t.click();
      }, []),
      ha = (0, u.useCallback)(async (e, t) => {
        if (!e) return;
        const {
            data: s
          } = await R.supabase.auth.getUser(),
          o = s?.user?.id;
        if (!o) throw new Error("Not signed in.");
        const r = [{
          target_type: "asset",
          target_id: a,
          role: "other"
        }];
        l && n && ("system" === l || "service_record" === l) && r.push({
          target_type: l,
          target_id: n,
          role: i || "other"
        });
        const c = URL.createObjectURL(e);
        try {
          const s = await (0, z.uploadAttachmentFromUri)({
            userId: o,
            assetId: a,
            kind: "photo" === t ? "photo" : "file",
            fileUri: c,
            fileName: e.name || ("photo" === t ? "photo.jpg" : "file"),
            mimeType: e.type || "application/octet-stream",
            sizeBytes: Number.isFinite(e.size) ? e.size : null,
            sourceContext: be,
            placements: r
          });
          s?.attachment?.id && ta({
            attachment_id: s.attachment.id
          }), await ca();
        } finally {
          try {
            URL.revokeObjectURL(c);
          } catch {}
        }
      }, [a, be, n, i, l, ca]),
      fa = (0, u.useCallback)(async (e, t) => {
        try {
          const a = e?.target?.files?.[0] || null;
          if (e?.target && (e.target.value = ""), !a) return;
          Qt(!1), Zt(!0), await ha(a, t);
        } catch (e) {
          console.log("Web upload failed:", e);
          const t = e?.message || "Could not upload.";
          "undefined" != typeof window && "function" == typeof window.alert ? window.alert(`Upload failed: ${t}`) : f.default.alert("Upload failed", t);
        } finally {
          Zt(!1);
        }
      }, [ha]),
      [pa, ya] = (0, u.useState)(""),
      [ga, xa] = (0, u.useState)(!1),
      ba = (0, u.useRef)(!1),
      [ja, _a] = (0, u.useState)(!1),
      keeprSystemHeroId = Tt === "system" ? kt : It === "system" ? Rt : null,
      keeprChildHeroScope = Boolean(keeprSystemHeroId || Tt === "service_record" || It === "service_record"),
      [keeprSystemHero, keeprSetSystemHero] = (0, u.useState)(null),
      [wa, Sa] = (0, u.useState)(null),
      Ca = Boolean(ge),
      va = wa,
      [Ta, ka] = (0, u.useState)(!1),
      [Ia, Ra] = (0, u.useState)(!1),
      [Pa, Aa] = (0, u.useState)(null),
      [La, za] = (0, u.useState)(null),
      [Ba, Oa] = (0, u.useState)(!1),
      Da = (0, u.useMemo)(() => Pa ? Pa.label : "Choose a system (optional)", [Pa]),
      Ha = (0, u.useMemo)(() => La ? La.label : "Choose a record (optional)", [La]),
      Ma = (0, u.useMemo)(() => {
        if (!Dt || !Mt) return "Choose a system or record below";
        const e = "system" === Dt ? Pa?.label : "service_record" === Dt ? La?.label : null,
          t = e || `${Dt} (${Y(Mt)})`;
        return `Will attach as ${Et} to ${t}`;
      }, [La, Pa, Mt, Et, Dt]);
    (0, m.useFocusEffect)((0, u.useCallback)(() => {
      a && ca?.();
    }, [a, ca])), (0, u.useEffect)(() => {
      let e = !1;
      return (async () => {
        Sa(null);
        keeprSetSystemHero(null);
        if (!a) return;
        if (keeprSystemHeroId) {
          const result = await R.supabase.from("systems").select("hero_attachment_id").eq("id", keeprSystemHeroId).eq("asset_id", a).maybeSingle();
          if (!e && !result.error) keeprSetSystemHero({systemId: keeprSystemHeroId, attachmentId: result.data?.hero_attachment_id || null});
          return;
        }
        const {
          data: t,
          error: s
        } = await R.supabase.from("assets").select("hero_placement_id").eq("id", a).maybeSingle();
        e || s || Sa(t?.hero_placement_id || null);
      })(), () => {
        e = !0;
      };
    }, [a, ge, ca, keeprSystemHeroId]), (0, u.useEffect)(() => {
      let e = !1;
      return a ? ((async () => {
        try {
          const {
            data: t,
            error: s
          } = await R.supabase.from("systems").select("id,name,metadata").eq("asset_id", a).order("name", {
            ascending: !0
          });
          if (!e) if (s) console.log("AssetAttachmentsScreen: load systems index failed", s), _t({});else {
            const e = {};
            (t || []).forEach(t => {
              const a = "string" == typeof t?.metadata?.display_name ? t.metadata.display_name.trim() : "";
              e[t.id] = {
                id: t.id,
                name: a || t.name || "System"
              };
            }), _t(e);
          }
        } catch (t) {
          e || _t({});
        }
        try {
          const {
            data: t,
            error: s
          } = await R.supabase.from("service_records").select("id,title,performed_at,created_at").eq("asset_id", a).order("performed_at", {
            ascending: !1
          }).order("created_at", {
            ascending: !1
          });
          if (!e) if (s) console.log("AssetAttachmentsScreen: load records index failed", s), St({});else {
            const e = {};
            (t || []).forEach(t => {
              const a = (t.title || "").trim();
              e[t.id] = {
                id: t.id,
                title: a || "Record"
              };
            }), St(e);
          }
        } catch (t) {
          e || St({});
        }
      })(), () => {
        e = !0;
      }) : (_t({}), void St({}));
    }, [a]);
    const Wa = (0, u.useMemo)(() => (ra || []).map(e => {
      const t = e.file_name || "Attachment",
        s = Z(t),
        l = "photo" === e.kind || ee(e.mime_type) || ["jpg", "jpeg", "png", "gif", "webp", "heic", "heif", "bmp", "tiff"].includes(s),
        o = "link" === e.kind ? "LINK" : ae(e.mime_type) || "pdf" === s ? "PDF" : l ? e.is_inherited_model_media ? "MODEL" : "IMG" : (s || "FILE").toUpperCase(),
        r = (Array.isArray(e?.placements) ? e.placements : []).find(e => "asset" === e?.target_type && e?.target_id === a) || null,
        n = Q(e.role) || Q(r?.role) || "other",
        i = e.asset_placement_id || e.placement_id || r?.id || null,
        c = "boolean" == typeof e.is_showcase ? e.is_showcase : "boolean" == typeof r?.is_showcase && r.is_showcase,
        d = te(e, ue);
      return Object.assign({}, e, {
        source_lane: d,
        source_lane_label: (u = d, "oem" === u ? "OEM" : "dealer" === u ? "Dealer" : "owner" === u ? "Owner" : "All"),
        role: n,
        asset_placement_id: i,
        target_type: e.target_type || r?.target_type || "asset",
        target_id: e.target_id || r?.target_id || a,
        is_showcase: c,
        provenance_label: e.provenance_label || e.source_context?.provenance_label || (e.is_inherited_model_media ? "Model media" : null),
        provenance_detail: e.provenance_detail || e.source_context?.provenance_detail || (e.is_inherited_model_media ? "Inherited model media; not exact-hull evidence." : null),
        is_inherited_model_media: !!e.is_inherited_model_media,
        is_exact_asset_media: e.is_exact_asset_media ?? !e.is_inherited_model_media,
        file_name: t,
        _isPhoto: l,
        badge: o
      });
      var u;
    }).map(e => {
      const t = e?.attachment_id || e?.id,
        a = t ? $e[t] : null;
      return a ? Object.assign({}, e, {
        ai_metadata: Object.assign({}, e.ai_metadata && "object" == typeof e.ai_metadata ? e.ai_metadata : {}, {
          link_cover: a
        })
      }) : e;
    }), [ra, a, $e, ue]);
    (0, u.useEffect)(() => {
      if (!De?.attachment_id) return;
      const e = (Wa || []).find(e => (e?.attachment_id || e?.id) === De.attachment_id);
      e && e !== De && He(e);
    }, [Wa, De?.attachment_id]), (0, u.useEffect)(() => {
      if (!De) return Xt(""), sa(""), void ya("");
      Xt(De.title || ""), sa(De.url || ""), ya(De.notes || "");
    }, [De]), (0, u.useEffect)(() => {
      const e = p.default.addListener("keepr:attachment:updated", e => {
        try {
          const t = e?.assetId;
          if (t && a && t !== a) return;
          ca();
        } catch (e) {
          console.log("attachment update refresh failed", e?.message || e);
        }
      });
      return () => e?.remove?.();
    }, [a, ca]);
    const Ea = (0, u.useMemo)(() => {
      const e = Q(st).trim().toLowerCase(),
        t = e => "all" === Pe || ("link" === Pe ? "link" === e.kind : "photo" === Pe ? "photo" === e.kind || e._isPhoto : "file" === Pe ? "link" !== e.kind && !("photo" === e.kind || e._isPhoto) : "showcase" !== Pe || !!e.is_showcase),
        a = e => "all" === nt || ut(e.role) === nt,
        s = e => {
          if ("all" === mt) return !0;
          return !!(Array.isArray(e?.placements) ? e.placements : []).some(e => "system" === e?.target_type && e?.target_id === mt) || !(!e?.system_id || e.system_id !== mt) || "system" === e?.target_type && e?.target_id === mt;
        },
        l = e => "all" === Le || e.source_lane === Le;
      let o = (Wa || []).filter(e => t(e) && a(e) && s(e) && l(e));
      return It && Rt && (o = o.filter(e => (Array.isArray(e?.placements) ? e.placements : []).some(e => e?.target_type === It && e?.target_id === Rt))), e && (o = o.filter(t => `${t.title} ${t.notes} ${t.file_name} ${t.url}`.toLowerCase().includes(e))), o.sort((e, t) => {
        if ("title" === ot) return Q(e.title).localeCompare(Q(t.title));
        const a = e.created_at || "",
          s = t.created_at || "";
        return "oldest" === ot ? a.localeCompare(s) : s.localeCompare(a);
      }), o;
    }, [Wa, st, nt, Le, mt, ot, Pe, It, Rt]);
    (0, u.useEffect)(() => {
      let e = !1;
      const t = (Ea || []).filter(e => "link" === e?.kind).filter(e => (0, H.shouldEnrichLinkAttachment)(e)).slice(0, 6);
      return 0 === t.length || (async () => {
        const a = [...t];
        await Promise.all(Array.from({
          length: Math.min(2, a.length)
        }, async () => {
          for (; a.length && !e;) {
            const t = a.shift(),
              s = t.attachment_id || t.id;
            if (s) {
              qe(e => Object.assign({}, e, {
                [s]: !0
              }));
              try {
                const a = await (0, H.enrichLinkAttachment)(t);
                !e && a && Ke(e => Object.assign({}, e, {
                  [s]: a
                }));
              } catch (e) {
                console.log("Link cover enrichment failed", e?.message || e);
              } finally {
                e || qe(e => {
                  const t = Object.assign({}, e);
                  return delete t[s], t;
                });
              }
            }
          }
        }));
      })(), () => {
        e = !0;
      };
    }, [Ea]);
    function attachmentKey(row) {
      return row?.asset_placement_id || row?.placement_id || row?.attachment_id || row?.resource_id || row?.id || row?.url || '';
    }
    function attachmentIndex(rows, selected) {
      if (!rows?.length) return -1;
      const key = attachmentKey(selected);
      const index = key ? rows.findIndex(row => attachmentKey(row) === key) : -1;
      return index < 0 ? 0 : index;
    }
    function stepAttachment(rows, selected, direction) {
      if (!rows?.length) return null;
      const index = (attachmentIndex(rows, selected) + direction + rows.length) % rows.length;
      return {
        index,
        row: rows[index]
      };
    }
    ;
    const inlinePreviewIndex = attachmentIndex(Ea, De);
    const Fa = inlinePreviewIndex < 0 ? null : Ea[inlinePreviewIndex];
    const moveInlinePreview = direction => {
      const next = stepAttachment(Ea, De, direction);
      if (next) {
        He(next.row);
        Ze(next.index);
      }
    };
    (0, u.useEffect)(() => {
      let e = !1;
      return (async () => {
        if (!Fa || "link" === Fa.kind) return We(null), Fe(!1), void Ne(!1);
        const t = "pdf" === Z(Fa.file_name || "") || ae(Fa.mime_type);
        if (Fe(t), !Fa.storage_path && Fa.is_inherited_model_media && Fa._isPhoto && Fa.url) return We(Fa.url), void Ne(!1);
        if (!Fa.storage_path) return We(null), void Ne(!1);
        Ne(!0);
        try {
          const t = await (0, O.getSignedUrl)({
            bucket: Fa.bucket || F,
            path: Fa.storage_path,
            expiresIn: 1800
          });
          e || We(t || null);
        } catch (t) {
          e || We(null);
        } finally {
          e || Ne(!1);
        }
      })(), () => {
        e = !0;
      };
    }, [Fa]);
    const Va = (0, u.useMemo)(() => {
        if (!De) return [];
        return Array.isArray(De.placements) ? De.placements : [];
      }, [De]),
      Na = !(!l || !n),
      Ua = (0, u.useMemo)(() => !!(Na && De?.attachment_id && Wa?.length) && Wa.some(e => e.attachment_id === De.attachment_id && e.target_type === l && e.target_id === n), [n, l, Na, Wa, De]),
      qa = (0, u.useCallback)(async e => {
        if (!e) return null;
        const t = e.attachment_id || e.id || e.storage_path || e.url || "";
        if (!t) return null;
        if (at.current.has(t)) return at.current.get(t);
        if ("link" === e.kind) {
          const a = Q(e.url) || null;
          return at.current.set(t, a), a;
        }
        if (e.storage_path) try {
          const a = await (0, O.getSignedUrl)({
            bucket: e.bucket || F,
            path: e.storage_path,
            expiresIn: 1800
          });
          return at.current.set(t, a || null), a || null;
        } catch (e) {
          return at.current.set(t, null), null;
        }
        if (e.is_inherited_model_media && e._isPhoto && e.url) {
          const a = Q(e.url) || null;
          return at.current.set(t, a), a;
        }
        return at.current.set(t, null), null;
      }, [O.getSignedUrl]),
      $a = (0, u.useCallback)((e, t) => e ? Object.assign({}, e, {
        id: e.attachment_id || e.id,
        kind: e.kind,
        title: e.title,
        notes: e.notes,
        ai_metadata: e.ai_metadata,
        mime_type: e.mime_type,
        contentType: e.mime_type,
        fileName: e.file_name,
        url: e.url,
        urls: {
          signed: t || null
        },
        bucket: e.bucket,
        storage_path: e.storage_path,
        created_at: e.created_at,
        placement_id: e.asset_placement_id || e.placement_id,
        attachment_id: e.attachment_id,
        is_showcase: e.is_showcase
      }) : null, []),
      Ka = (0, u.useCallback)(async e => {
        if (!e) return;
        const t = N(e),
          a = Math.max(0, (Ea || []).findIndex(e => N(e) === t)),
          s = await qa(e);
        He(e), Ze(a >= 0 ? a : 0), tt($a(e, s)), Xe(!0);
      }, [qa, Ea, $a]);
    (0, u.useEffect)(() => {
      let e = !1;
      return (async () => {
        if (!Je) return;
        const t = (Ea || [])[Ye] || null;
        if (!t) return;
        const a = await qa(t);
        e || tt($a(t, a));
      })(), () => {
        e = !0;
      };
    }, [Je, Ye, Ea, qa, $a]);
    const Ga = (0, u.useRef)(null);
    (0, u.useEffect)(() => {
      const t = e?.params?.attachmentId;
      if (!t || na || Ga.current === a + ':' + t) return;
      const s = (Wa || []).find(e => (e.attachment_id || e.id) === t);
      s && (Ga.current = a + ':' + t, Ka(s).catch(() => f.default.alert('Record unavailable', 'This attachment could not be opened with your current access.')));
    }, [e?.params?.attachmentId, a, na, Wa, Ka]);
    const Qa = (0, u.useCallback)(async e => {
        if (!e) return;
        if ("link" === e.kind) {
          const t = J(e.url || "");
          if (!t) return;
          try {
            if (!(await x.default.canOpenURL(t))) throw new Error("Cannot open this URL on this device.");
            await x.default.openURL(t);
          } catch (e) {
            f.default.alert("Open failed", e?.message || "Could not open link.");
          }
          return;
        }
        const t = await qa(e);
        if (t) try {
          if (!(await x.default.canOpenURL(t))) throw new Error("Cannot open this file on this device.");
          await x.default.openURL(t);
        } catch (e) {
          f.default.alert("Open failed", e?.message || "Could not open attachment.");
        } else f.default.alert("Open failed", "Could not create a signed URL.");
      }, [qa]),
      Ja = (0, u.useCallback)(async e => {
        const t = e?.attachment_id || e?.id;
        if (t) {
          qe(e => Object.assign({}, e, {
            [t]: !0
          }));
          try {
            const a = await (0, H.enrichLinkAttachment)(e, {
              force: !0
            });
            a && Ke(e => Object.assign({}, e, {
              [t]: a
            }));
          } catch (e) {
            f.default.alert("Preview unavailable", (0, H.linkCoverErrorMessage)(e));
          } finally {
            qe(e => {
              const a = Object.assign({}, e);
              return delete a[t], a;
            });
          }
        }
      }, []),
      Xa = (0, u.useCallback)(async () => {
        const e = [...(Ea || []).filter(e => "link" === e?.kind).slice(0, 10)];
        await Promise.all(Array.from({
          length: Math.min(2, e.length)
        }, async () => {
          for (; e.length;) {
            const t = e.shift(),
              a = t.attachment_id || t.id;
            if (a) {
              qe(e => Object.assign({}, e, {
                [a]: !0
              }));
              try {
                const e = await (0, H.enrichLinkAttachment)(t, {
                  force: !0
                });
                e && Ke(t => Object.assign({}, t, {
                  [a]: e
                }));
              } catch (e) {
                console.log("Link cover refresh failed", e?.message || e);
              } finally {
                qe(e => {
                  const t = Object.assign({}, e);
                  return delete t[a], t;
                });
              }
            }
          }
        }));
      }, [Ea]),
      Ya = (0, u.useCallback)(async () => !0, []),
      Za = ((0, u.useCallback)(async () => {
        ma("photo");
      }, [a, be, n, i, l, ca, ma]), (0, u.useCallback)(async () => {
        ma("photo");
      }, [a, be, Ya, n, i, l, ca, ma]), (0, u.useCallback)(async () => {
        ma("file");
      }, [a, be, n, i, l, ca, ma]), (0, u.useCallback)(async ({
        url: e,
        title: t,
        notes: s
      }) => {
        const {
            data: o
          } = await R.supabase.auth.getUser(),
          r = o?.user?.id;
        if (!r) throw new Error("Not signed in.");
        const c = [{
          target_type: "asset",
          target_id: a,
          role: "other"
        }];
        l && n && ("system" === l || "service_record" === l) && c.push({
          target_type: l,
          target_id: n,
          role: i || "other"
        }), await (0, z.createLinkAttachment)({
          userId: r,
          assetId: a,
          url: e,
          title: t,
          notes: s,
          sourceContext: be,
          placements: c
        }), await ca();
      }, [a, be, n, i, l, ca])),
      es = () => {
        Yt || Qt(!0);
      },
      ts = (0, u.useCallback)(async () => {
        if (!De?.attachment_id) return;
        const e = Q(Jt).trim();
        if (!e) return void f.default.alert("Title required", "Add a short title so you can find this later.");
        const t = {
          title: e,
          notes: Q(pa).trim() || null
        };
        if ("link" === De.kind) {
          const e = J(aa);
          if (!e) return void f.default.alert("URL required", "Add a valid link URL.");
          t.url = e;
        }
        try {
          await U(De.attachment_id, t);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: De.attachment_id
            });
          } catch {}
          await ca(), f.default.alert("Saved", "Attachment updated.");
        } catch (e) {
          f.default.alert("Save failed", e?.message || "Could not save changes.");
        }
      }, [a, pa, Jt, aa, ca, De]),
      as = ((0, u.useCallback)(e => {
        e && (He(e), Xt(Q(e.title)), ya(Q(e.notes)), sa(Q(e.url)), Kt(e), qt(!0));
      }, []), (0, u.useCallback)(async e => {
        if (!(De?.asset_placement_id || De?.asset_placement_ids?.length > 0)) return;
        const t = Q(e).trim() || "other";
        try {
          const e = De?.asset_placement_ids?.length ? De.asset_placement_ids : [De.asset_placement_id];
          for (const a of e) a && (await K(a, {
            role: t
          }));
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: De.attachment_id
            });
          } catch {}
          He(e => e ? Object.assign({}, e, {
            role: t
          }) : e), await ca();
        } catch (e) {
          f.default.alert("Role update failed", e?.message || "Could not update this attachment's role.");
        }
      }, [a, ca, De])),
      ss = (0, u.useCallback)(async (e = De) => {
        if (!(e?.asset_placement_id || e?.asset_placement_ids?.length > 0)) return;
        if (await re("Remove from this asset? (Keeps it if used elsewhere.)")) try {
          const t = e?.asset_placement_ids?.length ? e.asset_placement_ids : [e.asset_placement_id];
          for (const e of t) e && (await $(e));
          De?.attachment_id === e?.attachment_id && He(null), await ca();
        } catch (e) {
          f.default.alert("Remove failed", e?.message || "Could not remove from asset.");
        }
      }, [ca, De]),
      ls = (0, u.useCallback)(async () => {
        if (!De?.attachment_id) return;
        const e = Q(Dt).trim(),
          t = Q(Mt).trim(),
          s = Q(Et).trim() || null;
        if (e && t) try {
          if (ba.current) return;
          ba.current = !0, xa(!0), await q({
            attachment_id: De.attachment_id,
            target_type: e,
            target_id: t,
            role: s
          }), Wt(""), Aa(null), za(null);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: De.attachment_id
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Associate failed", e?.message || "Could not add association.");
        } finally {
          ba.current = !1, xa(!1);
        } else f.default.alert("Missing info", "Choose a system or record (or use advanced ID) before attaching.");
      }, [a, ca, De, Mt, Et, Dt, xa]),
      os = (0, u.useCallback)(async () => {
        if (De?.attachment_id && l && n && !Ua) try {
          if (ba.current) return;
          ba.current = !0, xa(!0), await q({
            attachment_id: De.attachment_id,
            target_type: l,
            target_id: n,
            role: i || null
          });
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: De.attachment_id
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Associate failed", e?.message || "Could not attach to this context.");
        } finally {
          ba.current = !1, xa(!1);
        }
      }, [a, Ua, n, i, l, ca, De]),
      rs = (0, u.useCallback)(e => {
        const t = e?.target_type;
        return "system" === t;
      }, []),
      ns = (0, u.useCallback)(e => {
        e?.target_type && e?.target_id && ("system" !== e.target_type ? f.default.alert("Not available yet", "Only system links are wired right now.") : t.navigate("BoatSystemStory", {
          systemId: e.target_id,
          boatId: a,
          boatName: s
        }));
      }, [a, s, t]),
      is = (0, u.useCallback)(async e => {
        if (await re("Remove this association?")) try {
          xa(!0), await $(e);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: De?.attachment_id || null
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Remove failed", e?.message || "Could not remove association.");
        } finally {
          xa(!1);
        }
      }, [a, ca, De?.attachment_id]),
      cs = De?.role ? dt(De.role) : "Pick One Here",
      ds = (0, u.useCallback)(async (e, t = {}) => {
        const s = le(e, a);
        if (s && e?.attachment_id) return {
          attachment_id: e.attachment_id,
          placement: {
            id: s,
            target_type: "asset",
            target_id: a,
            is_showcase: !!e.is_showcase
          }
        };
        if (!a || !e?.is_inherited_model_media || !e?.attachment_id && !e?.source_resource_id) return null;
        const l = await (0, O.ensureAssetMediaPlacement)({
          assetId: a,
          attachmentId: e.attachment_id || null,
          resourceId: e.source_resource_id || null,
          role: t.role || e.role || "showcase",
          isShowcase: t.isShowcase ?? e.is_showcase ?? !1,
          label: e.title || e.asset_label || null
        });
        return at.current.delete(e.attachment_id || e.id || e.url || ""), l;
      }, [a]),
      us = !!De && ("asset" === De.target_type || "system" === De.target_type || De.is_inherited_model_media),
      ms = "link" === De?.kind ? "Link" : De?._isPhoto ? "Photo" : "File",
      hs = (0, u.useCallback)(async () => {
        if (!De || !us) return;
        const e = !De.is_showcase;
        try {
          _a(!0);
          const t = await ds(De, {
              role: e ? "showcase" : De.role || "model_media",
              isShowcase: e
            }),
            s = t?.attachment_id || De.attachment_id;
          if (!s) return;
          await G({
            attachment_id: s,
            target_type: "asset",
            target_id: a,
            is_showcase: e
          }), He(a => a && (a.attachment_id || a.id) === (De.attachment_id || De.id) ? Object.assign({}, a, {
            attachment_id: s,
            asset_placement_id: t?.placement?.id || a.asset_placement_id,
            is_showcase: e
          }) : a);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: s
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Showcase update failed", e?.message || "Could not update showcase flag.");
        } finally {
          _a(!1);
        }
      }, [a, us, ds, ca, De]),
      fs = (0, u.useCallback)(async (e = De) => {
        if (!a || !e?._isPhoto || keeprHeroInFlight.current) return;
        if (keeprChildHeroScope && !keeprSystemHeroId) {
          f.default.alert("Choose a hero from its asset or System", "A service record cannot change the parent asset hero.");
          return;
        }
        keeprHeroInFlight.current = true;
        try {
          if (keeprSystemHeroId) {
            _a(true);
            const attachmentId = e.attachment_id || e.id;
            if (!attachmentId || e.is_inherited_model_media) throw new Error("Choose a saved photo for this System.");
            const result = await R.supabase.from("systems")
              .update({hero_attachment_id: attachmentId})
              .eq("id", keeprSystemHeroId).eq("asset_id", a)
              .select("id,hero_attachment_id").single();
            if (result.error) throw result.error;
            if (result.data?.id !== keeprSystemHeroId || result.data?.hero_attachment_id !== attachmentId) throw new Error("The System hero could not be verified.");
            keeprSetSystemHero({systemId: keeprSystemHeroId, attachmentId});
            try { p.default.emit("keepr:attachment:updated", {assetId:a, systemId:keeprSystemHeroId, attachmentId}); } catch {}
            try { await ca(); } catch {}
            return;
          }
          if (!e.is_showcase && !(await re("Make hero and add to Showcase? This image will be visible to people who can view this asset's Showcase, including anyone with the public link when Public Story is on."))) return;
          _a(true);
          const result = await ds(e, {
            role: e.role || "other",
            isShowcase: false
          });
          const placementId = result?.placement?.id || le(e, a),
            attachmentId = result?.attachment_id || e.attachment_id;
          if (!placementId) throw new Error("This image needs an existing asset placement before it can be a hero.");
          await B.setKacHero({
            assetId: a,
            placementId,
            addToShowcase: !e.is_showcase,
            showcaseConsent: !e.is_showcase,
            actorContext: {
              origin: "asset_media_make_hero",
              ...(Ca ? {
                organization_id: ge
              } : {})
            }
          });
          Sa(placementId);
          He(previous => previous && (previous.attachment_id || previous.id) === (e.attachment_id || e.id) ? Object.assign({}, previous, {
            attachment_id: attachmentId || previous.attachment_id,
            asset_placement_id: placementId,
            is_showcase: true
          }) : previous);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId
            });
          } catch {}
          try {
            await ca();
          } catch {}
        } catch (error) {
          f.default.alert("Hero update failed", error?.message || "Could not set this photo as Hero.");
        } finally {
          keeprHeroInFlight.current = false;
          _a(false);
        }
      }, [a, ds, Ca, ge, ca, De, keeprSystemHeroId, keeprChildHeroScope]),
      ps = (0, u.useCallback)(() => {
        fs(De);
      }, [fs, De]),
      ys = (0, u.useCallback)(async () => {
        if (!keeprChildHeroScope && a && Ca) try {
          _a(!0), await (0, B.clearKeeprSpaceAssetHero)({
            assetId: a,
            organizationId: ge
          }), Sa(null);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Hero update failed", e?.message || "Could not clear this KAC Hero.");
        } finally {
          _a(!1);
        }
      }, [a, Ca, ge, ca, keeprChildHeroScope]),
      gs = (0, u.useMemo)(() => Je && (Ea || [])[Ye] || null, [Ea, Ye, Je]),
      xs = (0, u.useCallback)(e => {
        e && (Xe(!1), t.navigate("ProofBuilder", {
          assetId: a,
          assetName: s,
          attachmentId: e.attachment_id || e.id,
          role: e.role,
          returnRoute: "AssetAttachments",
          assetName: s,
          kac: V,
          organizationId: ge,
          workspaceId: X,
          relationshipRole: ue,
          teamMemberType: he,
          systemsRole: fe,
          parentRoute: pe,
          targetType: It || l || void 0,
          targetId: Rt || n || void 0,
          targetRole: i || e.role || void 0
        }));
      }, [a, s, Rt, It, n, i, l, V, t, ge, pe, ue, fe, he, X]),
      bs = (0, u.useCallback)(async e => {
        if (!e || !a) return;
        const t = !e.is_showcase;
        try {
          _a(!0);
          const s = await ds(e, {
              role: t ? "showcase" : e.role || "model_media",
              isShowcase: t
            }),
            l = s?.attachment_id || e.attachment_id;
          if (!l) return;
          await G({
            attachment_id: l,
            target_type: "asset",
            target_id: a,
            is_showcase: t
          }), tt(a => a && (a.attachment_id || a.id) === (e.attachment_id || e.id) ? Object.assign({}, a, {
            attachment_id: l,
            asset_placement_id: s?.placement?.id || a.asset_placement_id,
            is_showcase: t
          }) : a), He(a => a && (a.attachment_id || a.id) === (e.attachment_id || e.id) ? Object.assign({}, a, {
            attachment_id: l,
            asset_placement_id: s?.placement?.id || a.asset_placement_id,
            is_showcase: t
          }) : a);
          try {
            p.default.emit("keepr:attachment:updated", {
              assetId: a,
              attachmentId: l
            });
          } catch {}
          await ca();
        } catch (e) {
          f.default.alert("Showcase update failed", e?.message || "Could not update showcase flag.");
        } finally {
          _a(!1);
        }
      }, [a, ds, ca]),
      js = (0, u.useCallback)((e, t) => (0, W.jsx)(v.default, {
        style: [me.showcaseStarButton, e?.is_showcase && me.showcaseStarButtonActive, ja && {
          opacity: .55
        }, t],
        onPress: t => {
          t?.stopPropagation?.(), bs(e);
        },
        disabled: ja,
        accessibilityRole: "button",
        accessibilityLabel: e?.is_showcase ? "Remove from Showcase" : "Add to Showcase",
        children: (0, W.jsx)(d.Ionicons, {
          name: e?.is_showcase ? "star" : "star-outline",
          size: 19,
          color: e?.is_showcase ? "#F59E0B" : A.colors.textSecondary
        })
      }), [ja, bs]),
      _s = (0, u.useCallback)((e, t) => {
        const s = le(e, a);
        if (!e?._isPhoto || (keeprChildHeroScope && !keeprSystemHeroId) || (keeprSystemHeroId && e.is_inherited_model_media)) return null;
        const l = keeprSystemHeroId ? keeprSystemHero?.systemId === keeprSystemHeroId && keeprSystemHero?.attachmentId === (e.attachment_id || e.id) : va && s === va,
          o = Boolean(l && Ca && !keeprChildHeroScope);
        return (0, W.jsxs)(k.default, {
          style: me.heroDesignationGroup,
          children: [(0, W.jsxs)(v.default, {
            style: [me.heroDesignationButton, l && me.heroDesignationButtonActive, ja && {
              opacity: .55
            }, t],
            onPress: t => {
              t?.stopPropagation?.(), fs(e);
            },
            disabled: ja || l,
            accessibilityRole: "button",
            accessibilityLabel: l ? (keeprSystemHeroId ? "Current System hero" : "Current asset hero") : (keeprSystemHeroId ? "Make System hero" : "Make asset hero"),
            children: [(0, W.jsx)(d.Ionicons, {
              name: l ? "image" : "image-outline",
              size: 18,
              color: l ? "#FFFFFF" : A.colors.primary
            }), (0, W.jsx)(S.default, {
              style: [me.heroDesignationText, l && me.heroDesignationTextActive],
              children: l ? "Current hero" : keeprSystemHeroId ? "Make System hero" : "Make asset hero"
            })]
          }), o ? (0, W.jsx)(v.default, {
            style: [me.heroClearButton, ja && {
              opacity: .55
            }],
            onPress: e => {
              e?.stopPropagation?.(), ys();
            },
            disabled: ja,
            accessibilityRole: "button",
            accessibilityLabel: "Clear KAC Hero",
            children: (0, W.jsx)(S.default, {
              style: me.heroClearText,
              children: "Clear"
            })
          }) : null]
        });
      }, [a, va, ys, fs, Ca, ja, keeprSystemHeroId, keeprChildHeroScope, keeprSystemHero]);
    return (0, W.jsxs)(I.SafeAreaView, {
      testID: "asset-attachments",
      style: [P.layoutStyles.screen, me.screen],
      children: [(0, W.jsx)(c.default, {
        target: ea,
        onOpenRelated: e => {
          ta(null), t.navigate('CreateReminder', {
            reminderId: e.id,
            assetId: e.asset_id,
            planId: e.plan_id || void 0,
            configure: !1
          });
        },
        onOpenPlan: e => {
          ta(null), t.navigate('OwnerPlans', {
            planId: e.id,
            assetId: e.asset_id,
            assetName: e.asset_name
          });
        },
        currentAssetId: a,
        applyLabel: "Save attachment context",
        onClose: () => ta(null),
        onApply: async e => {
          const t = ea?.attachment_id;
          if (!t) throw Error('missing_attachment');
          const {
            data: s,
            error: l
          } = await R.supabase.auth.getUser();
          if (l || !s?.user?.id) throw Error('not_signed_in');
          const {
            data: o,
            error: r
          } = await R.supabase.from('attachments').select('id,owner_user_id,asset_id').eq('id', t).eq('owner_user_id', s.user.id).single();
          if (r || o?.asset_id !== a) throw Error('attachment_changed');
          await U(t, {
            title: e.title,
            notes: e.notes
          }), e.system && e.asset?.id === a && (await q({
            attachment_id: t,
            target_type: 'system',
            target_id: e.system.id,
            role: 'other'
          }));
          const {
            data: n,
            error: i
          } = await R.supabase.from('attachments').select('title,notes').eq('id', t).single();
          if (i || n.title !== e.title || n.notes !== e.notes) throw Error('read_back_failed');
          await ca();
        }
      }), De?.attachment_id && (0, W.jsx)(v.default, {
        accessibilityRole: "button",
        onPress: () => ta({
          attachment_id: De.attachment_id
        }),
        style: {
          padding: 14,
          backgroundColor: '#edf4fc',
          borderRadius: 12,
          margin: 12
        },
        children: (0, W.jsx)(S.default, {
          style: {
            color: '#17569b',
            fontWeight: '700'
          },
          children: "Suggest attachment context with KAI"
        })
      }), (0, W.jsx)(M.default, {
        visible: Je,
        attachment: et,
        collection: Ea,
        index: Ye,
        onIndexChange: index => {
          const row = Ea[index] || null;
          Ze(index);
          He(row);
          tt(row ? $a(row, null) : null);
        },
        onClose: () => Xe(!1),
        onDelete: gs ? () => ss(gs) : null,
        deleteNeedsConfirmation: !1,
        onEditContext: gs ? () => xs(gs) : null,
        onToggleShowcase: gs ? () => bs(gs) : null,
        showcaseBusy: ja,
        assetId: a,
        assetName: s,
        onMakeHero: gs?._isPhoto && (!keeprChildHeroScope || keeprSystemHeroId) && !(keeprSystemHeroId && gs.is_inherited_model_media) ? () => fs(gs) : undefined,
        heroLabel: keeprSystemHeroId ? "Make System hero" : "Make asset hero",
        isCurrentHero: keeprSystemHeroId ? !!gs && keeprSystemHero?.systemId === keeprSystemHeroId && keeprSystemHero?.attachmentId === (gs.attachment_id || gs.id) : !!gs && !!va && va === le(gs, a),
        heroBusy: ja
      }), (0, W.jsxs)(k.default, {
        style: {
          width: 0,
          height: 0,
          overflow: "hidden"
        },
        children: [(0, W.jsx)("input", {
          ref: ua,
          type: "file",
          accept: "image/*",
          onChange: e => fa(e, "photo")
        }), (0, W.jsx)("input", {
          ref: da,
          type: "file",
          accept: "*/*",
          onChange: e => fa(e, "file")
        })]
      }), (0, W.jsxs)(g.default, {
        style: {
          flex: 1
        },
        behavior: void 0,
        children: [(0, W.jsxs)(k.default, {
          testID: "attachment-header",
          style: me.headerRow,
          children: [(0, W.jsxs)(v.default, {
            accessibilityRole: "button",
            onPress: async () => {
              "KeeprSpaceBoat" === ye && a ? t.navigate("KeeprSpaceModule", {
                screen: "KeeprSpaceBoat",
                params: {
                  assetId: a,
                  boatId: a,
                  kac: V,
                  organizationId: ge,
                  stewardshipId: e?.params?.stewardshipId || null,
                  parentRoute: pe,
                  workspaceId: X
                }
              }) : "BoatStory" === ye && a ? t.navigate("BoatStory", {
                assetId: a,
                boatId: a,
                kac: V,
                organizationId: ge,
                workspaceId: X,
                relationshipRole: ue,
                teamMemberType: he,
                systemsRole: fe,
                parentRoute: pe
              }) : await (async () => {
                const openHomeSystem = () => {
                  const {
                    routes,
                    index
                  } = t.getState();
                  const previous = routes[index - 1];
                  if (previous?.name === "HomeSystemStory" && (previous.params?.homeId ?? previous.params?.assetId) === a && previous.params?.systemId === kt) {
                    t.goBack();
                    return;
                  }
                  t.replace("HomeSystemStory", {
                    homeId: a,
                    homeName: s,
                    systemId: kt,
                    systemName: Pt || undefined
                  });
                };
                if (ye === "HomeSystemStory" && a && kt) {
                  openHomeSystem();
                  return;
                }
                if ((typeof window === "undefined" || window.history.length > 1) && t?.canGoBack?.()) {
                  t.goBack();
                  return;
                }
                if (a && Tt === "system" && kt) {
                  try {
                    const {
                      data
                    } = await R.supabase.from("assets").select("type").eq("id", a).maybeSingle();
                    if (data?.type === "home") {
                      openHomeSystem();
                      return;
                    }
                  } catch (error) {
                    console.warn("Could not resolve attachment return route", error);
                  }
                }
                t.navigate("RootTabs", {
                  screen: "Dashboard"
                });
              })();
            },
            style: me.backButton,
            children: [(0, W.jsx)(d.Ionicons, {
              name: "chevron-back",
              size: 18,
              color: A.colors.textPrimary
            }), (0, W.jsx)(S.default, {
              style: me.backLabel,
              children: "Back"
            })]
          }), (0, W.jsxs)(k.default, {
            style: me.headerCenter,
            children: [(0, W.jsx)(S.default, {
              style: me.assetTitle,
              numberOfLines: 1,
              ellipsizeMode: "tail",
              children: s
            }), (0, W.jsx)(S.default, {
              style: me.assetSubtitle,
              numberOfLines: 1,
              children: At ? `Attachments \u2022 ${Pt}` : "Attachments"
            })]
          }), (0, W.jsxs)(k.default, {
            style: me.headerRight,
            children: [(0, W.jsx)(v.default, {
              onPress: ca,
              style: me.smallIconBtn,
              disabled: na || Yt,
              accessibilityLabel: "Refresh attachments",
              children: na ? (0, W.jsx)(h.default, {
                size: "small",
                color: A.colors.textSecondary
              }) : (0, W.jsx)(d.Ionicons, {
                name: "refresh",
                size: 28,
                color: A.colors.textSecondary
              })
            }), ke ? null : (0, W.jsx)(k.default, {
              style: {
                position: "relative"
              },
              children: (0, W.jsx)(v.default, {
                onPress: e => {
                  e?.stopPropagation?.(), es();
                },
                style: [me.circleBtn, me.circleBtnPrimary, Yt && {
                  opacity: .7
                }],
                accessibilityLabel: "Add",
                disabled: Yt,
                children: Yt ? (0, W.jsx)(h.default, {
                  color: "#fff"
                }) : (0, W.jsx)(d.Ionicons, {
                  name: "attach-outline",
                  size: 30,
                  color: "#fff"
                })
              })
            })]
          })]
        }), (At || "none" === je) && Lt ? (0, W.jsxs)(k.default, {
          style: me.scopeBar,
          children: [(0, W.jsxs)(k.default, {
            style: {
              flexDirection: "row",
              alignItems: "center",
              flex: 1
            },
            children: [(0, W.jsx)(d.Ionicons, {
              name: At ? "funnel-outline" : "information-circle-outline",
              size: 16,
              color: A.colors.textSecondary,
              style: {
                marginRight: 8
              }
            }), At ? (0, W.jsxs)(S.default, {
              style: me.scopeText,
              numberOfLines: 2,
              children: ["Viewing only: ", "system" === It ? "System" : "Record", " \u2014 ", Pt]
            }) : (0, W.jsx)(S.default, {
              style: me.scopeText,
              numberOfLines: 2,
              children: "Showing all attachments (scope cleared)"
            })]
          }), At ? (0, W.jsx)(v.default, {
            onPress: () => _e("none"),
            style: me.scopeAction,
            children: (0, W.jsx)(S.default, {
              style: me.scopeActionText,
              children: "Show all"
            })
          }) : (0, W.jsx)(v.default, {
            onPress: () => _e(null),
            style: me.scopeAction,
            children: (0, W.jsx)(S.default, {
              style: me.scopeActionText,
              children: "Back to scope"
            })
          })]
        }) : null, (0, W.jsxs)(k.default, {
          testID: "attachment-filters",
          style: me.filtersRow,
          children: [(0, W.jsx)(k.default, {
            style: {
              flex: 1
            },
            children: (0, W.jsx)(C.default, {
              value: st,
              onChangeText: lt,
              placeholder: "Search title, notes, filename, URL\u2026",
              style: me.search,
              autoCapitalize: "none",
              autoCorrect: !1
            })
          }), (0, W.jsxs)(k.default, {
            style: me.pillGroup,
            children: [(0, W.jsx)(v.default, {
              onPress: () => rt("newest"),
              style: [me.pill, "newest" === ot && me.pillActive],
              children: (0, W.jsx)(S.default, {
                style: [me.pillText, "newest" === ot && me.pillTextActive],
                children: "Newest"
              })
            }), (0, W.jsx)(v.default, {
              onPress: () => rt("oldest"),
              style: [me.pill, "oldest" === ot && me.pillActive],
              children: (0, W.jsx)(S.default, {
                style: [me.pillText, "oldest" === ot && me.pillTextActive],
                children: "Oldest"
              })
            }), (0, W.jsx)(v.default, {
              onPress: () => rt("title"),
              style: [me.pill, "title" === ot && me.pillActive],
              children: (0, W.jsx)(S.default, {
                style: [me.pillText, "title" === ot && me.pillTextActive],
                children: "Title"
              })
            })]
          }), (0, W.jsx)(v.default, {
            onPress: () => Qe(e => !e),
            style: [me.pill, Ge && me.pillActive, {
              marginLeft: 8
            }],
            children: (0, W.jsx)(S.default, {
              style: [me.pillText, Ge && me.pillTextActive],
              children: Ge ? "Hide Preview" : "Show Preview"
            })
          })]
        }), (0, W.jsxs)(k.default, {
          testID: "attachment-filters",
          style: me.filtersRow,
          children: [(0, W.jsx)(S.default, {
            style: me.filterLabel,
            children: "Filters:"
          }), (0, W.jsxs)(v.default, {
            style: [me.filterButton, {
              marginRight: 8
            }],
            onPress: () => pt(!0),
            children: [(0, W.jsx)(d.Ionicons, {
              name: "pricetag-outline",
              size: 14,
              color: A.colors.textSecondary,
              style: {
                marginRight: 6
              }
            }), (0, W.jsxs)(S.default, {
              style: me.filterButtonText,
              children: ["Role: ", "all" === nt ? "All" : dt(nt)]
            }), (0, W.jsx)(d.Ionicons, {
              name: "chevron-down",
              size: 14,
              color: A.colors.textSecondary,
              style: {
                marginLeft: 6
              }
            })]
          }), (0, W.jsxs)(v.default, {
            style: [me.filterButton, zt && {
              opacity: .6
            }],
            onPress: () => {
              zt || gt(!0);
            },
            disabled: zt,
            children: [(0, W.jsx)(d.Ionicons, {
              name: "git-branch-outline",
              size: 14,
              color: A.colors.textSecondary,
              style: {
                marginRight: 6
              }
            }), (0, W.jsxs)(S.default, {
              style: me.filterButtonText,
              numberOfLines: 1,
              children: ["System: ", "all" === Bt ? "All" : Ot || "Selected"]
            }), (0, W.jsx)(d.Ionicons, {
              name: zt ? "lock-closed-outline" : "chevron-down",
              size: 14,
              color: A.colors.textSecondary,
              style: {
                marginLeft: 6
              }
            })]
          })]
        }), (0, W.jsxs)(_.default, {
          contentContainerStyle: me.page,
          keyboardShouldPersistTaps: "handled",
          children: [Ge && (0, W.jsx)(k.default, {
            testID: "attachment-inline-preview",
            style: me.previewCard,
            children: [Fa && (0, W.jsxs)(k.default, {
              testID: "attachment-inline-navigation",
              style: {
                flexDirection: "row",
                alignItems: "center",
                gap: 8,
                padding: 12
              },
              children: [(0, W.jsx)(v.default, {
                accessibilityRole: "button",
                accessibilityLabel: "Previous preview attachment",
                disabled: Ea.length < 2,
                onPress: () => moveInlinePreview(-1),
                style: {
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  borderWidth: 1,
                  borderColor: "#CBD5E1",
                  backgroundColor: "#fff",
                  alignItems: "center",
                  justifyContent: "center"
                },
                children: (0, W.jsx)(d.Ionicons, {
                  name: "chevron-back",
                  size: 22,
                  color: A.colors.textPrimary
                })
              }), (0, W.jsxs)(k.default, {
                style: {
                  flex: 1,
                  minWidth: 0
                },
                children: [(0, W.jsx)(S.default, {
                  style: {
                    fontSize: 14,
                    fontWeight: "700",
                    textAlign: "center"
                  },
                  numberOfLines: 2,
                  children: Fa.title || Fa.file_name || "Attachment"
                }), (0, W.jsxs)(S.default, {
                  style: {
                    fontSize: 12,
                    textAlign: "center"
                  },
                  children: [inlinePreviewIndex + 1, " of ", Ea.length]
                })]
              }), (0, W.jsx)(v.default, {
                accessibilityRole: "button",
                accessibilityLabel: "Next preview attachment",
                disabled: Ea.length < 2,
                onPress: () => moveInlinePreview(1),
                style: {
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  borderWidth: 1,
                  borderColor: "#CBD5E1",
                  backgroundColor: "#fff",
                  alignItems: "center",
                  justifyContent: "center"
                },
                children: (0, W.jsx)(d.Ionicons, {
                  name: "chevron-forward",
                  size: 22,
                  color: A.colors.textPrimary
                })
              })]
            }), na && 0 === Ea.length ? (0, W.jsxs)(k.default, {
              style: me.previewLoading,
              children: [(0, W.jsx)(h.default, {}), (0, W.jsx)(S.default, {
                style: {
                  marginTop: 8,
                  color: A.colors.textSecondary
                },
                children: "Loading\u2026"
              })]
            }) : Fa ? "link" === Fa.kind ? (0, W.jsx)(k.default, {
              style: me.previewLinkCard,
              children: (0, W.jsx)(D.default, {
                attachment: Fa,
                loading: !!Ue[Fa.attachment_id || Fa.id],
                onPress: () => Ka(Fa),
                onOpen: () => Qa(Fa),
                onRetry: () => Ja(Fa)
              })
            }) : Fa._isPhoto ? (0, W.jsx)(v.default, {
              activeOpacity: .95,
              onPress: () => Ka(Fa),
              style: me.previewTouch,
              children: Me ? (0, W.jsx)(y.default, {
                source: {
                  uri: Me
                },
                style: me.previewImage,
                resizeMode: "contain"
              }) : (0, W.jsxs)(k.default, {
                style: me.previewEmpty,
                children: [(0, W.jsx)(d.Ionicons, {
                  name: "image-outline",
                  size: 28,
                  color: A.colors.textSecondary
                }), (0, W.jsx)(S.default, {
                  style: me.previewEmptyTitle,
                  children: "Preview not available"
                }), (0, W.jsx)(S.default, {
                  style: me.previewEmptySub,
                  children: "Tap to open."
                })]
              })
            }) : (0, W.jsxs)(v.default, {
              activeOpacity: .95,
              onPress: () => Ka(Fa),
              style: me.previewDoc,
              children: [(0, W.jsx)(d.Ionicons, {
                name: "document-text-outline",
                size: 28,
                color: A.colors.textSecondary
              }), (0, W.jsx)(S.default, {
                style: me.previewDocTitle,
                numberOfLines: 1,
                children: Fa.file_name
              }), (0, W.jsx)(S.default, {
                style: me.previewDocSub,
                children: Ee && E ? "Select an attachment to load in the preview panel." : "Select an attachment to open."
              }), Ee && E && (0, W.jsx)(k.default, {
                style: me.previewPdfWrapper,
                children: Ve ? (0, W.jsx)(k.default, {
                  style: me.previewLoading,
                  children: (0, W.jsx)(h.default, {})
                }) : Me ? (0, W.jsx)("iframe", {
                  title: "PDF preview",
                  src: Me,
                  style: me.previewPdfFrame
                }) : (0, W.jsx)(S.default, {
                  style: me.previewDocSub,
                  children: "Preview not available. Tap to open."
                })
              })]
            }) : (0, W.jsxs)(k.default, {
              style: me.previewEmpty,
              children: [(0, W.jsx)(d.Ionicons, {
                name: "attach-outline",
                size: 28,
                color: A.colors.textSecondary
              }), (0, W.jsx)(S.default, {
                style: me.previewEmptyTitle,
                children: "Nothing here yet"
              }), (0, W.jsx)(S.default, {
                style: me.previewEmptySub,
                children: "Tap \u201c+\u201d to add your first attachment."
              })]
            })]
          }), (0, W.jsxs)(k.default, {
            testID: "attachment-tabs",
            style: me.tabRow,
            children: [[["all", "All"], ["photo", "Photos"], ["file", "Files"], ["link", "Links"], ["showcase", "Showcase"]].map(([e, t]) => (0, W.jsx)(v.default, {
              onPress: () => {
                Ae(e), He(null);
              },
              style: [me.tab, Pe === e && me.tabActive],
              children: (0, W.jsx)(S.default, {
                style: [me.tabText, Pe === e && me.tabTextActive],
                children: t
              })
            }, e)), (0, W.jsx)(v.default, {
              testID: "attachment-preview-secondary",
              onPress: () => Qe(e => !e),
              style: [me.pill, Ge && me.pillActive, {
                marginLeft: 8
              }],
              children: (0, W.jsx)(S.default, {
                style: [me.pillText, Ge && me.pillTextActive],
                children: Ge ? "Hide Preview" : "Show Preview"
              })
            })]
          }), ["showcase", "photo", "all"].includes(Pe) ? (0, W.jsx)(k.default, {
            testID: "attachment-sources",
            style: me.sourceLaneRow,
            children: [["all", "All sources"], ["oem", "OEM"], ["dealer", "Dealer"], ["owner", "Owner"]].map(([e, t]) => (0, W.jsx)(v.default, {
              onPress: () => ze(e),
              style: [me.sourceLanePill, Le === e && me.sourceLanePillActive],
              children: (0, W.jsx)(S.default, {
                style: [me.sourceLanePillText, Le === e && me.sourceLanePillTextActive],
                children: t
              })
            }, e))
          }) : null, ke ? (0, W.jsxs)(k.default, {
            style: [me.grid],
            children: [Gt ? (0, W.jsx)(b.default, {
              transparent: !0,
              animationType: "fade",
              onRequestClose: () => Qt(!1),
              children: (0, W.jsx)(j.default, {
                style: me.addMenuOverlay,
                onPress: () => Qt(!1),
                children: (0, W.jsxs)(j.default, {
                  style: me.addMenuModal,
                  onPress: e => e?.stopPropagation?.(),
                  children: [(0, W.jsx)(S.default, {
                    style: me.addMenuItem,
                    children: "Upload an Attachment Type"
                  }), (0, W.jsxs)(v.default, {
                    style: me.addMenuItem,
                    onPress: () => ma("photo"),
                    children: [(0, W.jsx)(d.Ionicons, {
                      name: "image-outline",
                      size: 18,
                      color: A.colors.textPrimary
                    }), (0, W.jsx)(S.default, {
                      style: me.addMenuText,
                      children: "Photo"
                    })]
                  }), (0, W.jsxs)(v.default, {
                    style: me.addMenuItem,
                    onPress: () => ma("file"),
                    children: [(0, W.jsx)(d.Ionicons, {
                      name: "document-outline",
                      size: 18,
                      color: A.colors.textPrimary
                    }), (0, W.jsx)(S.default, {
                      style: me.addMenuText,
                      children: "File"
                    })]
                  }), (0, W.jsxs)(v.default, {
                    style: me.addMenuItem,
                    onPress: () => {
                      Qt(!1), Nt(!0);
                    },
                    children: [(0, W.jsx)(d.Ionicons, {
                      name: "link-outline",
                      size: 18,
                      color: A.colors.textPrimary
                    }), (0, W.jsx)(S.default, {
                      style: me.addMenuText,
                      children: "Link"
                    })]
                  })]
                })
              })
            }) : null, (0, W.jsx)(k.default, {
              style: me.leftCol,
              children: (0, W.jsxs)(k.default, {
                style: me.card,
                children: [(0, W.jsxs)(k.default, {
                  style: me.cardHeaderRow,
                  children: [(0, W.jsx)(S.default, {
                    style: me.cardTitle,
                    children: "Attachments"
                  }), ke ? (0, W.jsxs)(k.default, {
                    style: me.cardHeaderActions,
                    children: ["link" === Pe ? (0, W.jsxs)(v.default, {
                      onPress: Xa,
                      style: me.refreshCoversBtn,
                      disabled: Object.keys(Ue).length > 0,
                      accessibilityLabel: "Refresh visible link covers",
                      children: [(0, W.jsx)(d.Ionicons, {
                        name: "refresh-outline",
                        size: 14,
                        color: A.colors.primary
                      }), (0, W.jsx)(S.default, {
                        style: me.refreshCoversText,
                        children: "Refresh Covers"
                      })]
                    }) : null, (0, W.jsx)(v.default, {
                      onPress: e => {
                        e?.stopPropagation?.(), es();
                      },
                      style: me.smallIconBtn,
                      disabled: na || Yt,
                      accessibilityLabel: "Upload attachment",
                      children: Yt ? (0, W.jsx)(h.default, {
                        size: "small",
                        color: A.colors.textSecondary
                      }) : (0, W.jsxs)(k.default, {
                        style: me.smallIconBtnContent,
                        children: [(0, W.jsx)(S.default, {
                          style: me.smallIconBtnText,
                          children: "Upload Attachments"
                        }), (0, W.jsx)(d.Ionicons, {
                          name: "attach-outline",
                          size: 28,
                          color: A.colors.textSecondary
                        })]
                      })
                    }), (0, W.jsx)(v.default, {
                      onPress: ca,
                      style: me.smallIconBtn,
                      disabled: na || Yt,
                      accessibilityLabel: "Refresh attachments",
                      children: na ? (0, W.jsx)(h.default, {
                        size: "small",
                        color: A.colors.textSecondary
                      }) : (0, W.jsx)(d.Ionicons, {
                        name: "refresh",
                        size: 28,
                        color: A.colors.textSecondary
                      })
                    })]
                  }) : (0, W.jsxs)(k.default, {
                    style: me.cardHeaderActions,
                    children: ["link" === Pe ? (0, W.jsx)(v.default, {
                      onPress: Xa,
                      style: me.smallIconBtn,
                      disabled: Object.keys(Ue).length > 0,
                      accessibilityLabel: "Refresh visible link covers",
                      children: (0, W.jsx)(d.Ionicons, {
                        name: "sparkles-outline",
                        size: 16,
                        color: A.colors.primary
                      })
                    }) : null, (0, W.jsx)(v.default, {
                      onPress: ca,
                      style: me.smallIconBtn,
                      disabled: na || Yt,
                      accessibilityLabel: "Refresh attachments",
                      children: (0, W.jsx)(d.Ionicons, {
                        name: "refresh",
                        size: 16,
                        color: A.colors.textSecondary
                      })
                    })]
                  })]
                }), a ? ia ? (0, W.jsxs)(k.default, {
                  children: [(0, W.jsx)(S.default, {
                    style: me.emptyText,
                    children: "Could not load attachments."
                  }), (0, W.jsx)(v.default, {
                    accessibilityRole: "button",
                    onPress: ca,
                    children: (0, W.jsx)(S.default, {
                      style: me.emptyText,
                      children: "Retry"
                    })
                  })]
                }) : na && 0 === Ea.length ? (0, W.jsxs)(k.default, {
                  style: {
                    paddingVertical: 18,
                    alignItems: "center"
                  },
                  children: [(0, W.jsx)(h.default, {}), (0, W.jsx)(S.default, {
                    style: [me.emptyText, {
                      marginTop: 10
                    }],
                    children: "Loading\u2026"
                  })]
                }) : 0 === Ea.length ? (0, W.jsx)(S.default, {
                  style: me.emptyText,
                  children: "Nothing here yet."
                }) : (0, W.jsx)(_.default, {
                  style: me.leftListScroll,
                  contentContainerStyle: me.leftListContent,
                  showsVerticalScrollIndicator: !0,
                  children: Ea.map(e => {
                    const t = N(De) === N(e);
                    return "link" === e.kind ? (0, W.jsx)(D.default, {
                      attachment: e,
                      selected: t,
                      loading: !!Ue[e.attachment_id || e.id],
                      onPress: () => Ka(e),
                      onOpen: () => Qa(e),
                      onRetry: () => Ja(e),
                      leftAction: js(e),
                      rightActions: (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(v.default, {
                          style: me.rowAction,
                          onPress: () => xs(e),
                          accessibilityLabel: "Proof Builder",
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "document-text-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        }), (0, W.jsx)(v.default, {
                          style: me.rowAction,
                          onPress: () => Qa(e),
                          accessibilityLabel: "Open attachment",
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "open-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        }), (0, W.jsx)(v.default, {
                          style: me.rowAction,
                          onPress: t => {
                            t?.stopPropagation?.(), ss(e);
                          },
                          accessibilityLabel: "Remove attachment",
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "trash-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        })]
                      })
                    }, N(e)) : (0, W.jsxs)(v.default, {
                      style: [me.row, t && me.rowSelected],
                      onPress: () => Ka(e),
                      children: [(0, W.jsxs)(k.default, {
                        style: me.rowLeft,
                        children: [js(e), (0, W.jsxs)(k.default, {
                          style: {
                            flex: 1
                          },
                          children: [(0, W.jsx)(S.default, {
                            style: me.rowTitle,
                            numberOfLines: 1,
                            children: e.title
                          }), (0, W.jsx)(S.default, {
                            style: me.rowSub,
                            numberOfLines: 1,
                            children: "link" === e.kind ? Q(e.url) : e.file_name
                          }), !!e.attribution && (0, W.jsx)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: e.attribution
                          }), !!e.provenance_label && e.provenance_label !== e.attribution && (0, W.jsx)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: e.provenance_label
                          }), (0, W.jsxs)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: ["Added: ", se(e.created_at)]
                          })]
                        })]
                      }), (0, W.jsxs)(k.default, {
                        style: me.rowRight,
                        children: [(0, W.jsx)(oe, {
                          text: e.badge
                        }), (0, W.jsx)(oe, {
                          text: e.source_lane_label
                        }), _s(e), (0, W.jsxs)(k.default, {
                          style: me.rowRight,
                          children: [(0, W.jsx)(v.default, {
                            style: me.rowAction,
                            onPress: () => xs(e),
                            accessibilityLabel: "Proof Builder",
                            children: (0, W.jsx)(d.Ionicons, {
                              name: "document-text-outline",
                              size: 18,
                              color: A.colors.textSecondary
                            })
                          }), (0, W.jsx)(v.default, {
                            style: me.rowAction,
                            onPress: () => Qa(e),
                            accessibilityLabel: "Open attachment",
                            children: (0, W.jsx)(d.Ionicons, {
                              name: "open-outline",
                              size: 18,
                              color: A.colors.textSecondary
                            })
                          }), (0, W.jsx)(v.default, {
                            style: me.rowAction,
                            onPress: t => {
                              t?.stopPropagation?.(), ss(e);
                            },
                            accessibilityLabel: "Remove attachment",
                            children: (0, W.jsx)(d.Ionicons, {
                              name: "trash-outline",
                              size: 18,
                              color: A.colors.textSecondary
                            })
                          })]
                        })]
                      })]
                    }, N(e));
                  })
                }) : (0, W.jsx)(S.default, {
                  style: me.emptyText,
                  children: "Missing assetId. Please go back and re-open this screen."
                })]
              })
            }), (0, W.jsx)(k.default, {
              style: me.rightCol,
              children: (0, W.jsx)(k.default, {
                style: me.card,
                children: De ? (0, W.jsxs)(W.Fragment, {
                  children: [(0, W.jsxs)(k.default, {
                    style: me.sectionBlock,
                    children: [(0, W.jsxs)(v.default, {
                      style: me.primaryActionBtn,
                      onPress: () => xs(De),
                      children: [(0, W.jsx)(d.Ionicons, {
                        name: "document-text-outline",
                        size: 18,
                        color: "#fff"
                      }), (0, W.jsx)(S.default, {
                        style: me.primaryActionBtnText,
                        children: "Add Context to the Attachment"
                      })]
                    }), (0, W.jsx)(S.default, {
                      style: me.helperText,
                      children: "Attachments should have context for proof and clarity"
                    }), (0, W.jsx)(S.default, {
                      style: me.sectionTitle,
                      children: "Details for Attachment"
                    }), (0, W.jsx)(S.default, {
                      style: me.label,
                      children: "Title"
                    }), (0, W.jsx)(C.default, {
                      value: Jt,
                      onChangeText: Xt,
                      placeholder: "Title",
                      style: me.input
                    }), "link" === De.kind ? (0, W.jsxs)(W.Fragment, {
                      children: [(0, W.jsx)(S.default, {
                        style: me.label,
                        children: "URL"
                      }), (0, W.jsx)(C.default, {
                        value: aa,
                        onChangeText: sa,
                        placeholder: "https://\u2026",
                        autoCapitalize: "none",
                        autoCorrect: !1,
                        style: me.input
                      })]
                    }) : null, (0, W.jsx)(S.default, {
                      style: me.label,
                      children: "Notes"
                    }), (0, W.jsx)(C.default, {
                      value: pa,
                      onChangeText: ya,
                      placeholder: "Notes (optional, but searchable)",
                      style: [me.input, me.textarea],
                      multiline: !0,
                      textAlignVertical: "top"
                    }), (0, W.jsx)(S.default, {
                      style: me.textSecondary,
                      children: "Clarity for a searchable title and notes."
                    })]
                  }), (0, W.jsx)(k.default, {
                    style: me.actionRow,
                    children: (0, W.jsx)(v.default, {
                      onPress: ts,
                      disabled: na,
                      style: [me.saveBtn, na && {
                        opacity: .6
                      }],
                      children: na ? (0, W.jsx)(h.default, {
                        color: "#fff"
                      }) : (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(d.Ionicons, {
                          name: "save-outline",
                          size: 18,
                          color: "#fff"
                        }), (0, W.jsx)(S.default, {
                          style: me.saveBtnText,
                          children: "Save"
                        })]
                      })
                    })
                  }), us && (0, W.jsxs)(k.default, {
                    style: me.showcaseRow,
                    children: [(0, W.jsx)(S.default, {
                      style: me.label,
                      children: "Showcase"
                    }), (0, W.jsxs)(v.default, {
                      onPress: hs,
                      disabled: ja,
                      style: [me.showcaseToggle, De.is_showcase && me.showcaseToggleActive, ja && {
                        opacity: .6
                      }],
                      children: [(0, W.jsx)(d.Ionicons, {
                        name: De.is_showcase ? "star" : "star-outline",
                        size: 16,
                        color: De.is_showcase ? "#FACC15" : A.colors.textSecondary
                      }), (0, W.jsx)(S.default, {
                        style: [me.showcaseToggleText, De.is_showcase && me.showcaseToggleTextActive],
                        children: "system" === De.target_type ? `Showcase ${ms} for this system` : `Showcase ${ms} for this asset`
                      })]
                    })]
                  }), De?._isPhoto ? (0, W.jsxs)(k.default, {
                    style: me.showcaseRow,
                    children: [(0, W.jsx)(S.default, {
                      style: me.label,
                      children: "Hero"
                    }), (0, W.jsxs)(v.default, {
                      onPress: ps,
                      disabled: ja,
                      style: [me.showcaseToggle, ja && {
                        opacity: .6
                      }],
                      children: [(0, W.jsx)(d.Ionicons, {
                        name: "image-outline",
                        size: 16,
                        color: A.colors.primary
                      }), (0, W.jsx)(S.default, {
                        style: me.showcaseToggleText,
                        children: keeprSystemHeroId ? "Make System hero" : "Make asset hero"
                      })]
                    })]
                  }) : null, (0, W.jsxs)(k.default, {
                    style: me.sectionBlock,
                    children: [(0, W.jsx)(S.default, {
                      style: me.label,
                      children: "\u201cWhat role does this play in your ownership story?\u201d"
                    }), (0, W.jsx)(S.default, {
                      style: me.textSecondary,
                      children: "The more context, the more you'll know."
                    }), (0, W.jsxs)(v.default, {
                      onPress: () => bt(!0),
                      disabled: !De?.asset_placement_id,
                      style: [me.roleEditBtn, !De?.asset_placement_id && {
                        opacity: .5
                      }],
                      children: [(0, W.jsxs)(S.default, {
                        style: me.label,
                        numberOfLines: 1,
                        children: ["Role: ", De?.role ? dt(De.role) : "Pick One Here"]
                      }), (0, W.jsx)(d.Ionicons, {
                        name: "git-compare-outline",
                        size: 30,
                        color: A.colors.textSecondary,
                        style: {
                          marginLeft: 8
                        }
                      })]
                    })]
                  }), (0, W.jsx)(k.default, {
                    style: {
                      height: 1,
                      backgroundColor: "#E5E7EB",
                      marginVertical: 16
                    }
                  }), Va.length > 0 && (0, W.jsxs)(k.default, {
                    style: {
                      marginTop: A.spacing.lg
                    },
                    children: [(0, W.jsx)(S.default, {
                      style: me.sectionTitle,
                      children: "Current Associations"
                    }), (0, W.jsx)(S.default, {
                      style: me.textSecondary,
                      children: "This attachment belongs to this asset and can also be linked to systems or records."
                    }), Va.map(e => (0, W.jsxs)(k.default, {
                      style: me.assocRow,
                      children: [(0, W.jsxs)(v.default, {
                        style: {
                          flex: 1,
                          flexDirection: "row",
                          alignItems: "center"
                        },
                        onPress: () => ns(e),
                        disabled: !rs(e),
                        children: [(0, W.jsxs)(k.default, {
                          style: me.assocChipGroup,
                          children: [(0, W.jsx)(k.default, {
                            style: me.assocChip,
                            children: (0, W.jsx)(S.default, {
                              style: me.assocChipText,
                              children: "service_record" === e.target_type ? "record" : e.target_type
                            })
                          }), e.role && (0, W.jsx)(k.default, {
                            style: [me.assocChip, me.assocChipMuted],
                            children: (0, W.jsx)(S.default, {
                              style: me.assocChipText,
                              children: e.role
                            })
                          })]
                        }), (0, W.jsx)(S.default, {
                          style: me.assocIdText,
                          numberOfLines: 1,
                          children: we(e) || e.target_id
                        })]
                      }), "asset" !== e.target_type && (0, W.jsx)(v.default, {
                        style: me.assocRemoveBtn,
                        onPress: () => is(e.id),
                        children: (0, W.jsx)(d.Ionicons, {
                          name: "close-circle-outline",
                          size: 16,
                          color: A.colors.textSecondary
                        })
                      })]
                    }, e.id))]
                  }), (0, W.jsx)(k.default, {
                    style: {
                      height: 1,
                      backgroundColor: "#E5E7EB",
                      marginVertical: 16
                    }
                  }), (0, W.jsx)(S.default, {
                    style: me.sectionTitle,
                    children: "Add Association"
                  }), (0, W.jsx)(S.default, {
                    style: me.textSecondary,
                    children: "Link this attachment to a system or record."
                  }), Na && (0, W.jsxs)(k.default, {
                    style: {
                      marginTop: A.spacing.sm
                    },
                    children: [(0, W.jsxs)(S.default, {
                      style: me.assocHint,
                      children: ["Current context:", " ", "service_record" === l ? "record" : l, " ", "(", Q(n).slice(0, 8), "\u2026)"]
                    }), (0, W.jsx)(v.default, {
                      onPress: os,
                      disabled: ga || Ua,
                      style: [me.saveBtn, {
                        marginTop: A.spacing.xs
                      }, (ga || Ua) && {
                        opacity: .6
                      }],
                      children: ga ? (0, W.jsx)(h.default, {
                        color: "#fff"
                      }) : (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(d.Ionicons, {
                          name: "link-outline",
                          size: 18,
                          color: "#fff"
                        }), (0, W.jsx)(S.default, {
                          style: me.saveBtnText,
                          children: Ua ? "Already attached" : "Attach to this context"
                        })]
                      })
                    })]
                  }), (0, W.jsxs)(k.default, {
                    style: {
                      marginTop: A.spacing.lg
                    },
                    children: [(0, W.jsx)(k.default, {
                      style: me.assocSummary,
                      children: (0, W.jsx)(S.default, {
                        style: me.assocSummaryText,
                        children: Ma
                      })
                    }), (0, W.jsxs)(v.default, {
                      style: me.selectorRow,
                      onPress: () => ka(!0),
                      children: [(0, W.jsxs)(k.default, {
                        style: {
                          flex: 1
                        },
                        children: [(0, W.jsx)(S.default, {
                          style: me.selectorLabel,
                          children: "System"
                        }), (0, W.jsx)(S.default, {
                          style: me.selectorValue,
                          numberOfLines: 1,
                          children: Da
                        })]
                      }), (0, W.jsx)(d.Ionicons, {
                        name: "chevron-forward",
                        size: 16,
                        color: A.colors.textSecondary
                      })]
                    }), (0, W.jsxs)(v.default, {
                      style: me.selectorRow,
                      onPress: () => Ra(!0),
                      children: [(0, W.jsxs)(k.default, {
                        style: {
                          flex: 1
                        },
                        children: [(0, W.jsx)(S.default, {
                          style: me.selectorLabel,
                          children: "What record is this associated?"
                        }), (0, W.jsx)(S.default, {
                          style: me.selectorValue,
                          numberOfLines: 1,
                          children: Ha
                        })]
                      }), (0, W.jsx)(d.Ionicons, {
                        name: "chevron-forward",
                        size: 16,
                        color: A.colors.textSecondary
                      })]
                    }), (0, W.jsx)(v.default, {
                      onPress: ls,
                      disabled: ga || !Dt || !Q(Mt).trim(),
                      style: [me.saveBtn, (ga || !Dt || !Q(Mt).trim()) && {
                        opacity: .6
                      }, {
                        marginTop: A.spacing.sm
                      }],
                      children: ga ? (0, W.jsx)(h.default, {
                        color: "#fff"
                      }) : (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(d.Ionicons, {
                          name: "link-outline",
                          size: 18,
                          color: "#fff"
                        }), (0, W.jsx)(S.default, {
                          style: me.saveBtnText,
                          children: Dt && Q(Mt).trim() ? "Attach" : "Choose a system or record"
                        })]
                      })
                    })]
                  })]
                }) : (0, W.jsx)(de, {
                  selected: De,
                  navigation: t,
                  assetId: a,
                  loading: na,
                  showcaseBusy: ja,
                  canToggleShowcase: us,
                  handleToggleShowcase: hs,
                  handleSetAssetHero: ps,
                  draftTitle: Jt,
                  setDraftTitle: Xt,
                  draftUrl: aa,
                  setDraftUrl: sa,
                  draftNotes: pa,
                  setDraftNotes: ya,
                  saveMeta: ts,
                  systemSelectionLabel: Da,
                  recordSelectionLabel: Ha,
                  setSystemPickerOpen: ka,
                  setRecordPickerOpen: Ra,
                  assocSummaryText: Ma,
                  addAssociation: ls,
                  assocBusy: ga,
                  targetType: Dt,
                  targetId: Mt,
                  onEditContext: () => xs(De),
                  safeStr: Q,
                  removeFromThisAsset: ss,
                  associationsForSelected: Va,
                  openAssociation: ns,
                  canOpenAssociation: rs,
                  removeAssociation: is,
                  assocDisplayName: we,
                  roleEditOpen: xt,
                  setRoleEditOpen: bt,
                  roleLabel: dt,
                  selectedRoleText: cs,
                  styles: me,
                  colors: A.colors,
                  spacing: A.spacing
                })
              })
            })]
          }) : (0, W.jsxs)(k.default, {
            testID: "attachment-mobile",
            style: me.mobileSplit,
            children: [(0, W.jsx)(k.default, {
              testID: "attachment-list-pane",
              style: {
                height: Te
              },
              children: (0, W.jsxs)(k.default, {
                style: [me.card, {
                  flex: 1
                }],
                children: [(0, W.jsxs)(k.default, {
                  style: me.cardHeaderRow,
                  children: [(0, W.jsx)(S.default, {
                    style: me.cardTitle,
                    children: "Attachments"
                  }), (0, W.jsxs)(k.default, {
                    style: me.cardHeaderActions,
                    children: ["link" === Pe ? (0, W.jsx)(v.default, {
                      onPress: Xa,
                      style: me.smallIconBtn,
                      disabled: Object.keys(Ue).length > 0,
                      accessibilityLabel: "Refresh visible link covers",
                      children: (0, W.jsx)(d.Ionicons, {
                        name: "sparkles-outline",
                        size: 16,
                        color: A.colors.primary
                      })
                    }) : null, (0, W.jsx)(v.default, {
                      onPress: ca,
                      style: me.smallIconBtn,
                      disabled: na,
                      children: (0, W.jsx)(d.Ionicons, {
                        name: "refresh",
                        size: 16,
                        color: A.colors.textSecondary
                      })
                    })]
                  })]
                }), a ? ia ? (0, W.jsx)(S.default, {
                  style: me.emptyText,
                  children: `Error loading attachments: ${ia.message || ia}`
                }) : na && 0 === Ea.length ? (0, W.jsxs)(k.default, {
                  style: {
                    paddingVertical: 18,
                    alignItems: "center"
                  },
                  children: [(0, W.jsx)(h.default, {}), (0, W.jsx)(S.default, {
                    style: [me.emptyText, {
                      marginTop: 10
                    }],
                    children: "Loading\u2026"
                  })]
                }) : 0 === Ea.length ? (0, W.jsx)(S.default, {
                  style: me.emptyText,
                  children: "Nothing here yet."
                }) : (0, W.jsx)(_.default, {
                  style: [me.leftListScroll, me.leftListScrollMobile],
                  contentContainerStyle: me.leftListContent,
                  showsVerticalScrollIndicator: !0,
                  children: Ea.map(e => {
                    const t = N(De) === N(e);
                    return "link" === e.kind ? (0, W.jsx)(D.default, {
                      attachment: e,
                      selected: t,
                      loading: !!Ue[e.attachment_id || e.id],
                      compact: !0,
                      onPress: () => Ka(e),
                      onOpen: () => Qa(e),
                      onRetry: () => Ja(e),
                      leftAction: js(e),
                      rightActions: (0, W.jsxs)(W.Fragment, {
                        children: [(0, W.jsx)(v.default, {
                          style: me.eyeBtn,
                          onPress: () => xs(e),
                          accessibilityLabel: "Proof Builder",
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "document-text-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        }), (0, W.jsx)(v.default, {
                          style: me.eyeBtn,
                          onPress: () => Qa(e),
                          accessibilityLabel: "Open attachment",
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "open-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        })]
                      })
                    }, N(e)) : (0, W.jsxs)(v.default, {
                      testID: "attachment-mobile-row",
                      style: [me.row, t && me.rowSelected],
                      onPress: () => Ka(e),
                      children: [(0, W.jsxs)(k.default, {
                        style: me.rowLeft,
                        children: [js(e), (0, W.jsxs)(k.default, {
                          style: {
                            flex: 1
                          },
                          children: [(0, W.jsx)(S.default, {
                            style: me.rowTitle,
                            numberOfLines: 1,
                            children: e.title
                          }), (0, W.jsx)(S.default, {
                            style: me.rowSub,
                            numberOfLines: 1,
                            children: "link" === e.kind ? Q(e.url) : e.file_name
                          }), !!e.attribution && (0, W.jsx)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: e.attribution
                          }), !!e.provenance_label && e.provenance_label !== e.attribution && (0, W.jsx)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: e.provenance_label
                          }), (0, W.jsxs)(S.default, {
                            style: me.rowSubSmall,
                            numberOfLines: 1,
                            children: ["Added: ", se(e.created_at)]
                          })]
                        })]
                      }), (0, W.jsxs)(k.default, {
                        style: me.rowRight,
                        children: [(0, W.jsx)(oe, {
                          text: e.badge
                        }), (0, W.jsx)(oe, {
                          text: e.source_lane_label
                        }), _s(e, me.heroDesignationButtonMobile), (0, W.jsx)(k.default, {
                          style: me.rowRight,
                          children: (0, W.jsx)(v.default, {
                            style: me.eyeBtn,
                            onPress: () => xs(e),
                            accessibilityLabel: "Proof Builder",
                            children: (0, W.jsx)(d.Ionicons, {
                              name: "document-text-outline",
                              size: 18,
                              color: A.colors.textSecondary
                            })
                          })
                        }), (0, W.jsx)(v.default, {
                          style: me.eyeBtn,
                          onPress: () => Qa(e),
                          children: (0, W.jsx)(d.Ionicons, {
                            name: "open-outline",
                            size: 18,
                            color: A.colors.textSecondary
                          })
                        })]
                      })]
                    }, N(e));
                  })
                }) : (0, W.jsx)(S.default, {
                  style: me.emptyText,
                  children: "Missing assetId. Please go back and re-open this screen."
                })]
              })
            }), (0, W.jsxs)(k.default, {
              testID: De ? "attachment-details-pane" : "attachment-details-empty",
              style: {
                height: Te,
                marginTop: A.spacing.md
              },
              children: [(0, W.jsx)(k.default, {
                style: me.sectionBlock
              }), (0, W.jsx)(k.default, {
                style: [me.card, {
                  flex: 1
                }],
                children: (0, W.jsx)(_.default, {
                  style: me.contextScroll,
                  contentContainerStyle: me.contextScrollContent,
                  keyboardShouldPersistTaps: "handled",
                  children: (0, W.jsx)(de, {
                    selected: De,
                    navigation: t,
                    assetId: a,
                    loading: na,
                    showcaseBusy: ja,
                    canToggleShowcase: us,
                    handleToggleShowcase: hs,
                    draftTitle: Jt,
                    setDraftTitle: Xt,
                    draftUrl: aa,
                    setDraftUrl: sa,
                    draftNotes: pa,
                    setDraftNotes: ya,
                    saveMeta: ts,
                    systemSelectionLabel: Da,
                    recordSelectionLabel: Ha,
                    setSystemPickerOpen: ka,
                    setRecordPickerOpen: Ra,
                    assocSummaryText: Ma,
                    addAssociation: ls,
                    assocBusy: ga,
                    targetType: Dt,
                    targetId: Mt,
                    safeStr: Q,
                    removeFromThisAsset: ss,
                    associationsForSelected: Va,
                    openAssociation: ns,
                    canOpenAssociation: rs,
                    removeAssociation: is,
                    assocDisplayName: we,
                    roleEditOpen: xt,
                    setRoleEditOpen: bt,
                    roleLabel: dt,
                    selectedRoleText: cs,
                    styles: me,
                    colors: A.colors,
                    spacing: A.spacing
                  })
                })
              })]
            })]
          })]
        }), (0, W.jsx)(ne, {
          visible: Vt,
          onClose: () => Nt(!1),
          onCreate: Za
        }), (0, W.jsx)(ie, {
          visible: Ta,
          assetId: a,
          onCancel: () => ka(!1),
          onSelect: ({
            id: e,
            label: t
          }) => {
            ka(!1), Aa({
              id: e,
              label: t
            }), za(null), Ht("system"), Wt(e);
          }
        }), (0, W.jsx)(ce, {
          visible: Ia,
          assetId: a,
          onCancel: () => Ra(!1),
          onSelect: ({
            id: e,
            label: t
          }) => {
            Ra(!1), za({
              id: e,
              label: t
            }), Aa(null), Ht("service_record"), Wt(e);
          }
        })]
      }), (0, W.jsx)(b.default, {
        visible: ft,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => pt(!1),
        children: (0, W.jsx)(k.default, {
          style: me.modalBackdrop,
          children: (0, W.jsxs)(k.default, {
            style: me.modalCard,
            children: [(0, W.jsxs)(k.default, {
              style: me.modalHeaderRow,
              children: [(0, W.jsx)(S.default, {
                style: me.modalTitle,
                children: "Filter by Role"
              }), (0, W.jsx)(v.default, {
                onPress: () => pt(!1),
                children: (0, W.jsx)(d.Ionicons, {
                  name: "close",
                  size: 18,
                  color: A.colors.textPrimary
                })
              })]
            }), (0, W.jsxs)(_.default, {
              style: {
                maxHeight: 380
              },
              showsVerticalScrollIndicator: !0,
              children: [(0, W.jsx)(v.default, {
                style: [me.modalOptionRow, "all" === nt && me.modalOptionRowActive],
                onPress: () => {
                  it("all"), pt(!1);
                },
                children: (0, W.jsx)(S.default, {
                  style: [me.modalOptionText, "all" === nt && me.modalOptionTextActive],
                  children: "All"
                })
              }), ct.map(e => (0, W.jsx)(v.default, {
                style: [me.modalOptionRow, nt === e.id && me.modalOptionRowActive],
                onPress: () => {
                  it(e.id), pt(!1);
                },
                children: (0, W.jsx)(S.default, {
                  style: [me.modalOptionText, nt === e.id && me.modalOptionTextActive],
                  children: e.label
                })
              }, e.id))]
            })]
          })
        })
      }), (0, W.jsx)(b.default, {
        visible: yt,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => gt(!1),
        children: (0, W.jsx)(k.default, {
          style: me.modalBackdrop,
          children: (0, W.jsxs)(k.default, {
            style: me.modalCard,
            children: [(0, W.jsxs)(k.default, {
              style: me.modalHeaderRow,
              children: [(0, W.jsx)(S.default, {
                style: me.modalTitle,
                children: "Filter by System"
              }), (0, W.jsx)(v.default, {
                onPress: () => gt(!1),
                children: (0, W.jsx)(d.Ionicons, {
                  name: "close",
                  size: 18,
                  color: A.colors.textPrimary
                })
              })]
            }), (0, W.jsxs)(_.default, {
              style: {
                maxHeight: 380
              },
              showsVerticalScrollIndicator: !0,
              children: [(0, W.jsx)(v.default, {
                style: [me.modalOptionRow, "all" === mt && me.modalOptionRowActive],
                onPress: () => {
                  ht("all"), gt(!1);
                },
                children: (0, W.jsx)(S.default, {
                  style: [me.modalOptionText, "all" === mt && me.modalOptionTextActive],
                  children: "All"
                })
              }), Object.values(jt).map(e => (0, W.jsx)(v.default, {
                style: [me.modalOptionRow, mt === e.id && me.modalOptionRowActive],
                onPress: () => {
                  ht(e.id), gt(!1);
                },
                children: (0, W.jsx)(S.default, {
                  style: [me.modalOptionText, mt === e.id && me.modalOptionTextActive],
                  children: e.name
                })
              }, e.id))]
            })]
          })
        })
      }), (0, W.jsx)(b.default, {
        visible: xt,
        transparent: !0,
        animationType: "fade",
        onRequestClose: () => bt(!1),
        children: (0, W.jsx)(k.default, {
          style: me.modalBackdrop,
          children: (0, W.jsxs)(k.default, {
            style: me.modalCard,
            children: [(0, W.jsxs)(k.default, {
              style: me.modalHeaderRow,
              children: [(0, W.jsx)(S.default, {
                style: me.modalTitle,
                children: "Set Role"
              }), (0, W.jsx)(v.default, {
                onPress: () => bt(!1),
                children: (0, W.jsx)(d.Ionicons, {
                  name: "close",
                  size: 18,
                  color: A.colors.textPrimary
                })
              })]
            }), (0, W.jsx)(_.default, {
              style: {
                maxHeight: 380
              },
              showsVerticalScrollIndicator: !0,
              children: ct.map(e => (0, W.jsx)(v.default, {
                style: [me.modalOptionRow, (De?.role || "other") === e.id && me.modalOptionRowActive],
                onPress: () => {
                  as(e.id), bt(!1);
                },
                children: (0, W.jsx)(S.default, {
                  style: [me.modalOptionText, (De?.role || "other") === e.id && me.modalOptionTextActive],
                  children: e.label
                })
              }, e.id))
            })]
          })
        })
      })]
    });
  }
  const me = w.default.create({
    screen: {
      backgroundColor: A.colors.background
    },
    headerRow: {
      paddingHorizontal: A.spacing.lg,
      paddingTop: A.spacing.md,
      paddingBottom: A.spacing.sm,
      flexDirection: "row",
      alignItems: "center"
    },
    cardHeaderActions: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 10,
      flexShrink: 0
    },
    refreshCoversBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: A.radius.pill,
      backgroundColor: "#EFF6FF",
      borderWidth: 1,
      borderColor: "#BFDBFE"
    },
    refreshCoversText: {
      marginLeft: 6,
      color: A.colors.primary,
      fontWeight: "800",
      fontSize: 12
    },
    primaryActionBtn: {
      marginTop: 18,
      backgroundColor: A.colors.brandBlue,
      paddingVertical: 18,
      paddingHorizontal: 18,
      borderRadius: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8
    },
    primaryActionBtnText: {
      color: "#fff",
      fontWeight: "700"
    },
    backButton: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 6,
      paddingHorizontal: 10,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface
    },
    backLabel: {
      marginLeft: 6,
      fontWeight: "600",
      color: A.colors.textPrimary
    },
    headerCenter: {
      flex: 1,
      alignItems: "center",
      minWidth: 0,
      paddingHorizontal: 10
    },
    assetTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: A.colors.textPrimary,
      textAlign: "center",
      width: "100%"
    },
    assetSubtitle: {
      fontSize: 12,
      color: A.colors.textSecondary,
      marginTop: 2
    },
    headerRight: {
      flexDirection: "row",
      alignItems: "center"
    },
    circleBtn: Object.assign({
      width: 38,
      height: 38,
      borderRadius: 19,
      backgroundColor: A.colors.surface,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 10
    }, V),
    circleBtnPrimary: {
      backgroundColor: A.colors.primary
    },
    sectionBlock: {
      marginTop: A.spacing.lg,
      paddingTop: A.spacing.md,
      borderTopWidth: 1,
      borderTopColor: A.colors.borderSubtle
    },
    rowRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12
    },
    rowAction: {
      padding: 6,
      borderRadius: 6
    },
    heroDesignationGroup: {
      alignItems: "center",
      gap: 6
    },
    heroDesignationButton: {
      alignItems: "center",
      borderColor: A.colors.border,
      borderRadius: A.radius.pill,
      borderWidth: 1,
      flexDirection: "row",
      gap: 6,
      minHeight: 34,
      paddingHorizontal: 10
    },
    heroDesignationButtonActive: {
      backgroundColor: A.colors.primary,
      borderColor: A.colors.primary
    },
    heroDesignationButtonMobile: {
      paddingHorizontal: 8
    },
    heroDesignationText: {
      color: A.colors.primary,
      fontSize: 12,
      fontWeight: "900"
    },
    heroDesignationTextActive: {
      color: "#FFFFFF"
    },
    heroClearButton: {
      paddingHorizontal: 8,
      paddingVertical: 3
    },
    heroClearText: {
      color: A.colors.textSecondary,
      fontSize: 11,
      fontWeight: "800"
    },
    helperText: {
      fontSize: 12,
      color: A.colors.textSecondary,
      marginTop: 6
    },
    sectionBlockTitle: {
      fontSize: 13,
      fontWeight: "900",
      color: A.colors.textPrimary,
      marginBottom: A.spacing.sm
    },
    scopeBar: {
      paddingHorizontal: A.spacing.lg,
      marginTop: 2,
      marginBottom: A.spacing.sm,
      flexDirection: "row",
      alignItems: "center"
    },
    scopeText: {
      fontSize: 12,
      color: A.colors.textSecondary
    },
    scopeAction: {
      marginLeft: 10,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: A.colors.borderSubtle
    },
    scopeActionText: {
      fontSize: 12,
      fontWeight: "800",
      color: A.colors.textPrimary
    },
    smallIconBtnContent: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6
    },
    smallIconBtnText: {
      fontSize: 14,
      fontWeight: "700",
      color: A.colors.textSecondary,
      lineHeight: 16
    },
    addMenuItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 10
    },
    addMenuText: {
      marginLeft: 10,
      fontWeight: "800",
      color: A.colors.textPrimary
    },
    addMenuOverlay: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.20)"
    },
    addMenuModal: Object.assign({
      width: 300,
      backgroundColor: A.colors.surface,
      borderRadius: A.radius.lg,
      borderWidth: 1,
      borderColor: A.colors.border
    }, V, {
      overflow: "hidden"
    }),
    tabRow: {
      paddingHorizontal: A.spacing.lg,
      flexDirection: "row",
      justifyContent: "left",
      marginBottom: A.spacing.sm
    },
    tab: Object.assign({
      paddingVertical: 8,
      paddingHorizontal: 18,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface,
      marginHorizontal: 6
    }, V),
    tabActive: {
      backgroundColor: A.colors.primary
    },
    tabText: {
      fontWeight: "700",
      color: A.colors.textPrimary
    },
    tabTextActive: {
      color: "#fff"
    },
    sourceLaneRow: {
      paddingHorizontal: A.spacing.lg,
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      gap: A.spacing.sm,
      marginTop: -2,
      marginBottom: A.spacing.md
    },
    sourceLanePill: {
      paddingVertical: 7,
      paddingHorizontal: 14,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface,
      borderWidth: 1,
      borderColor: A.colors.borderSubtle
    },
    sourceLanePillActive: {
      backgroundColor: A.colors.primarySoft,
      borderColor: A.colors.primary
    },
    sourceLanePillText: {
      fontSize: 12,
      fontWeight: "800",
      color: A.colors.textSecondary
    },
    sourceLanePillTextActive: {
      color: A.colors.primary
    },
    filtersRow: {
      paddingHorizontal: A.spacing.lg,
      flexDirection: "row",
      alignItems: "center",
      marginBottom: A.spacing.sm,
      flexWrap: "wrap"
    },
    filterLabel: {
      marginRight: 10,
      color: A.colors.textSecondary,
      fontWeight: "800"
    },
    filterButton: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: A.colors.borderSubtle,
      backgroundColor: A.colors.surface,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: A.radius.pill,
      marginBottom: 8,
      maxWidth: 320
    },
    filterButtonText: {
      fontSize: 12,
      color: A.colors.textPrimary,
      fontWeight: "600",
      maxWidth: 240
    },
    modalOptionRow: {
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 12,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 8,
      backgroundColor: A.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: A.colors.borderSubtle
    },
    modalOptionRowActive: {
      borderColor: A.colors.primary
    },
    modalOptionText: {
      fontSize: 13,
      color: A.colors.textPrimary,
      fontWeight: "600",
      paddingRight: 12,
      flex: 1
    },
    modalOptionTextActive: {
      color: A.colors.primary
    },
    modalBackdrop: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.35)",
      alignItems: "center",
      justifyContent: "center",
      padding: A.spacing.lg
    },
    modalHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: A.spacing.sm
    },
    search: {
      borderWidth: 1,
      borderColor: A.colors.border,
      borderRadius: A.radius.pill,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: "#fff",
      color: A.colors.textPrimary,
      marginRight: A.spacing.md
    },
    pillGroup: {
      flexDirection: "row",
      alignItems: "center"
    },
    pill: Object.assign({
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface
    }, V),
    pillActive: {
      backgroundColor: A.colors.primary
    },
    pillText: {
      fontWeight: "800",
      color: A.colors.textPrimary
    },
    pillTextActive: {
      color: "#fff"
    },
    page: {
      paddingHorizontal: A.spacing.lg,
      paddingBottom: A.spacing.xl
    },
    previewCard: Object.assign({
      backgroundColor: A.colors.surface,
      borderRadius: A.radius.lg,
      padding: A.spacing.md
    }, V, {
      marginBottom: A.spacing.lg
    }),
    previewTouch: {
      width: "100%",
      borderRadius: A.radius.lg,
      overflow: "hidden",
      backgroundColor: A.colors.surfaceSubtle,
      minHeight: 220
    },
    previewImage: {
      width: "100%",
      aspectRatio: 1.7777777777777777
    },
    previewDoc: {
      width: "100%",
      height: 220,
      borderRadius: A.radius.lg,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: A.colors.surfaceSubtle,
      padding: A.spacing.md
    },
    previewDocTitle: {
      marginTop: 8,
      fontWeight: "800",
      color: A.colors.textPrimary,
      maxWidth: "90%"
    },
    previewDocSub: {
      marginTop: 4,
      color: A.colors.textSecondary
    },
    previewPdfWrapper: {
      marginTop: A.spacing.sm,
      width: "100%",
      alignSelf: "stretch",
      borderRadius: A.radius.md,
      overflow: "hidden",
      backgroundColor: A.colors.surface,
      minHeight: 160
    },
    previewPdfFrame: {
      width: "100%",
      height: "100%",
      borderWidth: 0
    },
    previewLoading: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 30
    },
    previewEmpty: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 26
    },
    previewEmptyTitle: {
      marginTop: 10,
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    previewEmptySub: {
      marginTop: 6,
      color: A.colors.textSecondary,
      textAlign: "center",
      maxWidth: 360
    },
    previewLinkCard: {
      padding: A.spacing.lg
    },
    previewLinkTop: {
      flexDirection: "row",
      alignItems: "center"
    },
    previewLinkIcon: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: A.colors.surface,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12
    },
    previewLinkTitle: {
      fontWeight: "900",
      color: A.colors.textPrimary,
      fontSize: 16
    },
    previewLinkSub: {
      marginTop: 2,
      color: A.colors.textSecondary
    },
    previewLinkActions: {
      flexDirection: "row",
      marginTop: A.spacing.md
    },
    grid: {
      flexDirection: "row"
    },
    leftCol: {
      flex: 1,
      marginRight: A.spacing.lg
    },
    rightCol: {
      width: 420
    },
    card: Object.assign({
      backgroundColor: A.colors.surface,
      borderRadius: A.radius.lg,
      padding: A.spacing.md
    }, V),
    cardHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between"
    },
    cardTitle: {
      fontSize: 14,
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    smallIconBtn: {
      minHeight: 40,
      paddingHorizontal: 12,
      borderRadius: A.radius.pill,
      borderWidth: 1,
      borderColor: A.colors.borderSubtle,
      backgroundColor: A.colors.surface,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    },
    emptyText: {
      marginTop: A.spacing.sm,
      color: A.colors.textSecondary
    },
    row: {
      borderRadius: A.radius.lg,
      paddingVertical: 10,
      paddingHorizontal: 10,
      backgroundColor: A.colors.surfaceSubtle,
      marginBottom: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between"
    },
    rowSelected: {
      borderWidth: 2,
      borderColor: A.colors.primary,
      backgroundColor: A.colors.surface
    },
    rowLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      paddingRight: 8
    },
    rowIcon: {
      width: 34,
      height: 34,
      borderRadius: 10,
      backgroundColor: A.colors.surface,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 10
    },
    showcaseStarButton: {
      width: 42,
      height: 42,
      borderRadius: 14,
      backgroundColor: A.colors.surface,
      borderWidth: 1,
      borderColor: A.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 10
    },
    showcaseStarButtonActive: {
      backgroundColor: "#FFFBEB",
      borderColor: "#FDE68A"
    },
    rowTitle: {
      fontWeight: "900",
      color: A.colors.textPrimary,
      maxWidth: "92%"
    },
    rowSub: {
      marginTop: 2,
      fontSize: 12,
      color: A.colors.textSecondary
    },
    rowSubSmall: {
      marginTop: 2,
      fontSize: 11,
      color: A.colors.textSecondary
    },
    rowRight: {
      flexDirection: "row",
      alignItems: "center"
    },
    eyeBtn: {
      width: 34,
      height: 34,
      borderRadius: 17,
      backgroundColor: A.colors.surface,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: 8
    },
    primaryActionBtn: {
      minHeight: 40,
      paddingHorizontal: 14,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.primary,
      alignItems: "center",
      justifyContent: "center"
    },
    primaryActionText: {
      fontSize: 14,
      fontWeight: "700",
      color: "#fff"
    },
    badge: {
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface,
      marginRight: 6
    },
    badgeText: {
      fontSize: 11,
      fontWeight: "900",
      color: A.colors.textSecondary
    },
    deleteBtnTop: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#6B7280",
      paddingVertical: 8,
      paddingHorizontal: 8,
      marginTop: 8,
      borderRadius: A.radius.pill
    },
    deleteBtnTopText: {
      color: "#fff",
      fontWeight: "600",
      marginLeft: 6
    },
    label: {
      marginTop: A.spacing.sm,
      color: A.colors.textSecondary,
      fontWeight: "800"
    },
    input: {
      marginTop: 6,
      borderWidth: 1,
      borderColor: A.colors.border,
      borderRadius: A.radius.lg,
      paddingHorizontal: 12,
      paddingVertical: 10,
      backgroundColor: "#fff",
      color: A.colors.textPrimary
    },
    textarea: {
      minHeight: 110
    },
    showcaseRow: {
      marginTop: A.spacing.sm
    },
    showcaseToggle: {
      marginTop: 6,
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "flex-start",
      paddingHorizontal: 10,
      paddingVertical: 7,
      borderRadius: A.radius.pill,
      borderWidth: 1,
      borderColor: A.colors.border,
      backgroundColor: A.colors.surfaceSubtle
    },
    showcaseToggleActive: {
      borderColor: A.colors.primary,
      backgroundColor: "rgb(45, 125, 227)"
    },
    showcaseToggleText: {
      marginLeft: 6,
      fontSize: 12,
      fontWeight: "700",
      color: A.colors.textSecondary
    },
    showcaseToggleTextActive: {
      color: "#fff"
    },
    showcaseChip: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: A.radius.pill,
      backgroundColor: "rgb(45, 125, 227)",
      marginRight: 6
    },
    showcaseChipText: {
      color: "#e5e7eb",
      fontSize: 11,
      fontWeight: "700"
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: A.spacing.md
    },
    saveBtn: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: A.colors.primary,
      paddingVertical: 12,
      borderRadius: A.radius.lg
    },
    saveBtnText: {
      color: "#fff",
      fontWeight: "900",
      marginLeft: 8
    },
    previewBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 12,
      paddingHorizontal: 14,
      borderRadius: A.radius.lg,
      backgroundColor: A.colors.surfaceSubtle,
      marginLeft: 10
    },
    previewBtnText: {
      marginLeft: 8,
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    sectionTitle: {
      fontWeight: "900",
      color: A.colors.textPrimary,
      margin: 8
    },
    sectionNote: {
      fontWeight: "200",
      color: A.colors.textPrimary,
      margin: 8
    },
    assocPills: {
      flexDirection: "row",
      flexWrap: "wrap",
      marginTop: A.spacing.sm
    },
    assocHint: {
      margin: A.spacing.md,
      color: A.colors.textSecondary,
      fontSize: 12
    },
    assocRow: {
      marginTop: A.spacing.sm,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: A.radius.lg,
      backgroundColor: A.colors.surfaceSubtle,
      flexDirection: "row",
      alignItems: "center"
    },
    assocChipGroup: {
      flexDirection: "row",
      alignItems: "center"
    },
    assocChip: {
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surface,
      marginRight: 6
    },
    assocChipMuted: {
      backgroundColor: A.colors.surfaceSubtle
    },
    assocChipText: {
      fontSize: 11,
      fontWeight: "700",
      color: A.colors.textSecondary
    },
    assocIdText: {
      flex: 1,
      fontSize: 11,
      color: A.colors.textSecondary,
      marginLeft: 4
    },
    assocRemoveBtn: {
      marginLeft: 4,
      padding: 2
    },
    selectorRow: {
      marginTop: A.spacing.sm,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: A.radius.lg,
      backgroundColor: A.colors.surfaceSubtle,
      flexDirection: "row",
      alignItems: "center"
    },
    selectorLabel: {
      fontSize: 11,
      fontWeight: "800",
      color: A.colors.textSecondary
    },
    selectorValue: {
      marginTop: 2,
      fontSize: 13,
      color: A.colors.textPrimary
    },
    assocSummary: {
      marginTop: A.spacing.sm
    },
    assocSummaryText: {
      fontSize: 12,
      color: A.colors.textSecondary
    },
    assocAdvancedToggle: {
      fontSize: 11,
      color: A.colors.primary,
      textDecorationLine: "underline"
    },
    noSelection: {
      paddingVertical: 26,
      alignItems: "center"
    },
    noSelectionTitle: {
      marginTop: 10,
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    noSelectionSub: {
      marginTop: 6,
      color: A.colors.textSecondary,
      textAlign: "center"
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.35)",
      alignItems: "center",
      justifyContent: "center",
      padding: A.spacing.lg
    },
    modalCard: Object.assign({
      width: "100%",
      maxWidth: 560,
      backgroundColor: A.colors.surface,
      borderRadius: A.radius.lg,
      padding: A.spacing.md
    }, V),
    modalHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 6
    },
    modalTitle: {
      fontSize: 16,
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    modalClose: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: A.colors.surfaceSubtle,
      alignItems: "center",
      justifyContent: "center"
    },
    modalActions: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      marginTop: A.spacing.md
    },
    modalCancel: {
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.surfaceSubtle,
      marginRight: 10
    },
    modalCancelText: {
      fontWeight: "900",
      color: A.colors.textPrimary
    },
    modalSave: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 10,
      paddingHorizontal: 14,
      borderRadius: A.radius.pill,
      backgroundColor: A.colors.primary
    },
    modalSaveText: {
      marginLeft: 8,
      fontWeight: "900",
      color: "#fff"
    },
    leftListScroll: {
      marginTop: A.spacing.sm,
      maxHeight: 560
    },
    leftListContent: {
      paddingBottom: A.spacing.md
    },
    mobileSplit: {
      width: "100%"
    },
    leftListScrollMobile: {
      flex: 1
    },
    contextScroll: {
      flex: 1
    },
    contextScrollContent: {
      paddingBottom: 16
    }
  });
}, 1629, [2348, 811, 1411, 1294, 11, 481, 405, 810, 4, 272, 916, 801, 761, 17, 398, 170, 86, 281, 314, 480, 406, 79, 1150, 407, 1398, 783, 1573, 1630, 1631, 1632, 1638, 958, 1484, 803, 932, 933, 806, 202]);
