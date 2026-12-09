__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = PlanSequenceNotice;
var _react = _interopRequireWildcard(r(d[0]));
var _reactNative = r(d[1]);
var _orchestration = r(d[2]);
function _interopRequireWildcard(e, t) { if ("function" == typeof WeakMap) var r = new WeakMap(), n = new WeakMap(); return (_interopRequireWildcard = function (e, t) { if (!t && e && e.__esModule) return e; var o, i, f = { __proto__: null, default: e }; if (null === e || "object" != typeof e && "function" != typeof e) return f; if (o = t ? n : r) { if (o.has(e)) return o.get(e); o.set(e, f); } for (const t in e) "default" !== t && {}.hasOwnProperty.call(e, t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, t)) && (i.get || i.set) ? o(f, t, i) : f[t] = e[t]); return f; })(e, t); }
function PlanSequenceNotice({
  assessment,
  onOpenStep
}) {
  const [earlier, setEarlier] = (0, _react.useState)(false),
    a = assessment;
  return /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      padding: 20,
      gap: 10,
      backgroundColor: '#eef7f3',
      borderWidth: 1,
      borderColor: '#c3dfd3',
      borderRadius: 14,
      marginVertical: 12
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 11,
      letterSpacing: 1,
      color: '#456d60'
    }
  }, "KAI \xB7 CARE OUTLOOK \xB7 AS OF ", (0, _orchestration.dayLabel)(a.asOf)), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    accessibilityRole: "header",
    style: {
      fontSize: 25,
      fontWeight: '800',
      color: '#183e41'
    }
  }, a.phase), !!a.phaseBasis && /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, a.phaseBasis), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 17,
      fontWeight: '700',
      color: '#204c50'
    }
  }, a.nextLabel, ": ", a.next?.title || 'Timing to agree', a.nextDay ? ' · ' + (0, _orchestration.dayLabel)(a.nextDay) : ''), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, a.actionNow, "."), a.planningDay && /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    style: {
      padding: 13,
      gap: 7,
      backgroundColor: 'white',
      borderRadius: 9
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700'
    }
  }, "Start coordinating around ", (0, _orchestration.dayLabel)(a.planningDay)), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, a.ownerPrompt), /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#526776'
    }
  }, a.planningSource, " \xB7 ", a.leadMonths, " months before planned care. The planned date is not a confirmed appointment.")), a.blocked && /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, "Readiness depends on an unfinished linked step. Coordinate that dependency before confirming service."), a.next && onOpenStep && /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    onPress: () => onOpenStep(a.next),
    style: {
      padding: 12,
      backgroundColor: '#dceee7',
      borderRadius: 8
    }
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700',
      color: '#245b50'
    }
  }, "Review next planned care")), !!a.reviews.length && /*#__PURE__*/_react.default.createElement(_react.default.Fragment, null, /*#__PURE__*/_react.default.createElement(_reactNative.TouchableOpacity, {
    accessibilityRole: "button",
    onPress: () => setEarlier(v => !v)
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontSize: 12,
      color: '#6d6b57'
    }
  }, earlier ? 'Hide' : 'Review', " ", a.reviews.length, " earlier record ", a.reviews.length === 1 ? 'gap' : 'gaps')), earlier && a.reviews.map(r => /*#__PURE__*/_react.default.createElement(_reactNative.View, {
    key: r.id
  }, /*#__PURE__*/_react.default.createElement(_reactNative.Text, {
    style: {
      fontWeight: '700'
    }
  }, r.title, " \xB7 ", (0, _orchestration.dayLabel)(r.day)), /*#__PURE__*/_react.default.createElement(_reactNative.Text, null, r.reason)))));
}
},7804,[11,7802,7800]);
