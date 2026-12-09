__d(function (g, r, _i, _a, m, _e, d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  var careModel = r(d[20]),
    careNotice = r(d[21]);
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), Object.defineProperty(_e, "default", {
    enumerable: !0,
    get: function () {
      return I;
    }
  }), _e.PlanSchedule = E;
  var t = e(r(d[0])),
    n = r(d[1]),
    s = r(d[2]),
    a = r(d[3]),
    l = e(r(d[4])),
    i = e(r(d[5])),
    o = e(r(d[6])),
    c = e(r(d[7])),
    u = e(r(d[8])),
    f = e(r(d[9])),
    h = r(d[10]),
    p = r(d[11]),
    y = r(d[12]),
    x = r(d[13]),
    j = e(r(d[14])),
    b = e(r(d[15])),
    _ = r(d[16]),
    v = r(d[17]),
    w = r(d[18]),
    P = r(d[19]);
  const S = ({
      title: e,
      onPress: t,
      disabled: n = !1
    }) => (0, P.jsx)(o.default, {
      accessibilityRole: "button",
      disabled: n,
      accessibilityState: {
        disabled: n
      },
      onPress: t,
      style: W.button,
      children: (0, P.jsx)(i.default, {
        style: W.link,
        children: e
      })
    }),
    k = new Map();
  async function A(e, t) {
    if (!globalThis.crypto?.subtle || !e.storage_path) return null;
    const n = `${t}:${e.bucket || e.storage_bucket || 'asset-files'}:${e.storage_path}`;
    if (k.has(n)) return k.get(n);
    const s = (async () => {
      const t = await (0, y.getSignedUrl)({
        bucket: e.bucket || e.storage_bucket || 'asset-files',
        path: e.storage_path
      });
      if (!t) throw new Error('Original unavailable');
      const n = await fetch(t);
      if (!n.ok) throw new Error('Original unavailable');
      const s = await globalThis.crypto.subtle.digest('SHA-256', await n.arrayBuffer());
      return Array.from(new Uint8Array(s), e => e.toString(16).padStart(2, '0')).join('');
    })();
    k.set(n, s), k.size > 100 && k.delete(k.keys().next().value);
    try {
      return await s;
    } catch (e) {
      throw k.delete(n), e;
    }
  }
  const R = e => e ? new Date(10 === e.length ? `${e}T12:00:00` : e).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  }) : 'Date not recorded';
  function O({
    file: e,
    onPress: t
  }) {
    const [n, s] = (0, a.useState)(null);
    return (0, a.useEffect)(() => {
      let t = !0;
      return e.mime_type?.startsWith('image/') && e.storage_path && (0, y.getSignedUrl)({
        bucket: e.storage_bucket || 'asset-files',
        path: e.storage_path
      }).then(e => {
        t && s(e);
      }).catch(() => {}), () => {
        t = !1;
      };
    }, [e.storage_path, e.storage_bucket, e.mime_type]), (0, P.jsxs)(o.default, {
      accessibilityRole: "button",
      accessibilityLabel: `Open ${e.file_name || 'attachment'}`,
      onPress: t,
      style: W.document,
      children: [n ? (0, P.jsx)(c.default, {
        source: {
          uri: n
        },
        style: W.thumbnail,
        resizeMode: "cover"
      }) : (0, P.jsx)(l.default, {
        style: [W.thumbnail, W.fileIcon],
        children: (0, P.jsx)(i.default, {
          style: W.link,
          children: e.mime_type?.startsWith('image/') ? 'Image' : 'Document'
        })
      }), (0, P.jsx)(i.default, {
        numberOfLines: 2,
        style: W.fileName,
        children: e.title || e.file_name || 'Attachment'
      }), (0, P.jsx)(i.default, {
        style: W.link,
        children: "Open \u2192"
      })]
    });
  }
  function C({
    action: e,
    onOpen: t,
    onHistory: s
  }) {
    const a = (0, n.planActionSummary)(e);
    return (0, P.jsxs)(l.default, {
      style: W.progress,
      children: [(0, P.jsx)(i.default, {
        style: W.eventTitle,
        children: e.title
      }), (0, P.jsxs)(i.default, {
        style: W.muted,
        children: [a.status, a.completedOn ? ` \xb7 Completed ${R(a.completedOn)}` : '']
      }), 'completed' !== e.status ? (0, P.jsx)(i.default, {
        style: W.muted,
        children: (0, v.getActionScheduleLabel)(e, t => !1 === e.has_time ? R(t) : new Date(t).toLocaleString('en-US'))
      }) : null, a.notes ? (0, P.jsx)(i.default, {
        style: W.body,
        children: a.notes
      }) : null, a.provider ? (0, P.jsx)(i.default, {
        style: W.muted,
        children: a.provider
      }) : null, a.supportingCount ? (0, P.jsxs)(i.default, {
        style: W.muted,
        children: [a.supportingCount, " supporting ", 1 === a.supportingCount ? 'record' : 'records']
      }) : null, (0, P.jsx)(S, {
        title: 'completed' === e.status ? 'View completed Action' : 'View / update Action',
        onPress: t
      }), a.recordId ? (0, P.jsx)(S, {
        title: "View work history",
        onPress: () => s(a.recordId)
      }) : null]
    });
  }
  function E({
    plan: e,
    onOpenStep: t
  }) {
    const n = (e.steps || []).filter(step => !['complete', 'completed', 'skipped', 'cancelled', 'canceled'].includes(step.progress || step.action?.status || step.status)),
      s = n.map(e => Object.assign({}, e, {
        due_date: e.plan_due_date || (e.action ? (0, v.getActionScheduledDueAt)(e.action) && (e.action.extra_metadata?.playbook_scheduled_date || e.action.due_at) : e.due_date)
      })).filter(e => e.due_date && String(e.due_date).slice(0,10)>=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Detroit'}).format(new Date())).sort((e, t) => e.due_date.localeCompare(t.due_date));
    return (0, P.jsxs)(l.default, {
      style: [W.card, W.next],
      children: [(0, P.jsx)(i.default, {
        accessibilityRole: "header",
        style: W.heading,
        children: "Plan schedule"
      }), e.metadata?.cadence?.months || e.metadata?.cadence?.usage ? (0, P.jsxs)(i.default, {
        style: W.muted,
        children: [(0, w.describePlanCadence)(e.metadata.cadence), !0 !== e.metadata.cadence.automatic ? ' \xb7 Start each cycle manually' : '']
      }) : null, (0, P.jsxs)(i.default, {
        style: W.muted,
        children: [s.length, " upcoming planned dates \xb7 ", n.filter(step=>!step.plan_due_date&&!step.due_date).length, " dates to agree"]
      }), s.map(e => (0, P.jsxs)(l.default, {
        style: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          columnGap: 20,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: '#d5e4fa'
        },
        children: [(0, P.jsxs)(l.default, {
          style: {
            minWidth: 160
          },
          children: [(0, P.jsx)(i.default, {
            style: W.eyebrow,
            children: "PLANNED DATE"
          }), (0, P.jsx)(i.default, {
            style: [W.eventTitle, {
              fontSize: 21
            }],
            children: R(e.due_date)
          })]
        }), (0, P.jsxs)(l.default, {
          style: {
            flex: 1,
            minWidth: 190
          },
          children: [(0, P.jsx)(i.default, {
            style: W.eventTitle,
            children: e.title
          }), (0, P.jsx)(i.default, {
            style: W.muted,
            children: 'owner' === e.responsible_party ? 'Owner' : 'organization' === e.responsible_party ? 'Service provider' : e.responsible_party || 'Responsibility to be agreed'
          })]
        }), e.action_id && (0, P.jsx)(S, {
          title: 'Open Action: ' + e.title,
          onPress: () => t(e)
        })]
      }, e.id)), !s.length && (0, P.jsx)(i.default, {
        style: W.body,
        children: "No planned dates yet."
      }), (0, P.jsx)(i.default, {
        style: W.muted,
        children: "Appointment confirmation is tracked on each Action."
      })]
    });
  }
  function I({
    plan: e,
    asset: n,
    system: o,
    navigation: c,
    onBack: u,
    onRefresh: y,
    partnerMode: v = !1,
    stepProgress: w,
    partnerNextMoves: k,
    onEdit: I,
    onPartnerAction: N
  }) {
    const [T, D] = (0, a.useState)([]),
      [H, L] = (0, a.useState)([]),
      [z, V] = (0, a.useState)(''),
      [B, $] = (0, a.useState)(!0),
      [M, U] = (0, a.useState)(null),
      [F, X] = (0, a.useState)(!1),
      [Y, J] = (0, a.useState)(!1),
      [K, q] = (0, a.useState)(e.metadata?.description || ''),
      [G, Q] = (0, a.useState)(!1),
      [Z, ee] = (0, a.useState)(!1),
      [te, ne] = (0, a.useState)(''),
      [se, ae] = (0, a.useState)(''),
      le = (0, a.useRef)(!1);
    (0, a.useEffect)(() => {
      G || q(e.metadata?.description || '');
    }, [e.updated_at, G]);
    const ie = (0, s.planReturnParams)(e.id, n.id, n.name),
      de = (0, _.projectPlanWorkOverview)(e),
      re = [...new Map([...(e.connectedActions || []), ...(e.steps || []).map(e => e.action).filter(Boolean)].map(e => [e.id, e])).values()],
      oe = [...re].filter(e => e.notes?.trim()).sort((e, t) => (t.updated_at || t.created_at || '').localeCompare(e.updated_at || e.created_at || ''))[0],
      ce = de.next?.extra_metadata?.provider_target?.label || oe?.extra_metadata?.provider_target?.label,
      ue = JSON.stringify(e.metadata?.connected_work?.event_ids || []);
    (0, h.useFocusEffect)((0, a.useCallback)(() => {
      if (v) return void $(!1);
      let e = !0;
      return V(''), $(!0), (0, x.loadPlanDocuments)(p.supabase, {
        assetId: n.id,
        eventIds: JSON.parse(ue),
        actions: re,
        fingerprint: e => A(e, n.owner_id)
      }).then(t => {
        e && (D(t.events), L(t.files), $(!1), t.unavailable && V('Some selected documents are no longer available. Open the Action to review its supporting records.'));
      }).catch(() => {
        e && ($(!1), V('Connected updates or documents could not be loaded. Refresh to try again.'));
      }), () => {
        e = !1;
      };
    }, [n.id, e, ue]));
    const [fe, he] = (0, a.useState)(null);
    (0, h.useFocusEffect)((0, a.useCallback)(() => {
      if (v || 'active' !== e.status) return;
      let t = !0;
      return he(null), p.supabase.rpc('shared_plan_next_moves', {
        p_asset: n.id,
        p_plan: e.id
      }).then(({
        data: n,
        error: s
      }) => {
        t && !s && he({
          planId: e.id,
          move: (n || []).find(e => e.first_shared)
        });
      }), () => {
        t = !1;
      };
    }, [v, n.id, e]));
    const pe = fe?.planId === e.id ? fe.move : null,
      me = re.find(e => e.id === pe?.action_id),
      ye = e => c.navigate('CreateReminder', Object.assign({
        reminderId: e.id
      }, ie, {
        configure: !1
      })),
      ge = e => c.navigate('TimelineRecord', {
        recordId: e,
        assetId: n.id
      }),
      xe = e => c.navigate('CreateEvent', Object.assign({
        eventId: e.id
      }, ie, {
        mode: 'enrich',
        intent: 'enrich'
      })),
      je = new Map((w || []).map(e => [e.id, e])),
      be = (e.steps || []).map(e => {
        const t = je.get(e.id);
        return t ? Object.assign({}, e, {
          plan_due_date: e.due_date,
          progress: t.state,
          due_date: t.due_date
        }) : e;
      }),
      careSequence = careModel.assessPlanSequence(be, undefined, e),
      ve = be.filter(e => !['complete', 'completed', 'skipped'].includes(e.progress || e.status)),
      we = (k || []).find(e => e.first_shared),
      Pe = careSequence.bucket === 'active' && we?.actor ? ve.find(step => step.action_id === we.action_id && step.id === careSequence.next?.id) : null,
      Se = careSequence.next,
      ke = Object.assign({}, e, {
        steps: be
      }),
      Ae = (0, P.jsxs)(P.Fragment, {
        children: [(0, P.jsx)(careNotice.default, {
          assessment: careSequence,
          onOpenStep: step => v ? N(step) : step.action && ye(step.action)
        }), (0, P.jsx)(E, {
          plan: ke,
          onOpenStep: step => v ? N(step) : step.action && ye(step.action)
        })]
      });
    return v ? (0, P.jsxs)(l.default, {
      children: [(0, P.jsx)(S, {
        title: `\u2190 ${n.name || 'Boat'}\u2019s Plans`,
        onPress: u
      }), (0, P.jsx)(i.default, {
        style: W.eyebrow,
        children: n.name
      }), (0, P.jsx)(i.default, {
        style: W.title,
        children: e.name
      }), (0, P.jsxs)(l.default, {
        style: W.statusRow,
        children: [(0, P.jsx)(i.default, {
          style: W.badge,
          children: 'draft' === e.status ? 'Draft \xb7 not activated' : de.label
        }), (0, P.jsxs)(i.default, {
          style: W.body,
          children: [be.filter(e => ['complete', 'completed'].includes(e.progress || e.status)).length, "/", e.steps?.length || 0, " steps complete"]
        })]
      }), Ae, (0, P.jsx)(S, {
        title: 'draft' === e.status ? 'Review draft in Builder' : 'Edit Plan',
        onPress: I
      }), e.metadata?.description ? (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Plan notes"
        }), (0, P.jsx)(i.default, {
          style: W.body,
          children: e.metadata.description
        })]
      }) : null, be.map((n, s) => (0, P.jsxs)(l.default, {
        style: [W.card, n.id === Se?.id && W.next],
        children: [(0, P.jsxs)(i.default, {
          style: W.eyebrow,
          children: ['draft' === e.status ? 'PROPOSED STEP' : n.id === Se?.id ? careSequence.nextDay && careSequence.nextDay > careSequence.asOf ? 'NEXT PLANNED CARE' : 'CURRENT COORDINATION' : 'PLAN STEP', " ", s + 1]
        }), (0, P.jsx)(i.default, {
          style: W.eventTitle,
          children: n.title
        }), n.id === Pe?.id ? (0, P.jsx)(i.default, {
          style: W.eyebrow,
          children: 'owner' === we.actor ? 'Shared Plan \xb7 Waiting on owner' : 'Shared Plan \xb7 Your team has the next move'
        }) : null, (0, P.jsxs)(i.default, {
          style: W.muted,
          children: [{
            complete: 'Completed',
            skipped: 'Skipped',
            open: 'Open',
            private: 'Owner Action',
            unlinked: 'Linked Action unavailable'
          }[n.progress] || n.status, " \xb7 ", n.responsible_party || 'Responsibility to be agreed']
        }), (0, P.jsx)(i.default, {
          style: W.muted,
          children: n.due_date ? 'Planned ' + R(n.due_date) : 'Date to be agreed'
        }), n.metadata?.notes ? (0, P.jsx)(i.default, {
          style: W.body,
          children: n.metadata.notes
        }) : null, n.action_id && (0, P.jsx)(t.default, {
          actionId: n.action_id
        }), " ", n.action_id && (0, P.jsx)(S, {
          title: 'Open Action: ' + n.title,
          onPress: () => N(n)
        })]
      }, n.id || s)), (0, P.jsx)(S, {
        title: "Refresh Plan",
        onPress: y
      })]
    }) : (0, P.jsxs)(l.default, {
      children: [(0, P.jsx)(S, {
        title: `\u2190 ${n.name || 'Asset'}\u2019s Plans`,
        onPress: u
      }), (0, P.jsxs)(i.default, {
        style: W.eyebrow,
        children: [n.name, o?.name ? ` \xb7 ${o.name}` : '']
      }), (0, P.jsx)(i.default, {
        style: W.title,
        children: e.name
      }), (0, P.jsxs)(l.default, {
        style: W.statusRow,
        children: [(0, P.jsx)(i.default, {
          style: W.badge,
          children: de.label
        }), ce ? (0, P.jsx)(i.default, {
          style: W.body,
          children: ce
        }) : null]
      }), Ae, me && pe?.actor ? (0, P.jsxs)(l.default, {
        style: [W.card, W.next],
        children: [(0, P.jsx)(i.default, {
          accessibilityRole: "header",
          style: W.heading,
          children: "Shared Plan next move"
        }), (0, P.jsx)(i.default, {
          style: W.eyebrow,
          children: 'owner' === pe.actor ? pe.owner_input_requested ? 'Needs you now' : 'You have the next move' : `Waiting on ${pe.organization_name}`
        }), (0, P.jsx)(i.default, {
          style: W.body,
          children: me.title
        }), (0, P.jsx)(S, {
          title: "Open shared Action",
          onPress: () => ye(me)
        })]
      }) : null, z ? (0, P.jsx)(i.default, {
        accessibilityRole: "alert",
        style: W.error,
        children: z
      }) : null, oe ? (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Latest update"
        }), (0, P.jsx)(i.default, {
          style: W.body,
          children: oe.notes
        }), (0, P.jsxs)(i.default, {
          style: W.muted,
          children: ["From your saved Action \xb7 ", R(oe.updated_at || oe.created_at)]
        })]
      }) : e.metadata?.description ? (0, P.jsx)(l.default, {
        style: W.card,
        children: (0, P.jsx)(i.default, {
          style: W.body,
          children: e.metadata.description
        })
      }) : null, (0, P.jsxs)(l.default, {
        style: W.statusRow,
        children: [(0, P.jsx)(S, {
          title: "Document progress",
          onPress: () => c.push('CreateEvent', Object.assign({}, ie, {
            systemId: o?.id,
            title: e.name
          }))
        }), (0, P.jsx)(S, {
          title: "Add Action",
          onPress: () => c.push('CreateReminder', Object.assign({}, ie, {
            systemId: o?.id,
            configure: !0
          }))
        })]
      }), (0, P.jsxs)(l.default, {
        style: [W.card, W.next],
        children: [(0, P.jsx)(i.default, {
          style: W.eyebrow,
          children: de.needsReview ? 'NEXT AVAILABLE ACTION' : 'NEXT ACTION'
        }), de.next ? (0, P.jsx)(C, {
          action: de.next,
          onOpen: () => ye(de.next),
          onHistory: ge
        }) : (0, P.jsx)(i.default, {
          style: W.body,
          children: de.needsReview ? 'Review connected work before continuing.' : 'No pending Actions. Review the work before closing this Plan.'
        })]
      }), de.needsReview ? (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Earlier step needs review"
        }), (0, P.jsx)(i.default, {
          style: W.body,
          children: "An earlier step has no available Action. It has not been marked complete or skipped."
        }), de.execution.steps.filter(e => ['missing', 'inactive', 'unknown'].includes(e.executionState)).map(e => (0, P.jsx)(i.default, {
          style: W.body,
          children: e.title
        }, e.id))]
      }) : null, re.some(e => e.id !== de.next?.id && ['open', 'pending', 'in_progress'].includes(e.status)) ? (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Upcoming Actions"
        }), re.filter(e => e.id !== de.next?.id && ['open', 'pending', 'in_progress'].includes(e.status)).sort((e, t) => (e.due_at || '9999').localeCompare(t.due_at || '9999')).map(e => (0, P.jsx)(C, {
          action: e,
          onOpen: () => ye(e),
          onHistory: ge
        }, e.id))]
      }) : null, (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Documents & photos"
        }), (0, P.jsx)(i.default, {
          style: W.muted,
          children: "Existing supporting records from this Plan\u2019s Actions and progress updates."
        }), (0, P.jsx)(l.default, {
          style: W.documents,
          children: H.map((e, t) => (0, P.jsx)(O, {
            file: e,
            onPress: () => U(t)
          }, e.id))
        }), B ? (0, P.jsx)(i.default, {
          accessibilityLiveRegion: "polite",
          style: W.muted,
          children: "Loading supporting records\u2026"
        }) : null, B || H.length || z ? null : (0, P.jsx)(i.default, {
          style: W.body,
          children: "No documents connected yet."
        }), T[0] ? (0, P.jsx)(S, {
          title: "Add attachments to this update",
          onPress: () => xe(T[0])
        }) : null, de.next ? (0, P.jsx)(S, {
          title: "Choose existing supporting records",
          onPress: () => ye(de.next)
        }) : null]
      }), (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Progress"
        }), T.map(e => (0, P.jsxs)(l.default, {
          style: W.progress,
          children: [(0, P.jsx)(i.default, {
            style: W.muted,
            children: R(e.occurred_at || e.created_at)
          }), (0, P.jsx)(i.default, {
            style: W.eventTitle,
            children: e.title
          }), e.notes ? (0, P.jsx)(i.default, {
            style: W.body,
            children: e.notes
          }) : null, (0, P.jsxs)(i.default, {
            style: W.muted,
            children: [H.filter(t => t.event_ids.includes(e.id)).length, " attachments", 'draft' === e.status ? ' \xb7 Not yet added to home history' : '']
          }), (0, P.jsx)(S, {
            title: "View / update progress",
            onPress: () => xe(e)
          })]
        }, e.id)), B || T.length || z ? null : (0, P.jsx)(i.default, {
          style: W.body,
          children: "Use Document progress to record an update with notes or photos."
        })]
      }), (0, P.jsxs)(l.default, {
        style: W.card,
        children: [(0, P.jsx)(i.default, {
          style: W.heading,
          children: "Plan notes & contacts"
        }), G ? (0, P.jsxs)(P.Fragment, {
          children: [(0, P.jsx)(f.default, {
            accessibilityLabel: "Plan notes",
            multiline: !0,
            value: K,
            onChangeText: q,
            editable: !Z,
            style: [W.body, {
              borderWidth: 1,
              borderColor: '#cad7e5',
              borderRadius: 8,
              padding: 12,
              minHeight: 150,
              textAlignVertical: 'top'
            }]
          }), (0, P.jsx)(S, {
            title: Z ? 'Saving notes\u2026' : 'Save Plan notes',
            disabled: Z,
            onPress: async () => {
              if (!le.current) {
                le.current = !0, ee(!0), ne(''), ae('');
                try {
                  await (0, s.savePlanNotes)(p.supabase, e, K), Q(!1), ae('Plan notes saved.'), await y?.();
                } catch (e) {
                  ne(e.message || 'Could not save Plan notes. Your text is still here.');
                } finally {
                  le.current = !1, ee(!1);
                }
              }
            }
          }), (0, P.jsx)(S, {
            title: "Cancel editing notes",
            disabled: Z,
            onPress: () => {
              Q(!1), ne('');
            }
          })]
        }) : (0, P.jsxs)(P.Fragment, {
          children: [(0, P.jsx)(i.default, {
            style: W.body,
            children: e.metadata?.description || 'Keep useful context and contacts here.'
          }), (0, P.jsx)(S, {
            title: "Edit Plan notes",
            onPress: () => {
              Q(!0), ae('');
            }
          })]
        }), te ? (0, P.jsx)(i.default, {
          accessibilityRole: "alert",
          style: W.error,
          children: te
        }) : null, se ? (0, P.jsx)(i.default, {
          accessibilityLiveRegion: "polite",
          style: W.muted,
          children: se
        }) : null]
      }), (0, P.jsx)(S, {
        title: Y ? 'Hide earlier work' : 'Earlier work',
        onPress: () => J(!Y)
      }), Y ? (0, P.jsxs)(l.default, {
        style: W.card,
        children: [re.filter(e => ['completed', 'skipped', 'archived', 'cancelled'].includes(e.status)).map(e => (0, P.jsx)(C, {
          action: e,
          onOpen: () => ye(e),
          onHistory: ge
        }, e.id)), (0, P.jsx)(i.default, {
          style: W.muted,
          children: "Earlier Action outcomes remain recorded. They do not close the current Plan."
        })]
      }) : null, (0, P.jsx)(S, {
        title: F ? 'Hide connection management' : 'Manage connections',
        onPress: () => X(!F)
      }), F ? (0, P.jsx)(b.default, {
        plan: e,
        navigation: c,
        onSaved: y
      }) : null, (0, P.jsx)(S, {
        title: "Refresh",
        onPress: y
      }), (0, P.jsx)(j.default, {
        visible: null !== M,
        initialDetailsOpen: !1,
        attachment: null !== M ? H[M] : null,
        collection: H,
        index: M || 0,
        onIndexChange: U,
        onClose: () => U(null),
        assetId: n.id,
        assetName: n.name,
        systemId: o?.id,
        systemName: o?.name
      })]
    });
  }
  const W = u.default.create({
    title: {
      fontSize: 28,
      lineHeight: 36,
      fontWeight: '800',
      color: '#173252',
      marginVertical: 12
    },
    eyebrow: {
      fontSize: 12,
      fontWeight: '700',
      color: '#49637d',
      letterSpacing: .7
    },
    statusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      flexWrap: 'wrap',
      marginBottom: 12
    },
    badge: {
      backgroundColor: '#e5f3ec',
      color: '#246449',
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
      fontWeight: '700'
    },
    card: {
      padding: 20,
      marginVertical: 10,
      borderWidth: 1,
      borderColor: '#dce5ee',
      borderRadius: 16,
      backgroundColor: '#fff'
    },
    heading: {
      fontSize: 20,
      fontWeight: '700',
      lineHeight: 28,
      color: '#173252'
    },
    body: {
      fontSize: 16,
      lineHeight: 25,
      color: '#344f69',
      marginVertical: 10
    },
    muted: {
      fontSize: 13,
      lineHeight: 21,
      color: '#64748b',
      marginVertical: 5
    },
    next: {
      backgroundColor: '#eef5ff',
      borderColor: '#cadcf4'
    },
    button: {
      padding: 12,
      marginVertical: 7,
      backgroundColor: '#edf3fa',
      borderRadius: 9,
      alignSelf: 'flex-start'
    },
    link: {
      color: '#2164af',
      fontWeight: '600',
      fontSize: 14
    },
    documents: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 14,
      marginTop: 16
    },
    document: {
      width: 190,
      maxWidth: '100%',
      padding: 9,
      borderWidth: 1,
      borderColor: '#dce5ee',
      borderRadius: 12,
      gap: 8
    },
    thumbnail: {
      width: '100%',
      height: 126,
      borderRadius: 7,
      backgroundColor: '#edf2f7'
    },
    fileIcon: {
      justifyContent: 'center',
      alignItems: 'center'
    },
    fileName: {
      fontSize: 14,
      lineHeight: 20,
      color: '#173252',
      fontWeight: '600'
    },
    progress: {
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: '#edf0f4'
    },
    eventTitle: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: '600',
      color: '#173252'
    },
    error: {
      color: '#a52b35',
      padding: 12
    }
  });
}, 1177, [3860, 1178, 1179, 11, 79, 281, 480, 272, 86, 314, 481, 407, 803, 1180, 806, 1181, 1182, 1183, 1186, 202, 7800, 7804]);
