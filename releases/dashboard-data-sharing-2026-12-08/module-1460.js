__d(function (g, r, i, a, m, e, d) {
  "use strict";

  Object.defineProperty(e, '__esModule', {
    value: !0
  }), Object.defineProperty(e, "default", {
    enumerable: !0,
    get: function () {
      return f;
    }
  }), e.useAssets = c;
  var t = r(d[0]),
    s = r(d[1]),
    n = r(d[2]);
  const u = 3e4;
  function l(t) {
    return "57014" === t?.code || /timed out|statement timeout/i.test(String(t?.message || ""));
  }
  function o(t, s) {
    const n = "undefined" != typeof AbortController ? new AbortController() : null,
      l = n && "function" == typeof t?.abortSignal ? t.abortSignal(n.signal) : t;
    let o;
    const c = new Promise((t, l) => {
      o = setTimeout(() => {
        n?.abort?.(), l(new Error(`${s || "Asset fetch"} timed out`));
      }, u);
    });
    return Promise.race([l, c]).finally(() => clearTimeout(o));
  }
  const initialAssetRequests = new Map();
  function authorizedAssets(ownerId, type, includeDeleted, reusePending) {
    const key = JSON.stringify([ownerId, type, includeDeleted]);
    const pending = initialAssetRequests.get(key);
    if (pending) return pending;
    const request = o(s.supabase.rpc("get_authorized_assets", {
      p_asset_type: type,
      p_include_deleted: includeDeleted
    }), `Authorized asset list ${type || "all"}`);
    const shared = request.finally(() => initialAssetRequests.delete(key));
    initialAssetRequests.set(key, shared);
    return shared;
  }
  e.loadAuthorizedAssets = authorizedAssets;
  function c(u, c = {}) {
    const {
        user: f,
        initializing: b
      } = (0, n.useAuth)(),
      p = !!c.includeAllOwners,
      h = !!c.includeDeleted,
      [_, y] = (0, t.useState)([]),
      [A, v] = (0, t.useState)(!0),
      [w, S] = (0, t.useState)(null),
      $ = (0, t.useRef)([]),
      C = (0, t.useRef)(0),
      j = (0, t.useCallback)(t => {
        const s = Array.isArray(t) ? t : [];
        $.current = s, y(s);
      }, []),
      O = (0, t.useMemo)(() => u || null, [u]),
      P = f?.id || null,
      assetOwnerRef = (0, t.useRef)(P),
      k = (0, t.useCallback)(async (reusePending = false) => {
        if (!p && b) return void v(!0);
        const t = C.current + 1;
        C.current = t, v(!0), S(null);
        if (assetOwnerRef.current !== P) { assetOwnerRef.current = P; j([]); }
        try {
          if (!p && !P) return void j([]);
          if (p) {
            let n = s.supabase.from("assets").select("*");
            h || (n = n.is("deleted_at", null)), O && (n = n.eq("type", O)), n = n.order("sort_rank", {
              ascending: !0,
              nullsLast: !0
            }).order("created_at", {
              ascending: !0
            });
            const {
              data: u,
              error: l
            } = await o(n, `Asset list ${O || "all"}`);
            if (l) throw l;
            if (C.current !== t) return;
            return void j(u || []);
          }
          const {
            data: n,
            error: u
          } = await authorizedAssets(P, O, h, reusePending === true);
          if (u) throw u;
          if (C.current !== t) return;
          j((n || []).map(r(3880).authorizedAssetRow).filter(Boolean));
        } catch (s) {
          if (C.current !== t) return;
          console.error("useAssets fetchAssets error", s), l(s) && 0 !== $.current.length || j([]), S(s?.message || "Failed to load assets.");
        } finally {
          C.current === t && v(!1);
        }
      }, [j, b, p, h, P, O]);
    return (0, t.useEffect)(() => {
      k(true);
    }, [k]), (0, t.useEffect)(() => {
      if (!p && (b || !P)) return;
      const t = [];
      O && t.push(`type=eq.${O}`);
      const n = s.supabase.channel(`assets_changes_${p ? "all" : P}_${O || "all"}`).on("postgres_changes", Object.assign({
        event: "*",
        schema: "public",
        table: "assets"
      }, t.length ? {
        filter: t.join(",")
      } : {}), () => {
        k();
      }).subscribe();
      return () => {
        s.supabase.removeChannel(n);
      };
    }, [b, k, p, P, O]), {
      assets: assetOwnerRef.current === P ? _ : [],
      loading: b || assetOwnerRef.current !== P || (A && _.length === 0),
      refreshing: A,
      error: w,
      refetch: k
    };
  }
  var f = c;
}, 1460, [11, 407, 602]);