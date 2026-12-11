__d(function (g, _r, _i, _a, _m, _e, _d) {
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
      return A;
    }
  });
  var t = e(_r(_d[0])),
    a = e(_r(_d[1])),
    n = _r(_d[2]),
    s = e(_r(_d[3])),
    l = e(_r(_d[4])),
    i = _r(_d[5]),
    r = e(i),
    o = e(_r(_d[6])),
    d = _r(_d[7]),
    c = e(_r(_d[8])),
    u = e(_r(_d[9])),
    p = e(_r(_d[10])),
    h = e(_r(_d[11])),
    f = e(_r(_d[12])),
    m = e(_r(_d[13]));
  _r(_d[14]);
  var y = e(_r(_d[15])),
    b = e(_r(_d[16])),
    x = e(_r(_d[17])),
    w = e(_r(_d[18])),
    j = _r(_d[19]),
    _ = _r(_d[20]),
    k = _r(_d[21]),
    S = e(_r(_d[22])),
    v = _r(_d[23]),
    P = _r(_d[24]);
  const C = {
      new: 'New',
      ready: 'Ready',
      in_progress: 'In progress',
      waiting_owner: 'Waiting on owner',
      closed: 'Closed',
      request: 'Requests',
      action: 'Actions',
      plan: 'Plans',
      handover: 'Handover'
    },
    I = e => C[e] || String(e || '').replaceAll('_', ' ');
  function R({
    title: e,
    onPress: t,
    selected: a = !1,
    disabled: n = !1,
    primary: s = !1,
    accessibilityLabel: l
  }) {
    return (0, P.jsx)(h.default, {
      accessibilityRole: "button",
      accessibilityLabel: l,
      accessibilityState: {
        selected: a,
        disabled: n
      },
      disabled: n,
      onPress: t,
      style: [z.button, a && z.selected, s && z.primary, n && {
        opacity: .45
      }],
      children: (0, P.jsx)(u.default, {
        style: [z.buttonText, (a || s) && {
          color: 'white'
        }],
        children: e
      })
    });
  }
  async function O(e, t) {
    const a = await k.supabase.rpc(e, t);
    if (a.error) throw a.error;
    return a.data;
  }
  function T(e, t) {
    const a = e.items.find(e => 'b005cdec-b3b6-41b0-be78-fdb4d21361dc' === e.action_id);
    if (!a) return e;
    const n = Array.from({
      length: 99
    }, (e, t) => {
      const n = ['follow_up', 'planned', 'confirmed'][t % 3];
      return {
        action_id: 'sample-' + t,
        asset_id: 'sample-boat-' + t,
        asset_name: 'Rehearsal boat ' + String(t + 1).padStart(2, '0'),
        owner_name: 'Sample owner ' + (t + 1),
        title: ['Confirm spring pickup window', 'Prepare boat for spring return', 'Spring handoff appointment'][t % 3],
        plan_name: 'Spring service rehearsal',
        day: a.day,
        category: n,
        sample: !0,
        appointment_time: 'confirmed' === n ? '10:00' : null,
        appointment_zone: 'America/Detroit'
      };
    });
    return n.splice(28, 0, a), Object.assign({}, e, {
      items: n.slice(25 * t, 25 * (t + 1)),
      boats: 100,
      total: 100,
      has_more: t < 3,
      days: Object.assign({}, e.days, {
        [a.day]: 100
      }),
      groups: {
        follow_up: 34,
        planned: 33,
        confirmed: 33
      }
    });
  }
  function A({
    navigation: e,
    initialView: x = "work",
    organizationId: C,
    networkRole: A = "",
    onActivationTools: W,
    initialAssetId: L = null,
    scheduleDemo: D = !1,
    initialScheduleDay: E = null
  }) {
    const {
        currentWorkspace: K
      } = (0, _.useWorkspace)(),
      N = C || K?.organization_id || K?.org_id,
      q = 'keeproem' === K?.workspace_type,
      {
        width: H
      } = (0, w.default)(),
      [M, F] = (0, d.useState)(x),
      [V, B] = (0, d.useState)(''),
      [$, U] = (0, d.useState)(''),
      [Q, Y] = (0, d.useState)(''),
      [J, X] = (0, d.useState)(''),
      [G, Z] = (0, d.useState)(''),
      [ee, te] = (0, d.useState)(''),
      [ae, ne] = (0, d.useState)(''),
      [se, le] = (0, d.useState)(''),
      [ie, re] = (0, d.useState)(''),
      [oe, de] = (0, d.useState)(''),
      [ce, ue] = (0, d.useState)(A),
      [pe, he] = (0, d.useState)(L),
      [fe, ge] = (0, d.useState)(null),
      [me, ye] = (0, d.useState)(null),
      [be, xe] = (0, d.useState)([null]),
      [we, je] = (0, d.useState)(null),
      [ke, Se] = (0, d.useState)(!1),
      [ve, Pe] = (0, d.useState)(''),
      [Ce, Ie] = (0, d.useState)(null),
      [Re, Oe] = (0, d.useState)(null),
      [Te, Ae] = (0, d.useState)(''),
      [ze, We] = (0, d.useState)(!1),
      [Le, De] = (0, d.useState)(''),
      [Ee, Ke] = (0, d.useState)({}),
      [Ne, qe] = (0, d.useState)(0),
      [He, Me] = (0, d.useState)(null),
      [Fe, Ve] = (0, d.useState)('ready'),
      [Be, $e] = (0, d.useState)(''),
      [Ue, Qe] = (0, d.useState)(!1),
      [Ye, Je] = (0, d.useState)(''),
      [Xe, Ge] = (0, d.useState)(''),
      [Ze, et] = (0, d.useState)('phone'),
      [tt, at] = (0, d.useState)(L),
      nt = '2027-03-19',
      st = D && '6ad2fe13-c1b5-40c7-bb2f-6d1c454e0a8d' === N && 'http://127.0.0.1:8141' === window.location.origin,
      [lt, it] = (0, d.useState)(() => D ? nt : (0, n.ownerHubToday)('America/Detroit'));
    (0, d.useEffect)(() => {
      /^\d{4}-\d{2}-\d{2}$/.test(E || '') && Number.isFinite(Date.parse(E)) && (it(E), ot([null]));
    }, [E]);
    const [rt, ot] = (0, d.useState)([null]),
      [dt, ct] = (0, d.useState)(null),
      ut = rt.at(-1),
      pt = e => {
        e && it(e), ot([null]);
      },
      [ht, ft] = (0, d.useState)(null),
      [gt, mt] = (0, d.useState)(''),
      yt = (0, d.useRef)(null),
      bt = (0, d.useRef)(0),
      xt = (0, d.useRef)(null),
      wt = st && lt === nt && !tt,
      jt = JSON.stringify([N, lt, wt ? null : ut, tt, wt]),
      _t = ht?.key === jt ? ht.value : null,
      kt = _t && wt ? T(_t, rt.length - 1) : _t,
      St = Object.keys(kt?.days || {}).filter(e => e > lt && kt.days[e] > 0).sort()[0],
      [vt, Pt] = (0, d.useState)(null);
    (0, j.useFocusEffect)((0, d.useCallback)(() => {
      let e = !0;
      return 'schedule' === M && N && St && O('fleet_ops_plan_schedule', {
        p_org: N,
        p_day: St,
        p_asset: tt
      }).then(t => {
        e && Pt({
          org: N,
          day: St,
          boatScope: tt,
          items: t.items.slice(0, 3)
        });
      }).catch(() => {
        e && Pt(null);
      }), () => {
        e = !1;
      };
    }, [M, N, St, tt]));
    const Ct = vt?.org === N && vt?.day === St && vt?.boatScope === tt ? vt.items : [];
    (0, j.useFocusEffect)((0, d.useCallback)(() => {
      let e = !0;
      if (mt(''), 'schedule' === M && N) {
        if (null !== xt.current) {
          const t = xt.current;
          xt.current = null, requestAnimationFrame(() => {
            e && yt.current?.scrollTo({
              y: t,
              animated: !1
            });
          });
        }
        O('fleet_ops_plan_schedule', {
          p_org: N,
          p_day: lt,
          p_after: wt ? null : ut,
          p_asset: tt
        }).then(t => {
          e && ft({
            key: jt,
            value: t
          });
        }).catch(t => {
          e && mt(t.message);
        });
      }
      return () => {
        e = !1;
      };
    }, [M, N, lt, ut, tt, wt, jt])), (0, d.useEffect)(() => {
      at(L), he(L);
    }, [L]);
    const It = (0, d.useRef)(0),
      Rt = (0, d.useRef)(0),
      Ot = JSON.stringify({
        org: N,
        boatScope: tt,
        view: M,
        query: $,
        kind: Q,
        state: J,
        assignment: G,
        timing: ee,
        make: ae,
        relationship: se,
        ownership: ie,
        condition: oe,
        pages: be,
        version: Ne
      }),
      Tt = we?.signature === Ot ? we.data : null;
    (0, d.useEffect)(() => {
      const e = setTimeout(() => {
        U(V.trim()), xe([null]), Ie(null);
      }, 300);
      return () => clearTimeout(e);
    }, [V]), (0, d.useEffect)(() => {
      xe([null]), Ie(null), De('');
    }, [N, M, Q, J, G, ee, ae, se, ie, oe]), (0, d.useEffect)(() => {
      F(x), ue(A);
    }, [x, A]);
    const At = (0, d.useCallback)(async () => {
      const e = ++It.current;
      Se(!0), Pe('');
      try {
        let t = await O('fleet_ops_read', {
          p_org: N,
          p_view: M,
          p_filter: {
            ownership: ie,
            condition: oe,
            asset_id: tt || void 0,
            search: $,
            kind: 'work' === M ? Q : '',
            state: J,
            assignment: G,
            timing: ee,
            make: 'fleet' === M ? ae : '',
            relationship: 'fleet' === M ? se : ''
          },
          p_cursor: be[be.length - 1],
          p_limit: 'fleet' === M ? 18 : 24
        });
        if ('work' === M) {
          const e = await Promise.all(t.items.map(async e => {
            if ('action' !== e.kind || 'partner_plan_v1' !== e.contract) return e;
            const {
              data: t
            } = await k.supabase.rpc('plan_action_approval', {
              p_action: e.target_id
            });
            return Object.assign({}, e, {
              appointment: (0, i.confirmedAppointment)(t, N)
            });
          }));
          t = Object.assign({}, t, {
            items: e
          });
        }
        e === It.current && je({
          signature: Ot,
          data: t
        });
      } catch (t) {
        e === It.current && Pe(t.message);
      } finally {
        e === It.current && Se(!1);
      }
    }, [Ot]);
    (0, j.useFocusEffect)((0, d.useCallback)(() => (N && ['fleet', 'work'].includes(M) && At(), () => {
      It.current++;
    }), [At, N])), (0, d.useEffect)(() => {
      let e = !0;
      if (!Tt || 'fleet' !== M) return;
      const t = Tt.items.map(e => e.id);
      return (0, v.fetchAssetHeroUris)(t, {
        transform: {
          width: 960,
          height: 720,
          resize: 'contain',
          quality: 80
        },
        expiresIn: 3600
      }).then(t => {
        e && Ke(e => Object.assign({}, e, t));
      }).catch(() => {}), () => {
        e = !1;
      };
    }, [Tt, M]);
    const [zt, Wt] = (0, d.useState)(null);
    (0, j.useFocusEffect)((0, d.useCallback)(() => {
      if (!['work', 'schedule'].includes(M) || !N || A) return;
      let e = !0;
      return Wt(null), O('advisor_shared_plan_queue', {
        p_org: N,
        p_asset: tt || null
      }).then(t => {
        e && Wt({
          org: N,
          boatScope: tt,
          value: t
        });
      }).catch(() => {
        e && Wt({
          org: N,
          boatScope: tt,
          error: !0
        });
      }), () => {
        e = !1;
      };
    }, [M, N, tt, A, Ne]));
    const Lt = zt?.org === N && zt?.boatScope === tt ? zt : null,
      Dt = async e => {
        const t = ++Rt.current;
        if (Ie(Object.assign({}, e, {
          scopeOrg: N
        })), Oe(null), Ae(''), De(''), Qe(!1), Me(e.assigned_user_id || null), Ve(e.state || 'ready'), $e(e.coordination_note || ''), 'work' === M) try {
          const a = await O('fleet_ops_detail', {
            p_org: N,
            p_kind: e.kind,
            p_target: e.target_id
          });
          t === Rt.current && Oe(a);
        } catch (e) {
          t === Rt.current && Ae(e.message);
        }
      },
      Et = t => {
        he(tt), ge(null), ye(null), F(t), e.setParams?.({
          fleetOpsView: t
        });
      },
      Kt = t => {
        const a = t.asset_id || t.id,
          n = {
            assetId: a,
            kac: t.kac_id,
            organizationId: N,
            workspaceId: 'org:' + N,
            stewardshipId: t.stewardship_id || null,
            parentRoute: q ? 'ActivatorHome' : 'KeeprSpaceFleet'
          };
        q ? e.navigate('BoatStory', Object.assign({}, n, {
          boatId: a,
          relationshipRole: 'oem',
          teamMemberType: 'oem',
          systemsRole: 'oem'
        })) : e.navigate('KeeprSpaceModule', {
          screen: 'KeeprSpaceBoat',
          params: n
        });
      },
      Nt = (e = "people", t = null, a = null, n = null) => {
        Et(e), he(t), ge(a), ye(n);
      },
      qt = Ce?.scopeOrg === N ? Ce : null,
      Ht = qt?.asset_id || qt?.id,
      Mt = qt?.asset_name || qt?.name,
      Ft = Object.assign({
        organizationId: N,
        workspaceId: 'org:' + N
      }, q ? {
        relationshipRole: 'oem',
        teamMemberType: 'oem',
        systemsRole: 'oem'
      } : {}),
      Vt = () => {
        Ie(null), Oe(null), qe(e => e + 1);
      },
      Bt = () => e.navigate('KeeprSpaceModule', {
        screen: 'KeeprSpacePlaybooks',
        params: Object.assign({
          assetId: Ht,
          assetName: Mt,
          playbookId: qt?.plan_id || ('plan' === qt?.kind ? qt.target_id : void 0)
        }, Ft)
      }),
      $t = async e => {
        We(!0), Ae('');
        try {
          await O('fleet_ops_intake', {
            p_org: N,
            p_asset: Ht,
            p_request: Re.intake.id,
            p_expected: Re.intake.updated_at,
            p_value: {
              plan_id: e
            }
          }), De('Request linked to the existing Plan. No duplicate work was created.'), Vt();
        } catch (e) {
          Ae(e.message);
        } finally {
          We(!1);
        }
      },
      Ut = H > 1550 ? '31.5%' : H > 1100 ? '48%' : '100%';
    return (0, P.jsxs)(f.default, {
      ref: yt,
      onScroll: e => {
        bt.current = e.nativeEvent.contentOffset.y;
      },
      scrollEventThrottle: 32,
      style: z.page,
      contentContainerStyle: z.pageContent,
      keyboardShouldPersistTaps: "handled",
      children: [(0, P.jsxs)(c.default, {
        style: z.header,
        children: [(0, P.jsxs)(c.default, {
          style: {
            flex: 1
          },
          children: [(0, P.jsx)(u.default, {
            style: z.eyebrow,
            children: A ? 'KEEPR \xb7 CONNECTOR' : 'KEEPR \xb7 FLEET & OPERATIONS'
          }), (0, P.jsx)(u.default, {
            accessibilityRole: "header",
            style: z.title,
            children: Tt?.organization_name || K?.display_name || K?.name || 'Your organization'
          }), (0, P.jsx)(u.default, {
            style: z.subtitle,
            children: A ? 'People, places and shared boats. Connected.' : 'Every boat. The right people. The next step.'
          })]
        }), (0, P.jsx)(R, {
          title: "Refresh workspace",
          onPress: Vt
        }), !A && (0, P.jsx)(R, {
          title: "Add Boat",
          onPress: () => e.navigate('KeeprSpaceModule', {
            screen: 'KeeprSpaceAddBoat',
            params: Object.assign({}, Ft, {
              marine: !0
            })
          })
        }), W && (0, P.jsx)(R, {
          title: "Activation tools",
          onPress: W
        }), q && (0, P.jsx)(R, {
          title: "Product catalog",
          onPress: () => e.navigate('ActivatorHome', Object.assign({}, Ft, {
            initialMode: 'templates',
            navSection: 'ActivatorTemplates'
          }))
        })]
      }), 'work' === M && (0,P.jsx)(_r(7806).default,{organizationId:N,assetId:tt,navigation:e}), 'work' === M && (0, P.jsx)(R, {
        title: "Open Dealer Hub calendar",
        onPress: () => Et('schedule')
      }), false && Lt?.value?.items.length > 0 && (0, P.jsxs)(c.default, {
        style: z.searchCard,
        children: [(0, P.jsx)(u.default, {
          accessibilityRole: "header",
          style: z.section,
          children: "Shared Plan next moves"
        }), (0, P.jsxs)(u.default, {
          style: z.caption,
          children: [Lt.value.needs_team, " on your team \xb7 ", Lt.value.waiting_owner, " on owners"]
        }), Lt.value.items.map(t => (0, P.jsxs)(c.default, {
          style: {
            paddingVertical: 8
          },
          children: [(0, P.jsxs)(u.default, {
            style: z.owner,
            children: [t.asset_name, " \xb7 ", 'owner' === t.actor ? 'Owner has the next move' : 'Your team has the next move']
          }), (0, P.jsx)(u.default, {
            style: z.subtitle,
            children: t.title
          }), (0, P.jsx)(R, {
            title: "Open shared Action",
            accessibilityLabel: `Open shared Action: ${t.title}`,
            onPress: () => e.navigate('KeeprSpaceModule', {
              screen: 'KeeprProActionDetail',
              params: Object.assign({}, Ft, {
                assetId: t.asset_id,
                actionId: t.action_id,
                sharedPlanId: t.plan_id
              })
            })
          })]
        }, t.plan_id)), Lt.value.needs_team + Lt.value.waiting_owner > Lt.value.items.length && (0, P.jsxs)(u.default, {
          style: z.caption,
          children: ["Showing the first ", Lt.value.items.length, ". Open a boat\u2019s Work Queue to see its Plans."]
        })]
      }), false && Lt?.error && (0, P.jsx)(u.default, {
        style: z.caption,
        children: "Shared Plan next moves are temporarily unavailable."
      }), q && 'work' === M && !A && (0, P.jsx)(o.default, {
        organizationId: N,
        onChanged: Vt
      }), tt && (0, P.jsxs)(c.default, {
        style: z.topTabs,
        children: [(0, P.jsx)(u.default, {
          style: z.caption,
          children: "Selected boat\u2019s work and connections"
        }), (0, P.jsx)(R, {
          title: "Show entire organization",
          onPress: () => {
            at(null), he(null), e.setParams?.({
              assetId: void 0
            });
          }
        })]
      }), (0, P.jsxs)(c.default, {
        style: z.topTabs,
        children: [(0, P.jsx)(R, {
          title: "Dealer Hub",
          selected: 'schedule' === M,
          onPress: () => Et('schedule')
        }), (0, P.jsx)(R, {
          title: "CX \xb7 Owners",
          selected: 'cx' === M,
          onPress: () => {
            re('owners'), Et('cx');
          }
        }), (0, P.jsx)(R, {
          title: "Service \xb7 Work queue",
          selected: 'work' === M,
          onPress: () => {
            re(''), de(''), Et('work');
          }
        }), (0, P.jsx)(R, {
          title: "Sales \xb7 Inventory",
          selected: 'fleet' === M,
          onPress: () => {
            re('inventory'), Et('fleet');
          }
        }), (0, P.jsx)(R, {
          title: "People & owners",
          selected: 'people' === M,
          onPress: () => Et('people')
        }), (0, P.jsx)(R, {
          title: "Organizations",
          selected: 'organizations' === M,
          onPress: () => Et('organizations')
        }), (0, P.jsx)(R, {
          title: "Places",
          selected: 'places' === M,
          onPress: () => Et('places')
        }), (0, P.jsx)(u.default, {
          style: z.caption,
          children: ['fleet', 'work'].includes(M) ? Tt ? `${Tt.fleet_total.toLocaleString()} connected boats \xb7 ${Tt.total.toLocaleString()} ${'fleet' === M ? 'matches' : 'work items'}` : 'Connected ownership, scoped to your organization' : 'People, organizations and places connected through your boats'
        })]
      }), !!Le && (0, P.jsx)(u.default, {
        accessibilityLiveRegion: "polite",
        style: z.notice,
        children: Le
      }), ['fleet', 'cx'].includes(M) && (0, P.jsx)(l.default, {
        value: ie,
        condition: oe,
        onConditionChange: e => {
          de(e), xe([null]), Ie(null);
        },
        onChange: e => {
          re(e), xe([null]), Ie(null);
        }
      }), 'schedule' === M ? (0, P.jsxs)(c.default, {
        style: z.searchCard,
        children: [(0, P.jsx)(u.default, {
          accessibilityRole: "header",
          style: z.section,
          children: "Dealer Hub"
        }), (0, P.jsx)(u.default, {
          style: z.caption,
          children: "See the day\u2019s calls, planned work and confirmed appointments across your boats."
        }), st && (0, P.jsx)(u.default, {
          style: z.caption,
          children: "March 19 rehearsal \xb7 99 sample boats and the shared Bennington Action"
        }), (0, P.jsx)(s.default, {
          value: lt,
          onChange: pt,
          placeholder: "Choose a schedule date"
        }), gt ? (0, P.jsx)(u.default, {
          accessibilityRole: "alert",
          style: z.error,
          children: gt
        }) : kt ? null : (0, P.jsx)(b.default, {
          accessibilityLabel: "Loading fleet schedule"
        }), (0, P.jsx)(a.default, {
          day: lt,
          onDay: pt,
          schedule: kt,
          nextDay: St,
          upcomingItems: Ct,
          hasPrevious: rt.length > 1,
          onPrevious: () => ot(e => e.slice(0, -1)),
          onNext: e => ot(t => [...t, e]),
          onOpen: t => {
            t.sample ? ct(t) : (xt.current = bt.current, e.navigate('KeeprSpaceModule', {
              screen: 'KeeprProActionDetail',
              params: {
                organizationId: N,
                workspaceId: 'org:' + N,
                assetId: t.asset_id,
                actionId: t.action_id,
                sharedPlanId: t.plan_id,
                fromDealerHub: !0
              }
            }));
          },
          organizationId: N,
          assetId: tt,
          navigation: e,
          refreshToken: Ne
        }), (0, P.jsx)(m.default, {
          visible: !!dt,
          transparent: !0,
          onRequestClose: () => ct(null),
          children: dt && (0, P.jsx)(c.default, {
            style: {
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: 24,
              backgroundColor: '#172d5077'
            },
            children: (0, P.jsxs)(c.default, {
              accessibilityViewIsModal: !0,
              style: [z.searchCard, {
                width: '100%',
                maxWidth: 480
              }],
              children: [(0, P.jsx)(u.default, {
                style: z.eyebrow,
                children: "SAMPLE ACTION \xb7 MARCH 19"
              }), (0, P.jsx)(u.default, {
                accessibilityRole: "header",
                style: z.section,
                children: dt.title
              }), (0, P.jsxs)(u.default, {
                style: z.owner,
                children: [dt.asset_name, " \xb7 ", dt.owner_name]
              }), (0, P.jsxs)(u.default, {
                style: z.caption,
                children: [dt.plan_name, dt.appointment_time ? ' \xb7 ' + dt.appointment_time + ' ET' : '']
              }), (0, P.jsx)(R, {
                title: "Back to March 19 agenda",
                primary: !0,
                onPress: () => ct(null)
              })]
            })
          })
        })]
      }) : 'cx' === M ? (0, P.jsx)(r.default, {
        organizationId: N,
        ownership: ie,
        condition: oe,
        onBoat: Kt,
        onPeople: e => Nt('people', e.id),
        onPlans: t => e.navigate('KeeprSpaceModule', {
          screen: 'KeeprSpacePlaybooks',
          params: Object.assign({}, Ft, {
            assetId: t.id,
            assetName: t.name,
            kac: t.kac_id
          })
        }),
        onHub: t => e.navigate('OwnerHub', Object.assign({}, Ft, {
          assetId: t.id
        })),
        onWork: (t, a) => {
          'action' === a?.kind && ['partner_plan_v1', 'stewardship_v1'].includes(a.contract) ? e.navigate('KeeprSpaceModule', {
            screen: 'KeeprProActionDetail',
            params: Object.assign({}, Ft, {
              assetId: t.id,
              actionId: a.target_id
            })
          }) : 'plan' === a?.kind ? e.navigate('KeeprSpaceModule', {
            screen: 'KeeprSpacePlaybooks',
            params: Object.assign({}, Ft, {
              assetId: t.id,
              assetName: t.name,
              playbookId: a.target_id
            })
          }) : (at(t.id), Et('work'));
        }
      }) : ['people', 'organizations', 'places'].includes(M) ? (0, P.jsx)(S.default, {
        networkRole: fe ? '' : ce,
        onNetworkChange: ue,
        refreshToken: Ne,
        organizationId: N,
        view: M,
        assetId: pe,
        entityId: fe,
        companyId: me,
        onClearAsset: () => {
          at(null), Nt(M), e.setParams?.({
            assetId: void 0
          });
        },
        onView: (e, t, a, n) => Nt(e, n, t, a),
        onOpenBoat: Kt,
        navigation: e
      }) : (0, P.jsxs)(P.Fragment, {
        children: [(0, P.jsxs)(c.default, {
          style: z.searchCard,
          children: [(0, P.jsx)(p.default, {
            accessibilityLabel: "Search fleet and work",
            value: V,
            onChangeText: B,
            placeholder: 'fleet' === M ? 'Find a boat or owner \xb7 name, make, model, HIN or Keepr Code' : 'Search work, boat, owner or Keepr Code',
            style: z.search
          }), (0, P.jsx)(u.default, {
            style: z.caption,
            children: 'fleet' === M ? 'A caller\u2019s name, a hull number, or the boat you know.' : 'Assigned to your team, ready to coordinate. Open a boat, Plan or Action without changing its ownership.'
          })]
        }), (0, P.jsxs)(c.default, {
          style: [z.layout, H < 1e3 && {
            flexDirection: 'column'
          }],
          children: [(0, P.jsxs)(c.default, {
            style: [z.filters, H < 1e3 && {
              width: '100%'
            }],
            children: [(0, P.jsx)(u.default, {
              style: z.section,
              children: 'fleet' === M ? 'Find the right boat' : 'Focus your queue'
            }), 'work' === M ? (0, P.jsxs)(P.Fragment, {
              children: [(0, P.jsx)(u.default, {
                style: z.label,
                children: "Work type"
              }), [['', 'All work'], ['request', 'Requests'], ['action', 'Actions'], ['plan', 'Plans'], ['handover', 'Build & handover']].map(([e, t]) => (0, P.jsx)(R, {
                title: t,
                selected: Q === e,
                onPress: () => Y(e)
              }, e)), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Progress"
              }), [['', 'All progress'], ['new', 'New'], ['ready', 'Ready'], ['in_progress', 'In progress'], ['waiting_owner', 'Waiting on owner'], ['closed', 'Closed intake']].map(([e, t]) => (0, P.jsx)(R, {
                title: t,
                selected: J === e,
                onPress: () => X(e)
              }, e)), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Assignment"
              }), [['', 'Everyone'], ['unassigned', 'Unassigned'], ['mine', 'Assigned to me']].map(([e, t]) => (0, P.jsx)(R, {
                title: t,
                selected: G === e,
                onPress: () => Z(e)
              }, e)), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Timing"
              }), [['', 'Any timing'], ['overdue', 'Overdue'], ['undated', 'Date to be agreed']].map(([e, t]) => (0, P.jsx)(R, {
                title: t,
                selected: ee === e,
                onPress: () => te(e)
              }, e))]
            }) : (0, P.jsxs)(P.Fragment, {
              children: [(0, P.jsx)(u.default, {
                style: z.label,
                children: "Make"
              }), (0, P.jsx)(p.default, {
                accessibilityLabel: "Filter fleet by make",
                value: ae,
                onChangeText: ne,
                placeholder: "e.g. Bennington, Tiara Yachts",
                style: z.input
              }), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Relationship role"
              }), [['', 'All relationship roles'], ...(q ? [['oem', 'Manufacturer relationship']] : [['selling_dealer', 'Selling dealer']]), ['delivery_dealer', 'Delivery dealer'], ['servicing_dealer', 'Servicing dealer'], ['service_provider', 'Service provider']].map(([e, t]) => (0, P.jsx)(R, {
                title: t,
                selected: se === e,
                onPress: () => le(e)
              }, e)), (0, P.jsx)(u.default, {
                style: z.help,
                children: "These are connected boats, not public listings. Owner and customer context uses the existing Keepr contact and relationship records."
              })]
            }), (0, P.jsx)(R, {
              title: "Clear all filters",
              onPress: () => {
                B(''), Y(''), X(''), Z(''), te(''), ne(''), le(''), xe([null]);
              }
            })]
          }), (0, P.jsxs)(c.default, {
            style: z.results,
            children: ['work' === M && Tt?.counts && (0, P.jsx)(c.default, {
              style: z.metrics,
              children: [['New requests', Tt.counts.new, () => {
                Y('request'), X('new');
              }], ['Unassigned', Tt.counts.unassigned, () => Z('unassigned')], ['Waiting on owner', Tt.counts.waiting_owner, () => X('waiting_owner')], ['Overdue', Tt.counts.overdue, () => te('overdue')]].map(([e, t, a]) => (0, P.jsxs)(h.default, {
                accessibilityRole: "button",
                accessibilityLabel: `${e}: ${t}`,
                onPress: a,
                style: z.metric,
                children: [(0, P.jsx)(u.default, {
                  style: z.metricValue,
                  children: t
                }), (0, P.jsx)(u.default, {
                  style: z.caption,
                  children: e
                })]
              }, e))
            }), !!ve && (0, P.jsx)(u.default, {
              accessibilityRole: "alert",
              style: z.error,
              children: ve
            }), ke && (0, P.jsx)(b.default, {
              accessibilityLabel: "Loading fleet operations",
              style: {
                margin: 20
              }
            }), !ke && 0 === Tt?.items.length && (0, P.jsxs)(c.default, {
              style: z.empty,
              children: [(0, P.jsx)(u.default, {
                style: z.section,
                children: "No matches in this view"
              }), (0, P.jsx)(u.default, {
                style: z.subtitle,
                children: "Try another name or remove a filter. Owner-private work and inactive relationships are excluded."
              })]
            }), 'fleet' === M ? (0, P.jsx)(c.default, {
              style: z.cards,
              children: Tt?.items.map(e => (0, P.jsxs)(c.default, {
                style: [z.boatCard, {
                  width: Ut
                }, qt?.id === e.id && z.outlined],
                children: [(0, P.jsxs)(h.default, {
                  accessibilityRole: "button",
                  accessibilityLabel: `Open boat ${e.name}`,
                  onPress: () => Kt(e),
                  children: [Ee[e.id] ? (0, P.jsx)(y.default, {
                    source: {
                      uri: Ee[e.id]
                    },
                    resizeMode: "contain",
                    style: z.boatImage
                  }) : (0, P.jsx)(c.default, {
                    style: [z.boatImage, z.placeholder],
                    children: (0, P.jsxs)(u.default, {
                      style: z.placeholderText,
                      children: [e.make || 'Keepr', (0, P.jsxs)(u.default, {
                        children: ['\n', e.model || 'Connected boat']
                      })]
                    })
                  }), (0, P.jsxs)(c.default, {
                    style: z.cardCopy,
                    children: [(0, P.jsx)(u.default, {
                      style: z.eyebrow,
                      children: [e.year, e.make].filter(Boolean).join(' \xb7 ')
                    }), (0, P.jsx)(u.default, {
                      style: z.cardTitle,
                      children: e.name
                    }), (0, P.jsx)(u.default, {
                      style: z.owner,
                      children: e.owner_name
                    }), e.customer_name && e.customer_name !== e.owner_name && (0, P.jsxs)(u.default, {
                      style: z.caption,
                      children: ["Customer contact: ", e.customer_name]
                    }), (0, P.jsx)(u.default, {
                      style: z.caption,
                      children: e.kac_id || e.serial_number || 'Identity not recorded'
                    }), (0, P.jsx)(c.default, {
                      style: z.tags,
                      children: e.roles.map(e => (0, P.jsx)(u.default, {
                        style: z.tag,
                        children: I(e)
                      }, e))
                    }), (0, P.jsx)(u.default, {
                      style: z.link,
                      children: "Open boat workspace \u2192"
                    })]
                  })]
                }), (0, P.jsxs)(c.default, {
                  style: {
                    padding: 12,
                    paddingTop: 0
                  },
                  children: [(0, P.jsx)(R, {
                    title: "Quick view",
                    accessibilityLabel: `Quick view ${e.name}`,
                    onPress: () => Dt(e)
                  }), (0, P.jsx)(R, {
                    title: "People & connections",
                    accessibilityLabel: `People connected to ${e.name}`,
                    onPress: () => Nt('people', e.id)
                  })]
                })]
              }, e.id))
            }) : (0, P.jsx)(c.default, {
              style: z.workList,
              children: Tt?.items.map(e => (0, P.jsxs)(h.default, {
                accessibilityRole: "button",
                accessibilityLabel: `Open ${e.kind} ${e.title}`,
                onPress: () => Dt(e),
                style: [z.workRow, qt?.target_id === e.target_id && z.outlined],
                children: [(0, P.jsxs)(c.default, {
                  style: z.rowTop,
                  children: [(0, P.jsxs)(u.default, {
                    style: z.eyebrow,
                    children: [I(e.kind), 'intake_v1' === e.contract ? ' \xb7 INTERNAL INTAKE' : '']
                  }), (0, P.jsx)(u.default, {
                    style: [z.status, 'waiting_owner' === e.state && z.waiting],
                    children: I(e.state)
                  })]
                }), (0, P.jsx)(u.default, {
                  style: z.cardTitle,
                  children: e.title
                }), (0, P.jsxs)(u.default, {
                  style: z.owner,
                  children: [e.asset_name, " \xb7 ", e.owner_name]
                }), (0, P.jsxs)(c.default, {
                  style: z.rowBottom,
                  children: [(0, P.jsxs)(u.default, {
                    style: z.caption,
                    children: [e.assignee_name || 'Unassigned', " \xb7 ", e.appointment ? (0, i.appointmentLabel)(e.appointment) : e.due_date ? `Planned ${e.due_date}` : 'Date to be agreed']
                  }), (0, P.jsx)(u.default, {
                    style: z.link,
                    children: "Open work \u2192"
                  })]
                })]
              }, e.kind + e.target_id))
            }), Tt && (0, P.jsxs)(c.default, {
              style: z.pagination,
              children: [(0, P.jsx)(R, {
                title: "Previous page",
                disabled: 1 === be.length || ke,
                onPress: () => {
                  xe(e => e.slice(0, -1)), Ie(null);
                }
              }), (0, P.jsxs)(u.default, {
                style: z.caption,
                children: ["Page ", be.length, " \xb7 ", Tt.items.length, " shown \xb7 ", Tt.total.toLocaleString(), " matches"]
              }), (0, P.jsx)(R, {
                title: "Next page",
                disabled: !Tt.has_more || ke,
                onPress: () => {
                  xe(e => [...e, Tt.next_cursor]), Ie(null);
                }
              })]
            })]
          }), qt && (0, P.jsxs)(c.default, {
            style: [z.inspector, H < 1250 && {
              width: '100%'
            }],
            children: [(0, P.jsxs)(c.default, {
              style: z.rowTop,
              children: [(0, P.jsx)(u.default, {
                style: z.eyebrow,
                children: "CONNECTED WORKSPACE"
              }), (0, P.jsx)(R, {
                title: "Close details",
                onPress: () => Ie(null)
              })]
            }), (0, P.jsx)(u.default, {
              style: z.section,
              children: Mt
            }), (0, P.jsx)(u.default, {
              style: z.owner,
              children: qt.owner_name
            }), (0, P.jsx)(u.default, {
              style: z.caption,
              children: qt.kac_id
            }), 'work' === M && (0, P.jsxs)(P.Fragment, {
              children: [(0, P.jsx)(u.default, {
                style: z.cardTitle,
                children: qt.title
              }), (0, P.jsxs)(u.default, {
                style: z.caption,
                children: ["Canonical status: ", I(qt.canonical_status)]
              }), qt.appointment && (0, P.jsx)(u.default, {
                style: z.caption,
                children: (0, i.appointmentLabel)(qt.appointment)
              })]
            }), (0, P.jsxs)(c.default, {
              style: z.tags,
              children: [(0, P.jsx)(t.default, {
                code: qt.kac_id,
                name: Mt
              }), (0, P.jsx)(R, {
                title: "Open boat workspace",
                primary: !0,
                onPress: () => Kt(qt)
              }), (0, P.jsx)(R, {
                title: "Owner Hub",
                onPress: () => e.navigate('OwnerHub', Object.assign({
                  assetId: Ht
                }, Ft))
              }), (0, P.jsx)(R, {
                title: "Plans",
                onPress: Bt
              }), (0, P.jsx)(R, {
                title: "People & connections",
                onPress: () => Nt('people', Ht)
              }), !q && (qt.can_contribute || qt.can_manage) && (0, P.jsx)(R, {
                title: "Manage care Plan",
                onPress: () => e.navigate('KeeprSpaceModule', {
                  screen: 'KeeprSpacePlaybooks',
                  params: Object.assign({
                    assetId: Ht,
                    assetName: Mt,
                    kac: qt?.kac_id,
                    playbookId: qt?.plan_id || void 0,
                    carePlan: !0
                  }, Ft)
                })
              }), 'work' === M && 'intake_v1' !== qt.contract && (0, P.jsx)(R, {
                title: 'action' === qt.kind || 'stewardship_v1' === qt.contract ? 'Open Action' : 'Open Plan',
                primary: !0,
                onPress: () => {
                  qt && (['partner_plan_v1', 'stewardship_v1'].includes(qt.contract) ? e.navigate('KeeprSpaceModule', {
                    screen: 'KeeprProActionDetail',
                    params: Object.assign({
                      assetId: Ht,
                      actionId: qt.target_id
                    }, Ft)
                  }) : Bt());
                }
              })]
            }), (0, P.jsx)(R, {
              title: "Record a request",
              onPress: () => {
                Qe(e => !e), Ae('');
              }
            }), Ue && (0, P.jsxs)(c.default, {
              style: z.subpanel,
              children: [(0, P.jsx)(u.default, {
                style: z.label,
                children: "New internal request"
              }), (0, P.jsx)(u.default, {
                style: z.help,
                children: "Capture a call or visit for your team. This does not notify the owner or create shared work."
              }), (0, P.jsx)(p.default, {
                accessibilityLabel: "Request title",
                placeholder: "What does the caller need?",
                value: Ye,
                onChangeText: Je,
                style: z.input,
                maxLength: 300
              }), (0, P.jsx)(p.default, {
                accessibilityLabel: "Request notes",
                placeholder: "Context for your team",
                value: Xe,
                onChangeText: Ge,
                style: [z.input, {
                  minHeight: 90
                }],
                multiline: !0,
                maxLength: 4e3
              }), (0, P.jsx)(c.default, {
                style: z.tags,
                children: [['phone', 'Phone call'], ['in_person', 'In person'], ['internal', 'Internal']].map(([e, t]) => (0, P.jsx)(R, {
                  title: t,
                  selected: Ze === e,
                  onPress: () => et(e)
                }, e))
              }), (0, P.jsx)(R, {
                title: "Save internal request",
                primary: !0,
                disabled: ze || !Ye.trim(),
                onPress: async () => {
                  We(!0), Ae('');
                  try {
                    await O('fleet_ops_intake', {
                      p_org: N,
                      p_asset: Ht,
                      p_value: {
                        title: Ye,
                        notes: Xe,
                        source: Ze
                      }
                    }), Qe(!1), Je(''), Ge(''), De('Request recorded for your team. The owner has not been notified.'), Et('work'), Y('request'), U(''), B(''), xe([null]), Vt();
                  } catch (e) {
                    Ae(e.message);
                  } finally {
                    We(!1);
                  }
                }
              })]
            }), 'work' === M && (0, P.jsxs)(P.Fragment, {
              children: ['intake_v1' === qt.contract && Re?.intake && (0, P.jsxs)(c.default, {
                style: z.subpanel,
                children: [(0, P.jsxs)(u.default, {
                  style: z.label,
                  children: ["Intake \xb7 ", I(Re.intake.source)]
                }), (0, P.jsx)(u.default, {
                  style: z.help,
                  children: Re.intake.notes || 'No internal notes.'
                }), (0, P.jsx)(u.default, {
                  style: z.label,
                  children: "Connect existing work"
                }), Re.plans.map(e => (0, P.jsx)(R, {
                  title: (Re.intake.plan_id === e.id ? '\u2713 Linked: ' : 'Link to Plan: ') + e.name,
                  disabled: ze || Re.intake.plan_id === e.id,
                  onPress: () => $t(e.id)
                }, e.id)), (0, P.jsx)(R, {
                  title: 'closed' === Re.intake.status ? 'Reopen intake request' : 'Close intake request',
                  disabled: ze,
                  onPress: async () => {
                    We(!0), Ae('');
                    try {
                      await O('fleet_ops_intake', {
                        p_org: N,
                        p_asset: Ht,
                        p_request: Re.intake.id,
                        p_expected: Re.intake.updated_at,
                        p_value: {
                          close: 'closed' !== Re.intake.status
                        }
                      }), De('closed' === Re.intake.status ? 'Intake reopened for coordination.' : 'Intake closed. Shared Plan and Action progress are unchanged.'), Vt();
                    } catch (e) {
                      Ae(e.message);
                    } finally {
                      We(!1);
                    }
                  }
                }), !Re.plans.length && (0, P.jsx)(u.default, {
                  style: z.help,
                  children: "No authorized active organization Plan for this boat yet. Open Plans to prepare shared work with the owner\u2019s permission."
                })]
              }), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Team assignment"
              }), (0, P.jsx)(u.default, {
                style: z.help,
                children: "Staff coordination is separate from your organization\u2019s responsibility to the owner."
              }), (0, P.jsx)(R, {
                title: "Leave unassigned",
                selected: !He,
                onPress: () => Me(null)
              }), Tt?.staff.map(e => (0, P.jsx)(R, {
                title: `Assign to ${e.name}`,
                selected: He === e.id,
                onPress: () => Me(e.id)
              }, e.id)), (0, P.jsx)(u.default, {
                style: z.label,
                children: "Coordination progress"
              }), ['new', 'ready', 'in_progress', 'waiting_owner'].map(e => (0, P.jsx)(R, {
                title: I(e),
                selected: Fe === e,
                onPress: () => Ve(e)
              }, e)), (0, P.jsx)(p.default, {
                accessibilityLabel: "Internal coordination note",
                value: Be,
                onChangeText: $e,
                placeholder: "What is needed next?",
                multiline: !0,
                maxLength: 1e3,
                style: [z.input, {
                  minHeight: 85
                }]
              }), (0, P.jsx)(u.default, {
                style: z.help,
                children: "Internal coordination only. Waiting on owner does not send a message or change the shared Action\u2019s completion."
              }), (0, P.jsx)(R, {
                title: "Save team coordination",
                primary: !0,
                disabled: ze || !qt.can_manage,
                onPress: async () => {
                  We(!0), Ae('');
                  try {
                    await O('fleet_ops_coordinate', {
                      p_org: N,
                      p_kind: qt.kind,
                      p_target: qt.target_id,
                      p_expected: qt.coordination_updated_at || null,
                      p_value: {
                        assigned_user_id: He,
                        state: Fe,
                        note: Be
                      }
                    }), De('Team coordination saved. Owner-facing Action and Plan status are unchanged.'), Vt();
                  } catch (e) {
                    Ae(e.message);
                  } finally {
                    We(!1);
                  }
                }
              }), !qt.can_manage && (0, P.jsx)(u.default, {
                style: z.help,
                children: "Read access only. Current owner contribution permission is required to coordinate this work."
              })]
            }), !!Te && (0, P.jsx)(u.default, {
              accessibilityRole: "alert",
              style: z.error,
              children: Te
            })]
          })]
        })]
      })]
    });
  }
  const z = x.default.create({
    page: {
      flex: 1,
      backgroundColor: '#f3f6fa'
    },
    pageContent: {
      padding: 24,
      gap: 18
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    },
    eyebrow: {
      fontSize: 11,
      letterSpacing: 1.1,
      fontWeight: '800',
      color: '#3575b7'
    },
    title: {
      fontSize: 30,
      fontWeight: '800',
      color: '#162f50',
      marginVertical: 7
    },
    subtitle: {
      fontSize: 15,
      lineHeight: 23,
      color: '#53677f'
    },
    topTabs: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      flexWrap: 'wrap'
    },
    caption: {
      fontSize: 12,
      lineHeight: 19,
      color: '#697b90'
    },
    searchCard: {
      padding: 18,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#dce5ef',
      borderRadius: 14,
      gap: 8
    },
    search: {
      fontSize: 17,
      padding: 14,
      borderWidth: 1,
      borderColor: '#b6c9de',
      borderRadius: 9,
      backgroundColor: '#f9fbfe',
      color: '#18334f'
    },
    layout: {
      flexDirection: 'row',
      gap: 18,
      alignItems: 'flex-start',
      flexWrap: 'wrap'
    },
    filters: {
      width: 205,
      padding: 16,
      borderRadius: 13,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#dce5ef',
      gap: 5
    },
    results: {
      flex: 1,
      minWidth: 300,
      gap: 13
    },
    section: {
      fontSize: 19,
      fontWeight: '800',
      color: '#173354',
      marginBottom: 8
    },
    label: {
      fontSize: 12,
      fontWeight: '800',
      color: '#294c72',
      marginTop: 13,
      marginBottom: 6
    },
    button: {
      paddingHorizontal: 13,
      paddingVertical: 10,
      backgroundColor: '#edf3fb',
      borderRadius: 7,
      minHeight: 38,
      justifyContent: 'center'
    },
    selected: {
      backgroundColor: '#254e7f'
    },
    primary: {
      backgroundColor: '#2879c8'
    },
    buttonText: {
      fontSize: 12,
      fontWeight: '700',
      color: '#255584'
    },
    input: {
      borderWidth: 1,
      borderColor: '#c8d6e5',
      borderRadius: 7,
      padding: 11,
      fontSize: 14,
      backgroundColor: 'white',
      color: '#173354',
      marginVertical: 5
    },
    help: {
      fontSize: 12,
      lineHeight: 19,
      color: '#667b91',
      marginVertical: 6
    },
    notice: {
      backgroundColor: '#e1f1e9',
      color: '#245840',
      padding: 13,
      borderRadius: 8
    },
    error: {
      color: '#9e263b',
      backgroundColor: '#fff0f2',
      padding: 12,
      borderRadius: 7
    },
    empty: {
      padding: 30,
      backgroundColor: 'white',
      borderRadius: 12
    },
    cards: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 14
    },
    boatCard: {
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#d8e3ef',
      borderRadius: 13,
      overflow: 'hidden'
    },
    boatImage: {
      width: '100%',
      aspectRatio: 1.3333333333333333,
      backgroundColor: '#eef3f8'
    },
    placeholder: {
      justifyContent: 'center',
      alignItems: 'center'
    },
    placeholderText: {
      color: '#41668d',
      fontWeight: '700',
      textAlign: 'center'
    },
    cardCopy: {
      padding: 16,
      gap: 7
    },
    cardTitle: {
      fontSize: 16,
      lineHeight: 23,
      fontWeight: '700',
      color: '#173354',
      marginVertical: 4
    },
    owner: {
      fontSize: 13,
      lineHeight: 20,
      color: '#405e7e'
    },
    tags: {
      flexDirection: 'row',
      gap: 6,
      flexWrap: 'wrap',
      marginVertical: 8
    },
    tag: {
      backgroundColor: '#edf3fb',
      color: '#42668b',
      fontSize: 10,
      paddingHorizontal: 8,
      paddingVertical: 5,
      borderRadius: 5
    },
    link: {
      fontSize: 12,
      color: '#2875bf',
      fontWeight: '700',
      marginTop: 4
    },
    workList: {
      gap: 10
    },
    workRow: {
      backgroundColor: 'white',
      borderRadius: 11,
      borderWidth: 1,
      borderColor: '#dbe5f0',
      padding: 17
    },
    rowTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 9
    },
    rowBottom: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 10
    },
    status: {
      fontSize: 11,
      color: '#335c84',
      backgroundColor: '#eaf1fa',
      borderRadius: 6,
      paddingHorizontal: 9,
      paddingVertical: 5
    },
    waiting: {
      color: '#89611c',
      backgroundColor: '#fff1d5'
    },
    outlined: {
      borderColor: '#3583cf',
      borderWidth: 2
    },
    metrics: {
      flexDirection: 'row',
      gap: 9,
      flexWrap: 'wrap'
    },
    metric: {
      flex: 1,
      minWidth: 100,
      padding: 15,
      borderRadius: 10,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#dce5ef'
    },
    metricValue: {
      fontSize: 25,
      fontWeight: '800',
      color: '#163c67',
      marginBottom: 4
    },
    pagination: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
      marginVertical: 17
    },
    inspector: {
      width: 320,
      padding: 18,
      borderRadius: 13,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#cbddef'
    },
    subpanel: {
      padding: 12,
      backgroundColor: '#f3f7fc',
      borderRadius: 9,
      marginVertical: 10
    }
  });
}, 3834, [3866, 3864, 605, 1464, 3859, 3858, 3829, 11, 79, 281, 314, 480, 170, 761, 17, 272, 405, 86, 406, 481, 1499, 407, 3835, 1485, 202]);
