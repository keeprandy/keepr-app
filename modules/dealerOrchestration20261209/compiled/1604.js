__d(function (g, r, i, a, m, _e, d) {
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
      return C;
    }
  });
  var t = e(r(d[0])),
    s = e(r(d[1])),
    o = r(d[2]),
    n = e(r(d[3]));
  r(d[4]);
  var l = e(r(d[5])),
    c = e(r(d[6])),
    p = e(r(d[7])),
    u = e(r(d[8])),
    h = e(r(d[9])),
    y = e(r(d[10])),
    f = r(d[11]),
    _ = r(d[12]),
    b = r(d[13]),
    x = r(d[14]),
    j = r(d[15]),
    v = r(d[16]),
    w = r(d[17]);
  function F(e) {
    if (!e) return "Not scheduled";
    const t = new Date(e);
    return Number.isNaN(t.getTime()) ? String(e) : t.toLocaleDateString(void 0, {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
  function T(e) {
    return e.filter(Boolean).join(" \xb7 ");
  }
  function k(e) {
    return [e?.extra_metadata, e?.metadata, e?.reminder?.extra_metadata, e?.reminder?.metadata].find(e => e && "object" == typeof e) || {};
  }
  function S(e) {
    const t = k(e);
    return t.service_template_snapshot || t.serviceTemplateSnapshot || null || (t.service_action || "service" === t.action_type ? {
      name: t.service_template_name,
      label: t.service_template_label || t.service_template_name,
      interval_trigger: t.service_interval_trigger,
      owner_facing_description: t.service_description,
      service_items: []
    } : null);
  }
  function A(e) {
    const t = e?.service_items || e?.checklist_items || [];
    return Array.isArray(t) ? t.map(e => "string" == typeof e ? e.trim() : e && "object" == typeof e ? String(e.label || e.title || e.name || "").trim() : "").filter(Boolean) : [];
  }
  function C({
    route: e,
    navigation: c
  }) {
    const {
        actionId: C,
        organizationId: O,
        assetId: R,
        sharedPlanId: P
      } = e?.params || {},
      [B, L] = (0, o.useState)(!1),
      [W, z] = (0, o.useState)(!1),
      [N, D] = (0, o.useState)(""),
      [E, V] = (0, o.useState)(null),
      [M, H] = (0, o.useState)(!0),
      [K, $] = (0, o.useState)(!1),
      [G, Y] = (0, o.useState)(!1),
      [q, J] = (0, o.useState)(null),
      [Q, U] = (0, o.useState)(""),
      [X, Z] = (0, o.useState)(""),
      [ee, te] = (0, o.useState)(null),
      [ae, re] = (0, o.useState)([]),
      [se, oe] = (0, o.useState)(!1);
    (0, o.useEffect)(() => {
      let e = !0;
      return re([]), C && O && x.supabase.rpc("list_staging_action_referral_options", {
        p_action: C,
        p_org: O
      }).then(({
        data: t
      }) => {
        e && re(t || []);
      }), () => {
        e = !1;
      };
    }, [C, O]);
    const ie = async e => {
      oe(!0);
      try {
        const {
          error: t
        } = await x.supabase.rpc("recommend_staging_action_provider", {
          p_action: C,
          p_org: O,
          p_provider: e.id
        });
        if (t) throw t;
        te({
          message: `Recommended ${e.name} on this Action.`
        });
      } catch (e) {
        te({
          error: !0,
          message: e.message
        });
      } finally {
        oe(!1);
      }
    };
    (0, o.useEffect)(() => {
      let e = !0;
      return L(!1), D(""), C && O && x.supabase.rpc("shared_plan_action_nudge", {
        p_action: C,
        p_org: O
      }).then(({
        data: t
      }) => {
        e && L(!0 === t?.eligible);
      }, () => {}), () => {
        e = !1;
      };
    }, [C, O, E?.status, E?.updated_at]);
    const ne = (0, o.useCallback)(async () => {
      if (!C) return J("Missing Action."), void H(!1);
      H(!0), J(null), te(null);
      try {
        const e = O ? await x.supabase.rpc("partner_plan_action", {
          p_action: C,
          p_org: O
        }) : {
          data: null
        };
        if (e.error && "42501" !== e.error.code) throw e.error;
        if (!e.data && P && R && O) {
          const e = await x.supabase.rpc("shared_plan_action_read", {
            p_asset: R,
            p_org: O,
            p_plan: P,
            p_action: C
          });
          if (e.error) throw e.error;
          return void V(Object.assign({}, e.data, {
            sharedReadOnly: !0
          }));
        }
        const t = e.data ? e : await x.supabase.rpc("get_keeprpro_stewardship_action", {
          p_reminder_id: C,
          p_organization_id: O || null
        });
        if (t.error) throw t.error;
        const s = t.data;
        if (!s) return J("This Action is not available in the active organization context."), void V(null);
        V(s), U(s.provider_response?.note || ""), Z(s.provider_response?.next_step || "");
      } catch (e) {
        console.error("KeeprPro Action detail load failed:", e), J(e?.message || "Could not load this Action."), V(null);
      } finally {
        H(!1);
      }
    }, [C, O, R, P]);
    (0, o.useEffect)(() => {
      ne();
    }, [ne]);
    if (!M && !q && E?.sharedReadOnly) return (0, w.jsx)(_.SafeAreaView, {
      style: I.screen,
      children: (0, w.jsxs)(l.default, {
        contentContainerStyle: I.content,
        children: [(0, w.jsx)(s.default, {
          asset: E.asset,
          organizationId: O
        }), (0, w.jsxs)(y.default, {
          style: I.stateCard,
          children: [(0, w.jsx)(p.default, {
            style: I.stateTitle,
            children: E.title
          }), (0, w.jsx)(p.default, {
            style: I.stateText,
            children: E.plan.name
          }), (0, w.jsx)(p.default, {
            style: I.stateText,
            children: E.due_date ? 'Planned ' + E.due_date : 'Date to be agreed'
          }), (0, w.jsx)(p.default, {
            style: I.stateText,
            children: 'owner' === E.responsible_party ? 'Owner is responsible for this Action.' : E.responsible_party
          }), (0, w.jsx)(h.default, {
            accessibilityRole: "button",
            onPress: () => c.goBack(),
            children: (0, w.jsx)(p.default, {
              style: {
                color: v.colors.primary
              },
              children: !0 === e?.params?.fromDealerHub || 'true' === e?.params?.fromDealerHub ? 'Back to Dealer Hub' : "Back to previous view"
            })
          })]
        })]
      })
    });
    const le = E?.asset || {},
      de = E?.provider || {},
      ce = S(E),
      pe = A(ce);
    return (0, w.jsx)(_.SafeAreaView, {
      style: I.screen,
      children: (0, w.jsx)(l.default, {
        contentContainerStyle: I.content,
        keyboardShouldPersistTaps: "handled",
        children: M ? (0, w.jsxs)(y.default, {
          style: I.stateCard,
          children: [(0, w.jsx)(n.default, {
            color: v.colors.primary
          }), (0, w.jsx)(p.default, {
            style: I.stateText,
            children: "Loading Action..."
          })]
        }) : q ? (0, w.jsxs)(y.default, {
          style: I.stateCard,
          children: [(0, w.jsx)(b.Ionicons, {
            name: "lock-closed-outline",
            size: 24,
            color: v.colors.textSecondary
          }), (0, w.jsx)(p.default, {
            style: I.stateTitle,
            children: "Restricted"
          }), (0, w.jsx)(p.default, {
            style: I.stateText,
            children: q
          })]
        }) : (0, w.jsxs)(w.Fragment, {
          children: [(0, w.jsx)(s.default, {
            showTimingHint: !1,
            assetId: le.id || e?.params?.assetId,
            organizationId: O,
            providerName: de.name || de.organization_name
          }), (0, w.jsxs)(y.default, {
            style: {
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 16
            },
            children: [(0, w.jsx)(h.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Back to boat",
              onPress: () => c.navigate('KeeprSpaceModule', {
                screen: 'KeeprSpaceBoat',
                params: Object.assign({}, e.params, {
                  assetId: le.id || e?.params?.assetId
                })
              }),
              children: (0, w.jsx)(p.default, {
                style: {
                  color: v.colors.primary,
                  fontWeight: '700'
                },
                children: "\u2190 Back to boat"
              })
            }), !(!E.plan?.id && !k(E).playbook_id) && (0, w.jsx)(h.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Open shared Plan",
              onPress: () => c.navigate('KeeprSpacePlaybooks', Object.assign({}, e.params, {
                assetId: le.id || e?.params?.assetId,
                playbookId: E.plan?.id || k(E).playbook_id
              })),
              children: (0, w.jsx)(p.default, {
                style: {
                  color: v.colors.primary,
                  fontWeight: '700'
                },
                children: "Open shared Plan \u2192"
              })
            })]
          }), (0, w.jsxs)(y.default, {
            style: I.header,
            children: [(0, w.jsx)(p.default, {
              style: I.eyebrow,
              children: "Shared care Action"
            }), (0, w.jsx)(p.default, {
              style: I.title,
              children: E.title
            }), (0, w.jsx)(p.default, {
              style: I.subtitle,
              children: T([E.status, E.relationship_label, E.access_scope])
            })]
          }), B && !M && (0, w.jsxs)(y.default, {
            style: I.card,
            children: [(0, w.jsx)(p.default, {
              style: I.cardLabel,
              children: "Nudge owner"
            }), (0, w.jsx)(p.default, {
              style: I.stateText,
              children: "Send an in-app notice linking to this Action. Your team still has the next move."
            }), (0, w.jsx)(h.default, {
              accessibilityRole: "button",
              accessibilityLabel: "Nudge owner",
              style: [I.saveButton, W && I.disabled],
              disabled: W,
              onPress: async () => {
                if (!W) {
                  z(!0), D("");
                  try {
                    let e;
                    if ("3f5f004a-efe0-45cf-b5d2-679dc46538a7" === C && "6ad2fe13-c1b5-40c7-bb2f-6d1c454e0a8d" === O) {
                      const t = await x.supabase.auth.getSession(),
                        s = await fetch("/api/desktop-nudge-pilot", {
                          method: "POST",
                          headers: {
                            Authorization: `Bearer ${t.data?.session?.access_token}`,
                            "Content-Type": "application/json"
                          },
                          body: JSON.stringify({
                            operation: "send"
                          })
                        });
                      if (!s.ok) throw new Error("Could not send the nudge.");
                      e = await s.json();
                    } else {
                      const t = await x.supabase.rpc("shared_plan_action_nudge", {
                        p_action: C,
                        p_org: O,
                        p_send: !0
                      });
                      if (t.error) throw t.error;
                      e = t.data;
                    }
                    D(e?.already_sent ? "The owner was nudged recently." : "accepted" === e?.desktop ? "Nudge sent in Keepr and to the desktop notification service." : "failed" === e?.desktop ? "Nudge sent in Keepr. The desktop service didn\u2019t accept it." : "Nudge sent in Keepr.");
                  } catch {
                    D("Couldn\u2019t send a nudge. Refresh the Action to check it\u2019s still your team\u2019s turn.");
                  } finally {
                    z(!1);
                  }
                }
              },
              children: (0, w.jsx)(p.default, {
                style: {
                  color: '#fff',
                  fontWeight: '700'
                },
                children: W ? "Sending\u2026" : "Nudge owner"
              })
            }), !!N && (0, w.jsx)(p.default, {
              accessibilityLiveRegion: "polite",
              style: I.stateText,
              children: N
            })]
          }), (0, w.jsx)(t.default, {
            actionId: C,
            organizationId: O,
            nextWorkTitle: E.title,
            allowPropose: !0,
            onChanged: ne
          }), (0, w.jsxs)(y.default, {
            style: I.card,
            children: [(0, w.jsx)(p.default, {
              style: I.cardLabel,
              children: "Shared Action context"
            }), (0, w.jsxs)(y.default, {
              style: I.detailRow,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Owner"
              }), (0, w.jsx)(p.default, {
                style: I.detailValue,
                children: le.owner_display_name
              })]
            }), (0, w.jsxs)(y.default, {
              style: I.detailRow,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Asset"
              }), (0, w.jsxs)(p.default, {
                style: I.detailValue,
                children: [le.name, " \xb7 ", le.kac_id]
              })]
            }), (0, w.jsxs)(y.default, {
              style: I.detailRow,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Provider"
              }), (0, w.jsx)(p.default, {
                style: I.detailValue,
                children: de.name || de.organization_name
              })]
            }), (0, w.jsxs)(y.default, {
              style: I.detailRow,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "System"
              }), (0, w.jsx)(p.default, {
                style: I.detailValue,
                children: E.system?.name || "Asset-level request"
              })]
            }), (0, w.jsxs)(y.default, {
              style: I.detailRow,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Action due date"
              }), (0, w.jsx)(p.default, {
                style: I.detailValue,
                children: (0, j.getActionScheduleLabel)(E, F)
              })]
            })]
          }), ce ? (0, w.jsxs)(y.default, {
            style: I.serviceCard,
            children: [(0, w.jsxs)(y.default, {
              style: I.serviceHeader,
              children: [(0, w.jsx)(y.default, {
                style: I.serviceIcon,
                children: (0, w.jsx)(b.Ionicons, {
                  name: "construct-outline",
                  size: 18,
                  color: v.colors.primary
                })
              }), (0, w.jsxs)(y.default, {
                style: {
                  flex: 1
                },
                children: [(0, w.jsx)(p.default, {
                  style: I.cardLabel,
                  children: "Service template"
                }), (0, w.jsx)(p.default, {
                  style: I.cardTitle,
                  children: ce.label || ce.name || "Service"
                })]
              })]
            }), ce.owner_facing_description ? (0, w.jsx)(p.default, {
              style: I.bodyText,
              children: ce.owner_facing_description
            }) : null, (0, w.jsx)(y.default, {
              style: I.serviceMetaGrid,
              children: [["Type", ce.service_type], ["Applies to", T([ce.asset_system_type, ce.brand_applicability])], ["Interval", ce.interval_trigger]].filter(([, e]) => !!e).map(([e, t]) => (0, w.jsxs)(y.default, {
                style: I.serviceMetaItem,
                children: [(0, w.jsx)(p.default, {
                  style: I.detailLabel,
                  children: e
                }), (0, w.jsx)(p.default, {
                  style: I.detailValue,
                  children: t
                })]
              }, e))
            }), pe.length ? (0, w.jsxs)(y.default, {
              style: I.serviceItems,
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Service items"
              }), pe.map((e, t) => (0, w.jsxs)(y.default, {
                style: I.serviceItemRow,
                children: [(0, w.jsx)(b.Ionicons, {
                  name: "checkmark-circle-outline",
                  size: 16,
                  color: v.colors.primary
                }), (0, w.jsx)(p.default, {
                  style: I.serviceItemText,
                  children: e
                })]
              }, `${e}-${t}`))]
            }) : null]
          }) : null, (0, w.jsxs)(y.default, {
            style: I.card,
            children: [(0, w.jsx)(p.default, {
              style: I.cardTitle,
              children: "Issue"
            }), (0, w.jsx)(p.default, {
              style: I.bodyText,
              children: E.notes || "No issue notes provided."
            }), !!E.owner_notes && (0, w.jsxs)(y.default, {
              children: [(0, w.jsx)(p.default, {
                style: I.detailLabel,
                children: "Owner notes & progress"
              }), (0, w.jsx)(p.default, {
                style: I.sharedNotes,
                children: E.owner_notes
              })]
            }), !!E.shared_notes && (0, w.jsx)(p.default, {
              style: I.sharedNotes,
              children: E.shared_notes
            })]
          }), (0, w.jsxs)(y.default, {
            style: I.card,
            children: [(0, w.jsx)(p.default, {
              style: I.cardTitle,
              children: "Team response"
            }), E.provider_response?.note && !E.plan_id && (0, w.jsx)(h.default, {
              accessibilityRole: "button",
              onPress: async () => {
                try {
                  const {
                    data: t,
                    error: s
                  } = await x.supabase.rpc("open_service_action_conversation", {
                    p_action: C,
                    p_org: O
                  });
                  if (s) throw s;
                  c.navigate("KeeprSpaceMessages", {
                    threadId: t.thread_id,
                    actionId: t.action_id,
                    assetId: t.asset_id,
                    assetName: t.asset_name,
                    kac: t.kac,
                    stewardshipId: t.stewardship_id,
                    organizationId: O,
                    workspaceId: e?.params?.workspaceId || `org:${O}`
                  });
                } catch (e) {
                  te({
                    error: !0,
                    message: e.message || "Could not open Messages."
                  });
                }
              },
              children: (0, w.jsx)(p.default, {
                style: {
                  color: v.colors.primary,
                  fontWeight: "700",
                  paddingVertical: 8
                },
                children: "Open Action conversation"
              })
            }), !!E.provider_response?.updated_at && (0, w.jsxs)(p.default, {
              style: I.stateText,
              children: ["Last saved ", new Date(E.provider_response.updated_at).toLocaleString()]
            }), !1 === E.can_contribute && (0, w.jsx)(p.default, {
              style: I.stateText,
              children: "This Action is shared for viewing."
            }), ae.map(e => (0, w.jsx)(h.default, {
              accessibilityRole: "button",
              disabled: se,
              style: [I.saveButton, se && I.disabled],
              onPress: () => ie(e),
              children: (0, w.jsxs)(p.default, {
                style: I.saveButtonText,
                children: ["Recommend ", e.name, " in staging"]
              })
            }, e.id)), (0, w.jsx)(p.default, {
              style: I.inputLabel,
              children: "Provider response"
            }), (0, w.jsx)(u.default, {
              value: Q,
              editable: !K && !1 !== E.can_contribute,
              onChangeText: e => {
                U(e), te(null);
              },
              placeholder: "Add a provider response...",
              multiline: !0,
              style: [I.input, I.textArea]
            }), (0, w.jsx)(p.default, {
              style: I.inputLabel,
              children: "Next step"
            }), (0, w.jsx)(u.default, {
              value: X,
              editable: !K && !1 !== E.can_contribute,
              onChangeText: e => {
                Z(e), te(null);
              },
              placeholder: "Recommended next step...",
              style: I.input
            }), (0, w.jsxs)(h.default, {
              accessibilityRole: "button",
              style: [I.saveButton, (K || !1 === E.can_contribute) && I.disabled],
              activeOpacity: .88,
              onPress: async () => {
                if (!K && E && !1 !== E.can_contribute) {
                  $(!0), te(null);
                  try {
                    let e;
                    if ("partner_plan_v1" === E.execution_contract) {
                      const t = {
                          p_action: C,
                          p_org: O
                        },
                        s = await x.supabase.rpc("partner_plan_action", t);
                      if (s.error) throw s.error;
                      if (!s.data?.updated_at) throw new Error("The shared Action could not be refreshed.");
                      const o = E.provider_response || {},
                        n = s.data.provider_response || {};
                      if (o.updated_at !== n.updated_at || o.note !== n.note || o.next_step !== n.next_step) throw new Error("A newer response was saved. Copy your draft, then reopen this Action to review the latest response.");
                      e = await x.supabase.rpc("partner_plan_action", Object.assign({}, t, {
                        p_operation: "response",
                        p_value: {
                          expected_updated_at: s.data.updated_at,
                          note: Q,
                          next_step: X
                        }
                      }));
                    } else e = await x.supabase.rpc("update_keeprpro_stewardship_action_response", {
                      p_reminder_id: C,
                      p_organization_id: O,
                      p_note: Q,
                      p_next_step: X,
                      p_status: null
                    });
                    if (e.error) throw e.error;
                    if (!e.data) throw new Error("The Action response could not be confirmed.");
                    V(e.data), te({
                      message: "Response saved to this shared Action."
                    });
                  } catch (e) {
                    te({
                      error: !0,
                      message: e?.message || "Could not save. Your draft is still here."
                    });
                  } finally {
                    $(!1);
                  }
                }
              },
              disabled: K || !1 === E.can_contribute,
              children: [K ? (0, w.jsx)(n.default, {
                size: "small",
                color: "#FFFFFF"
              }) : (0, w.jsx)(b.Ionicons, {
                name: "checkmark-circle-outline",
                size: 18,
                color: "#FFFFFF"
              }), (0, w.jsx)(p.default, {
                style: I.saveButtonText,
                children: K ? "Saving response\u2026" : "Save response"
              })]
            }), ee && (0, w.jsx)(p.default, {
              accessibilityRole: ee.error ? "alert" : "status",
              accessibilityLiveRegion: "polite",
              style: {
                color: ee.error ? "#9c3030" : "#27623c",
                marginTop: 8
              },
              children: ee.message
            }), "completed" === E.status ? (0, w.jsxs)(y.default, {
              style: I.completedNotice,
              children: [(0, w.jsx)(b.Ionicons, {
                name: "checkmark-circle",
                size: 18,
                color: v.colors.success || "#16A34A"
              }), (0, w.jsx)(p.default, {
                style: I.completedText,
                children: "partner_plan_v1" === E.execution_contract ? "Completed in the shared Plan. Service evidence is recorded separately." : "Completed and recorded in asset service history."
              })]
            }) : (0, w.jsxs)(h.default, {
              style: [I.completeButton, G && I.disabled],
              activeOpacity: .88,
              onPress: async () => {
                f.ActionAlert.alert("Complete Action", "partner_plan_v1" === E.execution_contract ? "Mark your team\u2019s Action complete? This updates the shared Plan. It does not create a verified service record." : "Mark this shared Action complete and add its service outcome to the asset history?", [{
                  text: "Cancel",
                  style: "cancel"
                }, {
                  text: "Complete",
                  onPress: async () => {
                    Y(!0);
                    try {
                      const {
                        data: e,
                        error: t
                      } = "partner_plan_v1" === E.execution_contract ? await x.supabase.rpc("partner_plan_action", {
                        p_action: C,
                        p_org: O,
                        p_operation: "complete",
                        p_value: {
                          expected_updated_at: E.updated_at,
                          note: Q,
                          next_step: X
                        }
                      }) : await x.supabase.rpc("complete_keeprpro_stewardship_action", {
                        p_reminder_id: C,
                        p_organization_id: O,
                        p_completion_notes: Q,
                        p_performed_at: new Date().toISOString().slice(0, 10)
                      });
                      if (t) throw t;
                      if (!e) throw new Error("This Action is not available in the active KeeprPro context.");
                      V(e), f.ActionAlert.alert("Action completed", "partner_plan_v1" === E.execution_contract ? "The linked Action and Plan step are complete. Service evidence is recorded separately." : "The service outcome was added to the asset history.");
                    } catch (e) {
                      f.ActionAlert.alert("Could not complete", e?.message || "Please try again.");
                    } finally {
                      Y(!1);
                    }
                  }
                }]);
              },
              disabled: G || !1 === E.can_contribute,
              children: [G ? (0, w.jsx)(n.default, {
                size: "small",
                color: v.colors.primary
              }) : (0, w.jsx)(b.Ionicons, {
                name: "flag-outline",
                size: 18,
                color: v.colors.primary
              }), (0, w.jsx)(p.default, {
                style: I.completeButtonText,
                children: "partner_plan_v1" === E.execution_contract ? "Mark Action complete" : "Complete and add history"
              })]
            })]
          })]
        })
      })
    });
  }
  const I = c.default.create({
    screen: {
      flex: 1,
      backgroundColor: "#F8FAFC"
    },
    content: {
      padding: v.spacing.lg,
      gap: v.spacing.md
    },
    header: {
      paddingVertical: v.spacing.md
    },
    eyebrow: Object.assign({}, v.typography.caption, {
      color: v.colors.textSecondary,
      fontWeight: "800",
      textTransform: "uppercase"
    }),
    title: Object.assign({}, v.typography.h1, {
      color: v.colors.textPrimary,
      marginTop: 4
    }),
    subtitle: Object.assign({}, v.typography.body, {
      color: v.colors.textSecondary,
      marginTop: 4
    }),
    card: Object.assign({
      backgroundColor: "#FFFFFF",
      borderRadius: v.radius.md,
      borderWidth: 1,
      borderColor: v.colors.border,
      padding: v.spacing.lg
    }, v.shadows.card),
    serviceCard: {
      backgroundColor: "#EFF6FF",
      borderRadius: v.radius.md,
      borderWidth: 1,
      borderColor: "#BFDBFE",
      padding: v.spacing.lg,
      gap: v.spacing.sm
    },
    serviceHeader: {
      alignItems: "center",
      flexDirection: "row",
      gap: v.spacing.md
    },
    serviceIcon: {
      alignItems: "center",
      backgroundColor: "#FFFFFF",
      borderRadius: v.radius.md,
      height: 42,
      justifyContent: "center",
      width: 42
    },
    serviceMetaGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: v.spacing.sm
    },
    serviceMetaItem: {
      backgroundColor: "#FFFFFF",
      borderColor: "#DBEAFE",
      borderRadius: v.radius.md,
      borderWidth: 1,
      flexGrow: 1,
      minWidth: 160,
      padding: v.spacing.md
    },
    serviceItems: {
      backgroundColor: "#FFFFFF",
      borderColor: "#DBEAFE",
      borderRadius: v.radius.md,
      borderWidth: 1,
      gap: v.spacing.xs,
      marginTop: v.spacing.sm,
      padding: v.spacing.md
    },
    serviceItemRow: {
      alignItems: "center",
      flexDirection: "row",
      gap: v.spacing.sm
    },
    serviceItemText: Object.assign({}, v.typography.body, {
      color: v.colors.textPrimary,
      flex: 1,
      fontWeight: "700"
    }),
    cardLabel: Object.assign({}, v.typography.caption, {
      color: v.colors.textSecondary,
      fontWeight: "800",
      textTransform: "uppercase",
      marginBottom: v.spacing.sm
    }),
    cardTitle: Object.assign({}, v.typography.h2, {
      color: v.colors.textPrimary,
      marginBottom: v.spacing.sm
    }),
    detailRow: {
      paddingVertical: v.spacing.sm,
      borderTopWidth: 1,
      borderTopColor: v.colors.border
    },
    detailLabel: Object.assign({}, v.typography.caption, {
      color: v.colors.textSecondary,
      fontWeight: "800"
    }),
    detailValue: Object.assign({}, v.typography.body, {
      color: v.colors.textPrimary,
      fontWeight: "700",
      marginTop: 2
    }),
    bodyText: Object.assign({}, v.typography.body, {
      color: v.colors.textPrimary
    }),
    sharedNotes: Object.assign({}, v.typography.caption, {
      color: v.colors.textSecondary,
      marginTop: v.spacing.sm
    }),
    inputLabel: Object.assign({}, v.typography.caption, {
      color: v.colors.textSecondary,
      fontWeight: "800",
      marginTop: v.spacing.sm,
      marginBottom: 4
    }),
    input: Object.assign({
      minHeight: 44,
      borderRadius: v.radius.md,
      borderWidth: 1,
      borderColor: v.colors.border,
      paddingHorizontal: v.spacing.md,
      paddingVertical: v.spacing.sm,
      backgroundColor: "#FFFFFF"
    }, v.typography.body, {
      color: v.colors.textPrimary
    }),
    textArea: {
      minHeight: 96,
      textAlignVertical: "top"
    },
    saveButton: {
      minHeight: 46,
      borderRadius: v.radius.md,
      backgroundColor: v.colors.primary,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: v.spacing.sm,
      marginTop: v.spacing.md
    },
    saveButtonText: Object.assign({}, v.typography.body, {
      color: "#FFFFFF",
      fontWeight: "800"
    }),
    completeButton: {
      minHeight: 46,
      borderRadius: v.radius.md,
      borderWidth: 1,
      borderColor: v.colors.primary,
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "row",
      gap: v.spacing.sm,
      marginTop: v.spacing.sm,
      backgroundColor: "#FFFFFF"
    },
    completeButtonText: Object.assign({}, v.typography.body, {
      color: v.colors.primary,
      fontWeight: "800"
    }),
    completedNotice: {
      borderRadius: v.radius.md,
      backgroundColor: "#ECFDF5",
      flexDirection: "row",
      alignItems: "center",
      gap: v.spacing.sm,
      padding: v.spacing.md,
      marginTop: v.spacing.sm
    },
    completedText: Object.assign({}, v.typography.body, {
      color: "#166534",
      fontWeight: "700",
      flex: 1
    }),
    disabled: {
      opacity: .65
    },
    stateCard: {
      backgroundColor: "#FFFFFF",
      borderRadius: v.radius.md,
      borderWidth: 1,
      borderColor: v.colors.border,
      padding: v.spacing.xl,
      alignItems: "center",
      gap: v.spacing.sm
    },
    stateTitle: Object.assign({}, v.typography.h3, {
      color: v.colors.textPrimary
    }),
    stateText: Object.assign({}, v.typography.body, {
      color: v.colors.textSecondary,
      textAlign: "center"
    })
  });
}, 1604, [3860, 7803, 11, 405, 17, 170, 86, 281, 314, 480, 79, 1536, 1150, 811, 407, 1183, 783, 202]);
