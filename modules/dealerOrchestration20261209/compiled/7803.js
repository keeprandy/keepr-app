__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = ActionIdentity;
var _react = _interopRequireWildcard(r(d[0]));
var _reactNative = r(d[1]);
var _supabaseClient = r(d[2]);
var _OriginalIdentity = _interopRequireDefault(r(d[3]));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function ActionIdentity(props) {
  const org = props.organizationId,
    id = props.assetId || props.asset?.id,
    [snapshot, setSnapshot] = (0, _react.useState)(null),
    [failed, setFailed] = (0, _react.useState)(false);
  (0, _react.useEffect)(() => {
    let active = true;
    setSnapshot(null);
    setFailed(false);
    if (org && id) _supabaseClient.supabase.rpc('fleet_ops_read', {
      p_org: org,
      p_view: 'fleet',
      p_filter: {
        asset_id: id
      },
      p_limit: 1
    }).then(({
      data,
      error
    }) => {
      if (!active) return;
      if (error) {
        setFailed(true);
        return;
      }
      const boat = data?.items?.find(b => b.id === id);
      if (boat) setSnapshot({
        org,
        id,
        boat
      });
    }, () => {
      if (active) setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [org, id]);
  const boat = snapshot?.org === org && snapshot?.id === id ? snapshot.boat : null;
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      gap: 10
    }
  }, /*#__PURE__*/_react.default.createElement(_OriginalIdentity.default, props), boat && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      padding: 16,
      borderRadius: 12,
      backgroundColor: '#edf6f4',
      gap: 5
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 16,
      fontWeight: '700',
      color: '#183d51'
    }
  }, boat.name, " \xB7 ", boat.owner_name || 'Owner not recorded'), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      color: '#526776'
    }
  }, [boat.kac_id, boat.serial_number && 'HIN ' + boat.serial_number, typeof boat.location === 'string' && boat.location].filter(Boolean).join(' · ')), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "Care stays connected to this boat and its owner.")), failed && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#8a5722'
    }
  }, "Boat relationship details could not be refreshed."));
}
},7803,[11,7802,407,3853]);
