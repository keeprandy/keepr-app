__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = FleetAttention;
var _react = _interopRequireWildcard(r(d[0]));
var _reactNative = r(d[1]);
var _supabaseClient = r(d[2]);
var _orchestration = r(d[3]);
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function FleetAttention({
  organizationId: org,
  navigation
}) {
  const [filter, setFilter] = (0, _react.useState)('attention'),
    [cursors, setCursors] = (0, _react.useState)([null]),
    [snapshot, setSnapshot] = (0, _react.useState)(null),
    [error, setError] = (0, _react.useState)(''),
    [version, setVersion] = (0, _react.useState)(0);
  const after = cursors.at(-1),
    key = JSON.stringify([org, filter, after]);
  (0, _react.useEffect)(() => {
    let active = true;
    setError('');
    (0, _orchestration.readFleetCareRollup)((n, a) => _supabaseClient.supabase.rpc(n, a), org, {
      filter,
      after
    }).then(data => {
      if (active) setSnapshot({
        key,
        data
      });
    }).catch(e => {
      if (active) setError(e.message);
    });
    return () => {
      active = false;
    };
  }, [key, version]);
  const data = snapshot?.key === key ? snapshot.data : null;
  if (!data && !error) return null;
  const button = (label, fn, selected = false) => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: label,
    accessibilityRole: "button",
    onPress: fn,
    style: {
      padding: 12,
      borderRadius: 9,
      backgroundColor: selected ? '#245c58' : '#e7f1ed'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700',
      color: selected ? 'white' : '#245c58'
    }
  }, label));
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      padding: 20,
      gap: 12,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: '#c1ded0',
      backgroundColor: '#f4faf7'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: {
      fontSize: 22,
      fontWeight: '800',
      color: '#21484c'
    }
  }, "Your fleet \xB7 Attention now"), error && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "alert"
  }, error), data && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, data.connected_boats.toLocaleString(), " connected boats \xB7 as of ", (0, _orchestration.dayLabel)(data.as_of)), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8
    }
  }, [['active', 'Active care'], ['planning', 'Planning window open'], ['upcoming', 'Future care'], ['review', 'Timing to agree']].map(([value, label]) => button(`${data.counts[value]} ${label}`, () => {
    setFilter(value);
    setCursors([null]);
  }, filter === value))), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "Future care does not mean a boat is verified safe or stored. ", data.boats_without_active_plan, " boats have no active care Plan."), data.items.map(item => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: item.plan_id,
    accessibilityRole: "button",
    onPress: () => navigation?.navigate('KeeprSpaceModule', {
      screen: 'KeeprSpacePlaybooks',
      params: {
        organizationId: org,
        workspaceId: 'org:' + org,
        assetId: item.asset_id,
        playbookId: item.plan_id
      }
    }),
    style: {
      padding: 14,
      gap: 5,
      borderRadius: 9,
      backgroundColor: 'white'
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700'
    }
  }, item.asset_name, " \xB7 ", item.plan_name), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, item.bucket === 'active' ? 'Active care to coordinate' : item.bucket === 'planning' ? 'Agree a target ready date' : item.bucket === 'upcoming' ? 'Future seasonal care' : 'Agree care timing', item.planned_date ? ' · Planned ' + (0, _orchestration.dayLabel)(item.planned_date) : ''), item.planning_date && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "Coordination window: ", (0, _orchestration.dayLabel)(item.planning_date)))), !data.items.length && /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "No Plans in this attention group."), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8
    }
  }, button('Attention now', () => {
    setFilter('attention');
    setCursors([null]);
  }, filter === 'attention'), cursors.length > 1 && button('Previous care page', () => setCursors(c => c.slice(0, -1))), data.has_more && button('More care Plans', () => setCursors(c => [...c, data.next_cursor])), button('Refresh fleet outlook', () => setVersion(v => v + 1))), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "Counts cover the entire authorized fleet. Showing ", data.items.length, " of ", data.matching_plans, " matching Plans.")));
}
},7807,[11,7802,407,7800]);
