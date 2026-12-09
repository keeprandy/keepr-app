__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = DealerHubHome;
var _react = _interopRequireWildcard(r(d[0]));
var _reactNative = r(d[1]);
var _DealerHubCalendar = _interopRequireDefault(r(d[2]));
var _PartnerConnectionRequests = _interopRequireDefault(r(d[3]));
var _supabaseClient = r(d[4]);
var _orchestration = r(d[5]);
function _interopRequireDefault(e) { return e && e.__esModule ? e : { default: e }; }
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function DealerHubHome({
  navigation,
  workspace,
  route
}) {
  const org = route?.params?.organizationId || workspace?.organization_id || workspace?.org_id;
  const [day, setDay] = (0, _react.useState)(() => new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Detroit'
  }).format(new Date()));
  const [asset, setAsset] = (0, _react.useState)(route?.params?.assetId || null),
    [agenda, setAgenda] = (0, _react.useState)(null),
    scope = {
      organizationId: org,
      workspaceId: 'org:' + org
    };
  (0, _react.useEffect)(() => {
    let active = true;
    setAgenda(null);
    _supabaseClient.supabase.rpc('fleet_ops_plan_schedule', {
      p_org: org,
      p_day: day,
      p_asset: asset
    }).then(({
      data,
      error
    }) => {
      if (active && !error) setAgenda({
        org,
        day,
        asset,
        data
      });
    });
    return () => {
      active = false;
    };
  }, [org, day, asset]);
  const open = (screen, params = {}) => navigation.navigate('KeeprSpaceModule', {
    screen,
    params: {
      ...scope,
      ...params
    }
  });
  const links = [['Work queue', 'KeeprSpaceFleet', {
    fleetOpsView: 'work'
  }], ['Fleet & owners', 'KeeprSpaceFleet', {
    fleetOpsView: 'cx'
  }], ['People', 'KeeprSpaceFleet', {
    fleetOpsView: 'people'
  }], ['Messages', 'KeeprSpaceMessages', {}], ['Plans', 'KeeprSpacePlaybooks', {}]];
  return /*#__PURE__*/_react.default.createElement(_reactNative.ScrollView, {
    style: {
      flex: 1,
      backgroundColor: '#f5f8f9'
    },
    contentContainerStyle: {
      padding: 20,
      gap: 17
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      gap: 6
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      letterSpacing: 1,
      color: '#557480'
    }
  }, "KEEPR \xB7 OWNERSHIP HUB"), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: {
      fontSize: 29,
      fontWeight: '800',
      color: '#183f50'
    }
  }, workspace?.display_name || workspace?.name || 'Dealer Hub'), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      color: '#526776'
    }
  }, "Your boats. Your team. Your owners. The care you lead, together."), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, "As of ", (0, _orchestration.dayLabel)(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Detroit'
  }).format(new Date())))), /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8
    }
  }, links.map(([label, screen, params]) => /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    key: label,
    accessibilityRole: "button",
    onPress: () => open(screen, params),
    style: {
      padding: 12,
      minHeight: 44,
      backgroundColor: 'white',
      borderWidth: 1,
      borderColor: '#d4e3e5',
      borderRadius: 9
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700',
      color: '#245c68'
    }
  }, label)))), /*#__PURE__*/_react.default.createElement(_DealerHubCalendar.default, {
    organizationId: org,
    navigation: navigation,
    assetId: asset,
    day: day,
    onDay: setDay,
    schedule: agenda?.org === org && agenda?.day === day && agenda?.asset === asset ? agenda.data : null,
    onOpen: item => open('KeeprProActionDetail', {
      assetId: item.asset_id,
      actionId: item.action_id,
      sharedPlanId: item.plan_id,
      fromDealerHub: true
    })
  }), /*#__PURE__*/_react.default.createElement(_PartnerConnectionRequests.default, {
    organizationId: org
  }));
}
},3865,[11,7802,3864,3829,407,7800]);
