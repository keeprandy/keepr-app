__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = DealerCareSummary;
var _FleetAttention = _interopRequireDefault(r(d[0]));
var _react = _interopRequireWildcard(r(d[1]));
var _reactNative = r(d[2]);
var _supabaseClient = r(d[3]);
var _orchestration = r(d[4]);
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function DealerCareSummary({
  organizationId: org,
  assetId = null,
  navigation
}) {
  const [snapshot, setSnapshot] = (0, _react.useState)(null),
    [error, setError] = (0, _react.useState)('');
  (0, _react.useEffect)(() => {
    let active = true;
    setSnapshot(null);
    setError('');
    (0, _orchestration.readOrchestration)((n, a) => _supabaseClient.supabase.rpc(n, a), org, {
      asset: assetId
    }).then(data => {
      if (active) setSnapshot({
        org,
        assetId,
        data
      });
    }).catch(e => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [org, assetId]);
  const data = snapshot?.org === org && snapshot?.assetId === assetId ? snapshot.data : null;
  const go = plan => navigation.navigate('KeeprSpaceModule', {
    screen: 'KeeprSpacePlaybooks',
    params: {
      organizationId: org,
      workspaceId: 'org:' + org,
      assetId: plan.asset_id,
      playbookId: plan.plan_id
    }
  });
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, null, /*#__PURE__*/_react.default.createElement(_FleetAttention.default, {
    organizationId: org,
    navigation: navigation
  }), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      padding: 20,
      gap: 12,
      borderRadius: 14,
      backgroundColor: '#eef7f3',
      borderWidth: 1,
      borderColor: '#c3dfd3'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: {
      fontSize: 21,
      fontWeight: '800',
      color: '#20494c'
    }
  }, "KAI \xB7 Fleet care outlook"), !data && !error && /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "Reading care phases and planning windows\u2026"), !!error && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "alert"
  }, error), data && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, data.plans.filter(p => p.care.bucket === 'active').length, " active care \xB7 ", data.plans.filter(p => p.care.bucket === 'planning').length, " planning windows open \xB7 ", data.plans.filter(p => p.care.bucket === 'upcoming').length, " future care"), data.plans.slice(0, 5).map(plan => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: plan.plan_id,
    accessibilityRole: "button",
    onPress: () => go(plan),
    style: {
      padding: 13,
      gap: 5,
      borderRadius: 9,
      backgroundColor: 'white'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700'
    }
  }, plan.asset_name, " \xB7 ", plan.care.phase), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, plan.care.nextLabel, ": ", plan.care.next?.title || 'Timing to agree', " \xB7 ", (0, _orchestration.dayLabel)(plan.care.nextDay)), plan.care.planningDay && /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "Start coordinating around ", (0, _orchestration.dayLabel)(plan.care.planningDay), " \xB7 ", plan.care.actionNow))), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "Reviewing ", data.boats.length, " of ", data.fleet_total, " connected boats", data.has_more ? ' · open the Hub for more' : '', ". Status is based on recorded care context."))));
}
},7806,[7807,11,7802,407,7800]);
