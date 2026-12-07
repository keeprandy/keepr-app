__d(function (g, r, i, _a, m, _e, _d) {
  "use strict";

  function e(e) {
    return e && e.__esModule ? e : {
      default: e
    };
  }
  function t(e) {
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
  }
  Object.defineProperty(_e, '__esModule', {
    value: !0
  }), Object.defineProperty(_e, "default", {
    enumerable: !0,
    get: function () {
      return J;
    }
  });
  var a = r(_d[0]),
    o = r(_d[1]),
    l = r(_d[2]),
    s = e(l),
    n = e(r(_d[3])),
    d = e(r(_d[4])),
    c = e(r(_d[5])),
    u = e(r(_d[6]));
  r(_d[7]);
  var h = e(r(_d[8])),
    f = e(r(_d[9])),
    p = e(r(_d[10])),
    b = e(r(_d[11])),
    y = e(r(_d[12])),
    x = e(r(_d[13])),
    j = e(r(_d[14])),
    w = e(r(_d[15])),
    S = e(r(_d[16])),
    _ = r(_d[17]),
    C = t(r(_d[18])),
    k = (t(r(_d[19])), r(_d[20])),
    T = e(r(_d[21])),
    v = e(r(_d[22])),
    I = r(_d[23]),
    B = e(r(_d[24])),
    z = r(_d[25]),
    P = r(_d[26]),
    M = r(_d[27]),
    W = r(_d[28]),
    R = r(_d[29]);
  const A = r(_d[30]),
    L = r(_d[31]),
    H = r(_d[32]);
  const F = new Set(["request_info", "request_service", "submit_quote", "submit_proposal", "pay_rent"]),
    O = {
      answer_question: "request_info",
      capture_event_inbox: "request_service"
    };
  function D(e) {
    switch (String(e || "").toLowerCase()) {
      case "for_sale":
        return ["request_info", "submit_quote"];
      case "for_rent":
        return ["request_info", "request_service", "pay_rent"];
      case "builder":
        return ["request_service", "submit_proposal"];
      case "system_story":
        return ["request_service", "submit_quote"];
      default:
        return ["request_info", "request_service", "submit_quote"];
    }
  }
  function q(e) {
    const t = String(e || "").trim();
    return O[t] || t;
  }
  function V(e) {
    const t = new Set(),
      a = [];
    for (const o of Array.isArray(e) ? e : []) {
      const e = q(o);
      F.has(e) && !t.has(e) && (t.add(e), a.push(e));
    }
    return a;
  }
  function E({
    actionConfig: e,
    allowedActions: t,
    mode: a
  }) {
    const o = V(e?.actionsEnabled);
    if (o.length) return o;
    const l = V(t);
    return l.length ? l : V(D(a));
  }
  function K() {
    const e = (process.env.PUBLIC_KEEPR_BASE_URL || "").replace(/\/+$/, "");
    if ("undefined" != typeof window) {
      const t = window.location.origin;
      return /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(t) && e ? e : t;
    }
    return e || "https://app.keeprhome.com";
  }
  function $(e) {
    const t = String(e || "").trim();
    return t ? t.startsWith("/api/public-media/") ? `${K()}${t}` : /^https?:\/\//i.test(t) ? t.includes("/api/public-media/") ? t : null : `${K()}/api/public-media/${encodeURIComponent(t)}` : null;
  }
  function Q(e) {
    return (Array.isArray(e) ? e : []).map(e => {
      const t = e?.public_media_id || e?.id || null,
        a = $(t || e?.url);
      if (!t || !a) return null;
      const o = e?.name || e?.file_name || e?.title || "Showcase document";
      return {
        id: String(t),
        public_media_id: String(t),
        name: o,
        file_name: o,
        title: e?.title || o,
        mime_type: e?.mime_type || e?.content_type || null,
        role: e?.role || null,
        notes: e?.notes || null,
        url: a
      };
    }).filter(Boolean);
  }
  class G extends s.default.Component {
    state = {
      hasError: !1
    };
    static getDerivedStateFromError() {
      return {
        hasError: !0
      };
    }
    componentDidUpdate(e) {
      e.value !== this.props.value && this.state.hasError && this.setState({
        hasError: !1
      });
    }
    componentDidCatch(e) {
      console.log("Public Keepr Story QR render failed:", e?.message || e);
    }
    render() {
      return this.state.hasError || !this.props.value ? (0, R.jsxs)(w.default, {
        style: ee.shareQrFallback,
        children: [(0, R.jsx)(o.Ionicons, {
          name: "qr-code-outline",
          size: 34,
          color: I.colors.textMuted
        }), (0, R.jsx)(y.default, {
          style: ee.shareQrFallbackTitle,
          children: "QR unavailable"
        }), (0, R.jsx)(y.default, {
          style: ee.shareQrFallbackText,
          children: "Share Story and Copy Link still work."
        })]
      }) : this.props.children;
    }
  }
  function N(e) {
    const t = e?.extra_metadata || {},
      a = String(e?.extra_metadata?.publicStoryNarrative || e?.public_story_narrative || "").replace(/#[A-Za-z0-9_]+/g, "").replace(/\n{3,}/g, "\n\n").trim();
    return [...(Array.isArray(t.publicStoryTags) ? t.publicStoryTags : []), ...(o = a, Array.from(new Set(String(o || "").match(/#[A-Za-z0-9_]+/g)?.map(e => e.replace("#", "").toLowerCase()) || [])))].filter(Boolean);
    var o;
  }
  function U({
    value: e,
    size: t
  }) {
    return (0, R.jsx)(G, {
      value: e,
      children: (0, R.jsx)(T.default, {
        value: e || "https://app.keeprhome.com",
        size: t
      })
    });
  }
  function Y(e, t) {
    const a = Number(e || 0);
    return `${a} ${t}${1 === a ? "" : "s"}`;
  }
  function Z({
    item: e,
    expanded: t,
    onPress: a,
    showProofBadges: l
  }) {
    const s = "service" === e.kind;
    return (0, R.jsx)(x.default, {
      onPress: a,
      activeOpacity: .9,
      children: (0, R.jsxs)(w.default, {
        style: ee.timelineRow,
        children: [(0, R.jsx)(w.default, {
          style: ee.timelineIcon,
          children: (0, R.jsx)(o.Ionicons, {
            name: s ? "construct-outline" : "sparkles-outline",
            size: 16,
            color: I.colors.textPrimary
          })
        }), (0, R.jsxs)(w.default, {
          style: {
            flex: 1
          },
          children: [(0, R.jsxs)(w.default, {
            style: ee.timelineTopRow,
            children: [(0, R.jsxs)(y.default, {
              style: ee.timelineTitle,
              children: [e.title || "Timeline Event", (0, R.jsx)(o.Ionicons, {
                name: t ? "chevron-up" : "chevron-down",
                size: 16,
                color: I.colors.textMuted
              })]
            }), (0, R.jsx)(y.default, {
              style: ee.timelineDate,
              children: e.date ? (0, P.formatKeeprDate)(e.date) : ""
            })]
          }), !!e.description && t && (0, R.jsx)(y.default, {
            style: ee.timelineSubtitle,
            children: e.description
          }), (0, R.jsxs)(w.default, {
            style: ee.timelineMetaRow,
            children: [l && !!e.documentCount && (0, R.jsxs)(w.default, {
              style: ee.metaPill,
              children: [(0, R.jsx)(o.Ionicons, {
                name: "document-text-outline",
                size: 14,
                color: I.colors.textSecondary
              }), (0, R.jsx)(y.default, {
                style: ee.metaPillText,
                children: Y(e.documentCount, "document")
              })]
            }), l && !!e.photoCount && (0, R.jsxs)(w.default, {
              style: ee.metaPill,
              children: [(0, R.jsx)(o.Ionicons, {
                name: "images-outline",
                size: 14,
                color: I.colors.textSecondary
              }), (0, R.jsx)(y.default, {
                style: ee.metaPillText,
                children: Y(e.photoCount, "photo")
              })]
            }), l && !!e.verified && (0, R.jsxs)(w.default, {
              style: ee.metaPill,
              children: [(0, R.jsx)(o.Ionicons, {
                name: "shield-checkmark-outline",
                size: 14,
                color: I.colors.textSecondary
              }), (0, R.jsx)(y.default, {
                style: ee.metaPillText,
                children: "Verified"
              })]
            })]
          }), !!e.description && (0, R.jsx)(y.default, {
            style: ee.expandLabel,
            children: t ? "Hide details" : "View details"
          })]
        })]
      })
    });
  }
  async function X(e) {
    if (!e) return [];
    let t = null;
    try {
      t = await (0, W.postSupabaseFunction)("public-story-media", {
        kac: e
      });
    } catch (e) {
      return [];
    }
    return {
      media: (a = t?.media, (Array.isArray(a) ? a : []).map(e => {
        const t = e?.public_media_id || e?.placement_id || null,
          a = $(t || e?.image_url);
        return t && a ? {
          public_media_id: String(t),
          role: e?.role || null,
          is_showcase: Boolean(e?.is_showcase),
          sort_order: e?.sort_order ?? null,
          image_url: a
        } : null;
      }).filter(Boolean)),
      showcaseFiles: Q(t?.showcaseFiles),
      showcaseLinks: Array.isArray(t?.showcaseLinks) ? t.showcaseLinks : []
    };
    var a;
  }
  function J({
    navigation: e,
    route: t
  }) {
    const {
        width: s,
        height: p
      } = (0, j.default)(),
      T = s >= 980,
      P = t?.params?.kac || null,
      {
        currentWorkspace: W
      } = (0, a.useWorkspace)(),
      F = W?.organization_id || W?.org_id,
      O = W?.workspace_id,
      D = ['keeprdealer', 'keeprpro'].includes(W?.workspace_type),
      q = 'public' === (t?.params?.view || new URLSearchParams(window.location.search).get('view'));
    (0, l.useEffect)(() => {
      if (!P || !F || !D || q || 'internal' === t?.params?.mode) return;
      let a = !0;
      const o = String(P).trim();
      return z.supabase.rpc('fleet_ops_read', {
        p_org: F,
        p_view: 'fleet',
        p_filter: {
          search: o
        },
        p_limit: 50
      }).then(({
        data: t,
        error: l
      }) => {
        if (!a || l) return;
        const s = t?.items?.find(e => e.kac_id?.toLowerCase() === o.toLowerCase());
        s && e.replace('KeeprSpaceModule', {
          screen: 'KeeprSpaceBoat',
          params: {
            assetId: s.id,
            kac: s.kac_id,
            organizationId: F,
            workspaceId: O || 'org:' + F,
            stewardshipId: s.stewardship_id || null,
            parentRoute: 'KeeprSpaceFleet'
          }
        });
      }).catch(() => {}), () => {
        a = !1;
      };
    }, [P, F, O, D, q, t?.params?.mode, e]);
    const V = "undefined" != typeof window ? new URLSearchParams(window.location.search) : null,
      Q = t?.params?.assetId || V?.get("assetId") || null,
      G = t?.params?.hubId || V?.get("hubId") || null,
      Y = "internal" === t?.params?.mode || "internal" === V?.get("mode"),
      J = t?.params?.hubSlug || V?.get("hub") || null,
      te = t?.params?.hubName || V?.get("hubName") || null,
      [re, ae] = (0, l.useState)(!0),
      [oe, le] = (0, l.useState)(null),
      [ie, se] = (0, l.useState)(null),
      [ne, de] = (0, l.useState)([]),
      [ce, ue] = (0, l.useState)([]),
      [he, fe] = (0, l.useState)([]),
      [me, ge] = (0, l.useState)([]),
      [pe, be] = (0, l.useState)([]),
      [ye, xe] = (0, l.useState)("story"),
      [je, we] = (0, l.useState)(null),
      [Se, Ce] = (0, l.useState)(null),
      [ke, Te] = (0, l.useState)(null),
      [ve, Ie] = (0, l.useState)(!1),
      [Be, ze] = (0, l.useState)(!1),
      [Pe, Me] = (0, l.useState)(null),
      [We, Re] = (0, l.useState)(!1),
      Ae = oe?.public_config || oe?.extra_metadata?.publicConfig || {},
      Le = Ae.story || {},
      He = oe?.extra_metadata?.publicStoryNarrative || oe?.public_story_narrative || "",
      Fe = !1 !== Le.showNarrative && String(He).trim().length > 0,
      Oe = N(oe),
      De = Ae.actions || {},
      qe = (Ae.sharing, De.mode || Ae.mode || "inquiry"),
      Ve = (0, l.useMemo)(() => E({
        actionConfig: De,
        allowedActions: oe?.allowed_actions,
        mode: qe
      }), [De, oe?.allowed_actions, qe]),
      Ee = !1 !== De.enabled && Ve.length > 0,
      Ke = !0 === Le.enabled,
      $e = !1 !== Le.showHero,
      Qe = !1 !== Le.showGallery,
      Ge = !1 !== Le.showSystems,
      Ne = (Le.showProof, !1 !== Le.showProofBadges),
      Ue = !1 !== Le.showQrShare,
      Ye = (Le.showFooterCta, Le.showLocation, Le.showFinancials, Le.showTimeline || "all"),
      Ze = (0, l.useRef)(null),
      Xe = (0, l.useRef)(null),
      Je = oe?.name || `${oe?.year || ""} ${oe?.make || ""} ${oe?.model || ""}`.trim() || "Keepr Story",
      et = (0, l.useMemo)(() => {
        const e = oe?.kac_id || P;
        return e ? `${K()}/k/${e}` : "";
      }, [oe?.kac_id, P]),
      tt = Math.min(260, Math.max(210, s - 112)),
      rt = Math.max(320, p - 48),
      at = (0, l.useCallback)(async () => {
        if (et) try {
          await b.default.share({
            title: Je,
            message: `${Je} - view the public KeeprStory\n${et}`,
            url: et
          });
        } catch (e) {
          d.default.alert("Share failed", e?.message || "Unable to open the share sheet.");
        }
      }, [Je, et]),
      ot = oe?.owner_name || null,
      lt = (0, l.useCallback)(async () => {
        if (et) try {
          await C.setStringAsync(et), ze(!0), setTimeout(() => ze(!1), 1800);
        } catch (e) {
          d.default.alert("Copy failed", e?.message || "Unable to copy this link.");
        }
      }, [et]),
      it = (0, l.useCallback)(async e => {
        if (e) try {
          if ("undefined" != typeof window) return void (window.location.href = e);
          await u.default.openURL(e);
        } catch (e) {
          d.default.alert("Couldn\u2019t open link", e?.message || "Please try again.");
        }
      }, []),
      st = (0, l.useCallback)(async () => {
        if (Xe.current) try {
          {
            if ("undefined" == typeof document) return void d.default.alert("Save QR", "Download is not available here. Use Copy Link or Share Story.");
            const e = await (0, k.captureRef)(Xe.current, {
                format: "png",
                quality: 1,
                result: "data-uri"
              }),
              t = document.createElement("a"),
              a = String(oe?.kac_id || P || "keepr-story").replace(/[^a-z0-9_-]/gi, "-");
            return t.href = e, t.download = `${a}-keepr-qr.png`, document.body.appendChild(t), t.click(), void document.body.removeChild(t);
          }
        } catch (e) {
          console.log("Save public story QR failed:", e?.message || e), d.default.alert("Save failed", e?.message || "Unable to save this QR card. Use Copy Link or Share Story.");
        } else d.default.alert("Save QR", "The QR card is not ready yet. Try again in a moment.");
      }, [oe?.kac_id, P]),
      nt = (0, l.useCallback)(async () => {
        if (P || Q) {
          ae(!0), Re(!1), se(null);
          try {
            let e = null;
            if (P) {
              const t = String(P || "").trim(),
                {
                  data: a,
                  error: o
                } = await z.supabase.from("public_asset_story_summary").select("*").eq("kac_id", t).maybeSingle();
              a && (e = Object.assign({}, a, {
                id: a.asset_id
              }), e.extra_metadata = a.extra_metadata || {});
            }
            if (!e && Q) {
              const {
                data: t,
                error: a
              } = await z.supabase.from("assets").select("*").eq("id", Q).maybeSingle();
              e = t || null;
            }
            if (!e) return;
            le(e), e.hero_placement_id && se($(e.hero_placement_id)), ae(!1), Re(!0);
            const t = e.asset_id || e.id,
              a = e.kac_id || P,
              o = z.supabase.from("public_asset_story_timeline").select("*").eq("kac_id", a).order("performed_at", {
                ascending: !1
              }),
              l = Q && !P ? z.supabase.from("systems").select("id, name").eq("asset_id", t).order("name", {
                ascending: !0
              }) : Promise.resolve({
                data: [],
                error: null
              }),
              [s, n, d] = await Promise.allSettled([o, l, X(a)]),
              {
                data: c,
                error: u
              } = "fulfilled" === s.status ? s.value || {} : {
                data: [],
                error: s.reason
              },
              {
                data: h
              } = "fulfilled" === n.status ? n.value || {} : {
                data: []
              },
              f = "fulfilled" === d.status ? d.value || {} : {
                media: [],
                showcaseFiles: [],
                showcaseLinks: []
              },
              p = f.media || [];
            fe(f.showcaseFiles || []), ge(f.showcaseLinks || []);
            const b = (c || []).map(e => ({
              id: e.id,
              kind: e.kind || "service",
              title: e.title,
              description: e.description,
              date: e.performed_at,
              verified: e.verified,
              documentCount: e.document_count,
              photoCount: e.photo_count
            }));
            de(b), be(h || []);
            const y = p.find(t => String(t.public_media_id) === String(e.hero_placement_id)) || p.find(e => "hero" === e.role) || p.find(e => !!e.image_url) || null;
            se(y?.image_url || null);
            const x = [...p].sort((e, t) => {
                if ("hero" === e.role && "hero" !== t.role) return -1;
                if ("hero" === t.role && "hero" !== e.role) return 1;
                const a = e.sort_order ?? 9999,
                  o = t.sort_order ?? 9999;
                return a !== o ? a - o : 0;
              }),
              j = Array.from(new Map(x.filter(e => {
                const t = String(e.image_url || "").trim();
                return !!t && "null" !== t && "undefined" !== t && t.includes("/api/public-media/") && !t.includes("placeholder") && !t.includes("image-outline");
              }).map(e => [e.image_url, e])).values());
            ue(j.map((e, t) => ({
              id: e.public_media_id || `${e.image_url}-${t}`,
              uri: e.image_url,
              role: e.role
            })));
          } catch (e) {} finally {
            ae(!1), Re(!1);
          }
        }
      }, [P, Q]);
    (0, l.useEffect)(() => {
      nt();
    }, [nt]);
    const dt = (0, l.useCallback)(() => {
        Y && G ? e.navigate("KeeprHubInternal", {
          hubId: G,
          mode: "internal"
        }) : J && ("undefined" == typeof window ? e.navigate("KeeprHub", {
          slug: J
        }) : window.location.href = `/h/${J}`);
      }, [e, J, Y, G]),
      ct = e => Y ? (0, R.jsx)(_.SafeAreaView, {
        style: ee.internalStorySafe,
        edges: ["top", "left", "right", "bottom"],
        children: (0, R.jsx)(f.default, {
          ref: Ze,
          showsVerticalScrollIndicator: !1,
          contentContainerStyle: ee.internalStoryScrollContent,
          children: (0, R.jsx)(w.default, {
            style: ee.internalStoryShell,
            children: e
          })
        })
      }) : (0, R.jsx)(v.default, {
        kac: P || oe?.kac_id,
        contextTitle: oe?.name,
        contextSubtitle: "Keepr Story",
        viewerLabel: ot ? `Owned by ${ot}` : "Public Story",
        primaryActionLabel: "Open in Keepr",
        onPrimaryAction: () => {
          window.location.href = "/dashboard";
        },
        children: e
      });
    return re ? ct((0, R.jsxs)(w.default, {
      style: ee.centered,
      children: [(0, R.jsx)(n.default, {}), (0, R.jsx)(y.default, {
        style: {
          marginTop: I.spacing.sm
        },
        children: "Loading Keepr Story..."
      })]
    })) : oe && Ke ? (0, R.jsxs)(R.Fragment, {
      children: [ct((0, R.jsxs)(R.Fragment, {
        children: [(J || Y) && (0, R.jsxs)(x.default, {
          style: ee.originHubBack,
          onPress: dt,
          activeOpacity: .85,
          children: [(0, R.jsx)(o.Ionicons, {
            name: "chevron-back-outline",
            size: 18,
            color: I.colors.textPrimary
          }), (0, R.jsxs)(y.default, {
            style: ee.originHubBackText,
            children: ["Back to ", te || "Hub"]
          })]
        }), $e && (0, R.jsxs)(w.default, {
          style: [ee.heroCard, T && ee.heroCardWide],
          children: [(0, R.jsx)(w.default, {
            style: [ee.heroImageWrap, T && ee.heroImageWrapWide],
            children: ie ? (0, R.jsxs)(x.default, {
              activeOpacity: .96,
              style: {
                flex: 1
              },
              onPress: () => {
                const e = ce.findIndex(e => e.uri === ie);
                we(e >= 0 ? e : 0);
              },
              children: [(0, R.jsx)(c.default, {
                source: {
                  uri: ie
                },
                style: ee.heroImage,
                resizeMode: "contain"
              }), (0, R.jsx)(w.default, {
                style: ee.heroZoomHint,
                children: (0, R.jsx)(o.Ionicons, {
                  name: "expand-outline",
                  size: 18,
                  color: "white"
                })
              })]
            }) : (0, R.jsx)(w.default, {
              style: ee.heroPlaceholder,
              children: (0, R.jsx)(o.Ionicons, {
                name: "image-outline",
                size: 28,
                color: I.colors.textMuted
              })
            })
          }), (0, R.jsxs)(w.default, {
            style: [ee.heroMeta, T && ee.heroMetaWide],
            children: [(0, R.jsx)(y.default, {
              style: ee.heroTitle,
              children: oe.name || `${oe.year || ""} ${oe.make || ""} ${oe.model || ""}`.trim()
            }), (0, R.jsx)(y.default, {
              style: ee.heroSubtitle,
              children: "Documented ownership story and stewardship."
            }), ot ? (0, R.jsxs)(w.default, {
              style: ee.ownerByline,
              children: [(0, R.jsx)(o.Ionicons, {
                name: "person-circle-outline",
                size: 16,
                color: I.colors.textSecondary
              }), (0, R.jsxs)(y.default, {
                style: ee.ownerBylineText,
                children: ["Owned by ", ot]
              })]
            }) : null, (0, R.jsx)(c.default, {
              source: A,
              style: ee.keeprEnabledMark,
              resizeMode: "contain"
            }), Fe ? (0, R.jsx)(w.default, {
              style: ee.narrativeBox,
              children: (0, R.jsx)(y.default, {
                style: ee.narrativeText,
                children: He
              })
            }) : null, Oe.length > 0 ? (0, R.jsx)(w.default, {
              style: ee.hashtagRow,
              children: Oe.slice(0, 8).map(e => (0, R.jsx)(w.default, {
                style: ee.hashtagPill,
                children: (0, R.jsxs)(y.default, {
                  style: ee.hashtagText,
                  children: ["#", e]
                })
              }, e))
            }) : null, (0, R.jsxs)(w.default, {
              style: ee.metaGrid,
              children: ["vehicle" === oe.type && (0, R.jsxs)(R.Fragment, {
                children: [!!oe.year && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Year"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.year
                  })]
                }), !!oe.make && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Make"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.make
                  })]
                }), !!oe.model && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Model"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.model
                  })]
                }), !!oe.current_odometer && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Mileage"
                  }), (0, R.jsxs)(y.default, {
                    style: ee.metaValue,
                    children: [Number(oe.current_odometer).toLocaleString(), " mi"]
                  })]
                })]
              }), "boat" === oe.type && (0, R.jsxs)(R.Fragment, {
                children: [!!oe.year && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Year"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.year
                  })]
                }), !!oe.make && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Builder"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.make
                  })]
                }), !!oe.model && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Model"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.model
                  })]
                }), !!oe.length_feet && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Length"
                  }), (0, R.jsxs)(y.default, {
                    style: ee.metaValue,
                    children: [oe.length_feet, " ft"]
                  })]
                })]
              }), "home" === oe.type && (0, R.jsxs)(R.Fragment, {
                children: [!!oe.year_built && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Year Built"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.year_built
                  })]
                }), !!oe.square_feet && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Sq Ft"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: Number(oe.square_feet).toLocaleString()
                  })]
                }), !!oe.beds && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Beds"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.beds
                  })]
                }), !!oe.baths && (0, R.jsxs)(w.default, {
                  style: ee.metaTile,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.metaLabel,
                    children: "Baths"
                  }), (0, R.jsx)(y.default, {
                    style: ee.metaValue,
                    children: oe.baths
                  })]
                })]
              }), Ue && (0, R.jsxs)(x.default, {
                style: ee.shareStoryButton,
                onPress: () => {
                  Ie(!0);
                },
                activeOpacity: .9,
                children: [(0, R.jsx)(o.Ionicons, {
                  name: "qr-code-outline",
                  size: 16,
                  color: "white"
                }), (0, R.jsx)(y.default, {
                  style: ee.shareStoryButtonText,
                  children: "Share / QR Code"
                })]
              })]
            })]
          })]
        }), (0, R.jsxs)(w.default, {
          style: ee.tabsRow,
          children: ["hidden" !== Ye && (0, R.jsx)(x.default, {
            style: [ee.tabButton, "story" === ye && ee.tabButtonActive],
            onPress: () => xe("story"),
            children: (0, R.jsx)(y.default, {
              style: [ee.tabLabel, "story" === ye && ee.tabLabelActive],
              children: "Timeline"
            })
          }), Qe && (0, R.jsx)(x.default, {
            style: [ee.tabButton, "gallery" === ye && ee.tabButtonActive],
            onPress: () => xe("gallery"),
            children: (0, R.jsx)(y.default, {
              style: [ee.tabLabel, "gallery" === ye && ee.tabLabelActive],
              children: "Showcase"
            })
          }), Ee && (0, R.jsx)(x.default, {
            style: [ee.tabButton, "actions" === ye && ee.tabButtonActive],
            onPress: () => {
              if (Y) return console.log("OPEN KEEPR ACTION FROM STORY", {
                assetId: oe?.asset_id || oe?.id,
                assetName: oe?.name,
                owner_id: oe?.owner_id,
                ownerId: oe?.ownerId,
                originHubId: G
              }), void e.navigate("RootTabs", {
                screen: "Messages",
                params: (0, M.buildMessagesNavigationParams)({
                  scope: "asset",
                  assetId: oe?.asset_id || oe?.id,
                  parentAssetKac: oe?.kac_id || P,
                  assetName: oe?.name,
                  assetOwnerId: oe?.owner_id || oe?.ownerId || null,
                  hubId: G,
                  hubName: te,
                  mode: "internal",
                  launchComposer: !0,
                  contextImageUri: ie || null,
                  contextType: "Asset",
                  backRoute: "KeeprStoryInternal",
                  backParams: {
                    assetId: oe?.asset_id || oe?.id,
                    kac: oe?.kac_id || P,
                    mode: "internal",
                    hubId: G,
                    hubName: te
                  }
                })
              });
              e.navigate("PublicAction", {
                kac: P,
                assetId: oe?.asset_id || oe?.id
              });
            },
            children: (0, R.jsx)(y.default, {
              style: [ee.tabLabel, "actions" === ye && ee.tabLabelActive],
              children: Y ? "Messages" : "Actions"
            })
          })]
        }), "hidden" !== Ye && "story" === ye && (0, R.jsxs)(R.Fragment, {
          children: [(0, R.jsxs)(w.default, {
            style: ee.sectionCard,
            children: [(0, R.jsx)(w.default, {
              style: ee.sectionHeader,
              children: (0, R.jsx)(y.default, {
                style: ee.sectionTitle,
                children: "Ownership Timeline"
              })
            }), We && !ne.length ? (0, R.jsx)(y.default, {
              style: ee.cardHint,
              children: "Loading timeline..."
            }) : null, ne.map(e => (0, R.jsx)(Z, {
              item: e,
              expanded: ke === e.id,
              showProofBadges: Ne,
              onPress: () => Te(ke === e.id ? null : e.id)
            }, e.id))]
          }), Ge && !!pe.length && (0, R.jsxs)(w.default, {
            style: ee.sectionCard,
            children: [(0, R.jsx)(w.default, {
              style: ee.sectionHeader,
              children: (0, R.jsx)(y.default, {
                style: ee.sectionTitle,
                children: "Systems"
              })
            }), (0, R.jsx)(w.default, {
              style: ee.systemsGrid,
              children: pe.map(e => (0, R.jsxs)(w.default, {
                style: ee.systemCard,
                children: [(0, R.jsx)(o.Ionicons, {
                  name: "hardware-chip-outline",
                  size: 18,
                  color: I.colors.textPrimary
                }), (0, R.jsx)(y.default, {
                  style: ee.systemName,
                  children: e.name
                })]
              }, e.id))
            })]
          })]
        }), Qe && "gallery" === ye && (0, R.jsx)(R.Fragment, {
          children: (0, R.jsxs)(w.default, {
            style: ee.sectionCard,
            children: [!We || ce.length || he.length || me.length ? null : (0, R.jsx)(y.default, {
              style: ee.cardHint,
              children: "Loading Showcase..."
            }), (0, R.jsx)(B.default, {
              variant: "public",
              files: he,
              links: me,
              getFileUrl: async e => e.url ? e.url : null
            }), !!ce.length && (0, R.jsxs)(R.Fragment, {
              children: [(0, R.jsx)(w.default, {
                style: [ee.sectionHeader, {
                  marginTop: I.spacing.md
                }],
                children: (0, R.jsx)(y.default, {
                  style: ee.sectionTitle,
                  children: "Gallery"
                })
              }), (0, R.jsx)(w.default, {
                style: ee.publicGalleryWrap,
                children: ce.map((e, t) => (0, R.jsxs)(x.default, {
                  style: ee.publicGalleryTile,
                  activeOpacity: .92,
                  onPress: () => we(t),
                  children: [(0, R.jsx)(c.default, {
                    source: {
                      uri: e.uri
                    },
                    style: ee.publicGalleryImage,
                    resizeMode: "cover"
                  }), (0, R.jsx)(w.default, {
                    style: ee.galleryScrim
                  }), (0, R.jsx)(c.default, {
                    source: L,
                    style: ee.galleryWatermark,
                    resizeMode: "contain"
                  })]
                }, e.id))
              })]
            })]
          })
        }), (0, R.jsx)(S.default, {
          visible: null !== je,
          transparent: !0,
          animationType: "fade",
          onRequestClose: () => we(null),
          children: (0, R.jsxs)(w.default, {
            style: ee.lightbox,
            onStartShouldSetResponder: () => !0,
            onResponderGrant: e => {
              Ce(e.nativeEvent.pageX);
            },
            onResponderRelease: e => {
              if (null == Se) return;
              const t = e.nativeEvent.pageX - Se;
              Math.abs(t) > 50 && we(e => null == e ? e : t < 0 ? e === ce.length - 1 ? 0 : e + 1 : 0 === e ? ce.length - 1 : e - 1), Ce(null);
            },
            children: [(0, R.jsxs)(w.default, {
              style: ee.lightboxTopBar,
              children: [(0, R.jsx)(y.default, {
                style: ee.lightboxCount,
                children: null !== je ? `${je + 1} of ${ce.length}` : ""
              }), (0, R.jsx)(x.default, {
                onPress: () => we(null),
                children: (0, R.jsx)(o.Ionicons, {
                  name: "close",
                  size: 30,
                  color: "white"
                })
              })]
            }), !!ce[je]?.uri && (0, R.jsx)(c.default, {
              source: {
                uri: ce[je].uri
              },
              style: ee.lightboxImage,
              resizeMode: "contain"
            }), (0, R.jsx)(x.default, {
              style: [ee.lightboxArrow, ee.lightboxArrowLeft],
              onPress: () => we(e => 0 === e ? ce.length - 1 : e - 1),
              children: (0, R.jsx)(o.Ionicons, {
                name: "chevron-back",
                size: 42,
                color: "white"
              })
            }), (0, R.jsx)(x.default, {
              style: [ee.lightboxArrow, ee.lightboxArrowRight],
              onPress: () => we(e => e === ce.length - 1 ? 0 : e + 1),
              children: (0, R.jsx)(o.Ionicons, {
                name: "chevron-forward",
                size: 42,
                color: "white"
              })
            })]
          })
        })]
      })), (0, R.jsx)(S.default, {
        visible: ve,
        transparent: !0,
        animationType: "fade",
        presentationStyle: "overFullScreen",
        statusBarTranslucent: !0,
        hardwareAccelerated: !0,
        onRequestClose: () => Ie(!1),
        children: (0, R.jsxs)(w.default, {
          style: ee.shareModalScrim,
          children: [(0, R.jsx)(h.default, {
            style: ee.shareModalBackdrop,
            onPress: () => Ie(!1)
          }), (0, R.jsx)(_.SafeAreaView, {
            style: ee.shareModalSafeArea,
            pointerEvents: "box-none",
            children: (0, R.jsx)(w.default, {
              style: [ee.shareModalCard, {
                maxHeight: rt
              }],
              children: (0, R.jsxs)(f.default, {
                contentContainerStyle: ee.shareModalScroll,
                showsVerticalScrollIndicator: !1,
                bounces: !1,
                children: [(0, R.jsxs)(w.default, {
                  style: ee.shareModalTopRow,
                  children: [(0, R.jsxs)(w.default, {
                    style: ee.shareModalBrand,
                    children: [(0, R.jsx)(c.default, {
                      source: H,
                      style: ee.shareModalLogo
                    }), (0, R.jsx)(y.default, {
                      style: ee.shareModalKicker,
                      children: "Keepr Enabled"
                    })]
                  }), (0, R.jsx)(x.default, {
                    style: ee.shareModalClose,
                    onPress: () => Ie(!1),
                    activeOpacity: .8,
                    children: (0, R.jsx)(o.Ionicons, {
                      name: "close",
                      size: 22,
                      color: I.colors.textPrimary
                    })
                  })]
                }), (0, R.jsxs)(w.default, {
                  ref: Xe,
                  collapsable: !1,
                  style: ee.shareCaptureCard,
                  children: [(0, R.jsxs)(w.default, {
                    style: ee.shareBrandedQrWrap,
                    children: [(0, R.jsx)(w.default, {
                      style: ee.shareQrPanel,
                      children: (0, R.jsx)(U, {
                        value: et,
                        size: tt
                      })
                    }), (0, R.jsx)(c.default, {
                      source: A,
                      style: ee.shareCaptureKeeprMark,
                      resizeMode: "contain"
                    })]
                  }), (0, R.jsx)(y.default, {
                    style: ee.sharePublicUrl,
                    numberOfLines: 2,
                    children: et
                  }), (0, R.jsxs)(w.default, {
                    style: ee.shareCaptureHeroRow,
                    children: [(0, R.jsx)(w.default, {
                      style: ee.shareHeroThumbWrap,
                      children: ie ? (0, R.jsx)(c.default, {
                        source: {
                          uri: ie
                        },
                        style: ee.shareHeroThumb,
                        resizeMode: "cover"
                      }) : (0, R.jsx)(w.default, {
                        style: ee.shareHeroPlaceholder,
                        children: (0, R.jsx)(o.Ionicons, {
                          name: "image-outline",
                          size: 24,
                          color: I.colors.textMuted
                        })
                      })
                    }), (0, R.jsxs)(w.default, {
                      style: ee.shareHeroText,
                      children: [(0, R.jsx)(y.default, {
                        style: ee.shareAssetTitle,
                        numberOfLines: 2,
                        children: Je
                      }), (0, R.jsx)(y.default, {
                        style: ee.shareAssetSubtitle,
                        children: "Keepr Enabled public story"
                      }), (0, R.jsxs)(y.default, {
                        style: ee.shareCaptureKac,
                        numberOfLines: 1,
                        children: ["KAC: ", oe?.kac_id || P || "public"]
                      })]
                    })]
                  }), (0, R.jsx)(w.default, {
                    style: ee.shareCaptureFooter,
                    children: (0, R.jsx)(y.default, {
                      style: ee.shareCaptureFooterText,
                      children: "Build a KeeprStory for the things you care about."
                    })
                  })]
                }), (0, R.jsxs)(w.default, {
                  style: ee.shareActionGrid,
                  children: [(0, R.jsxs)(x.default, {
                    style: [ee.shareModalButton, ee.shareModalPrimaryButton],
                    onPress: at,
                    activeOpacity: .88,
                    children: [(0, R.jsx)(o.Ionicons, {
                      name: "share-social-outline",
                      size: 18,
                      color: "white"
                    }), (0, R.jsx)(y.default, {
                      style: ee.shareModalPrimaryText,
                      children: "Share Story"
                    })]
                  }), (0, R.jsxs)(x.default, {
                    style: ee.shareModalButton,
                    onPress: lt,
                    activeOpacity: .88,
                    children: [(0, R.jsx)(o.Ionicons, {
                      name: Be ? "checkmark-circle-outline" : "link-outline",
                      size: 18,
                      color: I.colors.textPrimary
                    }), (0, R.jsx)(y.default, {
                      style: ee.shareModalButtonText,
                      children: Be ? "Copied" : "Copy Link"
                    })]
                  }), (0, R.jsxs)(x.default, {
                    style: ee.shareModalButton,
                    onPress: st,
                    activeOpacity: .88,
                    children: [(0, R.jsx)(o.Ionicons, {
                      name: "download-outline",
                      size: 18,
                      color: I.colors.textPrimary
                    }), (0, R.jsx)(y.default, {
                      style: ee.shareModalButtonText,
                      children: "Save QR"
                    })]
                  })]
                }), (0, R.jsxs)(w.default, {
                  style: ee.shareModalFooter,
                  children: [(0, R.jsx)(y.default, {
                    style: ee.shareModalFooterText,
                    children: "Build a KeeprStory for the things you care about."
                  }), (0, R.jsx)(x.default, {
                    style: ee.createYoursButton,
                    onPress: () => it(`${K()}/invite/keepr`),
                    activeOpacity: .88,
                    children: (0, R.jsx)(y.default, {
                      style: ee.createYoursButtonText,
                      children: "Create yours"
                    })
                  })]
                })]
              })
            })
          })]
        })
      })]
    }) : ct((0, R.jsxs)(w.default, {
      style: ee.centered,
      children: [(0, R.jsx)(y.default, {
        style: ee.notFoundTitle,
        children: "Story not found"
      }), (0, R.jsx)(y.default, {
        style: ee.notFoundText,
        children: "This Keepr Story may be private or unavailable."
      })]
    }));
  }
  const ee = p.default.create({
    centered: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: I.spacing.lg
    },
    internalStoryScrollContent: {
      paddingBottom: I.spacing.xl
    },
    notFoundTitle: {
      fontSize: 20,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    notFoundText: {
      marginTop: I.spacing.sm,
      color: I.colors.textSecondary,
      textAlign: "center"
    },
    heroCard: Object.assign({
      borderRadius: I.radius.xl,
      backgroundColor: I.colors.surface,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      overflow: "hidden"
    }, I.shadows.subtle, {
      marginTop: I.spacing.lg,
      marginBottom: I.spacing.lg
    }),
    heroCardWide: {
      flexDirection: "row",
      minHeight: 430
    },
    heroImageWrap: {
      width: "100%",
      aspectRatio: 1.3333333333333333,
      backgroundColor: I.colors.surfaceSubtle
    },
    heroImageWrapWide: {
      width: 0,
      flex: 1.35,
      minHeight: 280
    },
    heroImage: {
      width: "100%",
      height: "100%"
    },
    heroPlaceholder: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center"
    },
    originHubBack: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 9,
      borderRadius: I.radius.pill,
      backgroundColor: I.colors.surface,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      marginTop: I.spacing.md,
      marginBottom: -I.spacing.sm
    },
    originHubBackText: {
      fontSize: 13,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    internalStoryShell: {
      flex: 1,
      width: "100%",
      maxWidth: 1180,
      alignSelf: "center",
      paddingHorizontal: 14,
      paddingBottom: I.spacing.xl
    },
    internalStorySafe: {
      flex: 1,
      backgroundColor: I.colors.background
    },
    heroMeta: {
      padding: I.spacing.lg
    },
    heroMetaWide: {
      flex: 1
    },
    ownerByline: {
      marginTop: 8,
      flexDirection: "row",
      alignItems: "center",
      gap: 6
    },
    ownerBylineText: {
      fontSize: 13,
      fontWeight: "800",
      color: I.colors.textSecondary
    },
    narrativeBox: {
      marginTop: 14,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: I.colors.borderSubtle
    },
    narrativeText: {
      fontSize: 14,
      lineHeight: 20,
      color: I.colors.textSecondary,
      fontWeight: "600"
    },
    hashtagRow: {
      marginTop: 12,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8
    },
    hashtagPill: {
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: 999,
      backgroundColor: "#EEF2FF",
      borderWidth: 1,
      borderColor: "#C7D2FE"
    },
    hashtagText: {
      fontSize: 12,
      fontWeight: "900",
      color: "#3730A3"
    },
    heroZoomHint: {
      position: "absolute",
      right: 14,
      bottom: 14,
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "rgba(0,0,0,0.45)",
      alignItems: "center",
      justifyContent: "center"
    },
    publicGalleryWrap: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 14
    },
    publicGalleryTile: Object.assign({
      width: 260,
      height: 190,
      borderRadius: I.radius.lg,
      overflow: "hidden",
      backgroundColor: I.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      position: "relative"
    }, I.shadows.subtle),
    publicGalleryFeature: {
      width: 540,
      height: 360
    },
    publicGalleryImage: {
      width: "100%",
      height: "100%"
    },
    createYoursButton: {
      marginTop: 12,
      alignSelf: "center",
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: I.radius.pill,
      backgroundColor: I.colors.brandBlue
    },
    createYoursButtonText: {
      color: "white",
      fontSize: 13,
      fontWeight: "900"
    },
    galleryScrim: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 70,
      backgroundColor: "rgba(15,23,42,0.22)"
    },
    shareModalScrim: {
      flex: 1,
      backgroundColor: "rgba(6,10,18,0.76)",
      alignItems: "center",
      justifyContent: "center",
      padding: 18
    },
    shareModalBackdrop: Object.assign({}, p.default.absoluteFillObject),
    shareModalSafeArea: {
      flex: 1,
      width: "100%",
      alignItems: "center",
      justifyContent: "center"
    },
    shareModalCard: Object.assign({
      width: "100%",
      maxWidth: 430,
      borderRadius: 28,
      backgroundColor: I.colors.surface,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.22)",
      overflow: "hidden",
      zIndex: 2,
      elevation: 12
    }, I.shadows.subtle),
    shareModalScroll: {
      padding: 20,
      alignItems: "center"
    },
    shareModalTopRow: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 18
    },
    shareModalBrand: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8
    },
    shareModalLogo: {
      width: 28,
      height: 28,
      borderRadius: 8
    },
    shareModalKicker: {
      fontSize: 12,
      fontWeight: "900",
      color: I.colors.textSecondary,
      textTransform: "uppercase"
    },
    shareModalClose: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: I.colors.surfaceSubtle
    },
    shareHeroRow: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      marginBottom: 20
    },
    shareCaptureCard: {
      width: "100%",
      borderRadius: 24,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surface,
      padding: 16,
      alignItems: "center",
      marginBottom: 18
    },
    shareCaptureHeroRow: {
      width: "100%",
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      marginBottom: 16
    },
    shareHeroThumbWrap: {
      width: 86,
      height: 86,
      borderRadius: 20,
      overflow: "hidden",
      backgroundColor: I.colors.surfaceSubtle
    },
    shareHeroThumb: {
      width: "100%",
      height: "100%"
    },
    shareHeroPlaceholder: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center"
    },
    shareHeroText: {
      flex: 1
    },
    shareAssetTitle: {
      fontSize: 20,
      lineHeight: 24,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    shareAssetSubtitle: {
      marginTop: 6,
      fontSize: 13,
      fontWeight: "800",
      color: I.colors.textSecondary
    },
    shareCaptureKac: {
      marginTop: 6,
      fontSize: 11,
      fontWeight: "900",
      color: I.colors.textMuted,
      textTransform: "uppercase"
    },
    shareBrandedQrWrap: {
      alignItems: "center",
      justifyContent: "center"
    },
    shareQrPanel: {
      padding: 16,
      borderRadius: 24,
      backgroundColor: "white",
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 14
    },
    shareCaptureKeeprMark: {
      width: 180,
      height: 44,
      marginBottom: 12
    },
    shareQrFallback: {
      width: 230,
      minHeight: 230,
      alignItems: "center",
      justifyContent: "center",
      padding: 20,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surfaceSubtle
    },
    shareQrFallbackTitle: {
      marginTop: 10,
      fontSize: 16,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    shareQrFallbackText: {
      marginTop: 6,
      fontSize: 12,
      lineHeight: 17,
      fontWeight: "700",
      textAlign: "center",
      color: I.colors.textSecondary
    },
    sharePublicUrl: {
      width: "100%",
      textAlign: "center",
      fontSize: 12,
      lineHeight: 17,
      color: I.colors.textSecondary,
      fontWeight: "700",
      marginBottom: 18
    },
    shareCaptureFooter: {
      width: "100%",
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: I.colors.borderSubtle
    },
    shareCaptureFooterText: {
      textAlign: "center",
      fontSize: 13,
      lineHeight: 19,
      fontWeight: "800",
      color: I.colors.textSecondary
    },
    shareActionGrid: {
      width: "100%",
      gap: 10
    },
    shareModalButton: {
      minHeight: 48,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surfaceSubtle,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingHorizontal: 14
    },
    shareModalPrimaryButton: {
      backgroundColor: I.colors.brandBlue,
      borderColor: I.colors.brandBlue
    },
    shareModalPrimaryText: {
      color: "white",
      fontSize: 14,
      fontWeight: "900"
    },
    shareModalButtonText: {
      color: I.colors.textPrimary,
      fontSize: 14,
      fontWeight: "900"
    },
    shareModalFooter: {
      width: "100%",
      marginTop: 18,
      paddingTop: 16,
      borderTopWidth: 1,
      borderTopColor: I.colors.borderSubtle
    },
    shareModalFooterText: {
      textAlign: "center",
      fontSize: 13,
      lineHeight: 19,
      fontWeight: "800",
      color: I.colors.textSecondary
    },
    lightbox: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.94)",
      alignItems: "center",
      justifyContent: "center"
    },
    lightboxTopBar: {
      position: "absolute",
      top: 48,
      left: 24,
      right: 24,
      zIndex: 5,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center"
    },
    lightboxCount: {
      color: "white",
      fontSize: 15,
      fontWeight: "800"
    },
    lightboxImage: {
      width: "92%",
      height: "82%"
    },
    lightboxArrow: {
      position: "absolute",
      top: "48%",
      padding: 12
    },
    lightboxArrowLeft: {
      left: 18
    },
    lightboxArrowRight: {
      right: 18
    },
    enabledBadge: {
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: I.radius.pill,
      backgroundColor: I.colors.brandBlue,
      marginBottom: I.spacing.md
    },
    enabledBadgeText: {
      color: "white",
      fontSize: 12,
      fontWeight: "800",
      textTransform: "lowercase"
    },
    galleryImageWrap: {
      position: "relative"
    },
    heroTitle: {
      fontSize: 24,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    heroSubtitle: {
      marginTop: I.spacing.xs,
      fontSize: 14,
      lineHeight: 20,
      color: I.colors.textSecondary
    },
    metaGrid: {
      marginTop: I.spacing.lg,
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 10
    },
    metaTile: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: I.radius.lg,
      backgroundColor: I.colors.surfaceSubtle,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      minWidth: 110
    },
    metaLabel: {
      fontSize: 11,
      color: I.colors.textMuted,
      fontWeight: "800"
    },
    metaValue: {
      fontSize: 13,
      color: I.colors.textPrimary,
      fontWeight: "800",
      marginTop: 3
    },
    tabsRow: {
      flexDirection: "row",
      gap: 10,
      marginBottom: I.spacing.lg
    },
    tabButton: {
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: I.radius.pill,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surface
    },
    tabButtonActive: {
      backgroundColor: I.colors.brandBlue,
      borderColor: I.colors.brandBlue
    },
    tabLabel: {
      fontSize: 13,
      fontWeight: "800",
      color: I.colors.textPrimary
    },
    tabLabelActive: {
      color: "white"
    },
    sectionCard: Object.assign({
      borderRadius: I.radius.xl,
      backgroundColor: I.colors.surface,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      padding: I.spacing.md
    }, I.shadows.subtle, {
      marginBottom: I.spacing.xl
    }),
    sectionHeader: {
      marginBottom: I.spacing.md
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "900",
      color: I.colors.textPrimary
    },
    timelineRow: {
      flexDirection: "row",
      gap: 12,
      paddingVertical: 14,
      borderTopWidth: 1,
      borderTopColor: I.colors.borderSubtle
    },
    timelineIcon: {
      width: 34,
      height: 34,
      borderRadius: 12,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: I.colors.surfaceSubtle
    },
    timelineTopRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 10
    },
    timelineTitle: {
      fontSize: 14,
      fontWeight: "900",
      color: I.colors.textPrimary,
      flex: 1
    },
    timelineDate: {
      fontSize: 11,
      color: I.colors.textMuted,
      fontWeight: "700"
    },
    timelineSubtitle: {
      marginTop: I.spacing.xs,
      fontSize: 13,
      lineHeight: 18,
      color: I.colors.textSecondary
    },
    timelineMetaRow: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 8,
      marginTop: I.spacing.sm
    },
    metaPill: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: I.radius.pill,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surfaceSubtle
    },
    metaPillText: {
      fontSize: 11,
      fontWeight: "800",
      color: I.colors.textSecondary
    },
    shareStoryButton: {
      marginTop: I.spacing.lg,
      alignSelf: "flex-start",
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: I.radius.pill,
      backgroundColor: I.colors.brandBlue
    },
    shareStoryButtonText: {
      color: "white",
      fontSize: 13,
      fontWeight: "900"
    },
    keeprEnabledMark: {
      width: 180,
      height: 44
    },
    galleryWatermark: {
      position: "absolute",
      right: 10,
      bottom: 10,
      width: 120,
      height: 30,
      opacity: .82
    },
    systemsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12
    },
    systemCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 14,
      paddingVertical: 12,
      borderRadius: I.radius.lg,
      borderWidth: 1,
      borderColor: I.colors.borderSubtle,
      backgroundColor: I.colors.surfaceSubtle
    },
    systemName: {
      fontSize: 13,
      fontWeight: "800",
      color: I.colors.textPrimary
    },
    galleryGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: 12,
      marginBottom: I.spacing.xl
    },
    galleryImage: {
      width: 240,
      height: 180,
      borderRadius: I.radius.lg,
      backgroundColor: I.colors.surfaceSubtle
    }
  });
}, 1426, [1499, 811, 11, 405, 810, 272, 801, 17, 398, 170, 86, 911, 281, 480, 406, 79, 761, 1150, 1383, 1427, 1429, 1349, 1408, 783, 1432, 407, 1399, 1414, 474, 202, 1433, 1434, 752]);
